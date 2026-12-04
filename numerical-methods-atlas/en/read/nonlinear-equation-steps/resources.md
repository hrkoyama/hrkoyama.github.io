# Nonlinear equations and optimization: linearize, accept and continue

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/nonlinear-equation-steps/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [Armijo-damped Newton](<https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en>)
- [Newton–Krylov with assembled Jacobian](<https://hrkoyama.github.io/numerical-methods-atlas/methods/newton-krylov/?lang=en>)
- [Gradient and quasi-Newton optimization](<https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en>)
- [Weighted pseudo-arclength continuation](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudo-arclength-continuation/?lang=en>)
- [Jacobian-free Newton-Krylov](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobian-free-newton-krylov/?lang=en>)
- [Dogleg trust regions for fixed small systems](<https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [1D Bratu: Newton–GMRES on the lower branch](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=en>)
  availability: run

  Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.
- [Crossing the Bratu fold with pseudo-arclength continuation](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-continuation/?lang=en>)
  availability: run

  Follow the lower and upper branches of the same one-dimensional Bratu boundary-value problem; check tangents, the fold and spatial error against an independent analytic family.
- [Line search and trust regions from the same difficult starts](<https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=en>)
  availability: run

  Compare Newton, Armijo and dogleg from identical fixed starts, distinguishing roots from stationary nonroots and budget exhaustion.
- [Bratu sensitivity near the discrete fold](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en>)
  availability: run

  At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients.
- [Matrix-free VJP for distributed Bratu coefficients](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=en>)
  availability: run

  Represent8/16/32 spatial controls with two local hat weights per node; compare objective-wise adjoint VJPs with a separate full-sensitivity reference.
- [Robertson kinetics: initial stiffness and actual error](<https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=en>)
  availability: run

  Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references.
- [Robertson conservation DAE and stored official IDA values](<https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=en>)
  availability: run

  Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals.
- [Van der Pol: an early stiffness transition](<https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=en>)
  availability: run

  Separate local control from global error. The first study met 208 of 209 original targets; the mu = 1 tight adaptive run missed the 2e-5 global goal.
- [Consistent initialization and discrete residuals for an index-one DAE](<https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=en>)
  availability: run

  Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch.
- [Enzyme conservation and QSSA](<https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=en>)
  availability: run

  Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism.
- [Bratu comparisons of GN, LM and bounded least squares](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=en>)
  availability: run

  Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions.
- [BFGS and three-pair L-BFGS at known minima](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=en>)
  availability: run

  An eight-dimensional SPD quadratic and three Rosenbrock starts test curvature, strong Wolfe conditions and the current finite-memory action.
- [Noise, model discrepancy and finite gamma paths](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=en>)
  availability: run

  Two independent noise vectors are reused across scales and data contexts. Forty-two fixed fits separate finite-list gamma selection from fixed-gamma local covariance.
- [Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=en>)
  availability: run

  Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts.
- [Armijo-damped Newton — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Newton–Krylov with assembled Jacobian — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/newton-krylov/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Gradient and quasi-Newton optimization — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Weighted pseudo-arclength continuation — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudo-arclength-continuation/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Jacobian-free Newton-Krylov — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobian-free-newton-krylov/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Dogleg trust regions for fixed small systems — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
