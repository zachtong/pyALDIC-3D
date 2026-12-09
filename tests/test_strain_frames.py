"""Displacement in the strain's own axes, and the pixel scale (hydrogel post-processing).

U, V, W are left-camera components while the strain is reported in each node's
tangent frame (y pointing up the image); the hydrogel figures needed both in
one frame, and the displacement in pixels. A strain result now carries the
per-node frames it used, and exports add the displacement in those frames and
each node's mm-per-pixel scale.
"""

from __future__ import annotations

import numpy as np

from al_dic_3d.reconstruct import Reconstruction3D
from al_dic_3d.strain3d import compute_surface_strain
from al_dic_3d.strain3d.gradients import local_frames


def _tilted_plane():
    ii, jj = np.meshgrid(np.arange(20.0), np.arange(16.0))
    ref_2d = np.column_stack([ii.ravel() * 8.0, jj.ravel() * 8.0])
    x, y = ii.ravel() * 0.5, jj.ravel() * 0.5
    p0 = np.column_stack([x, y, 245.0 + 0.4 * x - 0.2 * y])  # one plane, tilted
    return ref_2d, p0


def _plane_frame(p0):
    n = np.linalg.svd(p0 - p0.mean(0))[2][2]
    n = n if n[2] < 0 else -n
    x = np.array([1.0, 0, 0]) - n[0] * n
    x /= np.linalg.norm(x)
    return np.column_stack([x, np.cross(n, x), n])


def test_local_frames_follow_the_strain_coordinate_modes():
    ref_2d, p0 = _tilted_plane()
    frames = local_frames(ref_2d, p0, 16.5)
    np.testing.assert_allclose(frames, np.broadcast_to(_plane_frame(p0), frames.shape), atol=1e-9)
    assert np.allclose(local_frames(ref_2d, p0, 16.5, coordinate="camera0"), np.eye(3))
    r = _plane_frame(p0)[:, [1, 0, 2]] * np.array([1.0, 1.0, -1.0])
    assert np.allclose(local_frames(ref_2d, p0, 16.5, coordinate="specific", specimen_R=r), r)


def test_strain_result_carries_its_frames_and_the_export_adds_frame_and_pixel_data():
    from al_dic_3d.export.tables import selected_arrays
    from al_dic_3d.runner import RunResult

    ref_2d, p0 = _tilted_plane()
    d = np.column_stack([0.01 * p0[:, 0], 0.0 * p0[:, 1], 0.002 * p0[:, 0]])
    pts = np.stack([p0, p0 + d])
    n = len(p0)
    rec = Reconstruction3D(pts, pts - p0, np.zeros((2, n)), np.zeros((2, n), np.uint8))
    strain = compute_surface_strain(rec, ref_2d, strain_size=5, winstepsize=8)
    assert strain.frames is not None and strain.frames.shape == (n, 3, 3)

    result = RunResult(
        strategy="track_both",
        ref_coords=ref_2d,
        correspondence=None,
        reconstruction=rec,
        strain=strain,
        meta={"left_focal_px": 3700.0},
    )
    arrays = selected_arrays(result, ["U"])
    expected = np.einsum("kni,nij->knj", rec.displacement, strain.frames)
    np.testing.assert_allclose(arrays["U_strain_frame"], expected)
    np.testing.assert_allclose(arrays["strain_frames"], strain.frames)
    np.testing.assert_allclose(arrays["mm_per_px"], p0[:, 2] / 3700.0)
