"""Animated GIF / MP4 export of rendered field frames (Qt-free, streaming).

Ported from the 2D platform's ``al_dic.export.export_animation`` (consulted
read-only): frames stream straight into the encoder one at a time — hundreds
of 4K frames would otherwise pin tens of GB of RAM. MP4 goes through
``cv2.VideoWriter`` (fourcc ``mp4v``) with an XVID/.avi fallback; GIF through
:class:`al_dic_3d.export.gifstream.GifStreamWriter` (imageio's GIF writer
buffered every frame until close and ignored fps — see that module). The
writer opens lazily on the first frame (whose size — including any attached
colorbar strip — fixes the output size; later frames are resized to match).

Honesty (fix batch V; the 2D app fixed the first point in 0.8.0):

* an encoder that cannot open RAISES ``OSError`` — it used to ``break`` and
  return an empty list, which the dialog showed as a green "Wrote 0 file(s)";
* a frame with nothing to draw keeps its time slot as a background-only frame
  (what the canvas shows) and is reported in ``ExportOutcome.skipped``;
* on cancel the unfinished file is DELETED and listed in ``discarded`` — a
  partial video is not a written file; ``cancelled`` is set only when frames
  were really left undone;
* MP4 frames with odd sizes are padded to even (edge-replicated), never cropped.

One file per enabled ``(camera, field)`` pair::

    dest_dir/
      {prefix}_animation_{timestamp}/
        L_U.mp4
        R_exx.gif
        ...

``frame_step`` keeps every Nth frame; the playback fps scales down by the same
factor (``out_fps = round(fps / frame_step)``) so the real-time duration of
the sequence is preserved.
"""

from __future__ import annotations

import threading
from collections.abc import Callable, Sequence
from pathlib import Path
from typing import TYPE_CHECKING

import cv2
import numpy as np
from numpy.typing import NDArray

from al_dic_3d.export.colorbar import ColorbarStyle, add_margin, attach_colorbar
from al_dic_3d.export.gifstream import GifStreamWriter
from al_dic_3d.export.outcome import ExportOutcome, stop_requested, unlink_quietly
from al_dic_3d.export.render import (
    FieldImageConfig,
    _load_gray_u8,
    background_only_frame,
    camera_roi_masks,
    crack_barrier,
    render_field_frame,
)
from al_dic_3d.export.utils import ensure_dir, frame_tag
from al_dic_3d.viz3d.fieldmap import FieldmapRenderer

if TYPE_CHECKING:
    from al_dic_3d.runner import RunResult

ProgressCb = Callable[[int, int, str], None]


class StreamingAnimWriter:
    """Append BGR frames to a GIF/MP4/AVI encoder one at a time.

    The output frame size is fixed by the first frame; later frames are
    resized to match. For MP4, H.264 (``avc1``) is tried first so common players
    and browsers open the file, then ``mp4v``, then XVID/.avi; when none opens,
    the constructor RAISES ``OSError`` (so
    does a GIF whose file cannot be created). ``ok`` stays for older callers
    and is always True on a constructed writer.

    Path note (G3): unlike ``cv2.imread``/``imwrite``, ``cv2.VideoWriter``'s
    FFMPEG backend converts UTF-8 paths itself on Windows, so non-ASCII
    output directories work WITHOUT a pathsafe wrapper (verified on
    opencv-python 5.0.0; regression-pinned by
    tests/test_alien_paths.py::test_animation_writer_under_alien_path).
    The GIF writer uses Python file I/O and is unicode-clean too.
    """

    def __init__(
        self, fmt: str, anim_dir: Path, stem: str, fps: int, frame_hw: tuple[int, int]
    ) -> None:
        self.fmt = str(fmt).lower()
        self.h, self.w = int(frame_hw[0]), int(frame_hw[1])
        self.fps = fps
        self.ok = True
        self.frames_written = 0
        self._closed = False
        anim_dir = Path(anim_dir)
        if self.fmt == "gif":
            self.out = anim_dir / f"{stem}.gif"
            self._w = GifStreamWriter(self.out, fps)  # OSError when not creatable
            return
        if self.fmt not in ("mp4", "avi"):
            raise ValueError(f"unknown animation format {fmt!r} (expected 'mp4' or 'gif')")
        # MPEG-4 encoders need even dimensions; the FFMPEG backend silently
        # CROPPED odd sizes (401x301 -> 400x300). Pad instead (see append).
        self.enc_w, self.enc_h = self.w + (self.w & 1), self.h + (self.h & 1)
        tried: list[str] = []
        for fourcc, ext in (("avc1", ".mp4"), ("mp4v", ".mp4"), ("XVID", ".avi")):
            out = anim_dir / f"{stem}{ext}"
            writer = cv2.VideoWriter(
                str(out), cv2.VideoWriter_fourcc(*fourcc), float(fps), (self.enc_w, self.enc_h)
            )
            if writer.isOpened():
                self.out, self._w = out, writer
                return
            writer.release()
            if out.exists() and out.stat().st_size == 0:
                unlink_quietly(out)  # a refused open can leave an empty file
            tried.append(f"{fourcc} {ext}")
        raise OSError(
            f"Could not open a video encoder for {anim_dir / stem} (tried "
            f"{', '.join(tried)}): the FFmpeg backend may be missing, or the "
            "destination is not writable"
        )

    def append(self, frame: NDArray) -> None:
        if frame.shape[:2] != (self.h, self.w):
            frame = cv2.resize(frame, (self.w, self.h), interpolation=cv2.INTER_AREA)
        if self.fmt == "gif":
            self._w.append_rgb(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
        else:
            if (self.enc_h, self.enc_w) != (self.h, self.w):
                frame = cv2.copyMakeBorder(
                    frame,
                    0,
                    self.enc_h - self.h,
                    0,
                    self.enc_w - self.w,
                    cv2.BORDER_REPLICATE,
                )
            self._w.write(np.ascontiguousarray(frame))
        self.frames_written += 1

    def close(self) -> None:
        """Finalize the file (idempotent)."""
        if self._closed:
            return
        self._closed = True
        if self.fmt == "gif":
            self._w.close()
        else:
            self._w.release()

    def discard(self) -> Path:
        """Close and DELETE the (partial) file; returns its path."""
        self.close()
        unlink_quietly(self.out)
        return self.out


def animation_fps(fps: int, frame_step: int) -> tuple[int, int]:
    """(effective frame_step, playback fps) preserving real duration."""
    frame_step = max(1, int(frame_step))
    return frame_step, max(1, round(fps / frame_step))


def _decorate(
    img: NDArray[np.uint8],
    cfg: FieldImageConfig,
    vmin: float,
    vmax: float,
    *,
    include_colorbar: bool,
    cb_style: ColorbarStyle,
    margin_ratio: float,
    margin_color: str,
) -> NDArray[np.uint8]:
    if include_colorbar:
        img = attach_colorbar(img, cb_style, cfg.colormap, vmin, vmax, cfg.colorbar_text())
    return add_margin(img, margin_ratio, margin_color)


def _background_for(
    k: int, files: Sequence[str], ref_bg: NDArray | None, show_deformed: bool
) -> NDArray | None:
    """Frame k's background (deformed mode) or the shared reference image."""
    if not show_deformed:
        return ref_bg
    return _load_gray_u8(files[min(k, len(files) - 1)]) if files else None


def _placeholder_frame(
    result: RunResult,
    bg: NDArray | None,
    cfg: FieldImageConfig,
    last_range: tuple[float, float],
    output_max_dim: int,
    writer: StreamingAnimWriter | None,
    decorate: dict,
    crop: tuple[int, int, int, int] | None = None,
) -> NDArray[np.uint8] | None:
    """A no-data frame: the background alone, decorated like its neighbours."""
    shape = (getattr(result, "meta", None) or {}).get("image_size", (0, 0))
    img = background_only_frame(bg, shape, output_max_dim, crop=crop)
    if img is None:  # nothing known about the image: black at the video size
        return None if writer is None else np.zeros((writer.h, writer.w, 3), np.uint8)
    return _decorate(img, cfg, *last_range, **decorate)


#: Screen directions of a field's axes, as drawn by :func:`draw_axes_glyph`:
#: ``(x, y, z)`` with x in {"right", "left"}, y in {"up", "down"} and z in
#: {"towards", "away"} (out of / into the screen).
AxesDirections = tuple[str, str, str]

#: Displacement (U, V, W) is in the world frame: the left camera's image u
#: (right), v (down) and optical axis (away from the camera).
WORLD_AXES: AxesDirections = ("right", "down", "away")
#: The default strain frame (surface tangent plane): z towards the cameras.
TANGENT_AXES: AxesDirections = ("right", "up", "towards")


def field_axes(result: RunResult, field_id: str) -> AxesDirections:
    """Screen directions of the axes ``field_id`` is reported in.

    Strain follows the frames the strain result carries (median over nodes);
    displacement and velocity are world-frame components.
    """
    from al_dic_3d.export.tables import STRAIN_IDS

    frames = getattr(getattr(result, "strain", None), "frames", None)
    if field_id not in STRAIN_IDS:
        return WORLD_AXES
    if frames is None:
        return TANGENT_AXES
    f = np.asarray(frames, dtype=np.float64)
    f = f[np.isfinite(f).all(axis=(1, 2))]
    if f.shape[0] == 0:
        return TANGENT_AXES
    m = np.median(f, axis=0)  # columns x_hat, y_hat, z_hat (world)
    return (
        "right" if m[0, 0] >= 0 else "left",
        "up" if m[1, 1] < 0 else "down",
        "towards" if m[2, 2] < 0 else "away",
    )


def draw_axes_glyph(img: NDArray[np.uint8], axes: AxesDirections) -> NDArray[np.uint8]:
    """Draw an x / y / z axes glyph in the lower-left corner of ``img`` (in place).

    x and y are arrows in their screen directions; z is a circle with a dot
    (towards the viewer) or a cross (away). White strokes on a black halo stay
    readable on any background or colormap.
    """
    h, w = img.shape[:2]
    L = max(12, int(0.12 * min(h, w)))
    th = max(1, L // 14)
    fs = max(0.35, L / 70.0)
    m = max(4, L // 3)
    ox, oy = m + L // 2, h - m - L
    dx = L if axes[0] == "right" else -L
    dy = -L if axes[1] == "up" else L
    tip_x, tip_y = (ox + dx, oy), (ox, oy + dy)
    r = max(4, L // 6)
    for color, extra in (((0, 0, 0), 2 * th + 1), ((255, 255, 255), 0)):
        t = th + extra
        cv2.arrowedLine(img, (ox, oy), tip_x, color, t, cv2.LINE_AA, tipLength=0.25)
        cv2.arrowedLine(img, (ox, oy), tip_y, color, t, cv2.LINE_AA, tipLength=0.25)
        cv2.circle(img, (ox, oy), r, color, t, cv2.LINE_AA)
        if axes[2] == "towards":
            cv2.circle(img, (ox, oy), max(1, r // 3), color, -1, cv2.LINE_AA)
        else:
            k = int(r * 0.7)
            cv2.line(img, (ox - k, oy - k), (ox + k, oy + k), color, t, cv2.LINE_AA)
            cv2.line(img, (ox - k, oy + k), (ox + k, oy - k), color, t, cv2.LINE_AA)
        for text, (tx, ty) in (
            ("x", (tip_x[0] + (4 if dx > 0 else -int(14 * fs)), tip_x[1] + int(5 * fs))),
            ("y", (tip_y[0] + 4, tip_y[1] + (int(14 * fs) if dy > 0 else -4))),
            ("z", (ox - r - int(14 * fs), oy + r + int(12 * fs))),
        ):
            cv2.putText(img, text, (tx, ty), cv2.FONT_HERSHEY_SIMPLEX, fs, color, t, cv2.LINE_AA)
    return img


#: Margin around the ROI's bounding box when frames are cropped to it: this
#: share of the box's larger side, at least ``CROP_MIN_MARGIN_PX``.
CROP_MARGIN = 0.08
CROP_MIN_MARGIN_PX = 16


def roi_crop_box(
    mask: NDArray[np.bool_], shape: tuple[int, int]
) -> tuple[int, int, int, int] | None:
    """``(x0, x1, y0, y1)``: the ROI's bounding box plus a margin, inside ``shape``."""
    ys, xs = np.nonzero(np.asarray(mask))
    if xs.size == 0:
        return None
    h, w = (int(v) for v in shape)
    m = max(CROP_MIN_MARGIN_PX, int(round(CROP_MARGIN * max(np.ptp(xs), np.ptp(ys)))))
    return (
        max(0, int(xs.min()) - m),
        min(w, int(xs.max()) + 1 + m),
        max(0, int(ys.min()) - m),
        min(h, int(ys.max()) + 1 + m),
    )


def _fixed_range(
    result: RunResult,
    camera: str,
    cfg: FieldImageConfig,
    frame_indices: Sequence[int],
    roi_mask: NDArray[np.bool_] | None,
    deformed: bool,
) -> FieldImageConfig:
    """``cfg`` with an auto range replaced by ONE range over the whole animation.

    The envelope (lowest low, highest high) of the per-frame auto ranges the
    canvas would show, so the colorbar does not change from frame to frame and
    covers the whole evolution; a fixed range is kept as given.
    """
    import dataclasses

    from al_dic_3d.export.render import field_color_range
    from al_dic_3d.export.tables import display_field_frame

    if not cfg.auto_range:
        return cfg
    lows, highs = [], []
    for k in frame_indices:
        if display_field_frame(result, cfg.field_id, k, deformed=deformed) is None:
            continue
        lo, hi = field_color_range(
            result,
            camera,
            cfg.field_id,
            k,
            roi_mask,
            deformed=deformed,
            value_scale=cfg.value_scale,
        )
        lows.append(lo)
        highs.append(hi)
    if not lows:
        return cfg
    lo, hi = float(min(lows)), float(max(highs))
    if hi <= lo:
        return cfg
    return dataclasses.replace(cfg, auto_range=False, vmin=lo, vmax=hi)


def _side_by_side(panels: list[NDArray[np.uint8]], fill: str) -> NDArray[np.uint8]:
    """Panels joined left to right, shorter ones padded at the bottom."""
    if len(panels) == 1:
        return panels[0]
    h = max(p.shape[0] for p in panels)
    color = (0, 0, 0) if fill == "black" else (255, 255, 255)
    padded = [
        cv2.copyMakeBorder(p, 0, h - p.shape[0], 0, 0, cv2.BORDER_CONSTANT, value=color)
        if p.shape[0] < h
        else p
        for p in panels
    ]
    return np.ascontiguousarray(np.hstack(padded))


def _compose_frame(
    group: Sequence[FieldImageConfig],
    rendered: Sequence[tuple | None],
    bg: NDArray | None,
    last_range: dict[str, tuple[float, float]],
    writer: StreamingAnimWriter | None,
    *,
    result: RunResult,
    output_max_dim: int,
    decorate: dict,
    show_axes: bool,
    fill: str,
    crop: tuple[int, int, int, int] | None = None,
) -> NDArray[np.uint8] | None:
    """One encoded frame: the group's decorated panels side by side.

    A field without data this frame shows its background alone (its last
    range on the colorbar); ``None`` when such a panel cannot be sized yet.
    ``last_range`` is updated in place with the ranges drawn.
    """
    panels = []
    for c, r in zip(group, rendered, strict=True):
        if r is None:
            if writer is None and len(group) == 1:
                return None
            ph = _placeholder_frame(
                result, bg, c, last_range[c.field_id], output_max_dim, writer, decorate, crop
            )
            if ph is None:
                return None
            panels.append(ph)
            continue
        img, vmin, vmax = r
        last_range[c.field_id] = (vmin, vmax)
        if show_axes:
            img = draw_axes_glyph(img, field_axes(result, c.field_id))
        panels.append(_decorate(img, c, vmin, vmax, **decorate))
    return _side_by_side(panels, fill)


def export_animation(
    dest_dir: Path,
    prefix: str,
    timestamp: str,
    result: RunResult,
    image_files: dict[str, Sequence[str]],
    configs: Sequence[FieldImageConfig],
    *,
    cameras: Sequence[str] = ("L",),
    fmt: str = "mp4",
    fps: int = 10,
    frame_step: int = 1,
    mesh_step: int = 16,
    roi_mask: NDArray[np.bool_] | None = None,
    right_roi_mask: NDArray[np.bool_] | None = None,
    show_deformed: bool = True,
    frame_start: int = 0,
    frame_end: int = -1,
    output_max_dim: int = 1024,
    include_colorbar: bool = True,
    colorbar_style: ColorbarStyle | None = None,
    margin_ratio: float = 0.0,
    margin_color: str = "white",
    stop_event: threading.Event | None = None,
    progress_cb: ProgressCb | None = None,
    combine_fields: bool = False,
    show_axes: bool = False,
    crop_to_roi: bool = False,
) -> ExportOutcome:
    """Export one animation file per enabled ``(camera, field)`` pair.

    An auto-range field gets ONE colour range for the whole animation (the
    envelope of the per-frame ranges, :func:`_fixed_range`), so its colorbar
    stays put. ``combine_fields`` writes one file per camera with every enabled
    field side by side (``{camera}_{f1}+{f2}...``); ``show_axes`` draws each
    field's axes (:func:`field_axes`) in its lower-left corner;
    ``crop_to_roi`` frames only the camera's ROI (:func:`roi_crop_box`).

    Args:
        image_files: camera id -> ordered background image paths (frame k uses
            index k when deformed, index 0 otherwise).
        configs: per-field settings; disabled fields are skipped.
        fmt: ``"mp4"`` or ``"gif"``.
        fps: timeline frames per second BEFORE decimation; playback fps is
            ``round(fps / frame_step)`` so real duration is preserved (a GIF
            plays at most :data:`al_dic_3d.export.gifstream.GIF_MAX_FPS`).
        frame_step: keep every Nth frame (1 = all).
        roi_mask / right_roi_mask: drawn LEFT ROI; the right camera uses it
            warped through the frame-1 correspondence (warped once here unless
            the caller passes ``right_roi_mask``).
        margin_ratio / margin_color: blank border around every encoded frame
            (colorbar included) as a fraction of the long edge (0 = none) —
            the Preview & Colorbar tab's margin settings (2D idiom).
        stop_event: cooperative cancel — checked before every frame.
        progress_cb: called with ``(frames_done, total_frames, label)`` over
            ALL passes, where label is the ``{camera}_{field}`` encoding now.

    Returns:
        The finished animation files as an :class:`ExportOutcome` (see the
        module docstring for ``skipped`` / ``unavailable`` / ``discarded``).

    Raises:
        OSError: an encoder could not be opened.
    """
    outcome = ExportOutcome()
    n_frames = int(result.reconstruction.n_frames)
    if frame_end < 0 or frame_end >= n_frames:
        frame_end = n_frames - 1
    enabled = [c for c in configs if c.enabled]
    if not enabled or frame_end < frame_start:
        return outcome

    fmt = fmt.lower()
    frame_step, out_fps = animation_fps(fps, frame_step)
    frame_indices = list(range(frame_start, frame_end + 1, frame_step))
    total = len(frame_indices) * len(cameras) * len(enabled)
    cb_style = colorbar_style if colorbar_style is not None else ColorbarStyle()
    anim_dir = ensure_dir(dest_dir / f"{prefix}_animation_{timestamp}")
    masks, warnings = camera_roi_masks(result, cameras, roi_mask, image_files, right_roi_mask)
    outcome.warnings += warnings
    decorate = dict(
        include_colorbar=include_colorbar,
        cb_style=cb_style,
        margin_ratio=margin_ratio,
        margin_color=margin_color,
    )

    renderer = FieldmapRenderer()
    done = 0
    # Item 4 WYSIWYG: when the run was crack-aware, the drawn L ROI mask doubles
    # as the crack barrier for the dense render's cell blanking — mirror the
    # still-image path (export/render.py) so video frames match the PNG export
    # and the strain canvas. None (crack-free) leaves frames byte-identical.
    barrier = crack_barrier(result, roi_mask)
    if combine_fields:
        total = len(frame_indices) * len(cameras) * len(enabled)

    for cam in cameras:
        if outcome.cancelled:
            break
        files = list(image_files.get(cam) or [])
        ref_bg = _load_gray_u8(files[0]) if (files and not show_deformed) else None
        cam_cfgs = [
            _fixed_range(result, cam, c, frame_indices, masks.get(cam), show_deformed)
            for c in enabled
        ]
        groups = [cam_cfgs] if combine_fields else [[c] for c in cam_cfgs]
        cam_mask = masks.get(cam)
        crop = (
            roi_crop_box(cam_mask, cam_mask.shape) if crop_to_roi and cam_mask is not None else None
        )

        for group in groups:
            if outcome.cancelled:
                break
            label = f"{cam}_" + "+".join(c.field_id for c in group)
            writer: StreamingAnimWriter | None = None
            pending: list[int] = []  # no-data frames before the writer could open
            missing: list[str] = []
            last_range = {
                c.field_id: (float(c.vmin), float(c.vmax)) if not c.auto_range else (0.0, 1.0)
                for c in group
            }

            try:
                for k in frame_indices:
                    if stop_requested(stop_event):
                        outcome.cancelled = True
                        break
                    bg = _background_for(k, files, ref_bg, show_deformed)
                    rendered = []
                    for c in group:
                        r = render_field_frame(
                            result,
                            cam,
                            c.field_id,
                            k,
                            bg,
                            c,
                            mesh_step=mesh_step,
                            roi_mask=masks.get(cam),
                            show_deformed=show_deformed,
                            output_max_dim=output_max_dim,
                            renderer=renderer,
                            barrier_mask=barrier if cam == "L" else None,
                            crop=crop,
                        )
                        if r is None:
                            missing.append(f"{cam}_{c.field_id} {frame_tag(k, n_frames)}")
                        rendered.append(r)
                    if all(r is None for r in rendered):
                        if writer is None:
                            pending.append(k)
                        else:
                            writer.append(
                                _compose_frame(
                                    group,
                                    rendered,
                                    bg,
                                    last_range,
                                    writer,
                                    result=result,
                                    output_max_dim=output_max_dim,
                                    decorate=decorate,
                                    show_axes=show_axes,
                                    fill=margin_color,
                                    crop=crop,
                                )
                            )
                    else:
                        frame = _compose_frame(
                            group,
                            rendered,
                            bg,
                            last_range,
                            writer,
                            result=result,
                            output_max_dim=output_max_dim,
                            decorate=decorate,
                            show_axes=show_axes,
                            fill=margin_color,
                            crop=crop,
                        )
                        # Lazily open the encoder once the first frame's size is
                        # known (that size includes the colorbar strips).
                        if writer is None:
                            writer = StreamingAnimWriter(
                                fmt, anim_dir, label, out_fps, frame.shape[:2]
                            )
                            for kp in pending:  # keep the no-data frames' slots
                                kbg = _background_for(kp, files, ref_bg, show_deformed)
                                writer.append(
                                    _compose_frame(
                                        group,
                                        [None] * len(group),
                                        kbg,
                                        last_range,
                                        writer,
                                        result=result,
                                        output_max_dim=output_max_dim,
                                        decorate=decorate,
                                        show_axes=show_axes,
                                        fill=margin_color,
                                        crop=crop,
                                    )
                                )
                            pending = []
                        writer.append(frame)

                    # P3.1: drop this frame's Tier-1 grids + support masks NOW.
                    # Each (frame, field) is rendered exactly once per animation,
                    # so the entries provide zero reuse — leaving the clear
                    # outside the frame loop let ~2 GB of dense grids accumulate
                    # over a 200-frame encode. The reference-frame Delaunay
                    # interpolators survive the clear.
                    renderer.clear_frame_caches()
                    done += len(group)
                    if progress_cb is not None:
                        progress_cb(done, total, label)
            except BaseException:
                if writer is not None:
                    writer.discard()  # never leave a truncated file behind
                raise

            if outcome.cancelled:
                if writer is not None:
                    outcome.discarded.append(writer.discard())
                break
            if writer is None:
                outcome.unavailable.append(label)  # no frame of this pass had data
                continue
            writer.close()
            outcome.append(writer.out)
            outcome.skipped += missing

    return outcome
