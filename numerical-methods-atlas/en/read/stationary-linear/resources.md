# Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/stationary-linear/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [Thomas tridiagonal elimination](<https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en>)
- [Jacobi iteration](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=en>)
- [Gauss–Seidel iteration](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-seidel/?lang=en>)
- [Successive over-relaxation / SOR](<https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=en>)
- [Red-black Gauss–Seidel](<https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=en>)
- [Geometric multigrid V-cycle](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [1D Poisson: Dirichlet sine solution and second-order refinement](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=en>)
  availability: run

  Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.
- [Poisson PINN: independent grid error](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=en>)
  availability: run

  Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions.
- [Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products](<https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=en>)
  availability: run

  Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts.
- [Discrete diffusion adjoint and checkpoint replay](<https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=en>)
  availability: run

  Reverse the actual backward-Euler map and compare tangent derivatives, independent high-precision modes and block replay.
- [2D Poisson: CG, multigrid and P1 FEM](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=en>)
  availability: run

  Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.
- [Checkerboard diffusion: shared flux, MG and AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=en>)
  availability: run

  Compare discontinuous-coefficient FV with independent P1 reference fields, separating linear-system residual/forward errors from continuum error.
- [Rotated diffusion: full-tensor Q1, MG and AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=en>)
  availability: run

  Retain nonzero Kxy in the Q1 weak form and compare analytic refinement with MG/AMG convergence for the same matrix.
- [Thomas tridiagonal elimination — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Jacobi iteration — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Gauss–Seidel iteration — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-seidel/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Successive over-relaxation / SOR — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Red-black Gauss–Seidel — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Geometric multigrid V-cycle — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
