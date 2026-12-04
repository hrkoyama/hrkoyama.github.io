# Coupled fields and particles: shared edges, walls, forces and collisions

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/coupled-field-steps/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [Constrained transport / CT](<https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=en>)
- [GLM divergence cleaning](<https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=en>)
- [Half-way bounce-back](<https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=en>)
- [Godunov SPH / GSPH](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=en>)
- [Particle-in-cell / PIC](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=en>)
- [Radiation transport and moment methods](<https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en>)
- [DSMC and kinetic transport](<https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [Orszag–Tang: CT, GLM and independent Athena++](<https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-independent/?lang=en>)
  availability: run

  Compare CT and GLM density, magnetic field, conservation and div B for the same periodic Orszag–Tang data, against separately executed Athena++.
- [Orszag–Tang: matched CT/GLM and converged independent references](<https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-ot-convergence/?lang=en>)
  availability: run

  Run CT/GLM with the same OT initial cell averages and dt sequence, comparing with separately executed Athena++ references whose mesh/time sensitivities are separated.
- [Late Orszag-Tang: independent reference and compression structure](<https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en>)
  availability: run

  Evolve compressible ideal-MHD Orszag-Tang to T.2 and check density/pressure in interacting compression/shock structure against an independent finite-grid reference.
- [Magnetic loop: independent 2D reference and refinement](<https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en>)
  availability: run

  Compare genuine 2D magnetic-loop transport with final conserved fields from independent Athena++, qualified in space and time.
- [CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium](<https://hrkoyama.github.io/numerical-methods-atlas/validation/ct-glm-smooth-convergence/?lang=en>)
  availability: run

  Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence.
- [Sod-type particle shock tube with Gaussian-convolution GSPH](<https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=en>)
  availability: run

  ActualInutsuka-linear-overlap variablehGSPH approximation withfirstorderpair states, comparedwithdistinctstandardSPHcontrol. Periodictwointerfaces; centralwindowbeforeouterwaves. Not cubic/MUSCLpaperreproduction or plainSPH-pressure-star surrogate.
- [Uniform pressure and acoustics: particle-layout effects in SPH/GSPH](<https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=en>)
  availability: run

  Regular/deterministicallyjitteredperiodicparticles, fixedhSPHcontrol vs adaptivehGSPH. Separateinitialkernelerror and fluidupdate, finiteamplitudeO(A²)linearizedreference remainder. No universalGSPHsuperiorityclaim.
- [Cold-plasma oscillation with electrostatic CIC PIC](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=en>)
  availability: run

  Couple electrons to a 1D periodic grid by CIC, solving Poisson and particle motion self-consistently.
- [PIC: mesh/time convergence, invariants and particle noise](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=en>)
  availability: run

  Separate quiet-start refinement of a cold 1D periodic plasma from independent-seed initial particle noise; record charge, momentum, Gauss diagnostics and energy error.
- [Independently coded PIC spatial pipeline](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en>)
  availability: run

  Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick.
- [Warm PIC linear Landau damping](<https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-landau-damping/?lang=en>)
  availability: run

  Advance thermal Maxwellian full-f particles and compare damping rate, frequency and signed-field history with qualified independent linear references.
- [Warm PIC two-stream initial growth](<https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-two-stream/?lang=en>)
  availability: run

  Evolve counter-streaming warm Maxwellians; distinguish fixed-window growth and transients using dielectric and Volterra references.
- [Discrete-ordinate radiation transport through an absorbing slab](<https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=en>)
  availability: run

  Discretize steady pure-absorption transfer in angle and space, checking Beer–Lambert rays and integrated exit flux.
- [Radiation transport: space/angle convergence and photon statistics](<https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=en>)
  availability: run

  Compare characteristics, independent adaptive integration and photon survival in a pure-absorption slab; separate discrete balance, sampling error and interval coverage.
- [Isotropic scattering in a finite slab](<https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en>)
  availability: run

  Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference.
- [Su–Olson1996 non-equilibrium diffusion](<https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en>)
  availability: run

  Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals.
- [Su–Olson transport with an independently published analytical table](<https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en>)
  availability: run

  Evolve actual signed-angle transport/material exchange and compare with pinned analytical benchmark tables provided by the2023primary author.
- [Two-dimensional absorber shadow and M1 transport](<https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=en>)
  availability: run

  Compare the actual evolved circular-absorber shadow with characteristic chord attenuation, signed-angle transport and nonlinear M1.
- [Opposing beams and information loss in the M1 closure](<https://hrkoyama.github.io/numerical-methods-atlas/validation/opposing-beams2d/?lang=en>)
  availability: run

  Show the M1 limitation in actual opposing-packet evolution; validate the same closed M1 solver independently with a manufactured solution.
- [Conservation and Maxwell relaxation in a homogeneous DSMC collision component](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=en>)
  availability: run

  Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.
- [DSMC collision component: finite-N equilibrium, invariants and statistical error](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en>)
  availability: run

  Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty.
- [Hard-sphere DSMC finite-Kn Couette flow](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=en>)
  availability: run

  Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.
- [Hard-sphere DSMC finite-Kn Fourier heat conduction](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=en>)
  availability: run

  Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.
- [Hard-sphere DSMC Mach2 planar shock](<https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=en>)
  availability: run

  Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.
- [Constrained transport / CT — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/ct/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [GLM divergence cleaning — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/glm/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Half-way bounce-back — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Godunov SPH / GSPH — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Particle-in-cell / PIC — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pic/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Radiation transport and moment methods — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [DSMC and kinetic transport — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
