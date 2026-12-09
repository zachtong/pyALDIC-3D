"""Styled colorbar rendering for exported images and animations (Qt-free).

Ported from the 2D platform's ``al_dic.export.colorbar`` (consulted read-only).
The default :class:`ColorbarStyle` reproduces the historical look (a vertical
bar on the right, black background, white text); position, font size, bar
thickness and background are configurable.

3D adaptation: displacement labels carry the METRIC unit ``(mm)`` — 3D
displacements come straight from the calibrated triangulation, so there is no
pixel-size machinery — and strain labels are dimensionless. The GUI passes the
canvas's own label (display unit, velocity rate) through
``FieldImageConfig.label`` so exports read exactly like the canvas.

The bar is drawn with matplotlib's object-oriented API (``Figure`` +
``FigureCanvasAgg``): no pyplot, no global backend switch — safe in export
worker threads (fix batch V, low). A rendering failure RAISES (it used to be
swallowed, exporting an image without its colorbar and without a word).
"""

from __future__ import annotations

from dataclasses import dataclass

import cv2
import numpy as np
from numpy.typing import NDArray

# Field id -> colorbar base label (math notation, not translated prose).
_COLORBAR_FIELD_LABELS: dict[str, str] = {
    "U": "U",
    "V": "V",
    "W": "W",
    "mag": "|D|",
    "velocity": "|V|",
    "exx": "εxx",
    "eyy": "εyy",
    "exy": "εxy",
    "e1": "ε₁",
    "e2": "ε₂",
    "max_shear": "γ max",
    "von_mises": "von Mises",
}

_DISPLACEMENT_FIELDS = {"U", "V", "W", "mag"}


def colorbar_label(field_id: str, unit: str = "mm") -> str:
    """Build a colorbar label with the appropriate unit suffix.

    Displacement fields (``U``/``V``/``W``/``mag``) are metric world-frame
    quantities from the calibrated reconstruction -> ``(mm)``. The velocity
    field's raw values are per FRAME (``(mm/frame)``) unless the caller scales
    them and supplies its own label. Strain fields are dimensionless — no
    unit suffix.
    """
    base = _COLORBAR_FIELD_LABELS.get(field_id, field_id)
    if field_id in _DISPLACEMENT_FIELDS:
        return f"{base} ({unit})"
    if field_id == "velocity":
        return f"{base} ({unit}/frame)"
    return base


@dataclass(frozen=True)
class ColorbarStyle:
    """Appearance of the colorbar appended to exported frames.

    Attributes
    ----------
    position : {"right", "left", "top", "bottom"}
        Where the bar is placed relative to the image.
    font_size : float
        Axis-label font size in points; tick labels are ~85% of this.
    width_ratio : float
        Bar thickness as a fraction of the perpendicular image edge, so the
        bar scales with the image instead of being a fixed number of inches.
    background : {"black", "white"}
        Strip background colour (text/ticks use the contrasting colour).
    """

    position: str = "right"
    font_size: float = 9.0
    width_ratio: float = 0.05
    background: str = "black"
    font_family: str = "sans-serif"

    POSITIONS = ("right", "left", "top", "bottom")
    BACKGROUNDS = ("black", "white")
    # Generic matplotlib families -> always resolvable, never a missing font.
    FONT_FAMILIES = ("sans-serif", "serif", "monospace")


def _render_bar(
    length_px: int,
    thickness_px: int,
    orientation: str,
    cmap_name: str,
    vmin: float,
    vmax: float,
    label: str,
    font_size: float,
    background: str,
    dpi: int,
    font_family: str = "sans-serif",
) -> NDArray:
    """Render a colorbar as a BGR uint8 image via matplotlib (Agg, OO API).

    ``orientation`` is ``"vertical"`` (output ``(length, thickness, 3)``) or
    ``"horizontal"`` (output ``(thickness, length, 3)``). Uses a private
    ``Figure`` + ``FigureCanvasAgg`` pair — never pyplot's global figure
    manager — so concurrent export workers cannot interfere.
    """
    from matplotlib import colormaps
    from matplotlib.backends.backend_agg import FigureCanvasAgg
    from matplotlib.cm import ScalarMappable
    from matplotlib.colors import Normalize
    from matplotlib.figure import Figure

    fg = "white" if background == "black" else "black"
    face = "black" if background == "black" else "white"
    if orientation == "vertical":
        fig_w, fig_h = thickness_px / dpi, length_px / dpi
        adjust = dict(left=0.06, right=0.42, top=0.97, bottom=0.03)
    else:
        fig_w, fig_h = length_px / dpi, thickness_px / dpi
        adjust = dict(left=0.03, right=0.97, top=0.60, bottom=0.40)

    fig = Figure(figsize=(max(0.3, fig_w), max(0.3, fig_h)), dpi=dpi)
    canvas = FigureCanvasAgg(fig)
    ax = fig.add_subplot(1, 1, 1)
    fig.patch.set_facecolor(face)
    try:
        cmap = colormaps[cmap_name]
    except KeyError:
        cmap = colormaps["turbo"]
    sm = ScalarMappable(norm=Normalize(vmin=vmin, vmax=vmax), cmap=cmap)
    sm.set_array([])
    cb = fig.colorbar(sm, cax=ax, orientation=orientation)
    fam = font_family if font_family in ColorbarStyle.FONT_FAMILIES else "sans-serif"
    cb.set_label(label, fontsize=font_size, color=fg, fontfamily=fam)
    cb.ax.tick_params(colors=fg, labelsize=font_size * 0.85)
    ticklabels = cb.ax.get_yticklabels() if orientation == "vertical" else cb.ax.get_xticklabels()
    for t in ticklabels:
        t.set_fontfamily(fam)
    cb.outline.set_edgecolor(fg)
    cb.outline.set_linewidth(0.5)
    fig.subplots_adjust(**adjust)

    canvas.draw()
    thickness_px = _fit_labels(fig, canvas, cb, orientation, adjust, dpi, thickness_px)
    rgba = np.asarray(canvas.buffer_rgba())
    bgr = cv2.cvtColor(rgba, cv2.COLOR_RGBA2BGR)
    # cv2.resize takes (W, H)
    target = (thickness_px, length_px) if orientation == "vertical" else (length_px, thickness_px)
    return cv2.resize(bgr, target)


def _fit_labels(fig, canvas, cb, orientation: str, adjust: dict, dpi: int, thickness: int) -> int:
    """Grow the strip so its tick labels and title are not cut; the new thickness (px).

    The strip used a fixed allowance for the text, so long tick labels (strain
    as a fraction, "-0.0004") were cut at the strip's edge. The bar keeps its
    pixel size and position; only the text side grows.
    """
    renderer = canvas.get_renderer()
    if orientation == "vertical":
        texts = [*cb.ax.get_yticklabels(), cb.ax.yaxis.label]
        need = max((t.get_window_extent(renderer).x1 for t in texts if t.get_text()), default=0.0)
        w0 = fig.get_figwidth() * dpi
        if need + 3.0 <= w0:
            return thickness
        w1 = float(np.ceil(need + 6.0))
        fig.set_size_inches(w1 / dpi, fig.get_figheight())
        fig.subplots_adjust(
            left=adjust["left"] * w0 / w1,
            right=adjust["right"] * w0 / w1,
            top=adjust["top"],
            bottom=adjust["bottom"],
        )
        canvas.draw()
        return max(thickness, int(round(w1 * thickness / w0)))
    texts = [*cb.ax.get_xticklabels(), cb.ax.xaxis.label]
    low = min((t.get_window_extent(renderer).y0 for t in texts if t.get_text()), default=0.0)
    if low >= 3.0:
        return thickness
    h0 = fig.get_figheight() * dpi
    h1 = float(np.ceil(h0 - low + 6.0))
    top_px, bar_px = (1.0 - adjust["top"]) * h0, (adjust["top"] - adjust["bottom"]) * h0
    fig.set_size_inches(fig.get_figwidth(), h1 / dpi)
    fig.subplots_adjust(
        left=adjust["left"],
        right=adjust["right"],
        top=1.0 - top_px / h1,
        bottom=1.0 - (top_px + bar_px) / h1,
    )
    canvas.draw()
    return max(thickness, int(round(h1 * thickness / h0)))


def render_colorbar_strip(
    height: int,
    cmap_name: str,
    vmin: float,
    vmax: float,
    label: str,
    dpi: int = 150,
    font_size: float = 9.0,
    background: str = "black",
    thickness_px: int | None = None,
    font_family: str = "sans-serif",
) -> NDArray:
    """Vertical colorbar strip of the given pixel *height*.

    Plain entry point for callers/tests that want a bare vertical bar.
    ``thickness_px`` defaults to the historical ~1.2 inch width.
    """
    if thickness_px is None:
        thickness_px = int(round(1.2 * dpi))
    return _render_bar(
        height,
        thickness_px,
        "vertical",
        cmap_name,
        vmin,
        vmax,
        label,
        font_size,
        background,
        dpi,
        font_family,
    )


def add_margin(image: NDArray, ratio: float, color: str = "white") -> NDArray:
    """Pad *image* with a uniform border of ``ratio`` * long-edge pixels.

    Used to expand the exported canvas outward (whitespace around the content
    + colorbar) for publication layouts. ``ratio <= 0`` returns the image
    unchanged. ``color`` is ``"white"`` or ``"black"``.
    """
    if ratio <= 0:
        return image
    m = int(round(max(image.shape[:2]) * ratio))
    if m <= 0:
        return image
    value = (255, 255, 255) if color == "white" else (0, 0, 0)
    return cv2.copyMakeBorder(image, m, m, m, m, cv2.BORDER_CONSTANT, value=value)


def attach_colorbar(
    image: NDArray,
    style: ColorbarStyle,
    cmap_name: str,
    vmin: float,
    vmax: float,
    label: str,
    dpi: int = 150,
) -> NDArray:
    """Render a colorbar per *style* and composite it onto *image* (BGR).

    Returns a new image with the colorbar appended on the styled side. A
    rendering failure raises ``RuntimeError`` (it used to return the image
    without its colorbar and without a word, fix batch V) so the export worker
    reports it to the user.
    """
    H, W = image.shape[:2]
    pos = style.position if style.position in ColorbarStyle.POSITIONS else "right"
    bg = style.background if style.background in ColorbarStyle.BACKGROUNDS else "black"
    try:
        if pos in ("right", "left"):
            bar = max(10, int(round(W * style.width_ratio)))
            thickness = bar + int(round(style.font_size * 6.0))
            cb = _render_bar(
                H,
                thickness,
                "vertical",
                cmap_name,
                vmin,
                vmax,
                label,
                style.font_size,
                bg,
                dpi,
                style.font_family,
            )
            if cb.shape[0] != H:
                cb = cv2.resize(cb, (cb.shape[1], H))
            return np.hstack([cb, image] if pos == "left" else [image, cb])
        bar = max(10, int(round(H * style.width_ratio)))
        thickness = bar + int(round(style.font_size * 4.5))
        cb = _render_bar(
            W,
            thickness,
            "horizontal",
            cmap_name,
            vmin,
            vmax,
            label,
            style.font_size,
            bg,
            dpi,
            style.font_family,
        )
        if cb.shape[1] != W:
            cb = cv2.resize(cb, (W, cb.shape[0]))
        return np.vstack([cb, image] if pos == "top" else [image, cb])
    except Exception as exc:
        raise RuntimeError(f"colorbar rendering failed ({type(exc).__name__}: {exc})") from exc
