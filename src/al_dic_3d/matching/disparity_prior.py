"""Automatic stereo disparity prior for runs without a starting point (Qt-free).

Fix batch V (finding H2). Without a placed point, the frame-1 stereo match
searched ``+/- stereo_search`` px around ZERO disparity. On a rig whose
disparity is larger than that box (wide baselines, high resolution) only part
of the ROI matched: a 12 Mpx synthetic rig matched 76 % of its nodes with no
point and 100 % with one. A placed point works because its ~97 px patch is
template-matched over the WHOLE right image. This module does the same
automatically: a few probe patches spread over the left ROI are matched over
the whole right image, checked against the epipolar geometry when a rig is
given, and combined into a per-node search centre -- an affine disparity field
when three or more probes agree, their median otherwise. The usual per-node
NCC search then runs around that centre.

With a calibrated rig the probes are searched along their epipolar curves
instead (hydrogel run, 2026-12-09). On a wide-baseline rig (37 deg, disparity
-672 px) whose views see the surface glare differently, every whole-image probe
locked onto a false peak hundreds of pixels off its epipolar line (NCC
0.53-0.83, against 0.25-0.45 at the true match for the 97 px patch), the rig
check rejected all five and the run matched 0 points. Restricted to the
epipolar band, a 33 px probe still found the true match for only 9 of 16
probes, and the NCC of a hit could not be told from that of a miss. So each
probe keeps its few best peaks along the curve and the probes are combined by
consensus: the field the most probes agree on (RANSAC over constant and
affine disparity models) wins, whatever each probe's own ranking.
"""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np
from numpy.typing import NDArray

from al_dic_3d.matching.seed import SEED_MIN_NCC, SEED_PATCH_HALF, match_seed_patch

#: Probe patches matched over the whole right image.
N_PROBES = 5
#: A probe match further than this from its epipolar line is a false lock. The
#: integer match of a ~97 px patch between two perspectives is only good to a
#: few pixels, so the bound is looser than the 2 px link acceptance.
PRIOR_EPIPOLAR_MAX_PX = 5.0
#: Probes whose disparity is further than this from the affine fit make the
#: fit untrustworthy; the median of the accepted probes is used instead.
MAX_AFFINE_RESIDUAL_PX = 8.0

#: Epipolar search (rig known): more, smaller probes than the whole-image search.
#: A small patch suffers less from the perspective difference between the views.
N_PROBES_EPIPOLAR = 16
EPIPOLAR_PATCH_HALF = 16
#: Half-width of the band around the epipolar curve that is searched (px).
EPIPOLAR_BAND_PX = 3
#: Peaks kept per probe along its curve (the true one is often not the best).
N_CANDIDATES = 3
#: Peaks below this NCC are not candidates.
EPIPOLAR_MIN_NCC = 0.3
#: Share of the probes that must agree on one disparity field.
MIN_CONSENSUS_FRACTION = 0.4
#: Random affine hypotheses tried by the consensus.
N_HYPOTHESES = 2000


@dataclass(frozen=True)
class DisparityPrior:
    """Per-node stereo search centres estimated from probe patches."""

    offsets: NDArray[np.float64]  # (n, 2) [dx, dy] search centre per node
    n_probes: int
    n_accepted: int
    model: str  # "affine" | "constant"
    median: tuple[float, float]
    probes: NDArray[np.float64]  # (k, 2) accepted probe nodes (left pixels)
    shifts: NDArray[np.float64]  # (k, 2) their L -> R matches
    search: str = "whole image"  # "whole image" | "epipolar"

    def describe(self) -> str:
        """One line for the run diagnostics (English, like all compute text)."""
        dx, dy = self.median
        where = " along the epipolar lines" if self.search == "epipolar" else ""
        return (
            f"automatic disparity prior from {self.n_accepted}/{self.n_probes} probe "
            f"patches{where} ({self.model}; median dx={dx:.0f} px, dy={dy:.0f} px)"
        )


def _probe_points(
    points: NDArray[np.float64],
    mask: NDArray[np.float64] | None,
    shape: tuple[int, int],
    half: int,
    n_probe: int,
) -> NDArray[np.float64]:
    """Up to ``n_probe`` nodes spread over the ROI: its centre and four quartiles."""
    h, w = shape
    pts = np.asarray(points, dtype=np.float64).reshape(-1, 2)
    pts = pts[np.isfinite(pts).all(axis=1)]
    if mask is not None and pts.size:
        xi = np.clip(np.round(pts[:, 0]).astype(np.int64), 0, w - 1)
        yi = np.clip(np.round(pts[:, 1]).astype(np.int64), 0, h - 1)
        pts = pts[np.asarray(mask)[yi, xi] > 0]
    inside = (
        (pts[:, 0] >= half)
        & (pts[:, 0] <= w - 1 - half)
        & (pts[:, 1] >= half)
        & (pts[:, 1] <= h - 1 - half)
    )
    if inside.any():
        pts = pts[inside]
    if pts.shape[0] == 0:
        return pts
    centre = pts.mean(axis=0)
    span = pts.max(axis=0) - pts.min(axis=0)
    targets = [centre]
    for sx, sy in ((0.3, 0.0), (-0.3, 0.0), (0.0, 0.3), (0.0, -0.3)):
        targets.append(centre + np.array([sx * span[0], sy * span[1]]))
    chosen: list[int] = []
    for t in targets[: max(1, n_probe)]:
        i = int(np.argmin(np.hypot(pts[:, 0] - t[0], pts[:, 1] - t[1])))
        if i not in chosen:
            chosen.append(i)
    return pts[chosen]


def _grid_probe_points(
    points: NDArray[np.float64],
    mask: NDArray[np.float64] | None,
    shape: tuple[int, int],
    half: int,
    n_probe: int,
) -> NDArray[np.float64]:
    """Up to ``n_probe`` ROI nodes nearest a regular grid over the ROI's bounding box."""
    h, w = shape
    pts = np.asarray(points, dtype=np.float64).reshape(-1, 2)
    pts = pts[np.isfinite(pts).all(axis=1)]
    if mask is not None and pts.size:
        xi = np.clip(np.round(pts[:, 0]).astype(np.int64), 0, w - 1)
        yi = np.clip(np.round(pts[:, 1]).astype(np.int64), 0, h - 1)
        pts = pts[np.asarray(mask)[yi, xi] > 0]
    inside = (
        (pts[:, 0] >= half)
        & (pts[:, 0] <= w - 1 - half)
        & (pts[:, 1] >= half)
        & (pts[:, 1] <= h - 1 - half)
    )
    pts = pts[inside]
    if pts.shape[0] == 0:
        return pts
    k = max(1, int(np.ceil(np.sqrt(n_probe))))
    lo, hi = pts.min(axis=0), pts.max(axis=0)
    fr = (np.arange(k) + 0.5) / k
    chosen: list[int] = []
    for fy in fr:
        for fx in fr:
            t = lo + np.array([fx, fy]) * (hi - lo)
            i = int(np.argmin(np.hypot(pts[:, 0] - t[0], pts[:, 1] - t[1])))
            if i not in chosen:
                chosen.append(i)
    return pts[chosen[:n_probe]]


def _epipolar_curve(rig, p: NDArray[np.float64], shape: tuple[int, int]) -> NDArray[np.float64]:
    """The right-image epipolar curve of left pixel ``p`` (raw pixels, full distortion).

    Depths along the left ray are sampled geometrically from 1 % to 10^4 times
    the baseline; only the part of the curve inside the right image, in front of
    both cameras and within the lens model's valid field is returned.
    """
    from al_dic_3d.calibration import project_points, undistort_points

    intr_l, intr_r = rig.cameras["L"], rig.cameras["R"]
    R_l, T_l = rig.pose("L")
    R_r, T_r = rig.pose("R")
    R = R_r @ R_l.T  # X_R = R X_L + T
    T = T_r - R @ T_l
    h, w = shape
    ray = np.append(undistort_points(np.asarray(p, dtype=np.float64).reshape(1, 2), intr_l)[0], 1.0)
    base = float(np.linalg.norm(T)) or 1.0
    lam = np.geomspace(0.01 * base, 1e4 * base, 20000)
    xr = lam[:, None] * (R @ ray)[None, :] + T[None, :]
    front = xr[:, 2] > 0
    # Beyond the image the distortion polynomial can fold far rays back inside:
    # keep only rays within the normalized field of the right image (+20 %).
    border = np.array(
        [
            [0, 0],
            [w / 2, 0],
            [w - 1, 0],
            [w - 1, h / 2],
            [w - 1, h - 1],
            [w / 2, h - 1],
            [0, h - 1],
            [0, h / 2],
        ],
        dtype=np.float64,
    )
    nb = undistort_points(border, intr_r)
    span = nb.max(axis=0) - nb.min(axis=0)
    lo, hi = nb.min(axis=0) - 0.2 * span, nb.max(axis=0) + 0.2 * span
    with np.errstate(invalid="ignore", divide="ignore"):
        xn = xr[:, :2] / xr[:, 2:3]
    front &= (xn >= lo).all(axis=1) & (xn <= hi).all(axis=1)
    if not front.any():
        return np.empty((0, 2))
    uv = project_points(xr[front], intr_r, np.eye(3), np.zeros(3))
    inside = np.isfinite(uv).all(axis=1)
    inside &= (uv[:, 0] >= 0) & (uv[:, 0] <= w - 1) & (uv[:, 1] >= 0) & (uv[:, 1] <= h - 1)
    return uv[inside]


def _epipolar_peaks(
    left0: NDArray[np.float64],
    right0: NDArray[np.float64],
    p: NDArray[np.float64],
    curve: NDArray[np.float64],
    *,
    half: int = EPIPOLAR_PATCH_HALF,
    band: int = EPIPOLAR_BAND_PX,
    n_peaks: int = N_CANDIDATES,
    min_ncc: float = EPIPOLAR_MIN_NCC,
) -> list[tuple[NDArray[np.float64], float]]:
    """The ``n_peaks`` best NCC peaks of probe ``p`` within ``band`` px of its curve.

    Returns ``[(disparity (2,), ncc), ...]`` best first; peaks are at least one
    patch half-width apart. Empty for a flat or clipped patch or an empty curve.
    """
    import cv2

    h, w = right0.shape
    x, y = int(round(p[0])), int(round(p[1]))
    tmpl = left0[y - half : y + half + 1, x - half : x + half + 1]
    if tmpl.shape != (2 * half + 1, 2 * half + 1) or curve.shape[0] < 2:
        return []
    if float(tmpl.std()) <= 1e-3 * float(left0.std()) + 1e-9:
        return []
    tl = curve - half  # template top-left of each curve point
    bx0 = int(max(0, np.floor(tl[:, 0].min()) - band))
    by0 = int(max(0, np.floor(tl[:, 1].min()) - band))
    bx1 = int(min(w - 2 * half - 1, np.ceil(tl[:, 0].max()) + band))
    by1 = int(min(h - 2 * half - 1, np.ceil(tl[:, 1].max()) + band))
    if bx1 < bx0 or by1 < by0:
        return []
    sub = np.ascontiguousarray(
        right0[by0 : by1 + 2 * half + 1, bx0 : bx1 + 2 * half + 1], dtype=np.float32
    )
    ncc = cv2.matchTemplate(sub, np.ascontiguousarray(tmpl, dtype=np.float32), cv2.TM_CCOEFF_NORMED)
    inband = np.zeros(ncc.shape, dtype=np.uint8)
    poly = np.round(tl - [bx0, by0]).astype(np.int32).reshape(-1, 1, 2)
    cv2.polylines(inband, [poly], False, 1, thickness=2 * band + 1)
    vals = np.where((inband > 0) & np.isfinite(ncc), ncc, -np.inf)
    out: list[tuple[NDArray[np.float64], float]] = []
    for _ in range(n_peaks):
        v, u = np.unravel_index(int(np.argmax(vals)), vals.shape)
        best = float(vals[v, u])
        if not np.isfinite(best) or best < min_ncc:
            break
        d = np.array([bx0 + u - (x - half), by0 + v - (y - half)], dtype=np.float64)
        out.append((d, best))
        vals[max(0, v - half) : v + half + 1, max(0, u - half) : u + half + 1] = -np.inf
    return out


def _assign(
    pred: NDArray[np.float64], candidates: list, tol: float
) -> tuple[NDArray[np.bool_], NDArray[np.float64], float]:
    """Each probe's candidate nearest the model prediction, if within ``tol`` px."""
    n = len(candidates)
    keep = np.zeros(n, dtype=bool)
    chosen = np.full((n, 2), np.nan)
    score = 0.0
    for i, cands in enumerate(candidates):
        best, best_err, best_ncc = None, np.inf, 0.0
        for d, ncc in cands:
            err = float(np.hypot(*(np.asarray(d) - pred[i])))
            if err < best_err:
                best, best_err, best_ncc = d, err, ncc
        if best is not None and best_err <= tol:
            keep[i] = True
            chosen[i] = best
            score += best_ncc
    return keep, chosen, score


def _fit_model(probes: NDArray[np.float64], d: NDArray[np.float64]):
    """Least-squares affine disparity model (constant when < 3 non-collinear points)."""
    a = np.column_stack([np.ones(len(probes)), probes])
    if len(probes) >= 3 and np.linalg.matrix_rank(a) == 3:
        coef, *_ = np.linalg.lstsq(a, d, rcond=None)
        return lambda q: np.column_stack([np.ones(len(q)), q]) @ coef
    med = np.median(d, axis=0)
    return lambda q: np.tile(med, (len(q), 1))


def _consensus(
    probes: NDArray[np.float64],
    candidates: list,
    *,
    tol: float = MAX_AFFINE_RESIDUAL_PX,
    min_fraction: float = MIN_CONSENSUS_FRACTION,
    n_hypotheses: int = N_HYPOTHESES,
    chance: NDArray[np.float64] | None = None,
) -> tuple[NDArray[np.bool_], NDArray[np.float64]]:
    """``(keep, chosen)``: the probes agreeing on one smooth disparity field.

    Hypotheses are every single candidate as a constant field and random
    triples of candidates (three different probes) as an affine field; the one
    most probes agree with (to ``tol`` px; ties by summed NCC) is refined by
    least squares on its agreeing candidates. It is accepted only when at least
    ``max(4, min_fraction * n_probes)`` probes agree (``max(2, n - 1)`` for
    fewer than five probes, constant model only) -- an exact affine fit through
    three random peaks must be confirmed by other probes. ``chance`` (n,) is
    each probe's probability of agreeing with an arbitrary field by accident
    (its candidate count times ``2 tol`` over its curve length): a short curve
    crowded with peaks agrees with almost anything, so the agreement must also
    exceed the expected chance count ``E`` by ``3 sqrt(E) + 1``. ``keep`` is all
    False when no field is accepted.
    """
    probes = np.asarray(probes, dtype=np.float64).reshape(-1, 2)
    n = probes.shape[0]
    none = (np.zeros(n, dtype=bool), np.full((n, 2), np.nan))
    has = [i for i, c in enumerate(candidates) if c]
    if not has:
        return none
    small = n < 5
    need = max(2, n - 1) if small else max(4, int(np.ceil(min_fraction * n)))
    best = (-1, -np.inf, None)

    def consider(pred: NDArray[np.float64]) -> None:
        nonlocal best
        keep, _, score = _assign(pred, candidates, tol)
        k = int(keep.sum())
        if k > best[0] or (k == best[0] and score > best[1]):
            best = (k, score, pred)

    for i in has:
        for d, _ in candidates[i]:
            consider(np.tile(np.asarray(d, dtype=np.float64), (n, 1)))
    if not small and len(has) >= 3:
        rng = np.random.default_rng(0)
        span = np.ptp(probes[has], axis=0).prod() or 1.0
        for _ in range(int(n_hypotheses)):
            tri = rng.choice(has, size=3, replace=False)
            pts = probes[tri]
            e1, e2 = pts[1] - pts[0], pts[2] - pts[0]
            area = 0.5 * abs(e1[0] * e2[1] - e1[1] * e2[0])
            if area < 1e-3 * span:
                continue
            pick = [candidates[t][rng.integers(len(candidates[t]))][0] for t in tri]
            d = np.asarray(pick, dtype=np.float64)
            coef = np.linalg.solve(np.column_stack([np.ones(3), pts]), d)
            consider(np.column_stack([np.ones(n), probes]) @ coef)
    if best[2] is None:
        return none
    keep, chosen, _ = _assign(best[2], candidates, tol)
    for _ in range(2):  # refine on the agreeing candidates
        if keep.sum() == 0:
            break
        if small:
            pred = np.tile(np.median(chosen[keep], axis=0), (n, 1))
        else:
            pred = _fit_model(probes[keep], chosen[keep])(probes)
        keep, chosen, _ = _assign(pred, candidates, tol)
    k = int(keep.sum())
    if k < need:
        return none
    if chance is not None:
        n_def = 3 if (not small and k >= 3) else 1  # probes a hypothesis fits exactly
        rest = np.sort(np.clip(np.asarray(chance, dtype=np.float64), 0.0, 1.0))
        e = float(rest[: max(0, n - n_def)].sum())  # the most generous accidental count
        if k - n_def < e + 3.0 * np.sqrt(max(e, 1e-12)) + 1.0:
            return none
    return keep, chosen


def _field_from(
    good_p: NDArray[np.float64], good_d: NDArray[np.float64], pts: NDArray[np.float64]
) -> tuple[NDArray[np.float64], str, NDArray[np.float64]]:
    """``(offsets, model, median)``: per-node centres from the accepted probes."""
    median = np.median(good_d, axis=0)
    offsets = np.tile(median, (pts.shape[0], 1))
    model = "constant"
    if good_p.shape[0] >= 3:
        a = np.column_stack([np.ones(good_p.shape[0]), good_p])
        if np.linalg.matrix_rank(a) == 3:
            coef, *_ = np.linalg.lstsq(a, good_d, rcond=None)
            resid = np.abs(a @ coef - good_d).max()
            if resid <= MAX_AFFINE_RESIDUAL_PX:
                fin = np.isfinite(pts).all(axis=1)
                offsets[fin] = np.column_stack([np.ones(int(fin.sum())), pts[fin]]) @ coef
                model = "affine"
    return offsets, model, median


def _epipolar_prior(
    left0: NDArray[np.float64],
    right0: NDArray[np.float64],
    pts: NDArray[np.float64],
    mask: NDArray[np.float64] | None,
    rig,
) -> DisparityPrior | None:
    """The rig path: probes searched along their epipolar curves, then consensus."""
    probes = _grid_probe_points(pts, mask, left0.shape, EPIPOLAR_PATCH_HALF, N_PROBES_EPIPOLAR)
    if probes.shape[0] == 0:
        return None

    def candidates(p: NDArray[np.float64]) -> tuple[list, float]:
        curve = _epipolar_curve(rig, p, right0.shape)
        length = float(np.hypot(*np.diff(curve, axis=0).T).sum()) if curve.shape[0] > 1 else 0.0
        return _epipolar_peaks(left0, right0, p, curve), length

    from concurrent.futures import ThreadPoolExecutor

    # cv2.matchTemplate releases the GIL: the probes run concurrently.
    with ThreadPoolExecutor(max_workers=min(len(probes), 8)) as pool:
        found = list(pool.map(candidates, probes))
    cands = [c for c, _ in found]
    tol = MAX_AFFINE_RESIDUAL_PX
    chance = np.array(
        [min(1.0, len(c) * 2.0 * tol / max(length, 2.0 * tol)) for c, length in found]
    )
    keep, chosen = _consensus(probes, cands, tol=tol, chance=chance)
    if not keep.any():
        return None
    good_p, good_d = probes[keep], chosen[keep]
    offsets, model, median = _field_from(good_p, good_d, pts)
    return DisparityPrior(
        offsets=offsets,
        n_probes=int(probes.shape[0]),
        n_accepted=int(keep.sum()),
        model=model,
        median=(float(median[0]), float(median[1])),
        probes=good_p,
        shifts=good_d,
        search="epipolar",
    )


def estimate_disparity_prior(
    left0: NDArray[np.float64],
    right0: NDArray[np.float64],
    points: NDArray[np.float64],
    mask: NDArray[np.float64] | None = None,
    rig=None,
    *,
    n_probe: int = N_PROBES,
    half: int = SEED_PATCH_HALF,
    min_ncc: float = SEED_MIN_NCC,
    epipolar_max_px: float = PRIOR_EPIPOLAR_MAX_PX,
) -> DisparityPrior | None:
    """Per-node L -> R search centres from probe patches, or ``None``.

    With a ``rig`` the probes are searched along their epipolar curves and
    combined by consensus (see the module docstring; ``n_probe``, ``half``,
    ``min_ncc`` and ``epipolar_max_px`` apply to the whole-image search only).
    Without one, each probe's ``(2*half+1)`` patch around a left ROI node is
    matched over the whole right image
    (:func:`al_dic_3d.matching.seed.match_seed_patch`) and matches below
    ``min_ncc`` are rejected. Returns ``None`` when no probe survives, so the
    caller keeps its zero-centred search.
    """
    left0 = np.ascontiguousarray(left0, dtype=np.float64)
    right0 = np.ascontiguousarray(right0, dtype=np.float64)
    pts = np.asarray(points, dtype=np.float64).reshape(-1, 2)
    if rig is not None:
        return _epipolar_prior(left0, right0, pts, mask, rig)
    probes = _probe_points(pts, mask, left0.shape, int(half), int(n_probe))
    if probes.shape[0] == 0:
        return None

    # A flat patch has no defined NCC (OpenCV then reports a meaningless peak):
    # only textured probes are matched.
    floor = 1e-3 * float(left0.std()) + 1e-9

    def match(p: NDArray[np.float64]) -> tuple[float, float] | None:
        x, y = int(round(p[0])), int(round(p[1]))
        patch = left0[max(0, y - half) : y + half + 1, max(0, x - half) : x + half + 1]
        if patch.size == 0 or float(patch.std()) <= floor:
            return None
        # warn=False: a weak probe is expected and simply dropped (and silencing
        # a warning with catch_warnings is not thread-safe on this pool).
        return match_seed_patch(
            left0, right0, (float(p[0]), float(p[1])), half=half, min_ncc=min_ncc, warn=False
        )

    from concurrent.futures import ThreadPoolExecutor

    # cv2.matchTemplate releases the GIL: the probes run concurrently.
    with ThreadPoolExecutor(max_workers=min(len(probes), 5)) as pool:
        shifts = list(pool.map(match, probes))
    keep = np.array([s is not None for s in shifts], dtype=bool)
    if not keep.any():
        return None
    d = np.array([s if s is not None else (np.nan, np.nan) for s in shifts], dtype=np.float64)
    good_p, good_d = probes[keep], d[keep]
    offsets, model, median = _field_from(good_p, good_d, pts)
    return DisparityPrior(
        offsets=offsets,
        n_probes=int(probes.shape[0]),
        n_accepted=int(keep.sum()),
        model=model,
        median=(float(median[0]), float(median[1])),
        probes=good_p,
        shifts=good_d,
    )
