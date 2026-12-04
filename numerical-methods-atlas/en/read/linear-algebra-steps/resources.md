# Linear algebra: construct factors, preconditioners and eigenspaces

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/linear-algebra-steps/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [Jacobi / diagonal preconditioning](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=en>)
- [Unpivoted ILU(0)](<https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=en>)
- [Algebraic multigrid / AMG](<https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=en>)
- [QR, SVD and least squares](<https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=en>)
- [Krylov eigenvalue solvers](<https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en>)
- [Partial-pivot LU and mixed-precision refinement](<https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=en>)
- [Cholesky factorization and triangular solves](<https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=en>)
- [Educational MINRES for symmetric-indefinite systems](<https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=en>)
- [Generalized eigenpairs with SciPy LOBPCG](<https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [Matrix-based AMG: distinguish residual and solution error](<https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=en>)
  availability: run

  Build a smoothed-aggregation hierarchy from an SPD matrix alone and run V-cycles. Problems with 7², 15² and 31² unknowns distinguish independent sparse direct solutions, analytic discrete sine modes and second-order convergence to the continuum solution.
- [Checkerboard diffusion: shared flux, MG and AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=en>)
  availability: run

  Compare discontinuous-coefficient FV with independent P1 reference fields, separating linear-system residual/forward errors from continuum error.
- [Rotated diffusion: full-tensor Q1, MG and AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=en>)
  availability: run

  Retain nonzero Kxy in the Q1 weak form and compare analytic refinement with MG/AMG convergence for the same matrix.
- [Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares](<https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-factorization/?lang=en>)
  availability: run

  Original Householder QR and one-sided Jacobi SVD for real tall matrices are checked on ordinary, 10⁶-column-scaled and rank-deficient inputs, against separate LAPACK singular values and minimum-norm least-squares solutions.
- [QR/SVD: prescribed spectra, perturbation gain and numerical rank](<https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-conditioning/?lang=en>)
  availability: run

  Vary condition number from 1 to 2³⁶ for exactly representable 16×4 dyadic matrices, separating reconstruction from forward solution error. Compare LAPACK and separately executed 80/120-digit references for the actual binary64 inputs.
- [Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals](<https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigenvalues/?lang=en>)
  availability: run

  Original Lanczos and Arnoldi on symmetric/nonsymmetric 32×32 and 48×48 matrices measure convergence of the largest-real-part eigenpair over Krylov dimensions 4, 8 and 16, against independent full-matrix LAPACK references.
- [Krylov eigenvalues: cluster subspaces and nonnormal sensitivity](<https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigen-conditioning/?lang=en>)
  availability: run

  Measure Lanczos and Arnoldi with dimensions4/8/16/32 on 48-dimensional clustered symmetric and strongly nonnormal triangular matrices. Distinguish residual, forward error, eigenvalue condition number and invariant subspace.
- [Explicitly restarted Krylov and interior eigenvalues](<https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=en>)
  availability: run

  Explicit restarting and shift-invert are compared using original eigenproblem residuals and counted operator actions.
- [Consistent-mass FEM string eigenpairs](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=en>)
  availability: run

  Consistent-mass P1 string eigenpairs compare an M-inner-product Krylov method and actual SciPy LOBPCG with an independent discrete spectrum.
- [Pivoted LU, Cholesky and iterative refinement](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=en>)
  availability: run

  Exact-rational comparisons separate conditioning, forward and backward error, and pivot growth.
- [Symmetric saddle systems and Schur preconditioning](<https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=en>)
  availability: run

  MINRES and GMRES use the same original-system residual criterion and are checked against the ideal Schur three-point spectrum.
- [Jacobi / diagonal preconditioning — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Unpivoted ILU(0) — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Algebraic multigrid / AMG — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [QR, SVD and least squares — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Krylov eigenvalue solvers — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Partial-pivot LU and mixed-precision refinement — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Cholesky factorization and triangular solves — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Educational MINRES for symmetric-indefinite systems — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Generalized eigenpairs with SciPy LOBPCG — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
