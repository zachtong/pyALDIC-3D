"""A run records every input needed to repeat it (hydrogel post-processing, 2026-12-09).

The exported parameters of a real run lacked the starting point, the disparity
offset, the ROI mask and the image list; repeating it meant redrawing the mask
and guessing the starting point from the results.
"""

from __future__ import annotations

import json
from dataclasses import replace

import numpy as np
import pytest

pytest.importorskip("al_dic")
cv2 = pytest.importorskip("cv2")

from al_dic_3d.export.params import (  # noqa: E402
    export_params,
    pack_node_mask,
    unpack_node_mask,
)
from al_dic_3d.export.tables import selected_arrays  # noqa: E402


def test_node_mask_round_trips_through_its_text_form():
    rng = np.random.default_rng(3)
    for n in (1, 7, 8, 9, 1102):
        mask = rng.random(n) > 0.4
        text = pack_node_mask(mask)
        assert isinstance(text, str)
        assert np.array_equal(unpack_node_mask(text, n), mask)


def test_a_run_records_its_starting_point_offset_mask_and_images(tmp_path):
    from al_dic_3d.runner import load_config, run_pipeline
    from tests import synth_parity

    scene = synth_parity.build_parity_scene(tmp_path, img=300, n_frames=3, seed=7)
    cfg = load_config(synth_parity.write_config(tmp_path, scene))
    x0, x1, y0, y1 = cfg.roi
    h, w = cv2.imread(
        str(cfg.base_dir / cfg.left[0])
        if isinstance(cfg.left, list)
        else str(sorted(cfg.base_dir.glob(cfg.left))[0]),
        cv2.IMREAD_UNCHANGED,
    ).shape[:2]
    mask = np.zeros((h, w), np.uint8)
    cv2.ellipse(
        mask, ((x0 + x1) // 2, (y0 + y1) // 2), ((x1 - x0) // 2, (y1 - y0) // 2), 0, 0, 360, 255, -1
    )
    mask_path = tmp_path / "roi_mask.png"
    cv2.imwrite(str(mask_path), mask)
    centre = ((x0 + x1) / 2.0, (y0 + y1) / 2.0)
    cfg = replace(
        cfg,
        roi_mask=mask_path,
        init_guess="seed",
        seed_point=centre,
        seed_points=(centre,),
        disparity_offset=(-12.0, 1.5),
    )

    result = run_pipeline(cfg)
    rp = result.meta["run_params"]

    assert rp["seed_points"] == [[centre[0], centre[1]]]
    assert rp["disparity_offset"] == [-12.0, 1.5]
    assert rp["fft_auto_expand"] is cfg.fft_auto_expand
    assert rp["rigid_motion_mode"] == cfg.rigid_motion_mode
    assert rp["roi_mask_file"] == str(mask_path)
    assert len(result.meta["left_images"]) == result.reconstruction.n_frames
    assert len(result.meta["right_images"]) == result.reconstruction.n_frames
    roi_nodes = unpack_node_mask(result.meta["roi_nodes"], result.reconstruction.n_pts)
    assert int(roi_nodes.sum()) == result.meta["n_pts_in_roi"] < result.reconstruction.n_pts
    xi = np.round(result.ref_coords[:, 0]).astype(int)
    yi = np.round(result.ref_coords[:, 1]).astype(int)
    assert np.array_equal(roi_nodes, mask[yi, xi] > 0)

    arrays = selected_arrays(result, ["U"])
    assert arrays["roi_nodes"].dtype == bool and np.array_equal(arrays["roi_nodes"], roi_nodes)
    data = json.loads(export_params(tmp_path, "run", "20261209000000", result).read_text())
    assert data["seed_points"] == [[centre[0], centre[1]]]
    assert data["disparity_offset"] == [-12.0, 1.5]
    assert data["roi_nodes"] == result.meta["roi_nodes"]
