"""``StereoEachFrameStrategy`` — the S2 correspondence strategy (02 §2, §5).

ONE temporal chain (the left camera), plus a fresh stereo match at EVERY frame:

  1. **Left temporal track** on ``mesh_L`` -> ``x_L^k = X_L + U_L^k``.
  2. **Per-frame stereo match** ``S(L_k -> R_k)`` evaluated at the scattered tracked
     points ``x_L^k`` via the local IC-GN primitive (``match_points``) -> disparity
     ``d^k``; ``x_R^k = x_L^k + d^k``. Warm-started from ``d^{k-1}`` (the disparity
     field varies slowly frame to frame), so no per-frame NCC seed after frame 0
     and ZERO resampling.

Every position is ``source=STEREO_REFRESH``. Vs S1: one drift chain instead of two,
and each frame satisfies the epipolar constraint, so the reprojection error is a
true QC signal — at the cost of a fresh (non-cancelling) stereo noise per frame in
the 3D displacement. Best for long / drift-sensitive sequences (02 §3).
"""

from __future__ import annotations

import dataclasses
from collections.abc import Callable
from typing import TYPE_CHECKING, ClassVar

import numpy as np

from al_dic_3d.matching.contracts import (
    INVALID,
    STEREO_REFRESH,
    CorrespondenceConfig,
    CorrespondenceSet,
)
from al_dic_3d.matching.diagnostics import (
    NoStereoLinksError,
    frame_row,
    stereo_rows,
    temporal_rows,
)
from al_dic_3d.matching.primitives import make_dicpara, match_points
from al_dic_3d.matching.stereo import (
    WEAK_RADIUS_STEPS,
    accept_field,
    accept_links,
    search_band_px,
    stereo_match_pair,
)
from al_dic_3d.matching.strategies._common import (
    bbox_roi,
    effective_seed_points,
    frame_view,
    loop_frac,
    mask_stream,
    resolve_init,
    setup_note,
    stereo_search_centre,
    stereo_seed_u0,
    temporal_camera_u0,
    track_band,
    with_engine_init_guess,
)
from al_dic_3d.matching.strategy import register_strategy
from al_dic_3d.matching.temporal import temporal_track
from al_dic_3d.sequence.lazy import as_binary_mask

if TYPE_CHECKING:
    from al_dic import DICMesh  # type-only; ledgered in DEPENDS_ON_2D.md

    from al_dic_3d.calibration import StereoRig
    from al_dic_3d.sequence import StereoSequence


@register_strategy
class StereoEachFrameStrategy:
    """Stereo-each-frame (S2): one left temporal chain + a per-frame stereo match."""

    name: ClassVar[str] = "stereo_each_frame"

    def __init__(
        self,
        *,
        winsize: int = 32,
        winstepsize: int = 16,
        winsize_min: int = 8,
        stereo_search: int = 48,
        use_global_step: bool = True,
        admm_max_iter: int = 3,
        fft_search: int = 20,
        fft_auto_expand: bool = True,
        temporal_gate_znssd: float = 1.0,
    ) -> None:
        self.winsize = winsize
        self.winstepsize = winstepsize
        self.winsize_min = winsize_min
        self.stereo_search = stereo_search
        self.use_global_step = use_global_step
        self.admm_max_iter = admm_max_iter
        self.fft_search = fft_search
        self.fft_auto_expand = fft_auto_expand
        self.temporal_gate_znssd = temporal_gate_znssd

    def compute(
        self,
        seq: StereoSequence,
        rig: StereoRig,
        mesh_L: DICMesh,
        cfg: CorrespondenceConfig,
        progress: Callable[[float, str], None] | None = None,
        stop: Callable[[], bool] | None = None,
    ) -> CorrespondenceSet:
        seq.validate()
        n_frames = seq.n_frames
        # Indexed raw-frame views (P1.2): never materialize the camera streams.
        left = frame_view(seq, "L")
        right = frame_view(seq, "R")
        img_h, img_w = seq.providers["L"].shape

        coords_L = np.asarray(mesh_L.coordinates_fem, dtype=np.float64)
        n_pts = coords_L.shape[0]

        mask_L1 = seq.mask("L", 0)
        roi_L = bbox_roi(coords_L, img_h, img_w, margin=self.winsize)
        para_L = make_dicpara(
            img_size=(img_h, img_w),
            roi=roi_L,
            winsize=self.winsize,
            winstepsize=self.winstepsize,
            winsize_min=self.winsize_min,
            img_ref_mask=mask_L1,
            reference_mode=cfg.reference_mode,
            use_global_step=self.use_global_step,
            admm_max_iter=self.admm_max_iter,
            fft_search=self.fft_search,
            fft_auto_expand=self.fft_auto_expand,
            frame_schedule=cfg.schedule_L,
        )

        # Initial-guess resolution (F2): effective mode + seed-derived stereo
        # offset (an explicit cfg.disparity_offset overrides the seed match).
        init_mode, stereo_offset = resolve_init(cfg, left[0], right[0])
        para_L = with_engine_init_guess(para_L, init_mode)
        seeds_L = effective_seed_points(cfg) if init_mode == "seed" else ()
        primary_L = seeds_L[0] if seeds_L else cfg.seed_point  # single-seed fallback

        # The ONLY temporal chain: the left camera. Batch S: F-aware propagated
        # U0 over the placed seeds (falls back to the single-seed uniform path).
        setup_note(progress, "Setup: left-camera initial guess")
        u0_L = temporal_camera_u0(
            init_mode,
            left[0],
            left[1],
            mesh_L,
            mask_L1,
            seeds_L,
            primary_L,
            para_L,
            n_pts,
            search_radius=self.fft_search,
        )
        # Per-node L->R disparity prior for the frame-0 stereo match (seed mode).
        setup_note(progress, "Setup: frame-1 stereo disparity prior")
        stereo_prior = stereo_seed_u0(
            init_mode,
            left[0],
            right[0],
            mesh_L,
            mask_L1,
            seeds_L,
            para_L,
            search_radius=self.stereo_search,
        )
        tf_L = temporal_track(
            left,
            mesh_L,
            para_L,
            masks=mask_stream(seq, "L"),
            u0=u0_L,
            stop=stop,
            gate_znssd=self.temporal_gate_znssd,
            progress=track_band(progress),
        )
        if not np.allclose(tf_L.ref_coords, coords_L, atol=1e-6):
            raise RuntimeError("left temporal mesh drifted from mesh_L (masked track = Phase 2b)")

        xL = np.full((n_frames, n_pts, 2), np.nan, dtype=np.float64)
        xR = np.full((n_frames, n_pts, 2), np.nan, dtype=np.float64)
        quality = np.full((n_frames, n_pts), np.nan, dtype=np.float64)
        source = np.full((n_frames, n_pts), INVALID, dtype=np.uint8)

        diag: list[dict] = list(temporal_rows("L", tf_L))
        prev_d = np.zeros((n_pts, 2), dtype=np.float64)  # warm-start seed (last good disparity)
        # Partial-run bookkeeping (R2): S2 does REAL per-frame stereo work, so
        # the loop still honours the stop — frames matched before the break are
        # kept (they are already written into xL/xR), later frames stay NaN.
        loop_stopped_at: int | None = None
        for k in range(n_frames):
            if stop is not None and stop():
                loop_stopped_at = k
                break
            xl_k = coords_L + tf_L.u_accum[k]  # tracked left positions in L_k
            valid_l = tf_L.valid[k] & np.isfinite(xl_k).all(axis=1)

            if k == 0:
                # Establish the disparity with a full NCC-seeded stereo match.
                stereo_prior, stereo_centre, stereo_note = stereo_search_centre(
                    stereo_prior,
                    stereo_offset,
                    left[0],
                    right[0],
                    mesh_L,
                    mask_L1,
                    rig,
                    para_L,
                    search_radius=self.stereo_search,
                )
                field = stereo_match_pair(
                    left[0],
                    right[0],
                    coords_L,
                    para_L,
                    disparity_offset=stereo_centre,
                    search_radius=self.stereo_search,
                    frame_idx=0,
                    seed_u0=stereo_prior,
                    rig=rig,
                    band_px=search_band_px(cfg.stereo_band_px, cfg.stereo_epipolar_max_px),
                )
                stereo_stats: dict = {}
                field, n_rz, n_re = accept_field(
                    field,
                    rig=rig,
                    znssd_max=cfg.stereo_znssd_max,
                    epipolar_max_px=cfg.stereo_epipolar_max_px,
                    stats=stereo_stats,
                    weak_znssd_max=cfg.stereo_weak_znssd_max,
                    weak_radius_px=WEAK_RADIUS_STEPS * self.winstepsize,
                )
                d_k, znssd_k, valid_s = field.d, field.znssd, field.valid
                diag += stereo_rows(
                    field,
                    note=stereo_note,
                    rejected=(n_rz, n_re),
                    epipolar_median_px=stereo_stats.get("epipolar_median_px"),
                    rescued=stereo_stats.get("weak_rescued", 0),
                )
                if not valid_s.any():
                    raise NoStereoLinksError(
                        n_pts,
                        self.stereo_search,
                        stereo_offset,
                        rejected=(n_rz, n_re),
                        epipolar_median_px=stereo_stats.get("epipolar_median_px"),
                    )
            else:
                # Warm-start from the previous frame's disparity (slowly varying);
                # scattered local IC-GN at x_L^k -> no NCC, no resampling.
                # The reference image here is LEFT frame k, so its subsets must
                # be gated by the LEFT mask of frame k (per-frame masks), not by
                # the frame-0 mask. A constant broadcast ROI mask describes frame
                # 0's geometry only, so it is not applied to later frames.
                mask_k = seq.mask("L", k)
                if mask_k is None or mask_k is seq.mask("L", 0):
                    para_k = dataclasses.replace(para_L, img_ref_mask=None)
                else:
                    para_k = dataclasses.replace(para_L, img_ref_mask=as_binary_mask(mask_k))
                d_k, znssd_k, valid_s = match_points(
                    left[k], right[k], xl_k, np.nan_to_num(prev_d, nan=0.0), para_k, tol=1e-3
                )
                # H4: the per-frame refresh is a stereo link like frame 1's.
                valid_s, n_rz, n_re = accept_links(
                    xl_k,
                    xl_k + d_k,
                    znssd_k,
                    valid_s,
                    rig=rig,
                    znssd_max=cfg.stereo_znssd_max,
                    epipolar_max_px=cfg.stereo_epipolar_max_px,
                )
                d_k = np.where(valid_s[:, None], d_k, np.nan)
                note = "per-frame stereo refresh"
                if n_rz or n_re:
                    note += f"; rejected {n_rz} (ZNSSD) + {n_re} (epipolar)"
                diag.append(
                    frame_row(
                        k,
                        "stereo",
                        n_pts,
                        int((valid_s & np.isfinite(d_k).all(axis=1)).sum()),
                        n_gated=n_rz + n_re,
                        note=note,
                    )
                )

            good = valid_l & valid_s
            xl_ok = np.isfinite(xl_k).all(axis=1)
            good &= xl_ok & np.isfinite(d_k).all(axis=1)

            xL[k][good] = xl_k[good]
            xR[k][good] = xl_k[good] + d_k[good]
            quality[k][good] = znssd_k[good]
            source[k][good] = STEREO_REFRESH

            # Carry a valid disparity forward as the next warm-start; keep the last
            # good value for points that failed this frame so they can recover.
            prev_d = np.where(good[:, None], d_k, prev_d)

            if progress is not None:
                progress(loop_frac(k, n_frames), f"stereo_each_frame {k + 1}/{n_frames}")

        stopped_early = tf_L.stopped_early or loop_stopped_at is not None
        stopped_at = None
        stop_reason = ""
        if stopped_early:
            stopped_at = min(
                tf_L.n_tracked,
                n_frames if loop_stopped_at is None else loop_stopped_at,
            )
            stop_reason = tf_L.stop_reason or "Computation cancelled by user."
        return CorrespondenceSet(
            strategy=self.name,
            xL=xL,
            xR=xR,
            quality=quality,
            source=source,
            diagnostics=tuple(diag),
            stopped_early=stopped_early,
            stopped_at_frame=stopped_at,
            stop_reason=stop_reason,
        )
