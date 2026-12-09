"""Animation export as needed for the hydrogel videos (2026-12-09).

The videos made by hand for that test needed: a colorbar fixed over the whole
animation (auto range used to change every frame), H.264 so common players
open the file, all selected fields side by side in one video, and the axes of
each field drawn on it.
"""

from __future__ import annotations

import numpy as np
import pytest

cv2 = pytest.importorskip("cv2")

from al_dic_3d.export import FieldImageConfig, export_animation  # noqa: E402
from al_dic_3d.export import animation as anim  # noqa: E402


@pytest.fixture(scope="module")
def scene(tmp_path_factory):
    from tests import synth_parity

    d = tmp_path_factory.mktemp("anim_src")
    return synth_parity.build_parity_scene(d, img=200, n_frames=4, seed=7)


@pytest.fixture(scope="module")
def result(scene):
    from dataclasses import replace

    from al_dic_3d.runner import load_config, run_pipeline
    from tests import synth_parity

    cfg = replace(load_config(synth_parity.write_config(scene["dir"], scene)), compute_strain=True)
    return run_pipeline(cfg)


@pytest.fixture(scope="module")
def image_files(scene):
    return {
        "L": sorted(str(p) for p in scene["dir"].glob("L_*.png")),
        "R": sorted(str(p) for p in scene["dir"].glob("R_*.png")),
    }


def _h264_available(tmp_path) -> bool:
    w = cv2.VideoWriter(str(tmp_path / "probe.mp4"), cv2.VideoWriter_fourcc(*"avc1"), 5.0, (64, 48))
    ok = w.isOpened()
    w.release()
    return ok


def test_auto_range_is_one_fixed_range_over_the_whole_animation(
    result, image_files, tmp_path, monkeypatch
):
    from al_dic_3d.export.render import field_color_range

    seen: list[tuple[float, float]] = []
    real = anim.attach_colorbar

    def spy(img, style, cmap, vmin, vmax, text):
        seen.append((vmin, vmax))
        return real(img, style, cmap, vmin, vmax, text)

    monkeypatch.setattr(anim, "attach_colorbar", spy)
    export_animation(
        tmp_path,
        "a",
        "20261209000001",
        result,
        image_files,
        [FieldImageConfig(field_id="U")],
        cameras=("L",),
        fmt="gif",
        mesh_step=16,
        output_max_dim=128,
    )
    assert len(seen) == result.reconstruction.n_frames
    assert len(set(seen)) == 1  # one colorbar for every frame
    per_frame = [
        field_color_range(result, "L", "U", k, None, deformed=True)
        for k in range(result.reconstruction.n_frames)
    ]
    lo = min(r[0] for r in per_frame)
    hi = max(r[1] for r in per_frame)
    assert seen[0] == pytest.approx((lo, hi))


def test_mp4_uses_h264_when_the_encoder_exists(result, image_files, tmp_path):
    if not _h264_available(tmp_path):
        pytest.skip("no H.264 encoder in this OpenCV build")
    out = export_animation(
        tmp_path,
        "h",
        "20261209000002",
        result,
        image_files,
        [FieldImageConfig(field_id="U")],
        cameras=("L",),
        fmt="mp4",
        mesh_step=16,
        output_max_dim=128,
    )
    cap = cv2.VideoCapture(str(out[0]))
    fourcc = int(cap.get(cv2.CAP_PROP_FOURCC)).to_bytes(4, "little").decode("ascii", "replace")
    cap.release()
    assert out[0].suffix == ".mp4" and fourcc.lower() in ("avc1", "h264")


def test_combined_video_puts_the_fields_side_by_side(result, image_files, tmp_path):
    single = export_animation(
        tmp_path / "single",
        "s",
        "20261209000003",
        result,
        image_files,
        [FieldImageConfig(field_id="U"), FieldImageConfig(field_id="V")],
        cameras=("L",),
        fmt="gif",
        mesh_step=16,
        output_max_dim=128,
    )
    combined = export_animation(
        tmp_path / "comb",
        "c",
        "20261209000004",
        result,
        image_files,
        [FieldImageConfig(field_id="U"), FieldImageConfig(field_id="V")],
        cameras=("L",),
        fmt="gif",
        mesh_step=16,
        output_max_dim=128,
        combine_fields=True,
    )
    assert [p.name for p in combined] == ["L_U+V.gif"]
    import imageio.v3 as iio

    w_single = sum(iio.imread(p, index=0).shape[1] for p in single)
    first = iio.imread(combined[0], index=0)
    assert first.shape[1] == w_single
    assert iio.improps(combined[0]).shape[0] == result.reconstruction.n_frames


def test_axes_glyph_is_drawn_only_when_asked(result, image_files, tmp_path, monkeypatch):
    drawn: list[tuple[str, str, str]] = []
    real = anim.draw_axes_glyph

    def spy(img, axes):
        drawn.append(axes)
        return real(img, axes)

    monkeypatch.setattr(anim, "draw_axes_glyph", spy)
    common = dict(cameras=("L",), fmt="gif", mesh_step=16, output_max_dim=128)
    cfgs = [FieldImageConfig(field_id="U"), FieldImageConfig(field_id="exx")]
    export_animation(tmp_path / "a", "a", "20261209000005", result, image_files, cfgs, **common)
    assert drawn == []
    export_animation(
        tmp_path / "b", "b", "20261209000006", result, image_files, cfgs, show_axes=True, **common
    )
    n = result.reconstruction.n_frames
    # Displacement: world axes (x right, y down the image, z away from the camera);
    # strain in the default tangent frame: x right, y up, z towards the viewer.
    assert drawn[:n] == [("right", "down", "away")] * n
    assert drawn[n:] == [("right", "up", "towards")] * n


def test_axes_glyph_draws_inside_the_image():
    img = np.full((120, 160, 3), 255, np.uint8)
    out = anim.draw_axes_glyph(img.copy(), ("right", "up", "towards"))
    assert out.shape == img.shape and (out != 255).any()


def test_crop_to_roi_frames_only_the_roi(result, image_files, tmp_path):
    import imageio.v3 as iio

    from al_dic_3d.export.animation import roi_crop_box

    h, w = 200, 200
    mask = np.zeros((h, w), bool)
    mask[60:140, 50:120] = True
    x0, x1, y0, y1 = roi_crop_box(mask, (h, w))
    assert x0 <= 50 and x1 >= 120 and y0 <= 60 and y1 >= 140  # ROI + a margin
    assert (x1 - x0) < w and (y1 - y0) < h
    common = dict(
        cameras=("L",), fmt="gif", mesh_step=16, output_max_dim=400, include_colorbar=False
    )
    cfgs = [FieldImageConfig(field_id="U")]
    full = export_animation(
        tmp_path / "f", "f", "20261209000007", result, image_files, cfgs, **common
    )
    crop = export_animation(
        tmp_path / "c",
        "c",
        "20261209000008",
        result,
        image_files,
        cfgs,
        roi_mask=mask,
        crop_to_roi=True,
        **common,
    )
    a, b = iio.imread(full[0], index=0), iio.imread(crop[0], index=0)
    assert a.shape[:2] == (h, w)  # 200 px image, cap 400: no scaling
    assert b.shape[:2] == (y1 - y0, x1 - x0)


def test_colorbar_widens_to_fit_long_tick_labels():
    from al_dic_3d.export.colorbar import ColorbarStyle, attach_colorbar

    img = np.zeros((300, 200, 3), np.uint8)
    short = attach_colorbar(img, ColorbarStyle(), "turbo", 0.0, 10.0, "U")
    long = attach_colorbar(img, ColorbarStyle(), "turbo", -0.000512, 0.000488, "exx")
    assert long.shape[1] > short.shape[1]  # strip grew for "-0.0004"-style labels
    # The labels are not cut: the rightmost columns of the strip stay background.
    strip = long[:, 200:]
    assert (strip[:, -2:] == strip[0, -1]).all()
