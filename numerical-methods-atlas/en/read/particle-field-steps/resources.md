# Particles and long-range fields: assignment, kernels and translations

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/particle-field-steps/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [Cloud-in-cell assignment and interpolation](<https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=en>)
- [FFT particle–mesh forces](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=en>)
- [Barnes–Hut octree](<https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en>)
- [Monopole and second-moment expansion](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multipole/?lang=en>)
- [P³M short-range correction](<https://hrkoyama.github.io/numerical-methods-atlas/methods/p3m/?lang=en>)
- [TreePM force splitting](<https://hrkoyama.github.io/numerical-methods-atlas/methods/treepm/?lang=en>)
- [Fast multipole translations](<https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=en>)
- [Particle mesh Ewald / PME](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=en>)
- [Smooth particle mesh Ewald / SPME](<https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [Periodic PM particles: mass, internal force and mesh field](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-particles/?lang=en>)
  availability: run

  Periodic CIC–FFT–CIC calculation for 19 particles stored explicitly in input JSON. Check mass, net internal force, single-particle self-force and integer-box translation; separately compare a sinusoidal density with analytic periodic Poisson fields.
- [Independently coded PIC spatial pipeline](<https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en>)
  availability: run

  Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick.
- [Warm PIC linear Landau damping](<https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-landau-damping/?lang=en>)
  availability: run

  Advance thermal Maxwellian full-f particles and compare damping rate, frequency and signed-field history with qualified independent linear references.
- [Warm PIC two-stream initial growth](<https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-two-stream/?lang=en>)
  availability: run

  Evolve counter-streaming warm Maxwellians; distinguish fixed-window growth and transients using dielectric and Volterra references.
- [Barnes–Hut: 192 particles against direct summation](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/barnes-hut/?lang=en>)
  availability: run

  Static isolated softened-gravity force comparison, not orbital integration, periodic gravity or a timing benchmark.
- [Short-time32body dynamics from a cold Plummer-density sample](<https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=en>)
  availability: run

  Separate time and tree-force errors for the same softened finite-N ODE with independent DOP853/direct-force references and budgets.
- [2D logarithmic FMM with M2M, M2L and L2L](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm/?lang=en>)
  availability: run

  Evaluate a free-space log potential with uniform-quadtree multipole and local expansions and compare with direct sums.
- [FMM: direct and analytic references, order and tree depth](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm-convergence/?lang=en>)
  availability: run

  Compare a 96-particle 2D logarithmic kernel with independent all-pairs sums; measure order/depth, rotation/translation and approximate net-force errors.
- [Actual3D1/r FMM: multilevel translations, force and ownership](<https://hrkoyama.github.io/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=en>)
  availability: run

  Run uncompressed Chebyshev FMM at actual leaf levels2/3 and a separate adaptive configuration; compare independent direct potentials and accelerations.
- [Mesh/order convergence of B-spline smooth PME](<https://hrkoyama.github.io/numerical-methods-atlas/validation/spme/?lang=en>)
  availability: run

  A small smooth-PME example assigns charge with B-splines and evaluates the Ewald reciprocal contribution by FFT.
- [SPME: mesh, interpolation order, mesh phase and conservation](<https://hrkoyama.github.io/numerical-methods-atlas/validation/spme-convergence/?lang=en>)
  availability: run

  Compare B-spline SPME with the same independent theta reference; measure mesh/order/phase effects, charge partition, energy gradients and net force.
- [Cloud-in-cell assignment and interpolation — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/cic/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [FFT particle–mesh forces — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pm/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Barnes–Hut octree — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/barnes-hut/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Monopole and second-moment expansion — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multipole/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Fast multipole translations — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/fmm/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Particle mesh Ewald / PME — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pme/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Smooth particle mesh Ewald / SPME — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/spme/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
