# HLLD: construct a five-wave, four-intermediate-state flux from MHD conservation

Resources for this chapter

https://hrkoyama.github.io/numerical-methods-atlas/en/read/hlld/

Resources explicitly registered to the methods, problems and executions of this chapter.

## Methods

- [HLLD MHD Riemann solver](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=en>)
- [HLL](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en>)
- [HLLE / Einfeldt wave speeds](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=en>)
- [HLLC](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=en>)
- [Roe](<https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=en>)

## Equations

No chapter-specific association is registered. Atlas-wide index: [Equations](https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en)

## Problem figures

No chapter-specific association is registered. Atlas-wide index: [Test problems by name and figure](https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en)

## Exact / reference solutions

No chapter-specific association is registered. Atlas-wide index: [Exact and reference solutions](https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en)

## Code and validation

- [Late Orszag-Tang: independent reference and compression structure](<https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en>)
  availability: run

  Evolve compressible ideal-MHD Orszag-Tang to T.2 and check density/pressure in interacting compression/shock structure against an independent finite-grid reference.
- [Brio–Wu: HLLD and a conservatively restricted numerical reference](<https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/brio-wu/?lang=en>)
  availability: run

  Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts.
- [Brio–Wu against an independent HLLD implementation](<https://hrkoyama.github.io/numerical-methods-atlas/validation/brio-independent/?lang=en>)
  availability: run

  Compare the published HLLD-MC finite-volume code with Brio–Wu reference data independently produced by Athena++ at a pinned commit.
- [Circular Alfven wave: full-state refinement](<https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=en>)
  availability: run

  Evolve all eight conserved variables and compare circular polarization, including nonzero Bz/vz, against analytic cell means.
- [Magnetic loop: independent 2D reference and refinement](<https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en>)
  availability: run

  Compare genuine 2D magnetic-loop transport with final conserved fields from independent Athena++, qualified in space and time.
- [HLLD MHD Riemann solver — code and checks](<https://hrkoyama.github.io/numerical-methods-atlas/methods/hlld/?lang=en#method-execution-en>)
  availability: source

  Method-specific editions and related sources; fixed-input runs are listed separately.
