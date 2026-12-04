# Spatial constructions: finite elements, residuals, characteristics and fractions

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/spatial-assembly-steps/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [Continuous P1 Galerkin FEM](<https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=en>)
- [Scalar residual distribution](<https://hrkoyama.github.io/numerical-methods-atlas/methods/residual-distribution/?lang=en>)
- [Volume-of-fluid / VOF](<https://hrkoyama.github.io/numerical-methods-atlas/methods/vof/?lang=en>)
- [Q1 FEM for scalar diffusion and mapped vector BVPs](<https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=en>)
- [Semi-Lagrangian transport: a limited prescribed sphere rotation](<https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [2D Poisson: CG, multigrid and P1 FEM](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=en>)
  availability: run

  Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.
- [2D spectral-element Poisson: P1 FEM comparison and h/p refinement](<https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=en>)
  availability: run

  Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.
- [L-corner P1 FEM: grading and separate mesh distortion](<https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=en>)
  availability: run

  Solve a harmonic reentrant-corner field with actual2D P1 FEM; compare matched-DOF uniform/grading and separate smooth-square mesh distortion.
- [Annular variable-viscosity vector PDE MMS](<https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=en>)
  availability: run

  Actually solve variable-viscosity stress divergence on an annulus; check velocity, strain, physical traction and work.
- [Rotated diffusion: full-tensor Q1, MG and AMG](<https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=en>)
  availability: run

  Retain nonzero Kxy in the Q1 weak form and compare analytic refinement with MG/AMG convergence for the same matrix.
- [Williamson-type spherical rotation: tilted axes and pole crossing](<https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=en>)
  availability: run

  Limitedprescribedscalartransport, radius1/3 nondimensionalvariant; not nonlinearSWE or exact1992fullpaperreproduction. Nair1999 selectedformulascrosscheck; bilinear method isAtlasoriginal.
- [Continuous P1 Galerkin FEM — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Scalar residual distribution — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/residual-distribution/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Q1 FEM for scalar diffusion and mapped vector BVPs — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Semi-Lagrangian transport: a limited prescribed sphere rotation — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
