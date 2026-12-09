"""``ProjectDraft`` — the mutable, incrementally-edited project configuration.

The GUI fills the reproducible inputs across several workflow pages (calibration,
sequences, ROI, correspondence settings), so it needs a MUTABLE draft; the frozen
:class:`~al_dic_3d.runner.RunConfig` is assembled from it via :meth:`build` only
once every requirement is present. :meth:`issues` reports what is still missing so
a page can enable/disable its "next"/"run" affordance. Qt-free.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    import numpy as np
    from numpy.typing import NDArray

    from al_dic_3d.runner import RunConfig


# --- canvas mask codec -------------------------------------------------------
# ONE encoder and ONE decoder for every place a (H, W) canvas-painted mask
# crosses a byte boundary: the run's ``roi_mask.png`` / ``refinement_mask.png``
# (``build()``), the ``.aldic3d`` bundle members (project.session), and the ROI
# toolbox's import/save (gui.controllers.roi_controller delegates here). Masks
# are BINARY by contract — every consumer thresholds with ``> 0`` — so the wire
# form is an 8-bit grayscale PNG with 255 inside the mask.


def encode_mask_png(array: object) -> bytes:
    """Encode a ``(H, W)`` mask (any dtype, ``> 0`` = inside) as PNG bytes."""
    import cv2
    import numpy as np

    arr = (np.asarray(array) > 0).astype(np.uint8) * 255
    ok, buf = cv2.imencode(".png", arr)
    if not ok:
        raise OSError(f"cannot encode a {arr.shape} mask as PNG")
    return buf.tobytes()


def decode_mask_png(data: bytes, target_shape: tuple[int, int] | None = None) -> NDArray[np.bool_]:
    """Decode mask-image bytes to a boolean ``(H, W)`` array.

    Pixels brighter than 50 % of the image maximum are ``True``, which
    auto-detects 0/1, 0/255 and 16-bit encodings alike (so an externally
    authored mask imports the same way one we wrote does). The image is
    resized nearest-neighbour when ``target_shape`` differs.

    Raises:
        OSError: when the bytes are not a decodable image.
    """
    import cv2
    import numpy as np

    img = cv2.imdecode(np.frombuffer(data, dtype=np.uint8), cv2.IMREAD_UNCHANGED)
    if img is None:
        raise OSError("cannot decode mask image data")
    if img.ndim == 3:
        img = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY) if img.shape[2] == 3 else img[..., 0]
    arr = img.astype(np.float64)
    if target_shape is not None and arr.shape[:2] != tuple(target_shape):
        arr = cv2.resize(arr, (target_shape[1], target_shape[0]), interpolation=cv2.INTER_NEAREST)
    max_val = float(arr.max()) if arr.size else 0.0
    if max_val <= 0.0:
        return np.zeros(arr.shape, dtype=bool)
    return arr > (max_val / 2.0)


@dataclass
class ProjectDraft:
    """User-editable project inputs, assembled into a RunConfig on demand."""

    calibration_file: Path | None = None
    calibration_format: str = "opencv_yaml"
    left: list[str] = field(default_factory=list)  # explicit image paths (sorted)
    right: list[str] = field(default_factory=list)
    left_masks: list[str] | None = None
    right_masks: list[str] | None = None
    roi: tuple[int, int, int, int] | None = None  # (xmin, xmax, ymin, ymax)
    roi_mask_array: object | None = field(default=None, repr=False)
    # ^ toolbox-drawn (H, W) ROI mask from the canvas (left frame 1); written to
    #   a PNG at build(). ``roi`` mirrors its bounding box so readiness checks
    #   and the sidebar readout keep working.
    strategy: str = "track_both"
    reference_mode: str = "accumulative"
    # Q5 reference-update policy (incremental mode only): "every_frame"
    # (default) | "every_n" | "custom"; frames are 0-based reference indices.
    ref_update_mode: str = "every_frame"
    ref_update_n: int = 2
    ref_update_frames: list[int] | None = None
    winsize: int = 32
    winstepsize: int = 16
    winsize_min: int = 8
    stereo_search: int = 48
    stereo_band_px: float = 15.0  # epipolar band half-width (px); 0 = square window
    disparity_offset: tuple[float, float] | None = None
    # Initial guess (F2): the GUI default is "seed" — the user clicks ONE point
    # on the LEFT camera, frame 1 (seed_point); it seeds BOTH the stereo L->R
    # offset and the first-pair motion. Auto-falls back to "fft" at run time
    # when no point was placed (warning, never blocks).
    init_guess: str = "seed"  # "seed" | "fft" | "previous"
    seed_point: tuple[float, float] | None = None  # (x, y) on LEFT frame 1
    # Batch S — multi-seed Starting Points: the placed LEFT frame-1 seed pixels.
    # The GUI edits this list (add / remove / clear); ``seed_point`` is kept in
    # sync as the primary (seed_points[0]) for back-compat. build() forwards the
    # effective list so a single legacy ``seed_point`` still seeds one region.
    seed_points: list[tuple[float, float]] = field(default_factory=list)
    quality_gate: bool = False
    use_global_step: bool = True  # AL-DIC global step (ADMM), audit default
    admm_max_iter: int = 3
    fft_search: int = 20  # temporal FFT integer-search half-width (px)
    fft_auto_expand: bool = True  # Q8: expand FFT search on boundary-clipped peaks
    # Fix batch V: result-quality thresholds exposed in the GUI's ADVANCED
    # section (they were TOML-only). Defaults match RunConfig.
    temporal_gate_znssd: float = 1.0  # honesty gate; <= 0 disables
    stereo_znssd_max: float = 0.6  # stereo-link correlation ceiling
    stereo_weak_znssd_max: float = 1.0  # weak links kept if on the surface
    stereo_epipolar_max_px: float = 2.0  # stereo-link epipolar ceiling (px)
    # P3.6 opt-in: run the two temporal tracks concurrently (track_both).
    # Deliberately NOT in _RESULT_FIELDS — results are identical either way,
    # so toggling it must not raise the 'parameters changed' staleness hint.
    parallel_cameras: bool = False
    refine_inner: bool = False  # quadtree: refine mask-boundary elements
    refine_outer: bool = False  # quadtree: refine ROI-edge elements
    refinement_level: int = 1  # 1=light .. 3=heavy (min elem = step // 2**level)
    refinement_mask_array: object | None = field(default=None, repr=False)
    # ^ brush-painted (H, W) array from the canvas; written to a PNG at build()
    compute_strain: bool = True  # legacy (kept for .aldic3d session compat; not wired)
    strain_size: int = 5
    # Rigid-motion removal (post-processing, set in the Strain window): "off" |
    # "translation" | "rigid", fitted on the drawn (H, W) region or, when None,
    # on every valid node. Not in _RESULT_FIELDS: it never needs a re-run.
    rigid_motion_mode: str = "off"
    rigid_motion_region_array: object | None = field(default=None, repr=False)
    output_dir: Path | None = None
    output_prefix: str = "run"

    # Fields whose values change the pipeline RESULT (G2.7 staleness check).
    # Output naming (output_dir/prefix), the legacy compute_strain flag and the
    # post-processing settings (strain_size, rigid motion) are excluded.
    _RESULT_FIELDS = (
        "calibration_file",
        "calibration_format",
        "left",
        "right",
        "left_masks",
        "right_masks",
        "roi",
        "strategy",
        "reference_mode",
        "ref_update_mode",
        "ref_update_n",
        "ref_update_frames",
        "winsize",
        "winstepsize",
        "winsize_min",
        "stereo_search",
        "stereo_band_px",
        "disparity_offset",
        "init_guess",
        "seed_point",
        "seed_points",
        "quality_gate",
        "use_global_step",
        "admm_max_iter",
        "fft_search",
        "fft_auto_expand",
        "temporal_gate_znssd",
        "stereo_znssd_max",
        "stereo_weak_znssd_max",
        "stereo_epipolar_max_px",
        "refine_inner",
        "refine_outer",
        "refinement_level",
    )

    def result_signature(self) -> str:
        """Stable hash of every field that affects the pipeline result (G2.7).

        The GUI hashes the draft at run start; when the signature diverges
        while results are on screen, the sidebar shows the 'parameters changed
        — re-run' hint. Mask ARRAYS are hashed by content (a drawn/erased
        pixel is a result-changing edit even when the bbox stays put).
        """
        import hashlib

        import numpy as np

        h = hashlib.sha256()
        for name in self._RESULT_FIELDS:
            h.update(f"{name}={getattr(self, name)!r};".encode())
        for name in ("roi_mask_array", "refinement_mask_array"):
            arr = getattr(self, name)
            h.update(name.encode())
            if arr is None:
                h.update(b"None")
            else:
                a = np.ascontiguousarray(np.asarray(arr) > 0)
                h.update(str(a.shape).encode())
                h.update(a.tobytes())
        return h.hexdigest()

    def issues(self) -> list[str]:
        """English descriptions of what is missing/invalid (empty == ready)."""
        problems: list[str] = []
        if self.calibration_file is None:
            problems.append("calibration file not set")
        if not self.left or not self.right:
            problems.append("left/right sequences not set")
        elif len(self.left) != len(self.right):
            problems.append(f"sequence length mismatch: {len(self.left)} vs {len(self.right)}")
        elif len(self.left) < 2:
            problems.append("need at least 2 frames")
        if self.roi is None:
            problems.append("ROI not set")
        elif not (self.roi[0] < self.roi[1] and self.roi[2] < self.roi[3]):
            problems.append("ROI is empty (xmin<xmax, ymin<ymax required)")
        return problems

    def validity_issues(self) -> list[str]:
        """Problems with the inputs' CONTENT, as English codes (fix batch V, M8).

        :meth:`issues` checks that every input is SET; this checks that the
        inputs are usable: the calibration loads, the two cameras are not the
        same image files, each camera's first and last frames have one size,
        that size is the one the calibration was made for (when the file
        records it), and a drawn ROI mask matches the images. Header reads and the parsed
        calibration are cached by path, size and modification time
        (:mod:`al_dic_3d.project.image_info`), so this runs on every readiness
        refresh without slowing the interface.
        """
        import numpy as np

        from al_dic_3d.project.image_info import (
            calibration_image_sizes,
            calibration_problem,
            image_size,
        )

        problems: list[str] = []
        calib_sizes: dict[str, tuple[int, int]] = {}
        if self.calibration_file is not None:
            why = calibration_problem(self.calibration_file, self.calibration_format)
            if why:
                problems.append(f"calibration file cannot be read: {why}")
            else:
                calib_sizes = calibration_image_sizes(
                    self.calibration_file, self.calibration_format
                )
        if self.left and self.right and set(map(str, self.left)) & set(map(str, self.right)):
            problems.append("left and right sequences use the same image files")
        sizes: dict[str, tuple[int, int]] = {}
        for cam, files in (("left", self.left), ("right", self.right)):
            if not files:
                continue
            first = image_size(files[0])
            if first is None:
                problems.append(f"{cam} image not readable: {Path(str(files[0])).name}")
                continue
            sizes[cam] = first
            last = image_size(files[-1]) if len(files) > 1 else first
            if last is None:
                problems.append(f"{cam} image not readable: {Path(str(files[-1])).name}")
            elif last != first:
                problems.append(
                    f"{cam} frame sizes differ: {first[0]}x{first[1]} vs {last[0]}x{last[1]}"
                )
            # The run refuses a calibration made for another resolution (binned
            # or cropped images); say so before Run, not after it.
            made_for = calib_sizes.get("L" if cam == "left" else "R")
            if made_for is not None and made_for != first:
                problems.append(
                    f"{cam} calibration was made for {made_for[0]}x{made_for[1]} images, "
                    f"but the {cam} images are {first[0]}x{first[1]}"
                )
        if self.roi_mask_array is not None and "left" in sizes:
            h, w = np.asarray(self.roi_mask_array).shape[:2]
            iw, ih = sizes["left"]
            if (w, h) != (iw, ih):
                problems.append(f"ROI mask is {w}x{h} but the images are {iw}x{ih}")
        return problems

    def readiness_issues(self) -> list[str]:
        """:meth:`issues`, then :meth:`validity_issues` -- what the GUI's Run gates on."""
        return self.issues() + self.validity_issues()

    def is_ready(self) -> bool:
        return not self.issues()

    def _effective_seed_points(self) -> tuple[tuple[float, float], ...]:
        """The placed seed list, falling back to the legacy single ``seed_point``.

        The GUI keeps ``seed_points`` authoritative; a session/TOML that only
        carried ``seed_point`` still yields a one-element list so single-seed
        projects behave identically.
        """
        if self.seed_points:
            return tuple((float(p[0]), float(p[1])) for p in self.seed_points)
        if self.seed_point is not None:
            return ((float(self.seed_point[0]), float(self.seed_point[1])),)
        return ()

    def _effective_seed_point(self) -> tuple[float, float] | None:
        """The primary seed (seed_points[0] else the legacy single seed_point)."""
        pts = self._effective_seed_points()
        return pts[0] if pts else None

    def _write_mask_png(self, array: object | None, out_dir: Path, name: str) -> Path | None:
        """Persist a canvas-painted (H, W) mask array as ``out_dir/name`` PNG."""
        if array is None:
            return None
        out_dir.mkdir(parents=True, exist_ok=True)
        path = out_dir / name
        path.write_bytes(encode_mask_png(array))  # unicode-safe (cv2.imwrite is not)
        return path

    def _write_refinement_mask(self, out_dir: Path) -> Path | None:
        """Persist the brush-painted refinement mask (if any) next to the run."""
        return self._write_mask_png(self.refinement_mask_array, out_dir, "refinement_mask.png")

    def _write_roi_mask(self, out_dir: Path) -> Path | None:
        """Persist the toolbox-drawn ROI mask (if any) next to the run."""
        return self._write_mask_png(self.roi_mask_array, out_dir, "roi_mask.png")

    def build(self) -> RunConfig:
        """Assemble a validated :class:`RunConfig`; raise if requirements are unmet."""
        problems = self.issues()
        if problems:
            raise ValueError("project not ready: " + "; ".join(problems))
        from al_dic_3d.runner import RunConfig

        assert self.calibration_file is not None and self.roi is not None
        out_dir = self.output_dir or self.calibration_file.parent / "out"
        return RunConfig(
            calibration_file=self.calibration_file,
            calibration_format=self.calibration_format,
            left=list(self.left),
            right=list(self.right),
            roi=tuple(self.roi),  # type: ignore[arg-type]
            roi_mask=self._write_roi_mask(out_dir),
            output_dir=out_dir,
            left_masks=list(self.left_masks) if self.left_masks else None,
            right_masks=list(self.right_masks) if self.right_masks else None,
            strategy=self.strategy,
            reference_mode=self.reference_mode,
            ref_update_mode=self.ref_update_mode,
            ref_update_n=self.ref_update_n,
            ref_update_frames=(
                tuple(self.ref_update_frames) if self.ref_update_frames is not None else None
            ),
            winsize=self.winsize,
            winstepsize=self.winstepsize,
            winsize_min=self.winsize_min,
            stereo_search=self.stereo_search,
            stereo_band_px=float(self.stereo_band_px),
            disparity_offset=self.disparity_offset,
            init_guess=self.init_guess,
            seed_point=self._effective_seed_point(),
            seed_points=self._effective_seed_points(),
            quality_gate=self.quality_gate,
            use_global_step=self.use_global_step,
            admm_max_iter=self.admm_max_iter,
            fft_search=self.fft_search,
            fft_auto_expand=self.fft_auto_expand,
            temporal_gate_znssd=float(self.temporal_gate_znssd),
            stereo_znssd_max=float(self.stereo_znssd_max),
            stereo_weak_znssd_max=float(self.stereo_weak_znssd_max),
            stereo_epipolar_max_px=float(self.stereo_epipolar_max_px),
            parallel_cameras=self.parallel_cameras,
            refine_inner=self.refine_inner,
            refine_outer=self.refine_outer,
            refinement_level=self.refinement_level,
            refinement_mask=self._write_refinement_mask(out_dir),
            # The GUI path never computes strain in the pipeline: strain is
            # post-processing (Strain window, Batch C). The TOML/CLI path keeps
            # its [strain].enabled switch for headless users (see load_config).
            compute_strain=False,
            strain_size=self.strain_size,
            rigid_motion_mode=self.rigid_motion_mode,
            rigid_motion_region=(
                self._write_mask_png(
                    self.rigid_motion_region_array, out_dir, "rigid_motion_region.png"
                )
                if self.rigid_motion_mode != "off"
                else None
            ),
            output_prefix=self.output_prefix,
            base_dir=self.calibration_file.parent,
        )
