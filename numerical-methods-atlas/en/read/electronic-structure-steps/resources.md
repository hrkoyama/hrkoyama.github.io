# Electronic structure: determine operators, amplitudes and orbitals

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/electronic-structure-steps/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [Hartree–Fock](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=en>)
- [Pulay / DIIS acceleration](<https://hrkoyama.github.io/numerical-methods-atlas/methods/diis/?lang=en>)
- [Pseudopotentials and PAW](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=en>)
- [Coupled cluster / CCSD(T)](<https://hrkoyama.github.io/numerical-methods-atlas/methods/coupled-cluster/?lang=en>)
- [CASSCF and multireference methods](<https://hrkoyama.github.io/numerical-methods-atlas/methods/multireference/?lang=en>)
- [Time-dependent density functional theory / TDDFT](<https://hrkoyama.github.io/numerical-methods-atlas/methods/tddft/?lang=en>)
- [Quantum Monte Carlo](<https://hrkoyama.github.io/numerical-methods-atlas/methods/quantum-monte-carlo/?lang=en>)
- [DMRG and tensor networks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/dmrg/?lang=en>)
- [Car–Parrinello molecular dynamics / CPMD](<https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [Helium: closed-shell HF and exchange-only LDA](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/helium-ground-state/?lang=en>)
  availability: run

  Compare spherical 1s² closed-shell helium HF and spin-unpolarized Dirac exchange-only LDA. No electron correlation, molecules or periodic systems.
- [Hydrogenic formulas and immutable finite-basis helium reference cards](<https://hrkoyama.github.io/numerical-methods-atlas/validation/atomic-reference-cards/?lang=en>)
  availability: run

  Map existing H/He formulas and saved finite-basis references to units, normalization and model limits.
- [H₂ molecular RHF: independent reference, SCF and s-basis refinement](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/h2-rhf/?lang=en>)
  availability: run

  Isolated Born–Oppenheimer nonrelativistic two-electron closed-shell H₂. Compare STO-3G and nested s-Gaussian spaces at three separations. Numerical RHF validation, not molecular DFT, periodic, complete-basis or correct-dissociation validation.
- [Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI](<https://hrkoyama.github.io/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=en>)
  availability: run

  Compare RHF, broken-spin UHF and finite-basis FCI for H2 at two fixed geometries in the same minimal basis.
- [A tiny three-center H3+ RHF / MP2 / FCI example](<https://hrkoyama.github.io/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=en>)
  availability: run

  Demonstrate RHF, MP2 and finite-basis FCI for a tiny fixed three-center H3+ molecule.
- [Periodic-He KS-LDA: Gamma, k meshes, basis and SCF](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-dft/?lang=en>)
  availability: run

  Fixed one-atom simple-cubic He cell (lattice constant 4 bohr, two valence electrons, unpolarized LDA_X plus VWN5, local GTH). A PySCF execution/validation workflow. Eleven settings separately compare k sampling, Gaussian orbital basis, auxiliary FFT grid and SCF; Gamma and 2³ are compared with independent DFTK plane waves. Equilibrium helium, complete-basis, metals and general materials remain unvalidated.
- [Periodic-He₂ forces: analytic derivatives, finite differences and BOMD interface](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/periodic-he-forces/?lang=en>)
  availability: run

  Asymmetric two-He periodic cell with local GTH and LDA exchange plus VWN5. Compare PySCF analytic forces, including Gaussian-basis derivatives, with energy finite differences for all six coordinates and independent DFTK plane waves. Separate force basis, k-point, SCF and FFT refinement. BOMD coverage is a force interface and short step comparison; long NVE, CPMD and general materials remain unvalidated.
- [Immutable periodic-helium energy and force reference audit](<https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=en>)
  availability: run

  Map saved periodic-He energies and six-coordinate forces to unchanged independent references and criteria.
- [A three-wave periodic projector and Fermi-occupation model](<https://hrkoyama.github.io/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=en>)
  availability: run

  Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model.
- [A two-state BO / CP-type model with a short nuclear thermostat coupling](<https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=en>)
  availability: run

  Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath.
- [Hartree–Fock — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hartree-fock/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Pseudopotentials and PAW — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudopotentials/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
- [Car–Parrinello molecular dynamics / CPMD — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/car-parrinello-md/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
