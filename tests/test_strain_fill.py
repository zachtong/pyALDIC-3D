"""Strain on a field with holes: optional gap filling inside the ROI (hydrogel run).

250 of 675 ROI nodes had a 3D point, in patches; with the 33 px gauge and the
0.7 edge trim only 53 nodes kept a strain value and the map was nearly empty.
``fill_nodes`` interpolates the missing reference positions and displacements of
the given nodes first, so every ROI node gets a strain value; the interpolated
ones are flagged in ``StrainResult3D.filled``.
"""

from __future__ import annotations

import numpy as np

from al_dic_3d.reconstruct import Reconstruction3D
from al_dic_3d.strain3d import compute_surface_strain


def _field(holes: bool):
    ii, jj = np.meshgrid(np.arange(30.0), np.arange(24.0))
    ref_2d = np.column_stack([ii.ravel() * 8.0, jj.ravel() * 8.0])
    x, y = ii.ravel() * 0.5, jj.ravel() * 0.5
    p0 = np.column_stack([x, y, 245.0 + 0.3 * x + 0.01 * x * y])
    eps = np.array([0.02, 0.01])  # uniform in-plane stretch
    d = np.column_stack([eps[0] * (x - 7), eps[1] * (y - 6), np.zeros_like(x)])
    pts = np.stack([p0, p0 + d])
    if holes:
        rng = np.random.default_rng(1)
        gone = rng.random(len(x)) < 0.45
        gone |= (np.abs(ref_2d[:, 0] - 120) < 30) & (np.abs(ref_2d[:, 1] - 90) < 30)
        pts[:, gone] = np.nan
    n = len(x)
    rec = Reconstruction3D(pts, pts - pts[0], np.zeros((2, n)), np.zeros((2, n), np.uint8))
    return rec, ref_2d


def test_filling_gives_every_roi_node_a_strain_and_flags_the_filled_ones():
    rec, ref_2d = _field(holes=True)
    missing = ~np.isfinite(rec.points[1]).all(axis=1)
    roi = np.ones(len(ref_2d), dtype=bool)

    plain = compute_surface_strain(rec, ref_2d, strain_size=5, winstepsize=8)
    filled = compute_surface_strain(rec, ref_2d, strain_size=5, winstepsize=8, fill_nodes=roi)

    assert np.isnan(plain.exx[1]).sum() >= missing.sum()
    assert np.isfinite(filled.exx[1]).all()
    assert filled.filled is not None and np.array_equal(filled.filled[1], missing)
    assert not filled.filled[0].any() or np.array_equal(filled.filled[0], missing)
    # A uniform stretch survives the interpolation: exx = e + e^2 / 2 everywhere
    # (the surface tilt makes the tangent x-axis differ slightly from world x).
    full, _ = _field(holes=False)
    truth = compute_surface_strain(full, ref_2d, strain_size=5, winstepsize=8)
    np.testing.assert_allclose(filled.exx[1], truth.exx[1], atol=2e-4)
    np.testing.assert_allclose(filled.eyy[1], truth.eyy[1], atol=2e-4)


def test_nodes_outside_the_roi_are_not_filled():
    rec, ref_2d = _field(holes=True)
    roi = ref_2d[:, 0] < 120.0
    out = compute_surface_strain(rec, ref_2d, strain_size=5, winstepsize=8, fill_nodes=roi)
    measured = np.isfinite(rec.points[1]).all(axis=1)
    assert not out.filled[1][~roi].any()
    assert np.isnan(out.exx[1][~roi & ~measured]).all()


def test_without_fill_nodes_nothing_changes():
    rec, ref_2d = _field(holes=True)
    a = compute_surface_strain(rec, ref_2d, strain_size=5, winstepsize=8)
    assert a.filled is None
