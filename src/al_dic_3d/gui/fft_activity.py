"""When the temporal-FFT knobs actually bite (A4-1 honesty helper) — Qt-free.

The 3D layer ALWAYS hands the 2D engine an external frame-1 mesh. Since al-dic
1.2 the engine honours ``DICPara.init_guess_mode`` on that path, and the 3D
initial-guess modes map onto it (:func:`al_dic_3d.matching.seed.engine_init_guess_mode`):

* ``init_guess == "fft"`` and ``"seed"`` (point placed or not) run the engine's
  FFT integer search on EVERY frame against its reference; the seed only shapes
  frame 1's ``U0``.
* ``init_guess == "previous"`` warm-starts every frame from the previous
  solution: no FFT runs, except that
* ``reference_mode == "incremental"`` makes every frame a reference switch,
  which clears the warm start and forces FFT regardless of ``init_guess``. The
  ``every_n`` / ``custom`` reference-update policies live only inside
  incremental mode, so they are covered by the mode check.

So only ``accumulative`` + ``previous`` leaves the ``fft_search`` /
``fft_auto_expand`` controls inert. The GUI greys them out in exactly that state
so they can never masquerade as large-motion protection they do not give (and
never greys them out while they are in use: before the al-dic 1.2 port they were
greyed out in accumulative + Starting Points, which now runs FFT every frame).
"""

from __future__ import annotations

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from al_dic_3d.project.draft import ProjectDraft


def has_starting_point(draft: ProjectDraft) -> bool:
    """Whether at least one Starting Point is placed (list or legacy single)."""
    return bool(getattr(draft, "seed_points", None)) or (
        getattr(draft, "seed_point", None) is not None
    )


def effective_init_guess(draft: ProjectDraft) -> str:
    """The initial-guess mode the run will actually use.

    ``"seed"`` without a placed point runs as ``"fft"`` (the runner's
    auto-fallback, :func:`al_dic_3d.matching.seed.resolve_init_guess`); every
    other selection is used as is.
    """
    mode = getattr(draft, "init_guess", "fft")
    if mode == "seed" and not has_starting_point(draft):
        return "fft"
    return mode


def fft_controls_active(draft: ProjectDraft) -> bool:
    """True when ``fft_search`` / ``fft_auto_expand`` can affect the run.

    See the module docstring: everything except accumulative + Previous frame.
    """
    return effective_init_guess(draft) != "previous" or draft.reference_mode == "incremental"
