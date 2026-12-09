"""Headless run orchestration (Phase 1 item 6): ``config.toml`` -> results.

Glue that assembles the compute modules into one batch pipeline —
calibration -> sequence -> matching (strategy) -> reconstruct — and serializes
the result to ``.npz`` + ``.mat`` (the parity-comparison payload). Kept separate
from :mod:`al_dic_3d.cli` so the whole pipeline is unit-testable without spawning
a subprocess.

Qt-free. Uses the public strategy registry (``get_strategy``), so it is workflow
glue, not one of the mode-/strategy-agnostic downstream compute modules.
"""

from __future__ import annotations

import glob
import math
import os
import re
from collections.abc import Callable, Sequence
from dataclasses import dataclass, field, replace
from pathlib import Path

import numpy as np
from numpy.typing import NDArray

# tomllib entered the stdlib in Python 3.11; on 3.10 the API-identical `tomli`
# backport (declared as a conditional dependency in pyproject) fills in.
# 1.0.0 shipped with a bare `import tomllib`, which broke every runner/CLI
# import on py3.10 despite requires-python >= 3.10 — caught by the first
# cross-platform CI run.
try:
    import tomllib
except ModuleNotFoundError:  # pragma: no cover - py3.10 path, exercised in CI
    import tomli as tomllib  # type: ignore[no-redef]

from al_dic_3d import memcheck
from al_dic_3d.calibration import load_calibration
from al_dic_3d.export.params import pack_node_mask
from al_dic_3d.matching import CorrespondenceConfig, apply_znssd_gate, get_strategy
from al_dic_3d.reconstruct import (
    Reconstruction3D,
    apply_reproj_gate,
    reconstruct_correspondence,
    remove_3d_outliers,
)
from al_dic_3d.run_mesh import (  # noqa: F401 - re-exported: runner is their public home
    build_reference_mesh,
)
from al_dic_3d.run_mesh import mesh_for_config as _build_reference_mesh
from al_dic_3d.run_output import (  # noqa: F401 - re-exported: runner is their public home
    ARCHIVE_SCHEMA,
    RESULT_FORMATS,
    _arrays,
    write_results,
)
from al_dic_3d.run_rigid import (
    config_fit_region,
    parse_config_section,
    region_nodes,
    remove_from_reconstruction,
    rigid_motion_meta,
)
from al_dic_3d.sequence import LazyFrameProvider, LazyMaskList, StereoSequence, load_gray
from al_dic_3d.strain3d import compute_surface_strain

ProgressFn = Callable[[float, str], None]

#: Widest epipolar band ``[matching].stereo_band_px`` accepts (px).
_MAX_BAND_PX = 1000.0


@dataclass(frozen=True)
class RunConfig:
    """Parsed + validated ``config.toml`` for a headless run.

    Image/mask specs are either a glob string (sorted) or an explicit list; the
    ROI is ``(xmin, xmax, ymin, ymax)`` in pixels. Matching-scale fields are
    forwarded to the strategy so a run can match a MATLAB baseline's parameters.

    ``roi_mask`` (``[roi].mask`` in TOML) is an arbitrary-shape ROI mask image
    drawn on the LEFT camera, frame 1. When set, its ``> 0`` bounding box
    OVERRIDES ``roi``, and — unless explicit ``left_masks`` are given, which
    take precedence — the mask is the left mask of every REFERENCE frame
    (frame 1; in incremental mode also each later reference, unchanged) and
    later frames are unmasked, so material may leave the frame-1 outline
    (:func:`al_dic_3d.matching.temporal.reference_frame_masks`).
    """

    calibration_file: Path
    calibration_format: str
    left: str | list[str]
    right: str | list[str]
    roi: tuple[int, int, int, int]
    output_dir: Path
    roi_mask: Path | None = None
    left_masks: str | list[str] | None = None
    right_masks: str | list[str] | None = None
    strategy: str = "track_both"
    reference_mode: str = "accumulative"
    # Q5 reference-update policy (incremental mode only): "every_frame"
    # (default) | "every_n" | "custom". Maps to the engine FrameSchedule via
    # al_dic_3d.matching.temporal.build_frame_schedule. ref_update_frames is a
    # 0-based reference-frame index list for "custom".
    ref_update_mode: str = "every_frame"
    ref_update_n: int = 2
    ref_update_frames: tuple[int, ...] | None = None
    winsize: int = 32
    winstepsize: int = 16
    winsize_min: int = 8
    stereo_search: int = 48
    use_global_step: bool = True
    admm_max_iter: int = 3
    fft_search: int = 20  # temporal FFT integer-search half-width (px)
    # Q8: auto-enlarge the FFT search region when the integer peak is clipped
    # at the region boundary (engine fft_auto_expand_search; default on).
    fft_auto_expand: bool = True
    # Initial guess (F2): "seed" | "fft" | "previous". "seed" template-matches
    # the seed_point patch for the stereo offset + first-pair motion; without a
    # seed_point it falls back to "fft" with a warning (never blocks). Engine
    # mapping: al_dic_3d.matching.seed module docstring. Headless default stays
    # "fft" (pre-F2 behavior); the GUI draft defaults to "seed".
    init_guess: str = "fft"
    seed_point: tuple[float, float] | None = None  # (x, y) on LEFT frame 1
    # Batch S — multi-seed Starting Points: the full list of LEFT frame-1 seed
    # pixels driving F-aware propagation. ``seed_point`` stays the back-compat
    # primary (= seed_points[0]); when only ``seed_point`` is set it acts as a
    # one-element list. TOML accepts either ``seed_point = [x, y]`` or
    # ``seed_points = [[x1,y1], [x2,y2], ...]``.
    seed_points: tuple[tuple[float, float], ...] = ()
    temporal_gate_znssd: float = 1.0  # honesty gate on cumulative tracks; <=0 off
    # Stereo-link acceptance (fix batch V, H4): reject converged-but-wrong L->R
    # links above this ZNSSD or further than this from their epipolar line (px).
    stereo_znssd_max: float = 0.6
    stereo_weak_znssd_max: float = 1.0
    stereo_epipolar_max_px: float = 2.0
    # Frame-1 stereo seed search: half-width (px) of the epipolar band scanned
    # along each point's line, ``stereo_search`` long; 0 = square window.
    stereo_band_px: float = 15.0
    # P3.6 opt-in: track both cameras concurrently (track_both strategy).
    # ~2x faster on the numba/numpy-heavy engine, doubles peak memory.
    # TOML: [matching].parallel_cameras. Results are identical either way.
    parallel_cameras: bool = False
    refine_inner: bool = False
    refine_outer: bool = False
    refinement_level: int = 1
    refinement_mask: Path | None = None
    disparity_offset: tuple[float, float] | None = None
    quality_gate: bool = False
    znssd_max: float = 0.5
    reproj_max_px: float = 2.0
    outlier_threshold: float = 3.0
    compute_strain: bool = False
    strain_size: int = 5
    strain_smooth_sigma: float = 0.0
    # Interpolate ROI nodes without a measured point before the strain fit
    # ([strain].fill_gaps; the GUI's Strain window has the same switch).
    strain_fill_gaps: bool = False
    # Rigid-body-motion removal after reconstruction (al_dic_3d.run_rigid):
    # "off" | "translation" | "rigid"; the optional region mask (left frame 1,
    # > 0 = fit here) limits the fit. TOML: [rigid_motion].mode / .region_mask.
    rigid_motion_mode: str = "off"
    rigid_motion_region: Path | None = None
    # Skip the fail-fast RAM pre-check (P1.4). TOML: [advanced].ignore_memory_check
    # (also accepted under [matching] for one-table configs).
    ignore_memory_check: bool = False
    output_prefix: str = "run"
    cam_left: str = "L"
    cam_right: str = "R"
    base_dir: Path = Path(".")  # config-file directory; image/mask specs resolve here


@dataclass(frozen=True)
class RunResult:
    """Everything one run produces: the correspondence, the 3D, and QC metadata."""

    strategy: str
    ref_coords: NDArray[np.float64]  # (n_pts, 2) frame-1 left mesh nodes
    correspondence: object  # CorrespondenceSet (avoid importing to stay light)
    reconstruction: Reconstruction3D
    strain: object | None = None  # StrainResult3D if computed, else None
    meta: dict = field(default_factory=dict)
    # RigidMotionState while rigid motion is removed: ``reconstruction`` is then
    # the corrected one and this keeps the measured one (al_dic_3d.run_rigid).
    rigid_motion: object | None = None


# --- config loading ----------------------------------------------------------


def _require(table: dict, section: str, key: str):
    if section not in table or key not in table[section]:
        raise ValueError(f"config missing [{section}].{key}")
    return table[section][key]


def load_config(path: str | Path) -> RunConfig:
    """Load and validate a ``config.toml`` into a :class:`RunConfig`.

    Relative ``calibration.file`` / ``output.dir`` paths resolve against the
    config file's own directory, so a config works regardless of the CWD.
    """
    path = Path(path)
    with path.open("rb") as fh:
        table = tomllib.load(fh)
    base = path.resolve().parent

    def _resolve(p: str) -> Path:
        pp = Path(p)
        return pp if pp.is_absolute() else base / pp

    roi_tbl = table.get("roi", {})
    roi_mask = _resolve(str(roi_tbl["mask"])) if "mask" in roi_tbl else None
    if roi_mask is None:
        for key in ("xmin", "xmax", "ymin", "ymax"):
            if key not in roi_tbl:
                raise ValueError(f"config missing [roi].{key}")
    # With [roi].mask the pixel bounds are optional — the mask's bounding box
    # overrides them in run_pipeline (any explicit values are placeholders).
    roi = (
        int(roi_tbl.get("xmin", 0)),
        int(roi_tbl.get("xmax", 0)),
        int(roi_tbl.get("ymin", 0)),
        int(roi_tbl.get("ymax", 0)),
    )

    match = table.get("matching", {})
    offset = match.get("disparity_offset")
    disparity_offset = (float(offset[0]), float(offset[1])) if offset is not None else None
    init_guess = str(match.get("init_guess", "fft"))
    from al_dic_3d.matching.seed import INIT_GUESS_MODES

    if init_guess not in INIT_GUESS_MODES:
        raise ValueError(
            f"[matching].init_guess must be one of {INIT_GUESS_MODES}, got {init_guess!r}"
        )
    seed = match.get("seed_point")
    seed_point = (float(seed[0]), float(seed[1])) if seed is not None else None
    seed_pts_raw = match.get("seed_points")
    if seed_pts_raw is not None:
        seed_points = tuple((float(p[0]), float(p[1])) for p in seed_pts_raw)
    elif seed_point is not None:
        seed_points = (seed_point,)
    else:
        seed_points = ()
    # Keep the primary seed in sync so single-seed consumers (and the readback)
    # always see seed_points[0] as seed_point.
    if seed_point is None and seed_points:
        seed_point = seed_points[0]
    band_px = float(match.get("stereo_band_px", 15.0))
    if not (math.isfinite(band_px) and 0.0 <= band_px <= _MAX_BAND_PX):
        raise ValueError(
            f"[matching].stereo_band_px must be between 0 and {_MAX_BAND_PX:.0f} px, "
            f"got {band_px!r}"
        )
    seq = table.get("sequence", {})
    out = table.get("output", {})
    qual = table.get("quality", {})
    strain = table.get("strain", {})
    advanced = table.get("advanced", {})
    rbm_mode, rbm_region = parse_config_section(table, _resolve)

    return RunConfig(
        calibration_file=_resolve(str(_require(table, "calibration", "file"))),
        calibration_format=str(_require(table, "calibration", "format")),
        left=_require(table, "sequence", "left"),
        right=_require(table, "sequence", "right"),
        roi=roi,
        roi_mask=roi_mask,
        output_dir=_resolve(str(out.get("dir", "results"))),
        left_masks=seq.get("left_mask"),
        right_masks=seq.get("right_mask"),
        strategy=str(match.get("strategy", "track_both")),
        reference_mode=str(match.get("reference_mode", "accumulative")),
        ref_update_mode=str(match.get("ref_update_mode", "every_frame")),
        ref_update_n=int(match.get("ref_update_n", 2)),
        ref_update_frames=(
            tuple(int(f) for f in match["ref_update_frames"])
            if match.get("ref_update_frames") is not None
            else None
        ),
        winsize=int(match.get("winsize", 32)),
        winstepsize=int(match.get("winstepsize", 16)),
        winsize_min=int(match.get("winsize_min", 8)),
        stereo_search=int(match.get("stereo_search", 48)),
        use_global_step=bool(match.get("use_global_step", True)),
        admm_max_iter=int(match.get("admm_max_iter", 3)),
        fft_search=int(match.get("fft_search", 20)),
        fft_auto_expand=bool(match.get("fft_auto_expand", True)),
        init_guess=init_guess,
        seed_point=seed_point,
        seed_points=seed_points,
        temporal_gate_znssd=float(match.get("temporal_gate_znssd", 1.0)),
        stereo_znssd_max=float(match.get("stereo_znssd_max", 0.6)),
        stereo_weak_znssd_max=float(match.get("stereo_weak_znssd_max", 1.0)),
        stereo_epipolar_max_px=float(match.get("stereo_epipolar_max_px", 2.0)),
        stereo_band_px=band_px,
        parallel_cameras=bool(match.get("parallel_cameras", False)),
        refine_inner=bool(match.get("refine_inner", False)),
        refine_outer=bool(match.get("refine_outer", False)),
        refinement_level=int(match.get("refinement_level", 1)),
        refinement_mask=(
            _resolve(str(match["refinement_mask"])) if "refinement_mask" in match else None
        ),
        disparity_offset=disparity_offset,
        quality_gate=bool(qual.get("enabled", False)),
        znssd_max=float(qual.get("znssd_max", 0.5)),
        reproj_max_px=float(qual.get("reproj_max_px", 2.0)),
        outlier_threshold=float(qual.get("outlier_threshold", 3.0)),
        compute_strain=bool(strain.get("enabled", False)),
        strain_size=int(strain.get("strain_size", 5)),
        strain_smooth_sigma=float(strain.get("smooth_sigma", 0.0)),
        strain_fill_gaps=bool(strain.get("fill_gaps", False)),
        rigid_motion_mode=rbm_mode,
        rigid_motion_region=rbm_region,
        ignore_memory_check=bool(
            advanced.get("ignore_memory_check", match.get("ignore_memory_check", False))
        ),
        output_prefix=str(out.get("prefix", "run")),
        cam_left=str(seq.get("cam_left", "L")),
        cam_right=str(seq.get("cam_right", "R")),
        base_dir=base,
    )


# --- image loading -----------------------------------------------------------


def _natural_key(name: str) -> list:
    """Natural-sort key: split into text/number chunks, compare numbers numerically.

    So ``frame_2`` sorts before ``frame_10`` — plain lexicographic ``sorted`` would
    scramble non-zero-padded frame sequences (``1, 10, 100, 11, ..., 2``) into the
    wrong temporal order, silently corrupting the cumulative displacement.
    """
    return [int(t) if t.isdigit() else t.lower() for t in re.findall(r"\d+|\D+", name)]


def _resolve_paths(spec: str | Sequence[str], base: Path) -> list[Path]:
    """Turn a glob string or explicit list into a naturally-sorted list of paths.

    The base directory is escaped before it is joined with the pattern (fix
    batch V): a config inside a folder such as ``test [1]`` used to find no
    images, because the brackets were read as a glob character class. An
    absolute pattern is used as written.
    """
    if isinstance(spec, str):
        pattern = os.path.join(glob.escape(str(base)), spec)
        matches = sorted(glob.glob(pattern), key=lambda p: _natural_key(Path(p).name))
        if not matches:
            raise FileNotFoundError(f"no files match {spec!r} under {base}")
        return [Path(m) for m in matches]
    paths = [Path(p) if Path(p).is_absolute() else base / p for p in spec]
    for p in paths:
        if not p.exists():
            raise FileNotFoundError(f"listed file does not exist: {p}")
    return paths


# Grayscale decode lives in sequence/lazy.py (shared with the lazy providers);
# kept under the old private name for the runner's single-image loads.
_load_gray = load_gray


def _open_stream(
    spec: str | Sequence[str] | None, base: Path
) -> tuple[LazyFrameProvider | None, list[str] | None]:
    """Resolve an image spec into a LAZY frame provider + file names (P1.2).

    Nothing is decoded here: frames stream from disk on demand behind a small
    LRU, so peak memory no longer scales with sequence length.
    """
    if spec is None:
        return None, None
    paths = _resolve_paths(spec, base)
    return LazyFrameProvider(paths), [p.name for p in paths]


def _check_calibration_size(rig, cam: str, shape: tuple[int, int]) -> None:
    """Refuse a calibration recorded for a different image resolution.

    Only files that record the image size (DICe ``IMAGE_HEIGHT_WIDTH``, the
    built-in calibrator's YAML ``imageSize<n>``) can be
    checked; a mismatch (binned / cropped images, the other rig's file) silently
    corrupts every triangulated point, so it is an error, not a warning.
    """
    intr = rig.cameras.get(cam) if hasattr(rig, "cameras") else None
    if intr is None or not intr.width or not intr.height:
        return
    h, w = int(shape[0]), int(shape[1])
    if (int(intr.width), int(intr.height)) != (w, h):
        raise ValueError(
            f"calibration for camera {cam} was made for {intr.width}x{intr.height} images, "
            f"but the {cam} images are {w}x{h}: use the calibration of this setup "
            "(binned or cropped images need their own calibration)"
        )


def _open_masks(spec: str | Sequence[str] | None, base: Path) -> LazyMaskList | None:
    """Resolve a mask spec into a lazily-decoded per-frame mask sequence."""
    if spec is None:
        return None
    return LazyMaskList(_resolve_paths(spec, base))


# --- pipeline ----------------------------------------------------------------


def _load_roi_mask(path: Path, img_shape: tuple[int, int]) -> NDArray[np.bool_]:
    """Load ``cfg.roi_mask`` as a boolean array; validate shape and non-emptiness."""
    mask = _load_gray(path) > 0
    if mask.shape != img_shape:
        raise ValueError(
            f"roi_mask shape {mask.shape} does not match the left images {img_shape}: {path}"
        )
    if not mask.any():
        raise ValueError(f"roi_mask is empty (no pixels > 0): {path}")
    return mask


def _mask_bbox(mask: NDArray[np.bool_]) -> tuple[int, int, int, int]:
    """``(xmin, xmax, ymin, ymax)`` bounding box of the True pixels."""
    ys, xs = np.nonzero(mask)
    return int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max())


#: Ray-mismatch (reprojection) ceiling applied to EVERY run, quality gate or
#: not: beyond it the left and right rays of a position miss each other and the
#: "point" is a failed triangulation (hydrogel run: 1-243 px, 2-110 mm off;
#: genuine positions there p99.9 0.7 px). The optional quality gate adds the
#: stricter ``reproj_max_px``.
GROSS_REPROJ_PX = 5.0


def run_pipeline(
    cfg: RunConfig,
    progress: ProgressFn | None = None,
    stop: Callable[[], bool] | None = None,
    *,
    complete_partial: bool = False,
) -> RunResult:
    """Execute the full headless correspondence + reconstruction pipeline.

    ``stop`` is a cooperative-cancel poll. When it trips mid-run the frames
    tracked so far are KEPT (engine 0.7 partial-results semantics): the run
    returns a :class:`RunResult` whose meta records ``stopped_early`` /
    ``stopped_at_frame`` / ``stop_reason`` and whose later frames are all-NaN.
    Only when nothing beyond the reference frame survived does the run raise
    ``RuntimeError("cancelled")``.
    """
    seq_base = cfg.base_dir  # image/mask specs resolve against the config-file dir

    rig = load_calibration(cfg.calibration_file, cfg.calibration_format)

    # LAZY streams (P1.2): only frame 0 is decoded up front (for the image
    # shape); everything else streams from disk behind bounded LRUs.
    provider_left, left_names = _open_stream(cfg.left, seq_base)
    provider_right, right_names = _open_stream(cfg.right, seq_base)
    left_masks = _open_masks(cfg.left_masks, seq_base)
    right_masks = _open_masks(cfg.right_masks, seq_base)
    img_h, img_w = provider_left.shape
    n_frames = len(provider_left)
    _check_calibration_size(rig, cfg.cam_left, (img_h, img_w))
    _check_calibration_size(rig, cfg.cam_right, provider_right.shape)
    fit_region = config_fit_region(cfg, seq_base, (img_h, img_w))  # read before the long run

    # Q5: an explicit reference-update schedule (incremental every_n / custom);
    # None keeps the engine's reference_mode-derived default. Both cameras
    # track the full sequence, so one schedule serves L and R alike.
    from al_dic_3d.matching.temporal import build_frame_schedule, reference_frame_masks

    schedule = build_frame_schedule(
        cfg.reference_mode,
        n_frames,
        ref_update_mode=cfg.ref_update_mode,
        ref_update_n=cfg.ref_update_n,
        ref_update_frames=cfg.ref_update_frames,
    )
    strategy_cls = get_strategy(cfg.strategy)
    # The reference frames the strategy really tracks from: ref_direct tracks
    # every frame against frame 1 whatever the configured mode.
    forced_mode = getattr(strategy_cls, "forced_reference_mode", None)
    mask_mode, mask_schedule = (
        (forced_mode, None) if forced_mode else (cfg.reference_mode, schedule)
    )

    if cfg.roi_mask is not None:
        # Arbitrary-shape ROI (toolbox-drawn): its bounding box overrides the
        # rectangular roi, and — unless explicit per-frame left masks were
        # given, which take precedence — the mask is the left mask of the
        # reference frames only (shared arrays, no per-frame copies). A copy
        # on every frame killed the nodes that left the frame-1 outline
        # (GitHub issue #1).
        path = cfg.roi_mask if cfg.roi_mask.is_absolute() else seq_base / cfg.roi_mask
        roi_mask = _load_roi_mask(path, (img_h, img_w))
        cfg = replace(cfg, roi=_mask_bbox(roi_mask))
        if left_masks is None:
            left_masks = reference_frame_masks(
                roi_mask.astype(np.float64), n_frames, mask_mode, mask_schedule
            )

    masks: dict = {}
    if left_masks is not None:
        masks[cfg.cam_left] = left_masks
    if right_masks is not None:
        masks[cfg.cam_right] = right_masks
    names: dict = {}
    if left_names is not None:
        names[cfg.cam_left] = left_names
    if right_names is not None:
        names[cfg.cam_right] = right_names

    seq = StereoSequence(
        providers={
            cfg.cam_left: provider_left,
            cfg.cam_right: provider_right,
        },
        masks=masks,
        names=names,
    )
    if progress is not None:
        progress(0.0, "Setup: checking the sequence and building the reference mesh")
    seq.validate()
    # Per-frame masks can move with the specimen: an incremental run gets a
    # grid covering every reference mask (by whole steps; frame-1 nodes stay).
    from al_dic_3d.matching.mesh_cover import reference_cover_roi, reference_frames

    mesh_roi = reference_cover_roi(
        cfg.roi,
        left_masks if cfg.left_masks is not None else None,
        reference_frames(mask_mode, n_frames, mask_schedule),
        step=cfg.winstepsize,
        winsize=cfg.winsize,
        img_shape=(img_h, img_w),
    )
    mesh_L = _build_reference_mesh(
        replace(cfg, roi=mesh_roi), img_h, img_w, masks.get(cfg.cam_left)
    )

    # Fail-fast RAM pre-check (P1.4) BEFORE any stack touches memory: project
    # the run's peak from the sequence geometry and refuse runs that would
    # swap/OOM. [advanced].ignore_memory_check = true overrides. It runs after
    # the (cheap) reference mesh so a refined mesh is sized by its real node
    # count, not by the regular-grid estimate (fix batch V).
    if not cfg.ignore_memory_check:
        memcheck.check_run_memory(
            n_frames,
            img_h,
            img_w,
            n_cameras=2,
            lazy=True,
            n_pts=int(np.asarray(mesh_L.coordinates_fem).shape[0]),
            parallel=cfg.parallel_cameras,  # P3.6: both engine transients live
            incremental=cfg.reference_mode == "incremental",
        )

    # Batch C item 1/5: cut the external frame-1 mesh at any thin crack barrier
    # (mark_bridging) so FEM/global-step elements do not bridge the crack.
    # crack_aware gates crack-aware strain + rendering; crack-free = byte-identical.
    from al_dic_3d.matching.crack_mesh import cut_mesh_at_barriers, mask_cuts_mesh

    left_seq = masks.get(cfg.cam_left)
    left_mask0 = (
        np.ascontiguousarray(np.asarray(left_seq[0], dtype=np.float64))
        if left_seq is not None
        else None
    )
    crack_aware = mask_cuts_mesh(mesh_L, left_mask0)
    if crack_aware:
        mesh_L = cut_mesh_at_barriers(mesh_L, left_mask0)
    if fit_region is not None:  # a region too small for the fit fails now, not after tracking
        region_nodes(np.asarray(mesh_L.coordinates_fem), fit_region, cfg.rigid_motion_mode)

    kwargs = dict(
        winsize=cfg.winsize,
        winstepsize=cfg.winstepsize,
        winsize_min=cfg.winsize_min,
        stereo_search=cfg.stereo_search,
        use_global_step=cfg.use_global_step,
        admm_max_iter=cfg.admm_max_iter,
        fft_search=cfg.fft_search,
        fft_auto_expand=cfg.fft_auto_expand,
        temporal_gate_znssd=cfg.temporal_gate_znssd,
        parallel_cameras=cfg.parallel_cameras,
    )
    # Forward only the kwargs this strategy's constructor accepts (P3.6:
    # parallel_cameras exists on track_both only). No TypeError fallback: the
    # old ``except TypeError: strategy_cls()`` silently dropped EVERY user
    # parameter on any constructor error (fix batch V).
    import inspect

    accepted = inspect.signature(strategy_cls.__init__).parameters
    strategy = strategy_cls(**{k: v for k, v in kwargs.items() if k in accepted})

    corr_cfg = CorrespondenceConfig(
        strategy=cfg.strategy,
        reference_mode=cfg.reference_mode,
        schedule_L=schedule,
        schedule_R=schedule,
        disparity_offset=cfg.disparity_offset,
        init_guess=cfg.init_guess,  # type: ignore[arg-type]
        seed_point=cfg.seed_point,
        seed_points=tuple(getattr(cfg, "seed_points", ()) or ()),
        stereo_znssd_max=float(cfg.stereo_znssd_max),
        stereo_weak_znssd_max=float(cfg.stereo_weak_znssd_max),
        stereo_epipolar_max_px=float(cfg.stereo_epipolar_max_px),
        stereo_band_px=float(cfg.stereo_band_px),
        complete_partial_prefix=bool(complete_partial),
    )
    cs = strategy.compute(seq, rig, mesh_L, corr_cfg, progress=progress, stop=stop)
    # R2 (engine 0.7 partial-results): a cooperative cancel mid-run RETURNS a
    # partial CorrespondenceSet (frames [0, stopped_at_frame) kept, the rest
    # NaN). Keep it when at least one DEFORMED frame survived in both cameras;
    # with nothing beyond the reference there is nothing worth keeping and the
    # run cancels outright (the pre-0.7 contract). A complete set that merely
    # RACED the stop (stopped_early False) is likewise kept, never discarded.
    stopped_early = bool(getattr(cs, "stopped_early", False))
    stopped_at = getattr(cs, "stopped_at_frame", None)
    stop_reason = str(getattr(cs, "stop_reason", "") or "")
    if stopped_early and (stopped_at is None or stopped_at <= 1):
        raise RuntimeError("cancelled")
    # Per-frame epipolar check, any strategy: the frame-1 stereo check cannot see
    # a later left/right frame offset (a missing image), which is otherwise silent.
    from al_dic_3d.matching.diagnostics import epipolar_rows

    epi = epipolar_rows(rig, cs.xL, cs.xR, cfg.cam_left, cfg.cam_right)
    cs = replace(cs, diagnostics=(*cs.diagnostics, *epi))
    ref_coords = np.asarray(mesh_L.coordinates_fem, dtype=np.float64)

    def _n_valid_positions(points) -> int:
        return int(np.isfinite(points).all(axis=2).sum())

    def _n_valid_pairs(c) -> int:
        return int((np.isfinite(c.xL).all(axis=2) & np.isfinite(c.xR).all(axis=2)).sum())

    # Optional robustness gates: ZNSSD on the correspondence (pre-reconstruction),
    # then reprojection + 3D-outlier on the reconstruction (post). Every gate's
    # demotion COUNT is recorded (F3.1) — a gate must never eat points silently.
    gates: dict[str, int] = {}
    if cfg.quality_gate:
        n0 = _n_valid_pairs(cs)
        cs = apply_znssd_gate(cs, cfg.znssd_max)
        gates["znssd_demoted"] = n0 - _n_valid_pairs(cs)
    rec = reconstruct_correspondence(cs, rig, cam_left=cfg.cam_left, cam_right=cfg.cam_right)
    cams = [rig.cameras[cfg.cam_left], rig.cameras[cfg.cam_right]]
    focals = [f for c in cams for f in (c.fx, c.fy)]
    px_to_norm = 1.0 / float(np.mean(focals))
    # Always on: a position whose left and right rays miss each other by more
    # than GROSS_REPROJ_PX is a failed triangulation, not a measurement.
    n0 = _n_valid_positions(rec.points)
    rec = apply_reproj_gate(rec, GROSS_REPROJ_PX * px_to_norm)
    if cfg.quality_gate:
        rec = apply_reproj_gate(rec, cfg.reproj_max_px * px_to_norm)
    n1 = _n_valid_positions(rec.points)
    gates["reproj_demoted"] = n0 - n1
    if cfg.quality_gate:
        rec = remove_3d_outliers(rec, ref_coords, threshold=cfg.outlier_threshold)
        gates["outliers_removed"] = n1 - _n_valid_positions(rec.points)
    # Rigid-motion removal (before strain, so slopes and non-GL strain see it);
    # the run summary below keeps describing the measured reconstruction.
    raw_rec = rec
    rec, rigid_motion = remove_from_reconstruction(
        rec, ref_coords, cfg.rigid_motion_mode, fit_region
    )

    # Nodes that CAN be valid: the mesh spans the ROI's bounding box, so a
    # shaped ROI leaves out-of-mask nodes that are NaN by construction.
    n_in_roi = int(cs.n_pts)
    roi_nodes = np.ones(int(cs.n_pts), dtype=bool)
    if left_mask0 is not None:
        rc = np.asarray(mesh_L.coordinates_fem, dtype=np.float64).reshape(-1, 2)
        xi = np.clip(np.round(rc[:, 0]).astype(np.int64), 0, left_mask0.shape[1] - 1)
        yi = np.clip(np.round(rc[:, 1]).astype(np.int64), 0, left_mask0.shape[0] - 1)
        inside = left_mask0[yi, xi] > 0.5
        if inside.any():
            roi_nodes = inside
            n_in_roi = int(inside.sum())
    strain = None
    if cfg.compute_strain and not stopped_early:
        # Skipped on a partial run: the stop is already tripped and the strain
        # loop's own cooperative cancel would abort at frame 0 anyway.
        try:
            strain = compute_surface_strain(
                rec,
                ref_coords,
                strain_size=cfg.strain_size,
                winstepsize=cfg.winstepsize,
                smooth_sigma=cfg.strain_smooth_sigma,
                # Batch C items 2/3: crack-aware neighbour exclusion + crack-trim,
                # only once a thin barrier was detected (else byte-identical).
                roi_mask=left_mask0 if crack_aware else None,
                edge_trim_alpha=0.7 if crack_aware else 0.0,
                progress_cb=progress,  # P3.5: per-frame ticks + cooperative cancel
                stop_event=stop,
                fill_nodes=roi_nodes if cfg.strain_fill_gaps else None,
            )
        except RuntimeError as exc:
            if "cancelled" not in str(exc):
                raise
            # A cancel DURING strain must not discard the finished displacement
            # / 3D results (R2 partial-keeping): drop strain, note the reason.
            strain = None
            stop_reason = stop_reason or (
                "Cancelled during strain computation — displacement results are complete."
            )

    # F3.1: the post-run failure accounting — per-stage rows from the strategy
    # plus a summary over the FINAL reconstructed points. JSON-serializable so
    # it survives the session file and the parameters export.
    from al_dic_3d.matching.diagnostics import summarize_run

    summary = summarize_run(cs, raw_rec.points, n_eligible=n_in_roi)

    tracked = int((raw_rec.source != 3).sum())  # 3 == INVALID
    meta = {
        "strategy": cfg.strategy,
        "n_frames": cs.n_frames,
        "n_pts": cs.n_pts,
        "n_tracked_positions": tracked,
        "quality_gate": cfg.quality_gate,
        "compute_strain": cfg.compute_strain,
        # Batch C: ROI carried a thin crack barrier -> mesh cut + crack-aware
        # strain/rendering (item 5 GUI indicator reads this).
        "crack_aware": bool(crack_aware),
        "image_size": (img_h, img_w),
        # Left-camera focal length (px): a reference point at depth Z (mm) spans
        # Z / left_focal_px mm per pixel (exports' mm_per_px).
        "left_focal_px": float(
            np.mean([rig.cameras[cfg.cam_left].fx, rig.cameras[cfg.cam_left].fy])
        ),
        "base_dir": str(seq_base),
        # Fix batch V: what was actually run. Exports / display read these, not
        # the project draft (which the user may have edited since).
        "n_pts_in_roi": n_in_roi,
        # Everything needed to repeat the run (hydrogel post-processing): the
        # image lists, the in-ROI nodes (packed bits) and, in run_params, the
        # starting points, disparity offset and ROI mask file.
        "left_images": [str(p) for p in left_names],
        "right_images": [str(p) for p in right_names],
        "roi_nodes": pack_node_mask(roi_nodes),
        "run_params": {
            "strategy": cfg.strategy,
            "reference_mode": cfg.reference_mode,
            "ref_update_mode": cfg.ref_update_mode,
            "ref_update_n": int(cfg.ref_update_n),
            # User-given per-frame left masks (a drawn ROI alone is not).
            "per_frame_masks": cfg.left_masks is not None,
            "winsize": int(cfg.winsize),
            "winstepsize": int(cfg.winstepsize),
            "winsize_min": int(cfg.winsize_min),
            "stereo_search": int(cfg.stereo_search),
            "fft_search": int(cfg.fft_search),
            "init_guess": cfg.init_guess,
            "use_global_step": bool(cfg.use_global_step),
            "admm_max_iter": int(cfg.admm_max_iter),
            "temporal_gate_znssd": float(cfg.temporal_gate_znssd),
            "stereo_znssd_max": float(cfg.stereo_znssd_max),
            "stereo_weak_znssd_max": float(cfg.stereo_weak_znssd_max),
            "stereo_epipolar_max_px": float(cfg.stereo_epipolar_max_px),
            "stereo_band_px": float(cfg.stereo_band_px),
            "roi": [int(v) for v in cfg.roi],
            "roi_mask_file": None if cfg.roi_mask is None else str(cfg.roi_mask),
            "seed_points": [
                [float(x), float(y)]
                for x, y in (cfg.seed_points or ((cfg.seed_point,) if cfg.seed_point else ()))
            ],
            "disparity_offset": (
                None if cfg.disparity_offset is None else [float(v) for v in cfg.disparity_offset]
            ),
            "fft_auto_expand": bool(cfg.fft_auto_expand),
            "rigid_motion_mode": cfg.rigid_motion_mode,
        },
        "diagnostics": [dict(r) for r in cs.diagnostics],
        "summary": summary.to_meta(),
        "gates": gates,
        # R2 partial-run bookkeeping (engine 0.7): frames [0, stopped_at_frame)
        # are kept, later frames are NaN. stop_reason is also set (with
        # stopped_early False) when only the strain pass was cancelled.
        "stopped_early": stopped_early,
        "stopped_at_frame": None if stopped_at is None else int(stopped_at),
        "stop_reason": stop_reason,
    }
    if rigid_motion is not None:
        meta["rigid_motion"] = rigid_motion_meta(rigid_motion)
    return RunResult(
        strategy=cfg.strategy,
        ref_coords=ref_coords,
        correspondence=cs,
        reconstruction=rec,
        strain=strain,
        meta=meta,
        rigid_motion=rigid_motion,
    )


# --- output ------------------------------------------------------------------
# Writing the results lives in al_dic_3d.run_output (the 800-line cap); these
# names are re-exported above for the CLI, the tools and the README.
