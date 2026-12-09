"""Qt-free run diagnostics — every silent failure path becomes countable (F3.1).

The matching layer kills points quietly by design (``NaN`` = invalid): the
temporal honesty gate invalidates decorrelated nodes, the frame-1 stereo match
rejects NCC/IC-GN failures, per-frame cross/stereo matches drop non-converged
points, and the optional quality gates demote more. Each of those is the RIGHT
behavior for the data — but the user must be able to SEE it happened. This
module defines the plain, JSON-serializable diagnostics rows the strategies
attach to ``CorrespondenceSet.diagnostics``, and the post-run summary that the
CLI prints and the GUI writes into its log console.

Row schema (``dict``, plain types only, safe for ``json.dumps`` and the
parameters export)::

    {"frame": int, "cam": str, "n_pts": int, "n_valid": int,
     "n_gated": int, "note": str}

``cam`` is ``"L"`` / ``"R"`` for temporal tracks, ``"stereo"`` for cross-camera
stereo matches, ``"cross"`` for S3's direct L1->Rk matches. A temporal row also
carries ``"search_px": int`` on frames where the engine widened its FFT
initial-guess search (the widest search it moved to).
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import TYPE_CHECKING

import numpy as np

if TYPE_CHECKING:
    from numpy.typing import NDArray

    from al_dic_3d.matching.contracts import CorrespondenceSet, DisparityField
    from al_dic_3d.matching.temporal import TemporalField

#: Frames whose final correspondence validity falls below this fraction are
#: reported as warnings by the run summary (CLI + GUI log).
LOW_VALIDITY_FRAC = 0.7

#: A camera whose FFT search the engine widened on at least this many frames gets
#: a log line: once (frame 1, a large first motion) is normal; on most reference
#: switches it means the reference region no longer fits the specimen.
WIDENING_MIN_FRAMES = 3

#: The reason string attached to honesty-gate kills (kept in one place so the
#: GUI/CLI wording matches the row payload).
# The step's reference frame: frame 1 for accumulative tracks, the frame each
# incremental step was tracked from otherwise (gate.gate_stepwise).
GATE_NOTE = "validity gate: correlation with the reference frame failed"


# Frames on which the 2D engine solved no node (fix batch V): the frame is
# invalidated, the rest of the track is kept.
ZERO_FILL_NOTE = "engine solved no node on this frame (frame invalidated)"


def frame_row(
    frame: int, cam: str, n_pts: int, n_valid: int, n_gated: int = 0, note: str = ""
) -> dict:
    """One JSON-serializable diagnostics row (plain Python types only)."""
    return {
        "frame": int(frame),
        "cam": str(cam),
        "n_pts": int(n_pts),
        "n_valid": int(n_valid),
        "n_gated": int(n_gated),
        "note": str(note),
    }


def temporal_rows(cam: str, tf: TemporalField) -> list[dict]:
    """Per-frame rows for one camera's temporal track (validity + gate kills)."""
    n_pts = int(tf.valid.shape[1])
    rows: list[dict] = []
    zero_filled = set(getattr(tf, "zero_filled", ()) or ())
    for k in range(tf.n_frames):
        n_gated = 0 if tf.n_gated is None else int(tf.n_gated[k])
        if k in zero_filled:
            note = ZERO_FILL_NOTE
        else:
            note = GATE_NOTE if n_gated else ""
        row = frame_row(k, cam, n_pts, int(tf.valid[k].sum()), n_gated=n_gated, note=note)
        search = int((getattr(tf, "fft_widened", None) or {}).get(k, 0))
        rows.append({**row, "search_px": search} if search else row)
    # The engine's tracking warnings ride on the row of the frame they name.
    for w in getattr(tf, "engine_warnings", ()) or ():
        k = min(max(int(w.get("frame", 0)), 0), len(rows) - 1) if rows else -1
        if k >= 0:
            rows[k] = {**rows[k], "engine_warnings": [*rows[k].get("engine_warnings", []), dict(w)]}
    return rows


def stereo_rows(
    disp: DisparityField,
    note: str = "frame-1 stereo match",
    rejected: tuple[int, int] = (0, 0),
    epipolar_median_px: float | None = None,
    rescued: int = 0,
) -> list[dict]:
    """The cross-camera stereo match row (NCC seed + IC-GN reject count).

    ``rescued`` weak links (above the ZNSSD ceiling, kept because their 3D point
    lies on the surface of the strong links) are named in the note and ride as
    ``n_weak_rescued``.

    ``rejected`` = ``(n_znssd, n_epipolar)`` links the acceptance check removed
    after IC-GN converged (fix batch V); they count as the row's ``n_gated``, are
    named in the note, and ride as ``n_znssd`` / ``n_epipolar`` so the summary
    can say why the links were dropped. ``epipolar_median_px`` is the median
    distance of the links from their epipolar lines (``stats`` of
    :func:`al_dic_3d.matching.stereo.accept_links`): a calibration that does not
    match the images shows there. A clean row keeps the plain schema.
    """
    n = int(disp.valid.shape[0])
    n_z, n_e = int(rejected[0]), int(rejected[1])
    if n_z or n_e:
        note = f"{note}; rejected {n_z} (ZNSSD) + {n_e} (epipolar)"
    if rescued:
        note = f"{note}; kept {int(rescued)} weaker links on the surface"
    n_valid = int(disp.valid.sum())
    row = frame_row(disp.frame_idx, "stereo", n, n_valid, n_gated=n_z + n_e, note=note)
    if n_z or n_e:
        row = {**row, "n_znssd": n_z, "n_epipolar": n_e}
    if epipolar_median_px is not None:
        row = {**row, "epipolar_median_px": round(float(epipolar_median_px), 3)}
    if rescued:
        row = {**row, "n_weak_rescued": int(rescued)}
    return [row]


#: A stereo check that removes at least this share of the frame-1 links gets
#: advice in the run log (a few rejected links are the check doing its job).
STEREO_ADVICE_FRAC = 0.2

#: A frame-1 median epipolar residual above this (px) gets a "recalibrate"
#: warning even when the stereo check rejects few links. The healthy real runs
#: we have measured all sit at or below 0.25 px: 0.024-0.133 on four real rigs
#: from stereo-DIC challenge datasets, 0.077-0.087 on the quickstart D
#: specimen, and 0.22-0.25 on the GitHub issue #1 rig (rough surface, 29 deg
#: stereo angle). A right camera rotated 1.5 deg
#: after calibration gave 0.8 px with only 5 % of the links rejected, while
#: |D| was 8.6 % off; the 2 px rejection limit never saw it. 0.5 px is about
#: twice the worst healthy run (4-20x the others) and still below that bumped
#: camera.
EPIPOLAR_DRIFT_PX = 0.5


#: Per-frame epipolar check: a frame whose stereo pairs lie this much (px,
#: median) further from their epipolar lines than frame 1's is reported. The
#: frame-1 stereo check sees frame 1 only; a right image missing from the
#: sequence (the rest renumbered) put every later pair out of step, and the run
#: reported 100 % valid with a 1.0 mm 3D error instead of 0.05 mm. The medians
#: of those frames rose from 0.023-0.026 px to 0.31-0.38 px (0.35 mm/frame
#: motion) or 2.1-2.3 px (larger motion); the tracked frames of the healthy
#: synthetic runs sit 0.02-0.03 px above frame 1. Real data stay well below:
#: the quickstart D specimen at most +0.003 px, and a notched specimen loaded
#: to failure (136 frames, accumulative) 0.042 px at frame 1 and at most
#: 0.116 px on any frame (+0.074).
EPIPOLAR_JUMP_PX = 0.2

#: Pairs sampled per frame for that median (an even stride over the valid
#: pairs): the check costs about a millisecond per frame at any mesh size.
EPIPOLAR_SAMPLE_PTS = 4000

#: A frame with fewer valid pairs than this gets no median.
EPIPOLAR_MIN_PTS = 20

#: ``cam`` of the per-frame epipolar rows.
EPIPOLAR_ROW_CAM = "epipolar"


def epipolar_rows(
    rig,
    xL: NDArray[np.float64],
    xR: NDArray[np.float64],
    cam_left: str = "L",
    cam_right: str = "R",
    max_pts: int = EPIPOLAR_SAMPLE_PTS,
) -> list[dict]:
    """One row per frame with the median epipolar residual of its stereo pairs.

    ``xL`` / ``xR`` are a correspondence's ``(n_frames, n_pts, 2)`` positions;
    the residual is :func:`al_dic_3d.matching.stereo.epipolar_distance_px` over
    at most ``max_pts`` valid pairs per frame. A row carries
    ``epipolar_median_px`` only when the frame has :data:`EPIPOLAR_MIN_PTS`
    valid pairs. Strategy-agnostic: it reads only the final pairs.
    """
    from al_dic_3d.matching.stereo import epipolar_distance_px

    xl = np.asarray(xL, dtype=np.float64)
    xr = np.asarray(xR, dtype=np.float64)
    n_frames, n_pts = xl.shape[:2]
    rows: list[dict] = []
    for k in range(n_frames):
        idx = np.flatnonzero(np.isfinite(xl[k]).all(axis=1) & np.isfinite(xr[k]).all(axis=1))
        row = frame_row(k, EPIPOLAR_ROW_CAM, n_pts, int(idx.size), note="per-frame epipolar check")
        if idx.size > max_pts:
            idx = idx[np.linspace(0, idx.size - 1, max_pts).astype(np.int64)]
        if idx.size >= EPIPOLAR_MIN_PTS:
            d = epipolar_distance_px(rig, xl[k, idx], xr[k, idx], cam_left, cam_right)
            if np.isfinite(d).any():
                row = {**row, "epipolar_median_px": round(float(np.nanmedian(d)), 4)}
        rows.append(row)
    return rows


def frame_sync_frames(summary: RunSummary) -> tuple[int, ...]:
    """Frames (0-based, after frame 0) whose pairs left their epipolar lines.

    A frame is listed when its median residual exceeds frame 0's by more than
    :data:`EPIPOLAR_JUMP_PX`. Measuring against frame 0 keeps a calibration
    that is off from the start (left and right swapped, a camera moved before
    the test) on the frame-1 advice alone. Empty when frame 0 has no median
    (a result saved before the check, or no valid frame-0 pair).
    """
    med = summary.epipolar_by_frame
    if len(med) < 2 or med[0] is None:
        return ()
    limit = float(med[0]) + EPIPOLAR_JUMP_PX
    return tuple(k for k in range(1, len(med)) if med[k] is not None and med[k] > limit)


def no_stereo_links_cause(rejected: tuple[int, int] = (0, 0)) -> str:
    """``"calibration"`` when the epipolar check removed the most links, else ``"no_match"``."""
    n_z, n_e = int(rejected[0]), int(rejected[1])
    return "calibration" if n_e and n_e >= n_z else "no_match"


def no_stereo_links_message(
    n_pts: int,
    search_radius: int,
    offset,
    rejected: tuple[int, int] = (0, 0),
    epipolar_median_px: float | None = None,
) -> str:
    """The error for a frame-1 stereo match that kept no link, naming the cause.

    * Most links off their epipolar line: the calibration does not match the
      images (GitHub issue #1).
    * Otherwise nothing correlated between the two views. The new-user audit
      (2026-11-25) produced this with left and right swapped, a calibration
      from other (binned) images and a textureless ROI; the message used to
      advise raising ``stereo_znssd_max``, and following it gave a 0 %-valid
      "analysis complete". The likely causes now lead, in that order; the
      threshold advice is kept for runs where SOME links pass
      (:func:`stereo_check_advice`).

    ``search_radius`` and ``offset`` are accepted for the call sites' sake;
    the search settings are not the cause a user can act on here.
    """
    del search_radius, offset
    head = (
        f"no point of the first frame could be matched between the left and right "
        f"images (0 of {n_pts} points"
    )
    n_z, n_e = int(rejected[0]), int(rejected[1])
    if no_stereo_links_cause(rejected) == "calibration":
        median = "" if epipolar_median_px is None else f", median {epipolar_median_px:.1f} px"
        return (
            f"{head}): the stereo check rejected {n_e} links for their distance from "
            f"the epipolar line{median}. The calibration probably does not match these "
            f"images (a camera moved, a wrong file, or left and right swapped); check "
            f"or redo the calibration."
        )
    weak = f"; {n_z} were rejected for weak left-right correlation" if n_z else ""
    return (
        f"{head}{weak}). Likely causes, most likely first: (1) left and right are "
        f"swapped: give the left camera's images as [sequence] left; (2) the calibration "
        f"does not belong to these images (another rig or session, or binned or cropped "
        f"images); (3) the region of interest has no speckle texture. Otherwise check "
        f"the seed point / disparity_offset and that both cameras see the region."
    )


class NoStereoLinksError(RuntimeError):
    """The frame-1 stereo match kept no link (a :class:`RuntimeError`, as before).

    Carries the numbers so the GUI can word (and translate) the same advice:
    ``cause`` is :func:`no_stereo_links_cause`, ``rejected`` the
    ``(n_znssd, n_epipolar)`` split, ``epipolar_median_px`` the median residual.
    """

    def __init__(
        self,
        n_pts: int,
        search_radius: int,
        offset,
        rejected: tuple[int, int] = (0, 0),
        epipolar_median_px: float | None = None,
    ) -> None:
        super().__init__(
            no_stereo_links_message(
                n_pts, search_radius, offset, rejected, epipolar_median_px=epipolar_median_px
            )
        )
        self.n_pts = int(n_pts)
        self.rejected = (int(rejected[0]), int(rejected[1]))
        self.epipolar_median_px = epipolar_median_px
        self.cause = no_stereo_links_cause(rejected)


# --- post-run summary ---------------------------------------------------------


@dataclass(frozen=True)
class RunSummary:
    """Numeric post-run summary — formatting (tr()/print) is the caller's job."""

    n_frames: int
    n_pts: int
    valid_frac: tuple[float, ...]  # final per-frame correspondence validity
    median_valid_frac: float
    low_frames: tuple[int, ...]  # frames below LOW_VALIDITY_FRAC
    all_empty: bool  # EVERY frame ended 0% valid
    stereo_n_pts: int | None  # frame-1 stereo match candidates (None: no row)
    stereo_n_valid: int | None
    gated_by_cam: dict[str, int]  # cam -> total node-frames killed by the gate
    # cam -> frames on which the engine widened its FFT search; widest search (px)
    fft_widened_by_cam: dict[str, int] = field(default_factory=dict)
    fft_max_search_px: int = 0
    # Stereo check: links removed for weak left-right correlation / epipolar
    # distance (all stereo rows), the frame-1 split, and the frame-1 median
    # epipolar residual.
    stereo_rejected_znssd: int = 0
    stereo_rejected_epipolar: int = 0
    stereo_epipolar_median_px: float | None = None
    stereo_frame1_rejected: tuple[int, int] = (0, 0)
    # Per-frame median epipolar residual of the final pairs (px; None: no
    # median for that frame, empty: a result saved before the check).
    epipolar_by_frame: tuple[float | None, ...] = ()
    # The 2D engine's tracking warnings (engine_log.tracking_warnings), each
    # with its camera under "cam".
    engine_warnings: tuple[dict, ...] = ()

    def to_meta(self) -> dict:
        """Plain JSON-serializable dict for ``RunResult.meta['summary']``."""
        return {
            "n_frames": int(self.n_frames),
            "n_pts": int(self.n_pts),
            "valid_frac": [round(float(f), 6) for f in self.valid_frac],
            "median_valid_frac": round(float(self.median_valid_frac), 6),
            "low_frames": [int(k) for k in self.low_frames],
            "all_empty": bool(self.all_empty),
            "stereo_n_pts": None if self.stereo_n_pts is None else int(self.stereo_n_pts),
            "stereo_n_valid": None if self.stereo_n_valid is None else int(self.stereo_n_valid),
            "gated_by_cam": {str(c): int(n) for c, n in self.gated_by_cam.items()},
            "fft_widened_by_cam": {str(c): int(n) for c, n in self.fft_widened_by_cam.items()},
            "fft_max_search_px": int(self.fft_max_search_px),
            "stereo_rejected_znssd": int(self.stereo_rejected_znssd),
            "stereo_rejected_epipolar": int(self.stereo_rejected_epipolar),
            "stereo_epipolar_median_px": (
                None
                if self.stereo_epipolar_median_px is None
                else round(float(self.stereo_epipolar_median_px), 3)
            ),
            "stereo_frame1_rejected": [int(n) for n in self.stereo_frame1_rejected],
            "epipolar_by_frame": [
                None if m is None else round(float(m), 4) for m in self.epipolar_by_frame
            ],
            "engine_warnings": [dict(w) for w in self.engine_warnings],
        }


def summarize_run(
    cs: CorrespondenceSet,
    points_3d: NDArray[np.float64] | None = None,
    low: float = LOW_VALIDITY_FRAC,
    n_eligible: int | None = None,
) -> RunSummary:
    """Derive the post-run summary from the FINAL correspondence (+ optional 3D).

    Validity counts the positions the user actually gets: finite reconstructed
    points when ``points_3d`` is given (post quality gates / outlier removal),
    else finite positions in both cameras.

    ``n_eligible``: the number of mesh nodes that CAN be valid — those inside
    the ROI (``RunResult.meta["n_pts_in_roi"]``). The mesh covers the ROI's
    bounding box, so without it a shaped ROI's out-of-mask nodes deflated every
    percentage (fix batch V). ``None`` falls back to all nodes.
    """
    if points_3d is not None:
        valid = np.isfinite(np.asarray(points_3d, dtype=np.float64)).all(axis=2)
    else:
        valid = np.isfinite(cs.xL).all(axis=2) & np.isfinite(cs.xR).all(axis=2)
    n_frames, n_pts = valid.shape
    denom = n_pts if not n_eligible else max(1, min(int(n_eligible), n_pts))
    frac = valid.sum(axis=1) / denom if n_pts else np.zeros(n_frames)

    rows = tuple(getattr(cs, "diagnostics", ()) or ())
    stereo = next((r for r in rows if r.get("cam") == "stereo" and r.get("frame") == 0), None)
    gated: dict[str, int] = {}
    widened: dict[str, int] = {}
    max_search = 0
    rej_z = rej_e = 0
    epipolar: list[float | None] = [None] * int(n_frames)
    engine: list[dict] = []
    for r in rows:
        cam = str(r.get("cam", "?"))
        engine.extend({**w, "cam": cam} for w in r.get("engine_warnings", ()) or ())
        if cam == EPIPOLAR_ROW_CAM:
            k = int(r.get("frame", -1))
            if 0 <= k < n_frames and r.get("epipolar_median_px") is not None:
                epipolar[k] = float(r["epipolar_median_px"])
            continue
        if cam == "stereo":
            # The stereo check compares the two cameras, not frame k with frame 1:
            # it is reported on its own line, never as a temporal gate.
            rej_z += int(r.get("n_znssd", 0))
            rej_e += int(r.get("n_epipolar", 0))
        elif int(r.get("n_gated", 0)):
            gated[cam] = gated.get(cam, 0) + int(r["n_gated"])
        if int(r.get("search_px", 0)):
            widened[cam] = widened.get(cam, 0) + 1
            max_search = max(max_search, int(r["search_px"]))

    return RunSummary(
        n_frames=int(n_frames),
        n_pts=int(n_pts),
        valid_frac=tuple(float(f) for f in frac),
        median_valid_frac=float(np.median(frac)) if n_frames else 0.0,
        low_frames=tuple(int(k) for k in range(n_frames) if frac[k] < low),
        all_empty=not bool(valid.any()),
        stereo_n_pts=(
            None
            if stereo is None
            else int(stereo["n_pts"])
            if not n_eligible
            else min(int(stereo["n_pts"]), denom)
        ),
        stereo_n_valid=None if stereo is None else int(stereo["n_valid"]),
        gated_by_cam=gated,
        fft_widened_by_cam=widened,
        fft_max_search_px=max_search,
        stereo_rejected_znssd=rej_z,
        stereo_rejected_epipolar=rej_e,
        stereo_epipolar_median_px=(
            None
            if stereo is None or stereo.get("epipolar_median_px") is None
            else float(stereo["epipolar_median_px"])
        ),
        stereo_frame1_rejected=(
            (0, 0)
            if stereo is None
            else (int(stereo.get("n_znssd", 0)), int(stereo.get("n_epipolar", 0)))
        ),
        epipolar_by_frame=(
            tuple(epipolar) if any(r.get("cam") == EPIPOLAR_ROW_CAM for r in rows) else ()
        ),
        engine_warnings=tuple(engine),
    )


def engine_warning_text(w: dict) -> str | None:
    """English line for one engine tracking warning (``None``: a key not worded).

    Frames are numbered from 1 here, as in the GUI.
    """
    cam, frame = w.get("cam", "?"), int(w.get("frame", 0)) + 1
    if w.get("key") == "grid_miss":
        far = w.get("far_px")
        return (
            f"camera {cam}: on frame {frame}, {w['count']} points lay more than "
            f"{0.0 if far is None else far:.1f} px from the nearest point measured on "
            f"reference frame {int(w.get('ref_frame', 0)) + 1}; their displacement was "
            f"copied from that point and may be wrong ({w.get('n_frames', 1)} frame(s) "
            f"affected). Give each reference frame a region of interest that covers the "
            f"specimen (per-frame masks)"
        )
    if w.get("key") == "material_loss":
        return (
            f"camera {cam}: {w['count']} of {w.get('n_material', 0)} points "
            f"({100.0 * float(w.get('fraction', 0.0)):.0f}%) stopped being tracked by "
            f"frame {frame}: they moved onto pixels outside the region of interest or "
            f"where nothing was measured. Check that each frame's region of interest "
            f"covers the specimen"
        )
    return None


def computed_frames(summary: RunSummary, meta: dict | None) -> RunSummary:
    """``summary`` restricted to the frames a stopped run computed.

    A run stopped early keeps frames ``[0, stopped_at_frame)``; the later ones
    are NaN and were reported as "only 0 % of points valid", then counted in
    the verdict and the collapse advice (new-user audit: a cancel at 10 s logged
    a 0 %-valid frame and a green "Analysis complete"). ``n_frames`` keeps the
    full sequence length; a run that was not stopped is returned unchanged.
    """
    if not (meta and meta.get("stopped_early")):
        return summary
    from dataclasses import replace

    k = max(0, min(int(meta.get("stopped_at_frame") or 0), len(summary.valid_frac)))
    kept = summary.valid_frac[:k]
    return replace(
        summary,
        valid_frac=kept,
        median_valid_frac=float(np.median(kept)) if kept else 0.0,
        low_frames=tuple(f for f in summary.low_frames if f < k),
    )


def stereo_check_advice(summary: RunSummary, epipolar_max_px: float = 2.0) -> str | None:
    """Advice code when the frame-1 stereo check points at a problem.

    * ``"calibration"``: at least :data:`STEREO_ADVICE_FRAC` of the converged
      frame-1 links were off their epipolar line, or the median residual alone
      exceeds the limit -- the calibration does not match the images (the issue
      #1 reporter's first calibration put every link 17.6 px off its line);
    * ``"recalibrate"``: the links pass the check but their median residual
      exceeds :data:`EPIPOLAR_DRIFT_PX` -- a camera has moved (bumped,
      refocused, re-aimed) since the calibration;
    * ``"raise_znssd"``: at least that share failed the correlation check -- on a
      rough surface seen at a large stereo angle correct links correlate at
      ZNCC ~0.7, and the default check (ZNSSD 0.6) removed 810 of 2008.
    """
    n_z, n_e = summary.stereo_frame1_rejected
    converged = (summary.stereo_n_valid or 0) + n_z + n_e
    if converged <= 0:
        return None
    median = summary.stereo_epipolar_median_px
    if n_e >= STEREO_ADVICE_FRAC * converged or (median is not None and median > epipolar_max_px):
        return "calibration"
    if median is not None and median > EPIPOLAR_DRIFT_PX:
        return "recalibrate"
    if n_z >= STEREO_ADVICE_FRAC * converged:
        return "raise_znssd"
    return None


def widening_advice(summary: RunSummary) -> dict[str, int]:
    """Cameras (-> widened frame count) whose FFT search widened on many frames.

    The engine widens its FFT initial-guess search when a correlation peak lands
    on the search boundary, and reports it only to the log file. Measured on a
    specimen pulled to failure, incremental every frame without per-frame
    masks: the frame-1 region reused at each reference frame put subsets on the
    moved specimen's edge, 56-128 nodes per frame hit the boundary (0 with
    per-frame masks) and the search climbed 20 -> 702 px on every frame, about
    five times slower.
    """
    return {
        cam: n for cam, n in sorted(summary.fft_widened_by_cam.items()) if n >= WIDENING_MIN_FRAMES
    }


def collapse_advice(
    summary: RunSummary,
    reference_mode: str | None,
    ref_update_mode: str | None = None,
    per_frame_masks: bool = False,
) -> str | None:
    """``"incremental"`` / ``"more_updates"`` / ``"masks"`` when validity collapses.

    Fix batch V: on a specimen pulled to failure the GUI defaults (every frame
    tracked against frame 1) keep ~70 % of the nodes in frame 1 and ~2 % from
    frame 10 on, and nothing told the user why. A collapse is the first
    deformed frame reasonably valid (>= 30 %) and some later frame below a
    quarter of it.

    * accumulative -> the incremental mode;
    * incremental with rare reference updates -> update every frame: the
      tracking check verifies each step against its own reference frame, so
      the small error each update adds does not drop points, and shorter steps
      track more robustly;
    * incremental every frame without per-frame masks -> per-frame masks (a
      valid region that changes, e.g. a crack);
    * incremental every frame with per-frame masks -> no advice (nothing the
      user has not already done).

    ``ref_update_mode=None`` (a result saved before it was recorded) reads as
    the default, every frame.
    """
    vf = summary.valid_frac
    if len(vf) < 3 or vf[1] < 0.3 or min(vf[2:]) >= 0.25 * vf[1]:
        return None
    if reference_mode == "accumulative":
        return "incremental"
    if ref_update_mode not in (None, "every_frame"):
        return "more_updates"
    return None if per_frame_masks else "masks"


def summary_lines(
    summary: RunSummary, gates: dict | None = None, stopped: dict | None = None
) -> list[tuple[str, str]]:
    """English ``(level, message)`` lines for headless consumers (CLI, logs).

    The GUI builds its own tr()-wrapped equivalent from the same
    :class:`RunSummary` numbers; this stays Qt-free by contract. ``stopped``
    accepts the run meta (or any dict with ``stopped_early`` /
    ``stopped_at_frame`` / ``stop_reason``) and prepends the R2 partial-run
    banner: frames ``[0, stopped_at_frame)`` were kept, the rest are NaN and
    are left out of the per-frame lines and the verdict (:func:`computed_frames`).
    """
    lines: list[tuple[str, str]] = []
    summary = computed_frames(summary, stopped)
    if stopped and stopped.get("stopped_early"):
        k = int(stopped.get("stopped_at_frame") or 0)
        lines.append(
            (
                "warning",
                f"stopped early at frame {k}/{summary.n_frames} — "
                f"kept {k} computed frames (later frames are empty)",
            )
        )
    elif stopped and stopped.get("stop_reason"):
        lines.append(("warning", f"run interrupted: {stopped['stop_reason']}"))
    if summary.stereo_n_pts:
        frac = summary.stereo_n_valid / summary.stereo_n_pts
        level = "warning" if frac < LOW_VALIDITY_FRAC else "info"
        lines.append(
            (
                level,
                f"frame-1 stereo match: {summary.stereo_n_valid}/{summary.stereo_n_pts} "
                f"points matched ({frac * 100:.0f}%)",
            )
        )
    for cam, n in sorted(summary.gated_by_cam.items()):
        lines.append(
            (
                "warning",
                f"camera {cam}: {n} node-frames removed ({GATE_NOTE})",
            )
        )
    for k in summary.low_frames:
        lines.append(
            (
                "warning",
                f"frame {k}: only {summary.valid_frac[k] * 100:.0f}% of points valid",
            )
        )
    if gates:
        for key, label in (
            ("znssd_demoted", "quality gate (ZNSSD)"),
            ("reproj_demoted", "reprojection gate"),
            ("outliers_removed", "3D outlier filter"),
        ):
            n = int(gates.get(key, 0))
            if n:
                lines.append(("info", f"{label} removed {n} positions"))
    run_params = (stopped or {}).get("run_params") or {}
    if summary.stereo_rejected_znssd or summary.stereo_rejected_epipolar:
        zmax = run_params.get("stereo_znssd_max")
        emax = run_params.get("stereo_epipolar_max_px")
        z_part = "" if zmax is None else f" (ZNSSD > {zmax:g})"
        e_part = "" if emax is None else f" (> {emax:g} px)"
        text = (
            f"stereo check removed {summary.stereo_rejected_znssd} links for weak "
            f"left-right correlation{z_part} and {summary.stereo_rejected_epipolar} "
            f"for epipolar distance{e_part}"
        )
        if summary.stereo_epipolar_median_px is not None:
            text += f"; median epipolar residual {summary.stereo_epipolar_median_px:.1f} px"
        lines.append(("info", text))
    advice = stereo_check_advice(summary, float(run_params.get("stereo_epipolar_max_px") or 2.0))
    if advice == "calibration":
        median = summary.stereo_epipolar_median_px
        where = "" if median is None else f" a median {median:.1f} px"
        lines.append(
            (
                "warning",
                f"the frame-1 stereo links lie{where} from their epipolar lines: the "
                f"calibration probably does not match these images (a camera moved, a "
                f"wrong file, or left and right swapped) — check or redo the calibration",
            )
        )
    elif advice == "recalibrate":
        lines.append(
            (
                "warning",
                f"the frame-1 stereo links lie a median "
                f"{summary.stereo_epipolar_median_px:.1f} px from their epipolar lines "
                f"(a calibration that fits the images gives under 0.3 px): a camera has "
                f"probably moved since the calibration (bumped, refocused or re-aimed), "
                f"which biases the 3D shape and displacements — recalibrate the rig as it "
                f"stands now",
            )
        )
    elif advice == "raise_znssd":
        lines.append(
            (
                "warning",
                "correct stereo links can correlate weakly on a rough or strongly inclined "
                "surface: if points are missing, raise [matching] stereo_znssd_max "
                "(e.g. 1.0; GUI: ADVANCED > Result checks > Stereo check)",
            )
        )
    sync = frame_sync_frames(summary)
    if sync:
        worst = max(summary.epipolar_by_frame[k] for k in sync)
        lines.append(
            (
                "warning",
                f"frame {sync[0] + 1} is the first of {len(sync)} frames whose left-right "
                f"point pairs lie off their epipolar lines (median up to {worst:.2f} px; "
                f"frame 1: {summary.epipolar_by_frame[0]:.2f} px): the two images of "
                f"those frames probably do not show the same moment. Likely causes: an "
                f"image missing from or added to one camera's sequence, unsynchronised "
                f"cameras, or a camera that moved during the test. Check that the left "
                f"and right image lists pair up frame by frame; the 3D results of those "
                f"frames are not reliable",
            )
        )
    for w in summary.engine_warnings:
        text = engine_warning_text(w)
        if text is not None:
            lines.append(("warning", text))
    for cam, n in widening_advice(summary).items():
        head = (
            f"camera {cam}: the initial-guess search had to widen on {n} frames "
            f"(up to {summary.fft_max_search_px} px), which slows the run"
        )
        if run_params.get("per_frame_masks"):
            tail = "; if the motion between reference frames is that large, raise fft_search"
        else:
            tail = (
                "; in incremental mode this usually means the frame-1 region no longer "
                "covers the specimen at later reference frames: give per-frame masks "
                '(left_mask / right_mask) or use reference_mode = "accumulative"'
            )
        lines.append(("warning", head + tail))
    advice = collapse_advice(
        summary,
        run_params.get("reference_mode"),
        run_params.get("ref_update_mode"),
        bool(run_params.get("per_frame_masks", False)),
    )
    if advice is not None:
        worst = min(summary.valid_frac[2:]) * 100
        start = summary.valid_frac[1] * 100
        if advice == "incremental":
            text = (
                f"validity falls from {start:.0f}% (frame 1) to {worst:.0f}%: tracking every "
                "frame against frame 1 cannot follow large deformation; try "
                'reference_mode = "incremental" (GUI: WORKFLOW TYPE > Incremental)'
            )
        elif advice == "more_updates":
            text = (
                f"validity falls from {start:.0f}% (frame 1) to {worst:.0f}%: the motion "
                "between reference frames is too large to track; update the reference every "
                'frame (ref_update_mode = "every_frame")'
            )
        else:
            text = (
                f"validity falls from {start:.0f}% (frame 1) to {worst:.0f}%: if the valid "
                "region changes during the test (cracks, failure), give per-frame masks"
            )
        lines.append(("warning", text))
    if summary.all_empty:
        lines.append(
            (
                "error",
                "no valid points in ANY frame — the run produced an empty result "
                "(check ROI/masks/seeding and the messages above)",
            )
        )
    elif stopped and stopped.get("stopped_early"):
        lines.append(
            (
                "warning",
                f"partial result — {len(summary.valid_frac)} of {summary.n_frames} frames "
                f"computed, median validity {summary.median_valid_frac * 100:.0f}%, "
                f"{len(summary.low_frames)} frame(s) below {LOW_VALIDITY_FRAC * 100:.0f}%",
            )
        )
    else:
        lines.append(
            (
                "info",
                f"analysis complete — {summary.n_frames} frames, median validity "
                f"{summary.median_valid_frac * 100:.0f}%, {len(summary.low_frames)} "
                f"frame(s) below {LOW_VALIDITY_FRAC * 100:.0f}%",
            )
        )
    return lines
