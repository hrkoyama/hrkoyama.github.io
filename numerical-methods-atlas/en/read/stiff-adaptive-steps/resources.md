# Stiff and adaptive ODE steps: stages, error and rejection

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/stiff-adaptive-steps/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [BDF2](<https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en>)
- [L-stable SDIRK2](<https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en>)
- [IMEX Euler](<https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=en>)
- [Adaptive SDIRK2 / step doubling](<https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=en>)
- [Dormand–Prince RK45](<https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [Robertson kinetics: initial stiffness and actual error](<https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=en>)
  availability: run

  Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references.
- [Van der Pol: an early stiffness transition](<https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=en>)
  availability: run

  Separate local control from global error. The first study met 208 of 209 original targets; the mu = 1 tight adaptive run missed the 2e-5 global goal.
- [Stiff cosine-tracking ODE: SDIRK2](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=en>)
  availability: run

  Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay.
- [Enzyme conservation and QSSA](<https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=en>)
  availability: run

  Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism.
- [RK45: embedded errors, dense output and events](<https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=en>)
  availability: run

  Use analytic damped rotation to test acceptance, rejection, FSAL ownership, dense interpolation and directed event times separately.
- [Hodgkin–Huxley: clamps, rest and firing](<https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=en>)
  availability: run

  Compare analytic clamp gates and a four-state system with segment-owned current.
- [Fisher–KPP: a special-speed exact front](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=en>)
  availability: run

  Separate profile, phase, grid, time and finite-boundary errors.
- [Schnakenberg:2D boundaries and initial modes](<https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en>)
  availability: run

  Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references.
- [Keller–Segel: a manufactured coupled-flux solution](<https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=en>)
  availability: run

  Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers.
- [BDF2 — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [L-stable SDIRK2 — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [IMEX Euler — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Adaptive SDIRK2 / step doubling — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Dormand–Prince RK45 — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
