"""Weak stereo links rescued by surface consistency (hydrogel post-processing).

On the hydrogel pair the ZNSSD 0.6 ceiling kept 38 % of the ROI: glare that
differs between the two views lowered the correlation of correct matches. A
link between the ceiling and ``weak_znssd_max`` is now accepted when its 3D
point lies on the local surface of the strong links around it (orthogonal
plane, residual <= 4 sigma + 5 um). There 251 of 323 weak links passed, with
the same surface roughness and displacement consistency as the strong ones.
"""

from __future__ import annotations

import numpy as np

from al_dic_3d.calibration import CameraIntrinsics, StereoRig, project_points
from al_dic_3d.matching.contracts import DisparityField
from al_dic_3d.matching.stereo import accept_field

F, B, W, H = 2000.0, 150.0, 1200, 900


def _scene():
    intr = CameraIntrinsics(fx=F, fy=F, cx=W / 2, cy=H / 2)
    rig = StereoRig(
        cameras={"L": intr, "R": intr},
        extrinsics={("L", "R"): (np.eye(3), np.array([B, 0.0, 0.0]))},
    )
    xs, ys = np.meshgrid(np.arange(300.0, 900.0, 16.0), np.arange(200.0, 700.0, 16.0))
    left = np.column_stack([xs.ravel(), ys.ravel()])
    # Back-project onto the plane Z = 800 + 0.1 X (mm) and project into the right camera.
    xn = (left - [W / 2, H / 2]) / F
    z = 800.0 / (1.0 - 0.1 * xn[:, 0])
    pts = np.column_stack([xn * z[:, None], z])
    right = project_points(pts, intr, np.eye(3), np.array([B, 0.0, 0.0]))
    return rig, left, right


def _field(left, right, znssd):
    return DisparityField(
        frame_idx=0,
        left_pts=left,
        d=right - left,
        znssd=np.asarray(znssd, dtype=np.float64),
        valid=np.ones(len(left), dtype=bool),
    )


def test_weak_links_on_the_surface_are_rescued_and_off_surface_ones_are_not():
    rig, left, right = _scene()
    rng = np.random.default_rng(0)
    n = len(left)
    weak = rng.random(n) < 0.3
    wrong = weak & (rng.random(n) < 0.5)
    right = right.copy()
    right[wrong, 0] += 8.0  # along the epipolar row: ~17 mm off the surface
    znssd = np.where(weak, 0.85, 0.05)

    strict, n_z, _ = accept_field(_field(left, right, znssd), rig=rig, znssd_max=0.6)
    assert n_z == weak.sum() and not strict.valid[weak].any()

    stats: dict = {}
    out, n_z2, _ = accept_field(
        _field(left, right, znssd), rig=rig, znssd_max=0.6, weak_znssd_max=1.0, stats=stats
    )
    assert np.array_equal(out.valid, ~wrong)
    assert stats["weak_rescued"] == int((weak & ~wrong).sum())
    assert n_z2 == int(wrong.sum())
    assert np.isnan(out.d[wrong]).all()


def test_weak_links_above_the_weak_ceiling_or_without_a_rig_stay_rejected():
    rig, left, right = _scene()
    znssd = np.full(len(left), 0.05)
    znssd[::5] = 1.3
    out, _, _ = accept_field(_field(left, right, znssd), rig=rig, znssd_max=0.6, weak_znssd_max=1.0)
    assert not out.valid[::5].any()
    znssd[::5] = 0.8
    no_rig, _, _ = accept_field(_field(left, right, znssd), znssd_max=0.6, weak_znssd_max=1.0)
    assert not no_rig.valid[::5].any()


def test_a_weak_link_without_enough_strong_neighbours_stays_rejected():
    rig, left, right = _scene()
    znssd = np.full(len(left), 0.85)
    znssd[:3] = 0.05  # three strong links: no surface to test against
    out, _, _ = accept_field(_field(left, right, znssd), rig=rig, znssd_max=0.6, weak_znssd_max=1.0)
    assert out.valid.sum() == 3
