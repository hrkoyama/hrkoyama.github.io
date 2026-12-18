# Benchmark backlog: verify each problem, publish in batches

Track 98 survey proposals and five shared curation tasks. Complete each unit with references, code, checks and an informative figure. These include extensions and citation work; they are not 103 entirely unimplemented methods.

English translation of the preserved Japanese survey record. Historical statements and review limits retain their original scope. Current workflow states and completion evidence are separate.

Japanese original: https://hrkoyama.github.io/numerical-methods-atlas/backlog/index.md
Translation source: https://hrkoyama.github.io/catalog/translations/atlas-benchmark-survey.en.json

## Shared: references, citation and reproduction

### Register existing verified solutions as reference-solution cards

ID: common-reference-cards · P0 · Verified · Reference curation

Coverage at the time of the survey: Insufficient organization or registration.

Status recorded in the survey:

Bratu, the harmonic oscillator, stiff-cosine, hydrogen and related examples already have analytic or reference foundations. Absence from the 18-entry list does not mean that no solution exists. Connect conditions, equations, figures, execution and sources as one record.

Proposed additions and minimum checks:

- Bratu, the harmonic oscillator, stiff-cosine, hydrogen and related examples already have analytic or reference foundations. Absence from the 18-entry list does not mean that no solution exists. Connect conditions, equations, figures, execution and sources as one record.

Scope and limitations:

Scoped additions on 2026-11-25: four existing reference cards for Bratu, the harmonic oscillator, stiff-cosine and hydrogenic atoms were linked to actual fixed parameters, sampling, earlier releases/input SHAs, figures and execution. No new numerical calculations were performed.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/solutions/index.json`
- `numerical-methods-atlas/problems/bratu/index.json`

Sources and review scope:


Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/catalog/atlas-reference-supplements.json",
    "/catalog/atlas-problem-links.json"
  ],
  "proof": [
    "/catalog/atlas-reference-metadata.json",
    "/code/numerical-methods-atlas/2026-11-22/verification.json",
    "/code/quantum-atoms/2026-11-21/verification.json"
  ],
  "note": "確認した対象・出典/入力/旧配布版SHAに基づく限定したメタデータ修正。既存Bratu・調和振動子・stiff-cosine・水素型原子の4参照カードを、実固定パラメータ・標本化・旧配布版/入力SHA・図・実行へ結びました。新規数値実行ではありません。"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#common-reference-cards-en

### Distinguish sources for the problem, solution derivation, numerical method and reference implementation

ID: common-citation-roles · P0 · Verified · Reference curation

Coverage at the time of the survey: Insufficient source documentation.

Status recorded in the survey:

Expand reference cards containing only URL arrays with authors, year, title, DOI, relevant equations/sections and conditions. For elementary solutions, cite reliable textbooks and substitution checks. For manufactured solutions, show the chosen field and derived forcing/boundaries. Do not invent an original paper.

Proposed additions and minimum checks:

- Expand reference cards containing only URL arrays with authors, year, title, DOI, relevant equations/sections and conditions. For elementary solutions, cite reliable textbooks and substitution checks. For manufactured solutions, show the chosen field and derived forcing/boundaries. Do not invent an original paper.

Scope and limitations:

Scoped additions on 2026-11-25: citation roles and the material actually inspected were added to the earlier 18 cards, while citations in the earlier 97 cards were retained. This does not claim that every original paper or original exact-solution source was read in full or definitively established.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/solutions/index.json` · cases[*].sources

Sources and review scope:


Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/catalog/atlas-reference-metadata.json"
  ],
  "proof": [
    "/numerical-methods-atlas/assets/reference-solutions.json",
    "/numerical-methods-atlas/references.json"
  ],
  "note": "確認した対象・出典/入力/旧配布版SHAに基づく限定したメタデータ修正。旧18カードに引用役割と実際の閲読範囲を付記し、旧97カードの引用を保持しました。全原著や原厳密解出典を通読・確定したとは扱いません。"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#common-citation-roles-en

### Distinguish continuous exact, semi-analytic, manufactured, discrete exact and independent numerical references

ID: common-reference-kinds · P0 · Verified · Reference curation

Coverage at the time of the survey: Extend the shared specification.

Status recorded in the survey:

Record root-finding/quadrature errors for semi-analytic solutions and the resolution, tolerances and edition of independent references. Distinguish a finer-grid result from the same code from an independent reference. Match point values/cell averages, units, geometry, boundaries and time.

Proposed additions and minimum checks:

- Record root-finding/quadrature errors for semi-analytic solutions and the resolution, tolerances and edition of independent references. Distinguish a finer-grid result from the same code from an independent reference. Match point values/cell averages, units, geometry, boundaries and time.

Scope and limitations:

Scoped additions on 2026-11-25: of the 119 cards preceding the 19 cases added in this round, 31 were assigned precise reference types and 88 remained explicitly unclassified. Continuous exact solutions, discrete exact references, independent numerical references and self-convergence are not treated as equivalent.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json`
- `numerical-methods-atlas/solutions/index.json`

Sources and review scope:


Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/catalog/atlas-reference-metadata.json"
  ],
  "proof": [
    "/catalog/atlas-reference-supplements.json"
  ],
  "note": "確認した対象・出典/入力/旧配布版SHAに基づく限定したメタデータ修正。今回の19ケースを加える前の119カードのうち31を精密な参照種別へ分類し、88は明示的な未分類として残しました。連続厳密解・離散厳密参照・独立数値参照・自己収束を同一視しません。"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#common-reference-kinds-en

### Complete every test with inputs, errors, convergence and acceptance criteria

ID: common-reproducible-package · P0 · Verified · Reference curation

Coverage at the time of the survey: Extend the shared specification.

Status recorded in the survey:

Go beyond figures alone: retain fixed inputs, reference-evaluation code, CSV/JSON results, error norms, conserved quantities, failure/stopping reasons and reproduction commands together. Separate spatial, temporal, iterative and sampling errors. Do not impose smooth-solution convergence orders uniformly on discontinuous solutions.

Proposed additions and minimum checks:

- Go beyond figures alone: retain fixed inputs, reference-evaluation code, CSV/JSON results, error norms, conserved quantities, failure/stopping reasons and reproduction commands together. Separate spatial, temporal, iterative and sampling errors. Do not impose smooth-solution convergence orders uniformly on discontinuous solutions.

Scope and limitations:

Scoped additions on 2026-11-25: a SHA-bound contract registry was created for the earlier 63 groups and 138 cases, retaining 7819 saved decisions and the original study-goal outcomes. There are acceptance/pre-run materials for 52 groups and embedded-only evidence for 11. Of the 13 groups without acceptance.json, level-set/sem-fr have pre-run materials. No retrospective preregistration or new convergence verification is fabricated.

Evidence and passages checked in the survey:

- `catalog/atlas-execution-examples.json`
- `numerical-methods-atlas/validation/index.json`

Sources and review scope:


Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/catalog/atlas-legacy-reference-contracts-2026-11-25.json"
  ],
  "proof": [
    "/catalog/atlas-legacy-reference-registry-2026-11-25.json"
  ],
  "note": "確認した対象・出典/入力/旧配布版SHAに基づく限定したメタデータ修正。旧63群138ケースのSHA付き契約台帳を作り、保存判定7819件と元のstudy-goal成否を保持しました。52群はacceptance/pre-run資料あり、11群はembedded-only。acceptance.jsonなし13群のうちlevel-set/sem-frにはpre-run資料があります。後付けの事前凍結や新しい収束検証を作りません。"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#common-reproducible-package-en

### Propose a correction to the obsolete unimplemented-status note in the original FMM record

ID: common-stale-reference-note · P0 · Verified · Reference curation

Coverage at the time of the survey: Insufficient source documentation.

Status recorded in the survey:

greengard1987.note says M2L and the FMM solver are unimplemented, although a current 2D log FMM and convergence verification exist. Reconcile the note with the current scoped implementation while preserving the extent of the original paper actually used. This survey itself did not modify the site.

Proposed additions and minimum checks:

- greengard1987.note says M2L and the FMM solver are unimplemented, although a current 2D log FMM and convergence verification exist. Reconcile the note with the current scoped implementation while preserving the extent of the original paper actually used. This survey itself did not modify the site.

Scope and limitations:

Scoped additions on 2026-11-25: only the current note for Greengard–Rokhlin (1987) was aligned with the scoped 2D log M2L/FMM and 3D inverse-r implementations. The original paper, earlier releases and other bibliographic records were retained.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/references.json` · greengard1987
- `catalog/atlas-methods.json` · fmm

Sources and review scope:


Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/numerical-methods-atlas/references.json"
  ],
  "proof": [
    "/catalog/atlas-execution-examples.json",
    "/numerical-methods-atlas/validation/releases.json"
  ],
  "note": "確認した対象・出典/入力/旧配布版SHAに基づく限定したメタデータ修正。Greengard–Rokhlin(1987)の現行noteだけを限定した2D log M2L/FMMと3D inverse-r実装の現状に合わせ、原著・旧配布版・その他書誌を保持しました。"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#common-stale-reference-note-en

## Compressible flow and strong shocks

### Noh problem: converging flow and a strong outward shock

ID: compressible-fluid-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Fixed inputs for zero-initial-pressure 1D planar, cylindrical and spherical symmetry, and actual 2D Cartesian calculations over the full square, have been published. Earlier releases, criteria and failure histories are retained. Figures and ZIPs at the public URLs and Linux reruns were also checked.

Proposed additions and minimum checks:

- Start with planar 1D and fixed gamma=5/3; measure shock position/speed, density compression, conservation, and overheating at the origin or reflecting wall.
- Verify geometric source terms and origin regularity separately for cylindrical and spherical symmetry; where feasible, also measure symmetry breaking in multidimensional Cartesian calculations.
- Distinguish cell averages from point values, use volume-weighted errors, and separate errors near the shock from errors near the origin.
- Distinguish the exact cold limit p0=0 from a positive-pressure approximation. The existing Euler implementation rejects p<=0; do not silently add a floor and call the result exact Noh.

Scope and limitations:

The completed publication covers fixed zero-initial-pressure 1D planar, cylindrical and spherical cases and actual 2D Cartesian calculations over the full square. Every release, acceptance criterion, failure history, overheating error and directional difference is retained. Future extensions such as shifting the origin, general perturbation stability and 3D Cartesian calculations are outside this completed scope and remain unverified.

Evidence and passages checked in the survey:

- `catalog/atlas-test-problems.json`
  No Noh ID was present.
- `numerical-methods-atlas/en/read/reference-solutions/index.html` · reference-solutions
  Noh appeared only under future extensions.
- `code/numerical-methods-atlas/2026-11-21/numart/equations.py` · Euler.primitive
  Nonpositive pressure is rejected.

Sources and review scope:

- [Noh (1987), Errors for calculations of strong shocks using an artificial viscosity and an artificial heat flux](<https://www.sciencedirect.com/science/article/pii/002199918790074X>)
  Publisher search results were used to check the authors, JCP 72, 78–120, DOI and abstract mentioning excessive wall heating. Direct opening returned 403; the full paper was not read.
- [LANL ExactPack official Noh solver](<https://github.com/lanl/ExactPack/blob/master/exactpack/solvers/noh/noh1.py>)
  Selected checks covered geometry=1/2/3, default gamma=5/3, shock_location and the density formula. Although the API accepts general gamma, the pressure implementation contains 4**geometry/3. Start independent comparisons at the default gamma rather than trusting unverified API generality.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23-r5/noh/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23-r5/noh/inputs.json",
    "/code/validated-examples/2026-11-23-r5/noh/acceptance.json",
    "/code/validated-examples/2026-11-23-r5/noh/spherical-acceptance.json",
    "/code/validated-examples/2026-11-23-r5/noh/pre-run-contract-spherical.json",
    "/code/validated-examples/2026-11-23-r5/noh/pre-run-contract-spherical-revision03.json",
    "/code/validated-examples/2026-11-23-r2/noh-cartesian/inputs.json",
    "/code/validated-examples/2026-11-23-r2/noh-cartesian/acceptance.json",
    "/code/validated-examples/2026-11-23-r2/noh-cartesian/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23-r5/noh/results/noh-shock-preview.png",
    "/code/validated-examples/2026-11-23-r5/noh/results/noh-shock.png",
    "/code/validated-examples/2026-11-23-r5/noh/results/noh-shock-errors.png",
    "/code/validated-examples/2026-11-23-r5/noh/results/noh-spherical-budget.png",
    "/code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d-preview.png",
    "/code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d.png"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#noh-ja",
  "execution": "/numerical-methods-atlas/validation/noh-cartesian-2d/?lang=ja",
  "code": [
    "/code/validated-examples/2026-11-23-r5/noh/noh_solver.py",
    "/code/validated-examples/2026-11-23-r5/noh/noh_reference.py",
    "/code/validated-examples/2026-11-23-r2/noh-cartesian/cartesian_solver.py",
    "/code/validated-examples/2026-11-23-r2/noh-cartesian/cartesian_reference.py"
  ],
  "references": [
    "/numerical-methods-atlas/solutions/?lang=ja#solution-noh-ja",
    "/code/validated-examples/2026-11-23-r5/noh/exactpack-reference.json",
    "/code/validated-examples/2026-11-23-r5/noh/exactpack-reference-receipt.json"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#compressible-fluid-1-en

### Sedov–Taylor point blast

ID: compressible-fluid-2 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Added fixed 1D spherical inputs, a semi-analytic reference, independent ExactPack point values, figures and code. The initial Linux rerun failed because of an overflow warning in an intermediate CFL ratio. That failure and the earlier release were retained; the new r2 uses an equivalent CFL calculation. All 23 checks and all 4 calculations were rerun without changing inputs or acceptance thresholds. Revised r2 was published on the designated HR site. Verification also covered 458 public-ZIP-only Linux checks, including 23 Sedov checks and 48 decisions across all 4 calculations, plus anonymous-download comparisons.

Proposed additions and minimum checks:

- Compare the normalization of fixed explosion energy, the self-similar shock radius, and density/pressure/velocity.
- Separate the error from depositing energy over a finite cell radius from PDE grid error; construct references using spherical volume averages.
- Report low density/negative pressure, total energy, spherical symmetry and the central singularity.

Scope and limitations:

The lightweight verification is limited to 128/256/512 spherical shells and deposition-radius sensitivities .03/.015 on the same finest grid. After succeeding on Mac, r1 failed when a public-ZIP Linux production run under -Werror treated an overflow warning as an exception. r2 avoids intermediate overflow using the equivalent CFL expression 1/max(wave speed/width), without relaxing numerical criteria. A model difference remains between finite deposition radius and an ideal point source; the slope is not a pure spatial convergence order. Complete separation of continuum limits, actual 2D Cartesian evolution, asymmetric stability, other gamma values and ambient density gradients remain unverified. Published status refers only to the completed lightweight checks for these fixed inputs.

Evidence and passages checked in the survey:

- `catalog/atlas-test-problems.json`
  No Sedov ID was present.
- `numerical-methods-atlas/en/read/reference-solutions/index.html` · reference-solutions
  Sedov was mentioned only as future work.

Sources and review scope:

- [LANL ExactPack: official benchmark collection and references](<https://github.com/lanl/ExactPack>)
  The official README was checked for Noh/Sedov/Guderley and its reference list. This is a candidate for addition and cross-verification, not an existing Atlas dependency or an already completed comparison.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23-r2/sedov/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23-r2/sedov/inputs.json",
    "/code/validated-examples/2026-11-23-r2/sedov/acceptance.json",
    "/code/validated-examples/2026-11-23-r2/sedov/pre-run-contract.json",
    "/code/validated-examples/2026-11-23-r2/sedov/reference-contract.json",
    "/code/validated-examples/2026-11-23-r2/sedov/contract-r1.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast-preview.png",
    "/code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast.png"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#sedov-ja",
  "execution": "/numerical-methods-atlas/validation/sedov-blast/?lang=ja",
  "code": [
    "/code/validated-examples/2026-11-23-r2/sedov/run.py",
    "/code/validated-examples/2026-11-23-r2/sedov/sedov_solver.py",
    "/code/validated-examples/2026-11-23-r2/sedov/reference_sedov.py"
  ],
  "references": [
    "/numerical-methods-atlas/solutions/?lang=ja#solution-sedov-ja",
    "/code/validated-examples/2026-11-23-r2/sedov/exactpack-receipt.json",
    "/code/validated-examples/2026-11-23-r2/sedov/exactpack-snapshot.json",
    "https://github.com/hrkoyama/hrkoyama.github.io/actions/runs/45109504662",
    "https://github.com/hrkoyama/hrkoyama.github.io/actions/runs/45111190625"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#compressible-fluid-2-en

### Double Mach / forward-step grid and independent-reference verification

ID: compressible-fluid-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input Double Mach reflection and forward-step calculations with three-grid comparisons, independent finite-volume references, conservation budgets, figures and executable code. The forward-step reference is a new independent C++17 MUSCL/HLL/Heun run; the initial 120-second timeout at reference Ny160 is retained. Only unnecessary diagnostic-string allocations were corrected, and arrays agreed bit for bit with the earlier Ny80 run. No special corner entropy correction was used. Changes in local entropy extrema and the nonmonotone maximum density difference over the whole fluid region are retained.

Proposed additions and minimum checks:

- Freeze the existing initial conditions and boundary treatment, then compare shock positions, conservation errors and the wall jet on a small set of grids.
- Retain the result as a finite-grid numerical reference from independent code; do not call it an exact 2D solution.
- Do not mix calculations that fail to reach the requested time with successful runs.

Scope and limitations:

The published stages to date are lightweight fixed-input Double Mach reflection and forward-step examples. The Double Mach reference reuses an earlier run; the forward-step reference is a new independent C++ calculation. Distinguish the uncorrected-corner forward-step setup from the original paper's corner-corrected PPM result. High-resolution wall jets, slip lines, vortices, full-pattern convergence and guarantees for general conditions remain unverified. Published status refers only to completed lightweight verification of these fixed inputs.

Evidence and passages checked in the survey:

- `catalog/atlas-test-problems.json` · double-mach/forward-step
  A computed image existed, but no connection to the standard runner was present.
- `numerical-methods-atlas/en/read/double-mach/index.html` · double-mach
  The coarse-grid HLL image explicitly states that full-pattern convergence and independent comparison were not achieved.

Sources and review scope:

- [Woodward and Colella (1984), The numerical simulation of two-dimensional fluid flow with strong shocks](<https://doi.org/10.1016/0021-9991(84)90142-6>)
  Cited bibliographically as the original source of the problem. No claim is made of directly reading the entire original paper in detail. Fixed forward-step settings and the distinction in corner treatment were checked against the selected Cockburn–Shu passages listed below.
- [Cockburn and Shu (1991), The P¹-RKDG Method for Two-Dimensional Euler Equations of Gas Dynamics, NASA CR187542 / ICASE91-32](<https://ntrs.nasa.gov/api/citations/19910015505/downloads/19910015505.pdf>)
  Selected text in Example 2 on printed page 7/PDF page 11 and Fig. 3 on printed page 8/PDF page 12 was checked for Mach 3, geometry, initial/inflow values, T4 and the distinction between including and omitting special corner treatment. This implementation has no corner correction. No figures were reproduced and no RKDG code was executed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/forward-step/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/double-mach/inputs.json",
    "/code/validated-examples/2026-11-23/double-mach/acceptance.json",
    "/code/validated-examples/2026-11-23/double-mach/pre-run-contract.json",
    "/code/validated-examples/2026-11-23/double-mach/references/independent-reuse.json",
    "/code/validated-examples/2026-11-23/forward-step/inputs.json",
    "/code/validated-examples/2026-11-23/forward-step/acceptance.json",
    "/code/validated-examples/2026-11-23/forward-step/pre-run-contract.json",
    "/code/validated-examples/2026-11-23/forward-step/references/independent-execution.json",
    "/code/validated-examples/2026-11-23/forward-step/contract-before-reference-performance.json",
    "/code/validated-examples/2026-11-23/forward-step/reference-data-qualification.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection-preview.png",
    "/code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection.png",
    "/code/validated-examples/2026-11-23/forward-step/results/forward-step-m3-preview.png",
    "/code/validated-examples/2026-11-23/forward-step/results/forward-step-m3.png"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#forward-step-ja",
  "execution": "/numerical-methods-atlas/validation/forward-step-m3/?lang=ja",
  "code": [
    "/code/validated-examples/2026-11-23/double-mach/run.py",
    "/code/validated-examples/2026-11-23/double-mach/dm_solver.py",
    "/code/validated-examples/2026-11-23/forward-step/run.py",
    "/code/validated-examples/2026-11-23/forward-step/fs_solver.py"
  ],
  "references": [
    "/numerical-methods-atlas/solutions/?lang=ja#solution-double-mach-ja",
    "/code/validated-examples/2026-11-23/double-mach/references/independent-reuse.json",
    "/code/validated-examples/2026-11-23/double-mach/references/quality.json",
    "https://doi.org/10.1016/0021-9991(84)90142-6",
    "/code/validated-examples/2026-11-23/double-mach/verification.json",
    "/numerical-methods-atlas/validation/double-mach-reflection/?lang=ja",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-forward-step-ja",
    "/code/validated-examples/2026-11-23/forward-step/references/independent-execution.json",
    "/code/validated-examples/2026-11-23/forward-step/references/quality.json",
    "/code/validated-examples/2026-11-23/forward-step/references/reference.cpp",
    "https://ntrs.nasa.gov/api/citations/19910015505/downloads/19910015505.pdf",
    "/code/validated-examples/2026-11-23/forward-step/references/attempts/01/independent-execution.json",
    "/code/validated-examples/2026-11-23/forward-step/references/performance-revision-comparison.json"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#compressible-fluid-3-en

### Scoped vortex verification for low-Mach preconditioning

ID: compressible-fluid-4 · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published a lightweight example comparing 12 calculations at background Mach numbers .1/.01, on three grids with two fluxes, using the same unlimited centered primitive-variable MUSCL reconstruction and SSPRK(3,3). All 35 unit checks, 143 decisions and an independent ZIP-extraction rerun passed. The first piecewise-constant version passed 142 of 143 decisions; its full-domain dynamic-pressure-normalized pressure L1=.16537 at M∞=.01 exceeded the fixed threshold .1, and this failure is retained. Both fluxes were revised to use the same reconstruction without changing physical inputs or decision thresholds. At the finest M∞=.01 setting, velocity error and kinetic-energy retention improved, but full-domain pressure L1 was .01260 with preconditioning versus .01194 for ordinary Roe. Not every quantity improved.

Proposed additions and minimum checks:

- Fix a small set of Mach values against the same analytic field as the existing isentropic-vortex example.
- Separate Mach dependence of pressure errors, velocity errors, acoustic/advective time steps and steady residuals.
- Do not mistake an explanation of the principle, or a successful Roe entropy fix, for an implementation of PDE preconditioning.

Scope and limitations:

The scope is 12 fixed runs at N16/32/64, M∞=.1/.01 and T=.1, plus 17² sampled Fourier modes of constant states. Numerical dissipation is preconditioned while the original physical time term is preserved. The name SSPRK(3,3) alone does not establish forward-Euler strong stability or nonlinear stability; the explicit acoustic time-step restriction is retained. Acceleration of steady iteration or dual time stepping, long times, the full Mach range and shocks remain future work. The initial failed piecewise-constant calculation and its full-domain errors are retained; the revision is not presented as an initial success. Unlimited centered MUSCL is intended for smooth fixed inputs and supplies no limiter, TVD or shock guarantee. Published status is limited to these short fixed-input runs and sampled Fourier diagnostics. Full-domain pressure error is sometimes larger with preconditioning; improved central regions or cropped figures do not establish full-domain accuracy.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · low-mach-preconditioning
  status=reading-only、code_modules=[]。
- `catalog/atlas-test-problems.json` · isentropic-vortex
  An existing calculation using the original KEEP formulation was available.

Sources and review scope:

- [Fabian Miczek, Friedrich K. Röpke and Philipp V. F. Edelmann (2015). New numerical solver for flows at various Mach numbers](<https://doi.org/10.1051/0004-6361/201425059>)
  The author's preconditioning matrix, dissipation term and mention of RK3 were checked. This work applies the method over a short isentropic-vortex interval; it does not claim to reproduce the paper's Gresho experiment or implicit integration.
- [Wasilij Barsukow, Philipp V. F. Edelmann, Christian Klingenberg, Fabian Miczek and Friedrich K. Röpke (2017). A Numerical Scheme for the Compressible Low-Mach Number Regime of Ideal Fluid Dynamics](<https://doi.org/10.1007/s10915-017-0372-4>)
  Preconditioned dissipation P⁻¹|PA|, the primitive-variable matrix and the restrictive forward-Euler time-step condition were checked. Fourier diagnostics and actual-stage checks with SSPRK33 were performed separately for these fixed inputs. No general nonlinear-stability or SSP guarantee is borrowed from the reference.
- [Seth C. Spiegel, H. T. Huynh and James R. DeBonis (2015). A Survey of the Isentropic Euler Vortex Problem using High-Order Methods](<https://doi.org/10.2514/6.2015-2444>)
  The generalized vortex definition and the discussion of periodic-boundary interactions and shear layers were checked. The custom β3, flow velocity (1,.5) and M∞.1/.01 are explicit, preserving the distinction between a whole-plane solution and a finite periodic box. This is not a reproduction of a NASA/FR solver or the paper's figures.
- [Sigal Gottlieb and Chi-Wang Shu (1998). Total Variation Diminishing Runge-Kutta Schemes](<https://doi.org/10.1090/S0025-5718-98-00913-2>)
  The author's bibliography and indexed extracts of the author PDF were used to check bibliographic details and the role of the third-order TVD method. No direct full-PDF reading is recorded. Coefficients are also checked against the SSPRK(3,3) presentation in the author's review below.
- [Sigal Gottlieb, Chi-Wang Shu and Eitan Tadmor (2001). Strong Stability-Preserving High-Order Time Discretization Methods](<https://doi.org/10.1137/S003614450036757X>)
  The three-stage, third-order update coefficients and the SSP condition requiring forward-Euler strong stability were checked. No general SSP, TVD or nonlinear-stability guarantee is asserted for this Miczek flux. The specified Fourier matrices and actual stage states are checked separately.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/low-mach/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/low-mach/inputs.json",
    "/code/validated-examples/2026-11-23/low-mach/acceptance.json",
    "/code/validated-examples/2026-11-23/low-mach/pre-run-contract.json",
    "/code/validated-examples/2026-11-23/low-mach/references/definition.json",
    "/code/validated-examples/2026-11-23/low-mach/contract-first-order.json",
    "/code/validated-examples/2026-11-23/low-mach/attempts/01/acceptance.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex-preview.png",
    "/code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex.png"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#isentropic-vortex-ja",
  "execution": "/numerical-methods-atlas/validation/low-mach-vortex/?lang=ja",
  "code": [
    "/code/validated-examples/2026-11-23/low-mach/run.py",
    "/code/validated-examples/2026-11-23/low-mach/lm_solver.py",
    "/code/validated-examples/2026-11-23/low-mach/linear_stability.py",
    "/code/validated-examples/2026-11-23/low-mach/references/analytic_vortex.py"
  ],
  "references": [
    "/numerical-methods-atlas/solutions/?lang=ja#solution-isentropic-vortex-ja",
    "/code/validated-examples/2026-11-23/low-mach/references/citations.json",
    "/code/validated-examples/2026-11-23/low-mach/references/README.md",
    "/code/validated-examples/2026-11-23/low-mach/attempts/01/results/result.json",
    "/code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex-first-order.png"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#compressible-fluid-4-en

### Guderley converging shock

ID: compressible-fluid-additional · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published r3 comparing HLL plus Heun at γ=1.4, with unshocked upstream ρ=1 and u=p=0, r∈[0,.75], R_s(-1)=.6, t=-1→-.85, and 128/256/512 spherical shells. All 33 unit checks, 55 decisions over three grids and an independent ZIP-extraction rerun passed. Ordinary reruns reuse λ qualified by the original ExactPack eigenvalue search and eight-point comparison, while newly executing the similarity ODE, Gauss16/32 shell quadrature and all three Euler grids. Regenerating the eigenvalue search and original-source point comparison requires a separate explicit command. Earlier r2 passed 33 Mac checks and 55 decisions, but on public Linux its checks took 96.3396 seconds and the production calculation reached the shared 120-second group limit after the remaining 23.312 seconds. r2 and its actual failure record are retained. Physical inputs, acceptance criteria, the finite-volume core, run.py and the 120-second limit are unchanged. Full-volume/active-region L1, shock positions, boundary fluxes and geometric-source budgets are shown together, retaining the fact that maximum shock-layer differences and position errors measured in cell widths do not decrease monotonically. Convergence at the origin and post-reflection behavior are outside scope. On Mac, checks plus the production run completed within the same 120-second budget in about .9121 seconds; the independently extracted ZIP production run took about .4241 seconds. Saved initial, final, reference and history arrays for all three grids matched r2 bit for bit.

Proposed additions and minimum checks:

- Distinguish this problem from Noh/Sedov; construct the eigenvalue problem for the similarity exponent and a semi-analytic reference field.
- First compare the shock trajectory and volume averages over a limited pre-collapse time interval with a fixed EOS. Treat post-origin-reflection branches as a separate stage.

Scope and limitations:

This is a short fixed spherical example with γ=1.4 and cold uniform upstream gas, following the pre-collapse branch from t=-1 to -.85. The initial field includes the post-shock exterior similarity state; zero pressure applies only to the unshocked interior upstream state. The similarity-exponent eigenvalue search, similarity ODE and shell averaging involve numerical evaluation and form a semi-analytic reference, not closed-form exact cell averages. The reference uses an adapter to the actual pinned ExactPack source, not an independently implemented similarity solution or another PDE engine. Pressure is evaluated from averaged conserved variables and is not an average of primitive pressure. Figures show 1D radial results as 2D meridional views. Origin arrival/reflection, cylindrical symmetry, general EOSs and nonspherical perturbations remain unverified. Zero pressure in the cold upstream gas and negative roundoff within an absolute internal-energy band of 64eps are recorded. Guards applied only to sound-speed square roots are distinguished from state repairs. No general nonlinear-positivity or higher-order convergence claim is made. Ordinary reruns reuse λ from qualification records that actually executed pinned ExactPack. Recomputing the similarity ODE, quadrature and PDE, explicitly regenerating the eigenvalue search, and inspecting saved original-source comparisons have separate roles. Cached values are not described as a rerun of the eigenvalue search.

Evidence and passages checked in the survey:

- `catalog/atlas-test-problems.json` · sod/shu-osher/strong-shock/double-mach/cylinder-forebody
  Already registered. strong-shock and double-mach were also computed; they were not unimplemented.
- `catalog/atlas-execution-examples.json` · sod/shu-osher
  Shared fixed inputs were available.
- `numerical-methods-atlas/validation/index.json` · shu-independent
  Independent Athena++ references and grid convergence were available.

Sources and review scope:

- [G. Guderley (1942), Starke kugelige und zylindrische Verdichtungsstöße in der Nähe des Kugelmittelpunktes bzw. der Zylinderachse](<https://raw.githubusercontent.com/lanl/ExactPack/9bacc477eb791e959c9621e771fc7a725db755fa/doc/source/references.rst>)
  Historical source of the original problem. Authors, year, volume and starting page 302 were checked in the pinned ExactPack bibliography; the title was checked in the publisher's references for Lazarus 1981. The original 1942 text was not inspected. No claim is made of directly reproducing its similarity-field formulas or these measurements from that text.
- [Scott D. Ramsey, James R. Kamm and John H. Bolstad (2012), The Guderley problem revisited](<https://doi.org/10.1080/10618562.2011.647768>)
  LANL bibliographic details and the abstract confirmed that the incoming similarity exponent and post-reflection trajectory coefficient are separate eigenvalue problems. This is not a full-paper reading or a reproduction of the original PDE calculations. The present fields are constructed using the actual pinned ExactPack source.
- [Roger B. Lazarus (1981), Self-Similar Solutions for Converging Shocks and Collapsing Cavities](<https://doi.org/10.1137/0718022>)
  Publisher bibliographic details and the abstract were checked, along with ExactPack's transcription of equations 2.5/2.8/2.9 and spherical table 6.5. The tabulated λ=1.3943607838 is transcribed in the code; it is not an independent retranscription of the original paper.
- [R. F. Chisnell (1998), An analytic description of converging shock waves](<https://doi.org/10.1017/S0022112097007775>)
  Publisher bibliographic details and the abstract, together with the critical-point phase difference and equation 3.1 implementation used by ExactPack eexp, were checked. The similarity exponent is obtained from the pinned code's eigenvalue calculation, not fixed by dimensional analysis.
- [Jasper Thrussell and Jim Michael Ferguson (2023), ExactPack: A python library of exact analytic solutions](<https://doi.org/10.1016/j.softx.2023.101560>)
  References include the ExactPack software paper and its Guderley implementation. Paper version 1.7.5 is distinguished from the pinned source commit used here. Source, SHA and BSD license are retained in the distribution.
- [Los Alamos National Laboratory / ExactPack contributors (2025), ExactPack Guderley solver, pinned source](<https://github.com/lanl/ExactPack/tree/9bacc477eb791e959c9621e771fc7a725db755fa/exactpack/solvers/guderley>)
  Checked the pinned eexp/ramsey pre-collapse ODE and state, transcribed table, official regression values and BSD 3-clause license. No claim is made that the entire ExactPack test suite was executed. Reference-execution success or failure is recorded separately in qualification.json.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23-r3/guderley/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23-r3/guderley/inputs.json",
    "/code/validated-examples/2026-11-23-r3/guderley/acceptance.json",
    "/code/validated-examples/2026-11-23-r3/guderley/pre-run-contract.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/definition.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/pre-reference-contract.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/cache-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion-preview.png",
    "/code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#guderley-ja",
  "execution": "/numerical-methods-atlas/validation/guderley-implosion/?lang=ja",
  "code": [
    "/code/validated-examples/2026-11-23-r3/guderley/run.py",
    "/code/validated-examples/2026-11-23-r3/guderley/guderley_solver.py",
    "/code/validated-examples/2026-11-23-r3/guderley/references/precollapse.py"
  ],
  "references": [
    "/numerical-methods-atlas/solutions/?lang=ja#solution-guderley-ja",
    "/code/validated-examples/2026-11-23-r3/guderley/references/citations.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/README.md",
    "/code/validated-examples/2026-11-23-r3/guderley/references/qualification.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/exactpack-source.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/eigenvalue-cache.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/cache-contract.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/cache-qualification.json",
    "/code/validated-examples/2026-11-23-r3/guderley/references/attempts/01-eigenvalue-recompute/qualification.json",
    "/code/validated-examples/2026-11-23-r3/guderley/attempts/02/failed-linux-report.json",
    "/code/validated-examples/2026-11-23-r3/guderley/attempts/02/failed-linux-workflow-context.json",
    "/code/validated-examples/2026-11-23-r3/guderley/attempts/02/published-release.json",
    "/code/validated-examples/2026-11-23-r3/guderley/attempts/02/pre-run-contract.json",
    "/code/validated-examples/2026-11-23-r3/guderley/attempts/02/cases.json"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#compressible-fluid-additional-en

## Advection, reconstruction and positivity

### Fully discrete positivity at every Euler stage

ID: advection-reconstruction-1 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

All 27 unit checks, 73 decisions over three grids and an independent ZIP rerun passed. Public verification covered 517 files and a public-distribution-only Linux run of 598 checks/48 cases/19 groups. Public gallery space–time figures and paths to the code were also checked.

Proposed additions and minimum checks:

- Connect the existing mean-preserving scaling component checks to one scoped update including admissible numerical fluxes, SSP stages and a CFL condition.
- Measure minimum density/pressure and preservation of cell averages at every stage.
- Record failures, retries and floors in strong rarefactions/near vacuum, and relate results to the assumptions of the theoretical guarantee.

Scope and limitations:

Limited to the existing γ1.4 double rarefaction, 128/256/512 cells, conserved-variable MUSCL, global LF a4 and SSPRK33. Measure CFL .4≤.5 and the wave-speed bound at every stage; record density, pressure, conservation budgets and limiter activations. This is not verification of vacuum formation, general WENO/DG methods or 2D positivity. Actual successful publication is retained separately for content commit 1c5302913560376997cfd3df06bb684bf71330df and Linux run 45142681101.

Evidence and passages checked in the survey:

- `code/numerical-methods-atlas/2026-11-21/numart/limiters.py` · positive_reconstruction
  The component was already implemented.
- `code/numerical-methods-atlas/2026-11-21/tests/test_limiters.py` · test_positive_scaling_conservation_and_pressure
  Reconstruction tests were present.
- `numerical-methods-atlas/en/read/advanced-limiters/index.html` · advanced-limiters
  The lack of integration into Euler MUSCL/FD WENO was explicit.

Sources and review scope:

- [Zhang & Shu (2010), positivity-preserving Euler DG schemes](<https://www.math.purdue.edu/~zhan1966/research/paper/euler.pdf>)
  The author-hosted manuscript was opened to check its title, authors and scope of density/pressure positivity. This was not a full-text audit.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-23-euler-positivity-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23-r2/euler-positivity/inputs.json",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/acceptance.json",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23-r2/euler-positivity/results/euler-double-rarefaction-positivity-preview.png",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/results/euler-double-rarefaction-positivity.png"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#double-rarefaction-ja",
  "execution": "/numerical-methods-atlas/validation/euler-double-rarefaction-positivity/?lang=ja",
  "code": [
    "/code/validated-examples/2026-11-23-r2/euler-positivity/run.py",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/euler_positivity.py",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/references/double_rarefaction.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23-r2/euler-positivity/references/citations.json",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/references/README.md",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/references/source-review.json",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/source-provenance.json",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/pre-run-review.json",
    "/code/validated-examples/2026-11-23-r2/euler-positivity/verification.json"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#advection-reconstruction-1-en

### Zalesak-type 2D rotational transport and shape preservation

ID: advection-reconstruction-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

All 26 unit checks, 158 decisions across eight rotations, an independent ZIP rerun, public-URL figure/code comparisons and all 624 public-distribution-only Linux checks passed. Quarter-turn results, rotation-center and slot-angle diagnostics, and gallery navigation are also retained.

Proposed additions and minimum checks:

- Retain the existing 1D rectangular wave and 2D smooth entropy wave; add analytic return after periodic rotation as a new problem.
- Compare total amount, min/max, shape errors and dependence on the rotation center/grid orientation.
- Fix the slot geometry, time, boundaries and point-value/cell-average representation from the original paper or an official implementation.

Scope and limitations:

A periodic finite-volume variant using a single 0–1 disk, with geometry, velocity and period checked against the official Firedrake example. Compare actual 2D rotational transport using first-order upwind and conservative minmod MUSCL with SSPRK33. Retain all-stage conservation/bounds, quarter-turn and full-turn shape errors, position/angle diagnostics and boundary-band diagnostics. This does not reproduce Zalesak FCT, Firedrake DG or LeVeque CTU. The initial 32²/64²/128² series, its 156/158 decisions and its failure are preserved; refinement uses the same acceptance criteria. Publication evidence for scientific-content commit c1398c0eafe5511741cebc44d14ac324a6bf0429 and Linux run 45154798151 is retained separately.

Evidence and passages checked in the survey:

- `catalog/atlas-test-problems.json` · advection-square/entropy-2d
  Existing cases were 1D discontinuous or 2D smooth problems. No dedicated Zalesak ID was present.

Sources and review scope:

- [Zalesak (1979), Fully multidimensional flux-corrected transport algorithms for fluids](<https://www.sciencedirect.com/science/article/pii/0021999179900512>)
  Publisher bibliography and abstract were checked. Before implementation, verify the original test definition for the specific slot geometry and other settings.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-23-zalesak-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/zalesak/inputs.json",
    "/code/validated-examples/2026-11-23/zalesak/acceptance.json",
    "/code/validated-examples/2026-11-23/zalesak/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/zalesak/results/zalesak-rotation-preview.png",
    "/code/validated-examples/2026-11-23/zalesak/results/zalesak-rotation.png"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#zalesak-ja",
  "execution": "/numerical-methods-atlas/validation/zalesak-rotation/?lang=ja",
  "code": [
    "/code/validated-examples/2026-11-23/zalesak/run.py",
    "/code/validated-examples/2026-11-23/zalesak/rotation.py",
    "/code/validated-examples/2026-11-23/zalesak/references/geometry.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/zalesak/references/citations.json",
    "/code/validated-examples/2026-11-23/zalesak/references/README.md",
    "/code/validated-examples/2026-11-23/zalesak/references/source-review.json",
    "/code/validated-examples/2026-11-23/zalesak/source-provenance.json",
    "/code/validated-examples/2026-11-23/zalesak/pre-run-review.json",
    "/code/validated-examples/2026-11-23/zalesak/attempts/01/attempt-summary.json",
    "/code/validated-examples/2026-11-23/zalesak/attempts/01/results/result.json",
    "/code/validated-examples/2026-11-23/zalesak/attempts/01/source/pre-run-contract.json",
    "/code/validated-examples/2026-11-23/zalesak/verification.json"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#advection-reconstruction-2-en

### Compare WENO-Z critical-point and epsilon dependence

ID: advection-reconstruction-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

The weno-critical distribution passed 36 unit checks and 217 decisions for this example, independent-ZIP reruns of every fixed input, public-URL comparisons of 1048 figure/code/distribution files, and all 735 public-distribution-only Linux checks across 24 groups and 56 cases. The actual success of scientific-content commit a51543e8 is retained in the publication record.

Proposed additions and minimum checks:

- Freeze the existing p=2, epsilon=1e-6 version. Add comparison variants measuring spatial errors at extrema/higher-order critical points.
- Separate series with small time errors from time-step series on a fixed grid.
- Specify weight conventions differing between the final paper and earlier draft, characteristic/component projection, and FD point values.

Scope and limitations:

Scoped verification publishing candidates 13–17 together on 2026-11-23. Inputs, acceptance criteria, saved arrays and failure histories remain in each immutable release. See the execution entries for detailed conditions and applicability. Evidence for scientific-content commit a51543e8b54129e70670e184290c9b50b5bc0645 and Linux run 45167465669 is retained separately. No advance claim is made that CI will pass for subsequent registry-update commits.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · weno-z
  The variant and limited review scope were recorded.
- `numerical-methods-atlas/references.json` · borges2008
  The final version was reviewed at metadata/abstract level and distinguished from the earlier draft.
- `code/numerical-methods-atlas/2026-11-21/tests/test_reconstruction.py` · test_weno_constant_and_smooth_spatial_flux_derivative
  Extend from the existing smooth-function checks.

Sources and review scope:


Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-23-batch13-17-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/weno-critical/inputs.json",
    "/code/validated-examples/2026-11-23/weno-critical/acceptance.json",
    "/code/validated-examples/2026-11-23/weno-critical/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/weno-critical/results/weno-critical-epsilon.png",
    "/code/validated-examples/2026-11-23/weno-critical/results/weno-critical-epsilon-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/weno-critical/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/weno-critical/references/citations.json",
    "/code/validated-examples/2026-11-23/weno-critical/references/source-review.json",
    "/code/validated-examples/2026-11-23/weno-critical/README.md",
    "/code/validated-examples/2026-11-23/weno-critical/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#advection-sine-ja",
  "execution": "/numerical-methods-atlas/validation/weno-critical-epsilon/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#advection-reconstruction-3-en

## Shallow water, topography and wetting/drying

### SWASHES lake at rest and steady flow over topography

ID: shallow-water-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

The shallow-water distribution passed 31 unit checks and 62 decisions for this example, independent-ZIP reruns of every fixed input, public-URL comparisons of 1048 figure/code/distribution files, and all 735 public-distribution-only Linux checks across 24 groups and 56 cases. Actual success of scientific-content commit a51543e8 is retained in the publication record.

Proposed additions and minimum checks:

- Measure balance between topographic pressure sources and fluxes, preservation of a lake at rest, and mass.
- Start with one steady smooth-bump case, fixing boundary conditions and hydraulic head/discharge.
- Do not use a successful flat-bed dam-break calculation as evidence of well-balanced behavior.

Scope and limitations:

Scoped verification publishing candidates 13–17 together on 2026-11-23. Inputs, acceptance criteria, saved arrays and failure histories remain in each immutable release. See the execution entries for detailed conditions and applicability. Evidence for scientific-content commit a51543e8b54129e70670e184290c9b50b5bc0645 and Linux run 45167465669 is retained separately. No advance claim is made that CI will pass for subsequent registry-update commits.

Evidence and passages checked in the survey:

- `code/numerical-methods-atlas/2026-11-21/numart/equations.py` · Barotropic(name='shallow-water')
  A baseline without topographic terms.
- `catalog/atlas-test-problems.json` · dam-break
  Difference from the current problem.

Sources and review scope:

- [Delestre et al., SWASHES](<https://arxiv.org/abs/1110.0288v7>)
  The author manuscript's bibliography and abstract were checked. It explicitly identifies the 2013 publication and the corrected 2016 version v7 as fixing errors in the publication. The reference edition should be pinned.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-23-batch13-17-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/shallow-water/inputs.json",
    "/code/validated-examples/2026-11-23/shallow-water/acceptance.json",
    "/code/validated-examples/2026-11-23/shallow-water/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png",
    "/code/validated-examples/2026-11-23/shallow-water/results/swashes-topography-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/shallow-water/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/shallow-water/references/citations.json",
    "/code/validated-examples/2026-11-23/shallow-water/references/source-review.json",
    "/code/validated-examples/2026-11-23/shallow-water/README.md",
    "/code/validated-examples/2026-11-23/shallow-water/protocol-history.json",
    "/code/validated-examples/2026-11-23/shallow-water/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#swashes-topography-ja",
  "execution": "/numerical-methods-atlas/validation/swashes-topography/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#shallow-water-1-en

### Execute wetting/drying cases against a dry-bed reference

ID: shallow-water-2 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

The shallow-water distribution passed 31 unit checks and 47 decisions for this example, independent-ZIP reruns of every fixed input, public-URL comparisons of 1048 figure/code/distribution files, and all 735 public-distribution-only Linux checks across 24 groups and 56 cases. Actual success of scientific-content commit a51543e8 is retained in the publication record.

Proposed additions and minimum checks:

- Compare with the existing analytic dry-bed solution: front position, wet/dry transitions, nonnegative depth and mass.
- Publish the dry tolerance, momentum treatment and definition of dry-cell velocity.
- Do not count an existing reference card as an executed calculation. Register new fixed inputs after extending the solver.

Scope and limitations:

Scoped verification publishing candidates 13–17 together on 2026-11-23. Inputs, acceptance criteria, saved arrays and failure histories remain in each immutable release. See the execution entries for detailed conditions and applicability. Evidence for scientific-content commit a51543e8b54129e70670e184290c9b50b5bc0645 and Linux run 45167465669 is retained separately. No advance claim is made that CI will pass for subsequent registry-update commits.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/solutions/index.json` · swe-dry-bed/swe-vacuum
  The reference was already included.
- `code/numerical-methods-atlas/2026-11-21/numart/equations.py` · Barotropic(name='shallow-water')
  The current solver rejects nonpositive water depth.

Sources and review scope:

- [Delestre et al., SWASHES](<https://arxiv.org/abs/1110.0288v7>)
  The author manuscript's bibliography and abstract were checked. It explicitly identifies the 2013 publication and the corrected 2016 version v7 as fixing errors in the publication. The reference edition should be pinned.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-23-batch13-17-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/shallow-water/inputs.json",
    "/code/validated-examples/2026-11-23/shallow-water/acceptance.json",
    "/code/validated-examples/2026-11-23/shallow-water/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png",
    "/code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/shallow-water/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/shallow-water/references/citations.json",
    "/code/validated-examples/2026-11-23/shallow-water/references/source-review.json",
    "/code/validated-examples/2026-11-23/shallow-water/README.md",
    "/code/validated-examples/2026-11-23/shallow-water/protocol-history.json",
    "/code/validated-examples/2026-11-23/shallow-water/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#dry-bed-dam-break-ja",
  "execution": "/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#shallow-water-2-en

## Incompressible flow and wall boundaries

### Compare a low-Re lid-driven cavity with Ghia data

ID: incompressible-1 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

The wall-flow distribution passed 22 unit checks and 35 decisions for this example, independent-ZIP reruns of every fixed input, public-URL comparisons of 1048 figure/code/distribution files, and all 735 public-distribution-only Linux checks across 24 groups and 56 cases. Actual success of scientific-content commit a51543e8 is retained in the publication record.

Proposed additions and minimum checks:

- First define wall velocity, corner treatment and the pressure gauge for a small set of fixed conditions, such as Re=100.
- Compare centerline u/v, vortex centers, divergence and steady residuals on each grid.
- The Ghia table is a high-accuracy numerical reference, not an exact solution. Preserve the transcription, source pages and differences from independent references.

Scope and limitations:

Scoped verification publishing candidates 13–17 together on 2026-11-23. Inputs, acceptance criteria, saved arrays and failure histories remain in each immutable release. See the execution entries for detailed conditions and applicability. Evidence for scientific-content commit a51543e8b54129e70670e184290c9b50b5bc0645 and Linux run 45167465669 is retained separately. No advance claim is made that CI will pass for subsequent registry-update commits.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/en/read/incompressible/index.html` · incompressible
  Only periodic baselines were present; the absence of wall-boundary implementation was explicit.
- `code/numerical-methods-atlas/2026-11-21/numart/incompressible.py` · poisson/project
  A periodic FFT operator.

Sources and review scope:

- [Ghia, Ghia & Shin (1982), High-Re solutions for incompressible flow](<https://www.sciencedirect.com/science/article/abs/pii/0021999182900584>)
  Publisher search-result bibliography and abstract confirmed the square cavity and numerical reference. Direct opening returned 403; table values and full text were not checked.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-23-batch13-17-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23-r2/wall-flow/inputs.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/acceptance.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png",
    "/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23-r2/wall-flow/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23-r2/wall-flow/references/citations.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/references/source-review.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/README.md",
    "/code/validated-examples/2026-11-23-r2/wall-flow/protocol-history.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#lid-driven-cavity-ja",
  "execution": "/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#incompressible-1-en

### Wall checks using Blasius flow or a nonperiodic manufactured solution

ID: incompressible-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

The wall-flow distribution passed 22 unit checks and 59 decisions for this example, independent-ZIP reruns of every fixed input, public-URL comparisons of 1048 figure/code/distribution files, and all 735 public-distribution-only Linux checks across 24 groups and 56 cases. Actual success of scientific-content commit a51543e8 is retained in the publication record.

Proposed additions and minimum checks:

- First check velocity/pressure boundaries and convergence order with a lightweight nonperiodic MMS.
- When adding Blasius flow, distinguish the boundary-layer-approximation similarity ODE solution from finite-Re Navier–Stokes flow and a finite computational domain.
- Measure wall shear, displacement thickness and domain dependence. Do not describe the result as an exact solution of the full Navier–Stokes equations.

Scope and limitations:

Scoped verification publishing candidates 13–17 together on 2026-11-23. Inputs, acceptance criteria, saved arrays and failure histories remain in each immutable release. See the execution entries for detailed conditions and applicability. Evidence for scientific-content commit a51543e8b54129e70670e184290c9b50b5bc0645 and Linux run 45167465669 is retained separately. No advance claim is made that CI will pass for subsequent registry-update commits.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/en/read/reference-solutions/index.html` · reference-solutions
  Blasius was future work.
- `code/numerical-methods-atlas/2026-11-21/numart/incompressible.py` · taylor_green
  The existing field was periodic and analytic.

Sources and review scope:

- [Salari & Knupp, Code Verification by the Method of Manufactured Solutions, SAND2000-1444](<https://www.sandia.gov/research/publications/details/code-verification-by-the-method-of-manufactured-solutions-2000-06-01/>)
  Bibliography, summary and DOI 10.2172/759450 were checked in the official Sandia report. This is a source for manufactured-solution verification methodology, not the discovery paper for each elementary solution.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-23-batch13-17-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23-r2/wall-flow/inputs.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/acceptance.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png",
    "/code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23-r2/wall-flow/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23-r2/wall-flow/references/citations.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/references/source-review.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/README.md",
    "/code/validated-examples/2026-11-23-r2/wall-flow/protocol-history.json",
    "/code/validated-examples/2026-11-23-r2/wall-flow/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#wall-manufactured-ja",
  "execution": "/numerical-methods-atlas/validation/wall-manufactured/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#incompressible-2-en

### Kelvin–Helmholtz / Rayleigh–Taylor early growth and independent references

ID: incompressible-additional · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- Fix a smooth shear layer, explicit perturbation, boundaries and physical dissipation, then compare the initial KH growth rate.
- For RT, separately define gravity, density arrangement, interface thickness and theoretical assumptions. Do not treat late nonlinear images as exact solutions; compare with independent numerical references.

Scope and limitations:

Added implementations, verification and saved figures for scoped lightweight cases. Each immutable release retains inputs, decisions, saved arrays, revisions and failure histories; execution entries state the conditions and exclusions.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · projection
  educational-example。
- `catalog/atlas-execution-examples.json` · taylor-green
  A shared execution entry existed.
- `code/numerical-methods-atlas/2026-11-21/tests/test_new_models.py` · test_taylor_green_refinement_energy_and_pressure
  Existing second-order convergence and pressure checks.

Sources and review scope:

- [McNally–Lyra–Passy: A Well-Posed Kelvin-Helmholtz Instability Test and Comparison](<https://arxiv.org/abs/1111.1764>)
  The author manuscript's bibliography and abstract confirmed the initial-growth and smooth-setup verification objective. This paper is a KH source, not an original RT reference.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23-r2/instability-growth/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23-r2/instability-growth/inputs.json",
    "/code/validated-examples/2026-11-23-r2/instability-growth/acceptance.json",
    "/code/validated-examples/2026-11-23-r2/instability-growth/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23-r2/instability-growth/results/kh-initial-growth-preview.png",
    "/code/validated-examples/2026-11-23-r2/instability-growth/results/rt-initial-growth-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23-r2/instability-growth/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23-r2/instability-growth/README.md",
    "/code/validated-examples/2026-11-23-r2/instability-growth/references/citations.json",
    "/numerical-methods-atlas/validation/verification/2026-11-23-batch18-27-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#kh-initial-growth-ja",
  "execution": "/numerical-methods-atlas/validation/kh-initial-growth/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#incompressible-additional-en

## Nonrelativistic MHD: CT, GLM and HLLD

### Independent comparisons and convergence for circularly polarized Alfvén waves and a magnetic loop

ID: mhd-1 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- Separate spatial and temporal series against existing saved results. Measure Alfvén phase errors, polarization and conserved quantities against an analytic wave.
- Compare the loop with independent code, matching magnetic energy, loop shape and the divergence operator.
- Do not use independent comparisons from another OT supplement as verification of the earlier loop case.

Scope and limitations:

Added implementations, verification and saved figures for scoped lightweight cases. Each immutable release retains inputs, decisions, saved arrays, revisions and failure histories; execution entries state the conditions and exclusions.

Evidence and passages checked in the survey:

- `catalog/atlas-test-problems.json` · circular-alfven/magnetic-loop
  The problem and computed results were included, but not connected to a fixed-input runner.
- `catalog/atlas-mhd-supplements.json` · historical_replacements
  The absence of independent verification for the earlier loop, strong fields and UCT-HLLD was explicit.

Sources and review scope:

- [Gardiner & Stone (2005), An Unsplit Godunov Method for Ideal MHD via CT](<https://arxiv.org/abs/astro-ph/0501557>)
  The author manuscript's abstract and bibliography were checked for face-averaged B, shared corner EMFs and CTU/PPM coupling. Do not call this the same implementation as the current arithmetic flux-CT.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/mhd-transport/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/mhd-transport/inputs.json",
    "/code/validated-examples/2026-11-23/mhd-transport/acceptance.json",
    "/code/validated-examples/2026-11-23/mhd-transport/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/mhd-transport/results/circular-alfven-refinement-preview.png",
    "/code/validated-examples/2026-11-23/mhd-transport/results/magnetic-loop-independent-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/mhd-transport/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/mhd-transport/README.md",
    "/code/validated-examples/2026-11-23/mhd-transport/references/citations.json",
    "/numerical-methods-atlas/validation/verification/2026-11-23-batch18-27-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#circular-alfven-ja",
  "execution": "/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#mhd-1-en

### Scoped verification of post-shock Orszag–Tang flow or a standard rotor

ID: mhd-2 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- Retain the current short smooth OT case; add shock-containing cases at different times/inputs as distinct configurations.
- Measure thermal-pressure positivity, total energy, native-face/common-cell divB and reference-grid increments.
- If adopting a rotor, fix its initial rotation, magnetic field and boundaries as a new problem. Do not describe it as a reproduction of an existing CTU/UCT implementation.

Scope and limitations:

Added implementations, verification and saved figures for scoped lightweight cases. Each immutable release retains inputs, decisions, saved arrays, revisions and failure histories; execution entries state the conditions and exclusions.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/validation/index.json` · ct-glm-ot-convergence
  Explicitly state that this does not certify post-shock, 3D or general-cleaning behavior.
- `catalog/atlas-test-problems.json` · orszag-tang
  An independent current execution existed. No dedicated rotor ID was registered.

Sources and review scope:

- [Gardiner & Stone (2005), An Unsplit Godunov Method for Ideal MHD via CT](<https://arxiv.org/abs/astro-ph/0501557>)
  The author manuscript's abstract and bibliography were checked for face-averaged B, shared corner EMFs and CTU/PPM coupling. Do not call this the same implementation as the current arithmetic flux-CT.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/mhd-transport/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/mhd-transport/inputs.json",
    "/code/validated-examples/2026-11-23/mhd-transport/acceptance.json",
    "/code/validated-examples/2026-11-23/mhd-transport/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/mhd-transport/results/postshock-orszag-tang-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/mhd-transport/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/mhd-transport/README.md",
    "/code/validated-examples/2026-11-23/mhd-transport/references/citations.json",
    "/numerical-methods-atlas/validation/verification/2026-11-23-batch18-27-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#orszag-tang-ja",
  "execution": "/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#mhd-2-en

## Meshes, coordinates and unstructured FEM

### L-shaped-domain Poisson singularity and distorted triangular FEM

ID: mesh-coordinate-1 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- Define a reentrant-corner solution such as r^(2/3)sin(2theta/3), with boundary conditions, and integrate L2/H1 errors over the elements.
- Separate uniform/local refinement from the effects of element angles, aspect ratio and condition number.
- Do not generalize smooth second-order L2 convergence on a unit square to singular solutions or irregular meshes.

Scope and limitations:

Added implementations, verification and saved figures for scoped lightweight cases. Each immutable release retains inputs, decisions, saved arrays, revisions and failure histories; execution entries state the conditions and exclusions.

Evidence and passages checked in the survey:

- `catalog/atlas-test-problems.json` · poisson-2d-sine
  The current baseline was a smooth sine solution.
- `numerical-methods-atlas/en/read/meshes/index.html` · meshes
  This was a Matplotlib triangulation and geometry demonstration, not Triangle or a general unstructured-flow solver.

Sources and review scope:

- [Shewchuk (1996), Triangle: Engineering a 2D Quality Mesh Generator](<https://www.cs.cmu.edu/~quake/tripaper/triangle0.html>)
  Checked the author-hosted original paper's bibliography and section structure for algorithms, mesh quality and robust predicates. The current code uses Matplotlib triangulation, not Triangle.
- [Salari & Knupp, Code Verification by the Method of Manufactured Solutions, SAND2000-1444](<https://www.sandia.gov/research/publications/details/code-verification-by-the-method-of-manufactured-solutions-2000-06-01/>)
  Bibliography, summary and DOI 10.2172/759450 were checked in the official Sandia report. This is a source for manufactured-solution verification methodology, not the discovery paper for each elementary solution.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/mesh-boundary/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/mesh-boundary/inputs.json",
    "/code/validated-examples/2026-11-23/mesh-boundary/acceptance.json",
    "/code/validated-examples/2026-11-23/mesh-boundary/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/mesh-boundary/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/mesh-boundary/README.md",
    "/code/validated-examples/2026-11-23/mesh-boundary/references/citations.json",
    "/numerical-methods-atlas/validation/verification/2026-11-23-batch18-27-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#lshape-fem-ja",
  "execution": "/numerical-methods-atlas/validation/lshape-fem/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#mesh-coordinate-1-en

### Manufactured annular-domain PDE solutions in cylindrical / curvilinear coordinates

ID: mesh-coordinate-2 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- First check discretization on an annulus with r>0, using one manufactured solution covering viscous-stress divergence, variable viscosity and boundary fluxes.
- Fix physical/covariant/contravariant coordinate components and volume/area weights, then measure grid convergence.
- If the axis is included, test regularity and the axis stencil separately. Do not reuse planar Poiseuille/Couette flow as the identical reference for a cylindrical problem.

Scope and limitations:

Added implementations, verification and saved figures for scoped lightweight cases. Each immutable release retains inputs, decisions, saved arrays, revisions and failure histories; execution entries state the conditions and exclusions.

Evidence and passages checked in the survey:

- `code/numerical-methods-atlas/2026-11-21/numart/coordinates.py` · cylindrical_velocity_gradient/cylindrical_stress_divergence
  A point operator that rejects r=0.
- `catalog/atlas-chapter-links.json` · coordinates-viscosity
  Current coverage consisted only of source/identity checks.

Sources and review scope:

- [Salari & Knupp, Code Verification by the Method of Manufactured Solutions, SAND2000-1444](<https://www.sandia.gov/research/publications/details/code-verification-by-the-method-of-manufactured-solutions-2000-06-01/>)
  Bibliography, summary and DOI 10.2172/759450 were checked in the official Sandia report. This is a source for manufactured-solution verification methodology, not the discovery paper for each elementary solution.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/mesh-boundary/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/mesh-boundary/inputs.json",
    "/code/validated-examples/2026-11-23/mesh-boundary/acceptance.json",
    "/code/validated-examples/2026-11-23/mesh-boundary/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/mesh-boundary/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/mesh-boundary/README.md",
    "/code/validated-examples/2026-11-23/mesh-boundary/references/citations.json",
    "/numerical-methods-atlas/validation/verification/2026-11-23-batch18-27-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#annular-viscous-mms-ja",
  "execution": "/numerical-methods-atlas/validation/annular-viscous-mms/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#mesh-coordinate-2-en

## ALE, geophysical flow and spherical meshes

### Nonuniform moving-mesh transport, followed by a Saltzman distorted-mesh piston

ID: ale-geophysical-1 · P2 · Verified · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- First add analytic transport of a nonuniform scalar to the same motion as the existing GCL case, separating geometry errors from transport errors.
- When extending to Lagrangian evolution/remapping, consider Saltzman as a new problem and check mesh inversion, distortion, conservation and shock positions.
- Do not call the current ALE uniform-state check a complete Euler/remapping implementation. The original Saltzman source and inputs require separate inspection.

Scope and limitations:

Added to the existing nonuniform ALE scalar-transport/GCL verification. The present scope is a 2D Euler piston under prescribed affine ALE motion, corresponding to the finite initial pressure e0=1e-4 in Tan–Lv–Zhu (2023), Example 8. Deformed-cell volume-averaged RH references, GCL, boundary work and conservation are checked on two fixed grids. This is not material-following Lagrangian/WENO/remapping evolution.

Evidence and passages checked in the survey:

- `code/numerical-methods-atlas/2026-11-21/numart/geometry.py` · moving_volume_uniform_test
  Uniform states only.
- `catalog/atlas-test-problems.json`
  Saltzman was not registered.

Sources and review scope:

- [Salari & Knupp, Code Verification by the Method of Manufactured Solutions, SAND2000-1444](<https://www.sandia.gov/research/publications/details/code-verification-by-the-method-of-manufactured-solutions-2000-06-01/>)
  Bibliography, summary and DOI 10.2172/759450 were checked in the official Sandia report. This is a source for manufactured-solution verification methodology, not the discovery paper for each elementary solution.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/continuum-particle-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/saltzman-ale-piston-preview.png",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/saltzman-ale-piston.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/run.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/ale_piston.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/failure_support.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-saltzman-ale-piston-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#saltzman-ale-piston-ja",
  "execution": "/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=ja",
  "case_ids": [
    "saltzman-ale-piston"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json",
      "case_id": "saltzman-ale-piston",
      "json_pointer": "/cases/0",
      "source_sha256": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
      "input_sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#ale-geophysical-1-en

### Rotating shallow-water time integration, followed by a scoped Williamson spherical case

ID: ale-geophysical-2 · P2 · Verified · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- First actually time-integrate one existing f-plane eigenmode and compare phase, amplitude and geostrophic balance with an analytic matrix exponential.
- For a spherical extension, proceed incrementally from Williamson solid-body transport/steady balance; compare mass, energy, phase and mesh orientation.
- A/B/C arrangements alone do not establish temporal accuracy, PV conservation or a complete global dynamical core.

Scope and limitations:

Added to existing planar C-grid and linear rotating-shallow-water verification. The present scope checks solid-body scalar transport on a unit sphere at two tilts and two grids with 11 remaps each, and separately time-integrates a dimensionless axisymmetric SWE steady balance. Mass drift of nonconservative SL is retained. No claim is made of reading the original W92 equations, reproducing standard Earth conditions, completing a global dynamical core or conserving PV.

Evidence and passages checked in the survey:

- `code/numerical-methods-atlas/2026-11-21/numart/geophysical_grids.py` · symbol/gravity_frequency
  A semidiscrete symbol.
- `code/numerical-methods-atlas/2026-11-21/tests/test_geophysical_grids.py` · test_fourier_symbol_matches_independent_physical_grid_stencils
  Retain the existing independent spatial-operator comparisons.

Sources and review scope:

- [MITgcm official documentation, C grid staggering of variables](<https://mitgcm.readthedocs.io/en/latest/algorithm/c-grid.html>)
  The C-grid arrangement was checked in current official documentation. This is not a reproduction of all of MITgcm.
- [Williamson et al. (1992), A standard test set for spherical shallow water](<https://www.sciencedirect.com/science/article/pii/S0021999105800166>)
  Publisher bibliography and abstract confirmed seven progressively demanding tests. Do not infer a global SWE implementation from the current spherical-mesh geometry test.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/continuum-particle-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/williamson-sphere-transport-preview.png",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/williamson-sphere-transport.png",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/sphere-zonal-balance-preview.png",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/sphere-zonal-balance.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/run.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/sphere.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/failure_support.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-williamson-sphere-transport-ja",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-sphere-zonal-balance-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#williamson-sphere-transport-ja",
  "execution": "/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=ja",
  "case_ids": [
    "williamson-sphere-transport",
    "sphere-zonal-balance"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json",
      "case_id": "williamson-sphere-transport",
      "json_pointer": "/cases/1",
      "source_sha256": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
      "input_sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5"
    },
    {
      "path": "/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json",
      "case_id": "sphere-zonal-balance",
      "json_pointer": "/cases/2",
      "source_sha256": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
      "input_sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5"
    }
  ],
  "additional_executions": [
    "/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=ja"
  ],
  "additional_galleries": [
    "/numerical-methods-atlas/gallery/?lang=ja#sphere-zonal-balance-ja"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#ale-geophysical-2-en

## Relativistic hydrodynamics and SRMHD

### Martí–Müller-type 1D relativistic shock tube

ID: relativistic-fluid-1 · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- Start with a small set of fixed inputs in Minkowski spacetime, an ideal-gas EOS and normal velocity only.
- Compare primitive-variable-recovery residuals, positive rho/p, |v|<1, wave positions and intermediate states against an exact Riemann reference.
- Specify physical/conserved variables and cell averages/point values. Do not extrapolate verification to GR spacetimes or arbitrary EOSs.

Scope and limitations:

Added implementations, verification and saved figures for scoped lightweight cases. Each immutable release retains inputs, decisions, saved arrays, revisions and failure histories; execution entries state the conditions and exclusions.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/equations/index.json` · srhd
  Representative equations were present, but no execution.

Sources and review scope:

- [Martí & Müller (1994), The analytical solution of the Riemann problem in relativistic hydrodynamics](<https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/abs/analytical-solution-of-the-riemann-problem-in-relativistic-hydrodynamics/ACFB60CD3557DF2AF8AFF6B72D8B03A4>)
  Publisher bibliography and abstract confirmed Minkowski spacetime, a polytropic gas and an implicit algebraic equation for intermediate pressure. Distinguish the 1994 publication from the 2006 online-publication date.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/relativistic/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/relativistic/inputs.json",
    "/code/validated-examples/2026-11-23/relativistic/acceptance.json",
    "/code/validated-examples/2026-11-23/relativistic/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/relativistic/results/srhd-collision-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/relativistic/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/relativistic/README.md",
    "/code/validated-examples/2026-11-23/relativistic/references/citations.json",
    "/numerical-methods-atlas/validation/verification/2026-11-23-batch18-27-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#srhd-collision-ja",
  "execution": "/numerical-methods-atlas/validation/srhd-collision/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#relativistic-fluid-1-en

### Fixed SRMHD Riemann / Alfvén cases

ID: relativistic-fluid-2 · P3 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- After SRHD conservation and primitive recovery pass, start with simple magnetic configurations and a fixed EOS.
- Compare constant Bx, physical states, wave positions and field/fluid interaction against an independent exact RMHD reference.
- Check consistency with SRHD as B→0. Do not relabel a nonrelativistic HLLD implementation as SRMHD.

Scope and limitations:

Added implementations, verification and saved figures for scoped lightweight cases. Each immutable release retains inputs, decisions, saved arrays, revisions and failure histories; execution entries state the conditions and exclusions.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/equations/index.json` · grmhd
  Literature explanation only; no dedicated SRMHD card/runner.
- `catalog/atlas-methods.json` · hlld
  The existing implementation was ideal nonrelativistic MHD.

Sources and review scope:

- [Giacomazzo & Rezzolla (2006), Exact Riemann solution in relativistic MHD](<https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/exact-solution-of-the-riemann-problem-in-relativistic-magnetohydrodynamics/96301C50DDB8E673859CF715B0813F3B>)
  Publisher bibliography and abstract confirmed the three-wave and general seven-wave cases, DOI 10.1017/S0022112006001145. The author's official distribution page was also located, but no numerical reference had been generated.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/relativistic/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/relativistic/inputs.json",
    "/code/validated-examples/2026-11-23/relativistic/acceptance.json",
    "/code/validated-examples/2026-11-23/relativistic/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/relativistic/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/relativistic/README.md",
    "/code/validated-examples/2026-11-23/relativistic/references/citations.json",
    "/numerical-methods-atlas/validation/verification/2026-11-23-batch18-27-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#srmhd-alfven-ja",
  "execution": "/numerical-methods-atlas/validation/srmhd-alfven/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#relativistic-fluid-2-en

## Elliptic equations and Poisson problems

### Fix 2D pure-Neumann and mixed-Robin manufactured cases with compatibility and mean-value gauges

ID: elliptic-poisson-1 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed lightweight stages on HR. Public-file comparisons and public-ZIP Linux reruns of all 30 supplemental editions, 71 cases and 893 pytest checks passed. Remaining applicability, including Saltzman/Williamson, is distinguished in scope_note and the execution entries.

Proposed additions and minimum checks:

- Distinguish this from existing 1D boundary implementations. Test the 2D nullspace, rejection of incompatible right-hand sides and prescribed mean values.
- Current 2D CG/MG uses zero Dirichlet boundaries. Use cosine-type references to separate boundary errors from residuals.

Scope and limitations:

Added implementations, verification and saved figures for scoped lightweight cases. Each immutable release retains inputs, decisions, saved arrays, revisions and failure histories; execution entries state the conditions and exclusions.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · cg.limitations,multigrid.limitations
- `code/numerical-methods-atlas/2026-11-21/numart/linear.py` · poisson_boundary_1d

Sources and review scope:

- [Official PETSc documentation: singular systems / Neumann nullspace.](<https://petsc.org/release/manual/ksp/>)
  Publisher pages for primary papers or official materials were searched and checked. This was not a full-text audit or numerical reproduction.
- [Official MFEM documentation: Example 27, Laplace boundary conditions.](<https://mfem.org/examples/>)
  Publisher pages for primary papers or official materials were searched and checked. This was not a full-text audit or numerical reproduction.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-23/mesh-boundary/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/mesh-boundary/inputs.json",
    "/code/validated-examples/2026-11-23/mesh-boundary/acceptance.json",
    "/code/validated-examples/2026-11-23/mesh-boundary/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann-preview.png",
    "/code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/mesh-boundary/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/mesh-boundary/README.md",
    "/code/validated-examples/2026-11-23/mesh-boundary/references/citations.json",
    "/numerical-methods-atlas/validation/verification/2026-11-23-batch18-27-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#poisson-neumann-ja",
  "execution": "/numerical-methods-atlas/validation/poisson-neumann/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#elliptic-poisson-1-en

### Compare MG and AMG for checkerboard coefficient jumps / rotated anisotropic diffusion

ID: elliptic-poisson-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- Do not re-add the constant-coefficient anisotropy already covered by amg-conditioning.
- Compare flux consistency across discontinuous coefficients, true residuals, forward errors and failure to converge using fixed cases.

Scope and limitations:

Inputs, acceptance criteria, contracts and verification records distinguish each example's assumptions, the independently checked reference scope and the histories of unsuccessful versions. No certification for general conditions, or exactness of a nonexact numerical reference, is claimed.

Evidence and passages checked in the survey:

- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · amg-conditioning.limits
- `catalog/atlas-methods.json` · multigrid.limitations

Sources and review scope:

- [Official PETSc documentation: singular systems / Neumann nullspace.](<https://petsc.org/release/manual/ksp/>)
  Publisher pages for primary papers or official materials were searched and checked. This was not a full-text audit or numerical reproduction.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/coefficient-diffusion/inputs.json",
    "/code/validated-examples/2026-11-23/coefficient-diffusion/acceptance.json",
    "/code/validated-examples/2026-11-23/coefficient-diffusion/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion-preview.png",
    "/code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/coefficient-diffusion/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/coefficient-diffusion/README.md",
    "/code/validated-examples/2026-11-23/coefficient-diffusion/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#checkerboard-diffusion-ja",
  "execution": "/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#elliptic-poisson-3-en

### Clarify the roles of the original Thomas-method report, reprints and related chapter references

ID: elliptic-poisson-4 · P2 · Published · Reference curation

Coverage at the time of the survey: Insufficient source documentation.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- The registry's Thomas links mainly reference Crank–Nicolson/multigrid literature.
- Retain the existing execution record's statement that the original Thomas report is unverified. Update access depth only after actually checking the report.

Scope and limitations:

Catalog inspection is not inspection of the original report text. Unknown DOI, report number and pages remain null. This organizes reference roles while retaining the original-report-unread status.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · thomas.references
- `catalog/atlas-execution-examples.json` · poisson-1d-dirichlet.reference_notes

Sources and review scope:


Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/numerical-methods-atlas/methods/thomas/?lang=ja",
    "/catalog/atlas-methods.json"
  ],
  "proof": [
    "/numerical-methods-atlas/reading/thomas-provenance.json"
  ],
  "note": {
    "ja": "目録の確認を原報本文の確認と扱わず、不明なDOI・報告番号・頁はnullのまま。原報未読を維持した文献役割の整理です。",
    "en": "Curation of bibliographic roles only; original1949 full text unread,unknown DOI/report/pages remain null. No new scientific case."
  },
  "publication_verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#elliptic-poisson-4-en

## Gravity, periodic electrostatics and multipoles

### Neutral-slab Yeh–Berkowitz correction / 2D-periodic-boundary benchmark

ID: gravity-electrostatics-multipole-1 · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- slab-ewald was planned with a detailed explanation; distinguish it from the ordinary neutral cubic Ewald implementation.
- Use small cases to check vacuum-layer thickness dependence, dipole corrections, force finite differences and an independent 2D reference.

Scope and limitations:

Inputs, acceptance criteria, contracts and verification records distinguish each example's assumptions, the independently checked reference scope and the histories of unsuccessful versions. No certification for general conditions, or exactness of a nonexact numerical reference, is claimed.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · slab-ewald
- `code/validated-examples/2026-11-22/particle-transport/cases.json` · ewald-convergence.limits

Sources and review scope:

- [Yeh & Berkowitz (1999), Ewald summation for systems with slab geometry](<https://pubs.aip.org/jcp/article/111/7/3155/294442/Ewald-summation-for-systems-with-slab-geometry>)
  DOI 10.1063/1.479595 and its publisher destination were checked. The tool failed to retrieve the paper text. The existing original-reference registry yeh1999 also contains bibliographic information.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/slab-ewald/inputs.json",
    "/code/validated-examples/2026-11-23/slab-ewald/acceptance.json",
    "/code/validated-examples/2026-11-23/slab-ewald/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/slab-ewald/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/slab-ewald/README.md",
    "/code/validated-examples/2026-11-23/slab-ewald/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#neutral-slab-yb-ja",
  "execution": "/numerical-methods-atlas/validation/neutral-slab-yb/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#gravity-electrostatics-multipole-1-en

### FMM with a 3D 1/r kernel / adaptive tree

ID: gravity-electrostatics-multipole-2 · P3 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- The existing FMM used a 2D free-space log kernel, not a 3D gravitational FMM.
- Separate analytic arrangements such as a uniform sphere, direct summation, expansion order and tree depth. Extend the scope when a concrete application requires it.

Scope and limitations:

Inputs, acceptance criteria, contracts and verification records distinguish each example's assumptions, the independently checked reference scope and the histories of unsuccessful versions. No certification for general conditions, or exactness of a nonexact numerical reference, is claimed.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · fmm.limitations
- `code/validated-examples/2026-11-22/particle-transport/cases.json` · fmm-convergence

Sources and review scope:


Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/fmm3d/inputs.json",
    "/code/validated-examples/2026-11-23/fmm3d/acceptance.json",
    "/code/validated-examples/2026-11-23/fmm3d/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/fmm3d/results/fmm3d-inverse-r-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/fmm3d/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/fmm3d/README.md",
    "/code/validated-examples/2026-11-23/fmm3d/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#fmm3d-inverse-r-ja",
  "execution": "/numerical-methods-atlas/validation/fmm3d-inverse-r/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#gravity-electrostatics-multipole-2-en

### Short-time Plummer-sphere dynamics / gravitational time integration of two-body orbits

ID: gravity-electrostatics-multipole-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- The current fixed Barnes–Hut example computed static forces only.
- Using the same softened kernel, separate temporal errors in orbits and energy/momentum from tree-approximation errors. Long-time and large-particle-count sweeps belong to a later stage.

Scope and limitations:

Inputs, acceptance criteria, contracts and verification records distinguish each example's assumptions, the independently checked reference scope and the histories of unsuccessful versions. No certification for general conditions, or exactness of a nonexact numerical reference, is claimed.

Evidence and passages checked in the survey:

- `catalog/atlas-execution-examples.json` · barnes-hut.scope
- `catalog/atlas-methods.json` · barnes-hut.limitations

Sources and review scope:

- [Barnes & Hut (1986), A hierarchical O(N log N) force-calculation algorithm](<https://www.nature.com/articles/324446a0>)
  Publisher search results and abstract were checked. Direct opening failed because of an authentication redirect.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/gravity-dynamics/inputs.json",
    "/code/validated-examples/2026-11-23/gravity-dynamics/acceptance.json",
    "/code/validated-examples/2026-11-23/gravity-dynamics/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler-preview.png",
    "/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/gravity-dynamics/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/gravity-dynamics/README.md",
    "/code/validated-examples/2026-11-23/gravity-dynamics/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#gravity-kepler-ja",
  "execution": "/numerical-methods-atlas/validation/gravity-kepler/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#gravity-electrostatics-multipole-3-en

## PIC and plasma

### Linear Landau damping

ID: pic-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- For a weak 1D1V perturbation, compare electric-field damping rate and frequency against the analytic dispersion relation.
- Separate particle noise, velocity-distribution sampling, and grid/time-step errors.

Scope and limitations:

Inputs, acceptance criteria, contracts and verification records distinguish each example's assumptions, the independently checked reference scope and the histories of unsuccessful versions. No certification for general conditions, or exactness of a nonexact numerical reference, is claimed.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · pic.limitations
- `code/validated-examples/2026-11-22/particle-transport/cases.json` · pic-conservation.limits

Sources and review scope:

- [Kraus et al. (2017), GEMPIC: geometric electromagnetic particle-in-cell methods](<https://www.cambridge.org/core/journals/journal-of-plasma-physics/article/gempic-geometric-electromagnetic-particleincell-methods/C32D97F1B5281878F094B7E5075D291A>)
  The Landau-damping and Weibel verification sections in the publisher text were checked. This does not recommend reproducing the large-scale configurations reported there.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/warm-pic/inputs.json",
    "/code/validated-examples/2026-11-23/warm-pic/acceptance.json",
    "/code/validated-examples/2026-11-23/warm-pic/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/warm-pic/results/thermal-landau-damping-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/warm-pic/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/warm-pic/README.md",
    "/code/validated-examples/2026-11-23/warm-pic/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#thermal-landau-damping-ja",
  "execution": "/numerical-methods-atlas/validation/thermal-landau-damping/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#pic-1-en

### Two-stream instability

ID: pic-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- Use separate measures for linear growth and nonlinear saturation; freeze velocity-distribution and particle-number dependence as fixed inputs.
- Do not reuse a pass for cold cos(t) oscillations as verification of a growing instability.

Scope and limitations:

Inputs, acceptance criteria, contracts and verification records distinguish each example's assumptions, the independently checked reference scope and the histories of unsuccessful versions. No certification for general conditions, or exactness of a nonexact numerical reference, is claimed.

Evidence and passages checked in the survey:

- `code/validated-examples/2026-11-22/particles/cases.json` · pic.limits

Sources and review scope:

- [Kraus et al. (2017), GEMPIC: geometric electromagnetic particle-in-cell methods](<https://www.cambridge.org/core/journals/journal-of-plasma-physics/article/gempic-geometric-electromagnetic-particleincell-methods/C32D97F1B5281878F094B7E5075D291A>)
  The Landau-damping and Weibel verification sections in the publisher text were checked. This does not recommend reproducing the large-scale configurations reported there.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/warm-pic/inputs.json",
    "/code/validated-examples/2026-11-23/warm-pic/acceptance.json",
    "/code/validated-examples/2026-11-23/warm-pic/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/warm-pic/results/thermal-two-stream-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/warm-pic/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/warm-pic/README.md",
    "/code/validated-examples/2026-11-23/warm-pic/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#thermal-two-stream-ja",
  "execution": "/numerical-methods-atlas/validation/thermal-two-stream/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#pic-2-en

### Compare independent implementations of the PIC spatial discretization

ID: pic-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- The current DOP853 reference was temporal, not an independent PIC spatial implementation.
- Compare small cases against a third-party or separate implementation using identical initial particles, charge assignment and discrete Poisson conventions.

Scope and limitations:

These are independent-implementation checks of spatial operations connected to existing cold-plasma-pic. The fixed inputs include a small thermal velocity; distinguish this from re-verifying the analytic cold-oscillation solution or the continuum limit.

Evidence and passages checked in the survey:

- `code/validated-examples/2026-11-22/particle-transport/cases.json` · pic-conservation.limits

Sources and review scope:

- [Kraus et al. (2017), GEMPIC: geometric electromagnetic particle-in-cell methods](<https://www.cambridge.org/core/journals/journal-of-plasma-physics/article/gempic-geometric-electromagnetic-particleincell-methods/C32D97F1B5281878F094B7E5075D291A>)
  The Landau-damping and Weibel verification sections in the publisher text were checked. This does not recommend reproducing the large-scale configurations reported there.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/pic-spatial/inputs.json",
    "/code/validated-examples/2026-11-23/pic-spatial/acceptance.json",
    "/code/validated-examples/2026-11-23/pic-spatial/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/pic-spatial/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/pic-spatial/README.md",
    "/code/validated-examples/2026-11-23/pic-spatial/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#cold-plasma-pic-ja",
  "execution": "/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#pic-3-en

## DSMC and rarefied gases

### Rarefied-gas benchmarks for planar Couette flow / Fourier heat conduction

ID: dsmc-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- Start with a small 1D-space/3D-velocity system, checking wall scattering, Knudsen layers, shear stress and heat flux.
- Separate cell-width/mean-free-path, time-step/collision-time, particle-count and independent-seed errors.

Scope and limitations:

Inputs, acceptance criteria, contracts and verification records distinguish each example's assumptions, the independently checked reference scope and the histories of unsuccessful versions. No certification for general conditions, or exactness of a nonexact numerical reference, is claimed.

Evidence and passages checked in the survey:

- `code/validated-examples/2026-11-22/particle-transport/cases.json` · dsmc-statistics.limits
- `catalog/atlas-detailed-reading.json` · dsmc.verification

Sources and review scope:

- [Official SPARTA documentation: Validation and Verification.](<https://sparta.github.io/pdf/sparta_2015_validation_verification.pdf>)
  Official training material by Sandia developers. The explanations of heat-flux/shear-stress verification using Fourier/Couette flow were checked.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-23/dsmc-wall/inputs.json",
    "/code/validated-examples/2026-11-23/dsmc-wall/acceptance.json",
    "/code/validated-examples/2026-11-23/dsmc-wall/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette-preview.png",
    "/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-23/dsmc-wall/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-23/dsmc-wall/README.md",
    "/code/validated-examples/2026-11-23/dsmc-wall/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#dsmc-couette-ja",
  "execution": "/numerical-methods-atlas/validation/dsmc-couette/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#dsmc-1-en

### Planar steady-shock structure (hard sphere / VHS)

ID: dsmc-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published the fixed scope on HR. All 38 groups, 83 cases and 1047 pytest checks, plus 543 site checks, passed at the final SHA. Initial-publication screen checks, newer HTTP-difference checks, two Linux failures and the DSMC performance correction are retained as distinct records. The Thomas 1949 original report remains unread; this is bibliographic organization without a numerical example.

Proposed additions and minimum checks:

- Do not reinterpret the current collision rounds as physical time. Implement velocity-dependent collisions, streaming and inflow/outflow before verification.
- Fix density/temperature/stress profiles and external references; make this a separate case from Maxwell relaxation.

Scope and limitations:

Inputs, acceptance criteria, contracts and verification records distinguish each example's assumptions, the independently checked reference scope and the histories of unsuccessful versions. No certification for general conditions, or exactness of a nonexact numerical reference, is claimed.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · dsmc.limitations
- `code/validated-examples/2026-11-22/particles/cases.json` · dsmc.assumptions

Sources and review scope:

- [Official SPARTA documentation: Validation and Verification.](<https://sparta.github.io/pdf/sparta_2015_validation_verification.pdf>)
  Official training material by Sandia developers. The explanations of heat-flux/shear-stress verification using Fourier/Couette flow were checked.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/dsmc-shock/inputs.json",
    "/code/validated-examples/2026-11-24/dsmc-shock/acceptance.json",
    "/code/validated-examples/2026-11-24/dsmc-shock/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/dsmc-shock/results/dsmc-planar-shock-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/dsmc-shock/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/dsmc-shock/README.md",
    "/code/validated-examples/2026-11-23/dsmc-shock/README.md",
    "/code/validated-examples/2026-11-23/dsmc-shock/verification.json",
    "/code/validated-examples/2026-11-24/dsmc-shock/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch28-37-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#dsmc-planar-shock-ja",
  "execution": "/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#dsmc-2-en

## LBM and lattice Boltzmann methods

### Ghia lid-driven cavity, starting at Re = 100

ID: lbm-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Computed actual 2D Re100 LBM on three grids and compared rounded Ghia centerline data, the primary vortex, stationarity and wall-momentum budgets. Corner and finite-Mach limitations remain explicit.

Proposed additions and minimum checks:

- Add moving-wall conditions, centerline velocities, primary-vortex locations and grid refinement.
- Record wall-end singularities and Mach-number compressibility errors; distinguish the case from existing stationary-wall Poiseuille flow.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `code/numerical-methods-atlas/2026-11-21/numart/lattice_boltzmann.py` · step(walls=True) uses stationary walls.
- `code/numerical-methods-atlas/2026-11-21/tests/test_new_models.py` · Three existing LBM tests.

Sources and review scope:

- [Ghia, Ghia & Shin (1982), High-Re solutions for incompressible flow ...](<https://www.sciencedirect.com/science/article/abs/pii/0021999182900584>)
  Publisher bibliography and abstract of the original paper were checked. It is the original cavity-benchmark reference, not an original LBM paper.
- [On pressure and velocity flow boundary conditions and bounceback for the lattice Boltzmann BGK model](<https://arxiv.org/abs/comp-gas/9611001>)
  Selected original preprint pp2-7: standard equilibrium, moment-based flat velocity/density boundaries and corner/finite-Mach limitations. No full-paper audit; special d2q9i accuracy is not credited to this standard BGK.
- [Lattice Boltzmann method for moving boundaries](<https://doi.org/10.1016/S0021-9991(02)00022-0>)
  Original article sec3 printed410-414 via author-content mirror; quadratic interpolation paths, q=.5, wall correction, momentum exchange and compromised mass conservation. Our two-point linear implementation is separately derived and qualified; original2001BFL full text was inaccessible.
- [High-Re solutions for incompressible flow using the Navier-Stokes equations and a multigrid method](<https://www.sciencedirect.com/science/article/pii/0021999182900584>)
  Exact-byte existing17-point Re100columns and prior original-PDF/rendered-page provenance rechecked. Current session did not reacquire the original PDF. Printed398-399TablesI/II and408TableV provenance retained.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/lbm-cavity/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/lbm-cavity/inputs.json",
    "/code/validated-examples/2026-11-24/lbm-cavity/acceptance.json",
    "/code/validated-examples/2026-11-24/lbm-cavity/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/lbm-cavity/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/lbm-cavity/README.md",
    "/code/validated-examples/2026-11-24/lbm-cavity/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#lid-driven-cavity-ja",
  "execution": "/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#lbm-1-en

### Temporal, spatial and Mach-number errors of a 2D LBM Taylor–Green vortex

ID: lbm-2 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Compare velocity, pressure and energy against an analytic Taylor–Green vortex. Coupled grid/time-step/Mach refinement and separate amplitude/time-step comparisons are distinguished from pure temporal or Mach-number convergence orders.

Proposed additions and minimum checks:

- Beyond the single shear mode, use a low-Mach vortex with nonlinear advection and viscosity to separate velocity/pressure errors.
- Do not count the existing Taylor–Green projection-method implementation as LBM verification.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `code/numerical-methods-atlas/2026-11-21/numart/lattice_boltzmann.py` · shear_wave
- `catalog/atlas-execution-examples.json` · taylor-green uses a projection method.

Sources and review scope:

- [On pressure and velocity flow boundary conditions and bounceback for the lattice Boltzmann BGK model](<https://arxiv.org/abs/comp-gas/9611001>)
  Selected original preprint pp2-7: standard equilibrium, moment-based flat velocity/density boundaries and corner/finite-Mach limitations. No full-paper audit; special d2q9i accuracy is not credited to this standard BGK.
- [Lattice Boltzmann method for moving boundaries](<https://doi.org/10.1016/S0021-9991(02)00022-0>)
  Original article sec3 printed410-414 via author-content mirror; quadratic interpolation paths, q=.5, wall correction, momentum exchange and compromised mass conservation. Our two-point linear implementation is separately derived and qualified; original2001BFL full text was inaccessible.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/lbm-taylor-green/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/lbm-taylor-green/inputs.json",
    "/code/validated-examples/2026-11-24/lbm-taylor-green/acceptance.json",
    "/code/validated-examples/2026-11-24/lbm-taylor-green/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/lbm-taylor-green/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/lbm-taylor-green/README.md",
    "/code/validated-examples/2026-11-24/lbm-taylor-green/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#taylor-green-ja",
  "execution": "/numerical-methods-atlas/validation/lbm-taylor-green/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#lbm-2-en

### Schäfer–Turek-type cylinder-wake / curved-boundary benchmark

ID: lbm-3 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Distributed separate annular-Couette controls with quadratic curved-wall interpolation and actual Re20 cylinder flow. Compare pointwise pressure, torque, drag, pressure difference and the wake. Earlier unsuccessful and outlet-unstable results are retained. The original paper's estimated intervals are not treated as exact solutions.

Proposed additions and minimum checks:

- Start with steady low-Re drag and pressure-difference comparisons, checking curved-wall placement errors.
- Do not infer arbitrary curved-wall accuracy from existing halfway flat-wall checks alone.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `code/numerical-methods-atlas/2026-11-21/numart/lattice_boltzmann.py` · step,poiseuille

Sources and review scope:

- [On pressure and velocity flow boundary conditions and bounceback for the lattice Boltzmann BGK model](<https://arxiv.org/abs/comp-gas/9611001>)
  Selected original preprint pp2-7: standard equilibrium, moment-based flat velocity/density boundaries and corner/finite-Mach limitations. No full-paper audit; special d2q9i accuracy is not credited to this standard BGK.
- [Lattice Boltzmann method for moving boundaries](<https://doi.org/10.1016/S0021-9991(02)00022-0>)
  Selected original sec3 printed410-414 via disclosed author-content mirror: Eq12/13/14 quadratic reflected-characteristic interpolation,moving-wall coefficient,Eq15 momentum exchange and compromised mass conservation. Generic Lagrange scalar oracle independently qualifies weights andsigns. No localPDF/rendered-symbol audit;2001BFLfulloriginal remains unread.
- [Benchmark Computations of Laminar Flow Around a Cylinder](<https://kent-and.github.io/mek4250/2021/SchaeferTurek1996.pdf>)
  Original chapter delivered by course mirror after official links404: printed3-4geometry/2D-1/force definitions,7protocol user-selected outlet,11-12Table3 estimated ranges. Not a full-paper or separate local rendered-symbol audit.
- [DFG flow around cylinder benchmark2D-1, Re20](<https://wwwold.mathematik.tu-dortmund.de/~featflow/en/benchmarks/cfdbenchmarking/flow/dfg_benchmark1_re20.html>)
  Actual geometry,do-nothingBC,mean-speed normalization,force/probe definitions and Nabh1998attribution read. Nabh original report not read; its precise values are contextual,not the adopted outlet truth.
- [Non-equilibrium extrapolation method for velocity and pressure boundary conditions in the lattice Boltzmann method](<https://cpb.iphy.ac.cn/en/article/doi/10.1088/1009-1963/11/4/310>)
  Official primary abstract actually read: equilibrium/nonequilibrium split and adjacent-fluid extrapolation. Full primary equations unavailable; the adopted all-nine poststream density reservoir is independently derived and qualified,not labelled the exact author implementation.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/lbm-annulus/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/lbm-annulus/inputs.json",
    "/code/validated-examples/2026-11-24/lbm-annulus/acceptance.json",
    "/code/validated-examples/2026-11-24/lbm-annulus/pre-run-contract.json",
    "/code/validated-examples/2026-11-24/lbm-curved-boundary/inputs.json",
    "/code/validated-examples/2026-11-24/lbm-curved-boundary/acceptance.json",
    "/code/validated-examples/2026-11-24/lbm-curved-boundary/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/lbm-annulus/results/lbm-annular-couette-control-preview.png",
    "/code/validated-examples/2026-11-24/lbm-curved-boundary/results/lbm-cylinder-re20-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/lbm-annulus/run.py",
    "/code/validated-examples/2026-11-24/lbm-curved-boundary/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/lbm-annulus/README.md",
    "/code/validated-examples/2026-11-24/lbm-annulus/verification.json",
    "/code/validated-examples/2026-11-24/lbm-curved-boundary/README.md",
    "/code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#lbm-annular-couette-control-ja",
  "execution": "/numerical-methods-atlas/validation/lbm-annular-couette-control/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#lbm-3-en

## Radiative transfer

### Multiple-scattering benchmark in an isotropically scattering slab

ID: radiation-1 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

A steady slab with fixed optical thickness and scattering albedo. Compare discrete ordinates against a continuous-angle Fredholm integral equation and references using a different scalar basis. Finite reference differences are not exact upper error bounds.

Proposed additions and minimum checks:

- Vary single-scattering albedo and optical thickness, comparing transmission, reflection and absorption budgets with an independent transport solution.
- Do not extrapolate a successful pure-absorption E3 case to scattering or the full functionality of DISORT.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `code/validated-examples/2026-11-22/particles/cases.json` · radiation-transport.limits

Sources and review scope:

- [Su & Olson (1997), An analytical benchmark for non-equilibrium radiative transfer ...](<https://www.sciencedirect.com/science/article/abs/pii/S0306454996001004>)
  The original publisher abstract was checked for analytic benchmarks of isotropic scattering and nonequilibrium transport. Distinguish the 1996 diffusion problem from the 1997 transport problem.
- [Pharr,Jakob and Humphreys, Physically Based Rendering4e: The Equation of Transfer](<https://www.pbr-book.org/4ed/Light_Transport_II_Volume_Rendering/The_Equation_of_Transfer>)
  Read selected transfer/source/finite-ray boundary section. The isotropic Fredholm normalization,independent exact-cell E1weights and flux derivations are documented in this packet; no DISORT reproduction or Monte Carlo claim.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/radiation-scattering/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/radiation-scattering/inputs.json",
    "/code/validated-examples/2026-11-24/radiation-scattering/acceptance.json",
    "/code/validated-examples/2026-11-24/radiation-scattering/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/radiation-scattering/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/radiation-scattering/README.md",
    "/code/validated-examples/2026-11-24/radiation-scattering/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#isotropic-scattering-slab-ja",
  "execution": "/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#radiation-1-en

### Su–Olson nonequilibrium radiative transfer / Marshak wave

ID: radiation-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Separate normalization, boundaries and references for 1996 diffusion and 1997 transport. Compare a pinned ExactPack edition and the author-provided 2023 transport table, checking matter exchange and weighted budgets. Additional Fourier modes under matched conditions examine a diffusion limit resolving the mean free path; distinguish this from fixed-grid AP behavior or the stiff limit of SSPRK2. The complete original 1996/1997 papers were not read.

Proposed additions and minimum checks:

- Distinguish the Su–Olson 1997 transport solution from the diffusion-approximation version; verify time dependence and matter-energy exchange.
- Use separate measures for approach to thermal equilibrium, total-energy budgets and the optically thick limit.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · transport.next
- `catalog/atlas-methods.json` · radiation-transport.limitations

Sources and review scope:

- [Su & Olson (1997), An analytical benchmark for non-equilibrium radiative transfer ...](<https://www.sciencedirect.com/science/article/abs/pii/S0306454996001004>)
  The original publisher abstract was checked for analytic benchmarks of isotropic scattering and nonequilibrium transport. Distinguish the 1996 diffusion problem from the 1997 transport problem.
- [B. Su and G. L. Olson (1996), Benchmark results for the non-equilibrium Marshak diffusion problem, JQSRT56(3),337–351](<https://doi.org/10.1016/0022-4073(96)84524-9>)
  Publisher abstract and bibliographic metadata read; original full text/equations/tables unavailable and not directly checked. Diffusion is distinct from the1997transport problem.
- [J. Thrussell and J. M. Ferguson (2023), ExactPack: A python library of exact analytic solutions, SoftwareX24,101560](<https://doi.org/10.1016/j.softx.2023.101560>)
  Bibliographic software credit,recorded separately from Su–Olson1996 and the pinned executed source. Full software paper is not claimed read.
- [LANL ExactPack1.7.5, pinned SuOlson/Timmes evaluator](<https://github.com/lanl/ExactPack/tree/8718b61f281a9744ea7a3820c51800915e4636e9/exactpack/solvers/suolson>)
  All55documentation,41wrapper and348Timmes module lines read. Execute nondimensional usolution/vsolution serially; qualify selected original/tight integrals against sensitivity,PDE and Robin checks. No primary solver shares this evaluator. Full ExactPack/base/library audit is not claimed.
- [LANL ExactPack pinned BSD-3-Clause license](<https://github.com/lanl/ExactPack/blob/8718b61f281a9744ea7a3820c51800915e4636e9/LICENSE.txt>)
  Actual license text read and retained as exactpack-LICENSE.txt with redistributed inert source snapshots.
- [B. Su and G. L. Olson (1997), An analytical benchmark for non-equilibrium radiative transfer in an isotropically scattering medium, Annals of Nuclear Energy24(13),1035–1055](<https://doi.org/10.1016/S0306-4549(96)00100-4>)
  Publisher abstract/metadata read only. Original full text,integral normalization and original numerical tables were not directly read or transcribed. The actual comparison is independently attributed to the selected2023author repository below.
- [A. Crilly (2023), Learning closure relations using differentiable programming: an example in radiation transport](<https://raw.githubusercontent.com/ml4physicalsciences/ml4physicalsciences.github.io/master/2023/files/NeurIPS_ML4PS_2023_16.pdf>)
  Actually read and visually verified PDFpage6 Appendix4.1 equations7–10: epsilon*d_tau U+mu*d_x U+U=V/2+Q/2,V_tau=W−V. With I=2U, E=W. epsilon1,x0=.5,source duration10; no direct original1997-table verification.
- [A. Crilly RTClosureJAX pinned SuOlsonData analytical benchmark tables](<https://github.com/aidancrilly/RTClosureJAX/tree/3e4f636299d62bc03f7118cfc884230c756f9d87/SuOlsonData>)
  Pinned W/Vtransport data,coordinates,times and README actually read. Repository calls them analytical Su–Olson data; transcription versus regeneration is undocumented. They are not trained-closure/model predictions. Retain full15×7raw table; compare13points at tau.1,1,3.16228 with matching source/epsilon/units. Rounded five-decimal finite data,not a rigorous exact reference.
- [RTClosureJAX pinned MIT license](<https://github.com/aidancrilly/RTClosureJAX/blob/3e4f636299d62bc03f7118cfc884230c756f9d87/LICENSE>)
  Actual MIT license read and retained with the bundled raw table. No redistribution of the2023paper PDF is required by this packet.
- [SciPy1.14.1 expm_multiply: matrix exponential action and trace preconditioning](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.sparse.linalg.expm_multiply.html>)
  Actually inspected installed1.14.1 source/API docstring and the versioned official API action/traceA section. Shared by the new FV-mode and continuum-reference propagators; mathematical action equivalence is not bit equivalence or independent-engine evidence. The linked algorithm papers were not read as part of this update.
- [SciPy1.14.1 solve_ivp: DOP853 and complex initial states](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html>)
  Read selected official API sections for complex initial states,DOP853 and fixed tolerances. Two separately written continuum derivatives are compared to the shared exponential action under frozen141checks. This is finite reference qualification,not a primary SSPRK2 order test or a rigorous bound; original DOP853 papers were not reviewed here.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r2/radiation-matter/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/radiation-matter/inputs.json",
    "/code/validated-examples/2026-11-24-r2/radiation-matter/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/radiation-matter/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996-preview.png",
    "/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/radiation-matter/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/radiation-matter/README.md",
    "/code/validated-examples/2026-11-24-r2/radiation-matter/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#su-olson-diffusion1996-ja",
  "execution": "/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#radiation-2-en

### Multidimensional shadow / crossing-beam transport, including M1 limitations

ID: radiation-3 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Compare shadows and opposing beams using actual 2D-space angular transport and nonlinear static M1. Separately check x/y crossing controls, an M1 manufactured solution and directional-flux cone splitting. An exact reference for angular transport is not an exact solution of all of M1.

Proposed additions and minimum checks:

- Provide fixed 2D inputs with angular structure beyond a purely absorbing slab.
- Do not confuse discrete-angle solutions with moment closures. Compare shadow leakage and angular information after beam crossing.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · radiation-transport
- `catalog/atlas-depth.json` · transport.next

Sources and review scope:

- [J. Rosdahl etal. (2013), RAMSES-RT: Radiation hydrodynamics in the cosmological context](<https://arxiv.org/html/1304.7126v2>)
  Read selectedSection2 equations12–14 and opposing-beam limitation text. The static grey equations here are neither GR nor reproductions of RAMSES astrophysical calculations. Original Levermore1984 full text was not read.
- [A Two-moment Radiation Hydrodynamics Module in Athena Using a Time-Explicit Godunov Method](<https://arxiv.org/pdf/1306.0010>)
  Independent reviewer actually read selected extracted Section3.3equations37–41and eigenvalue limits;not a whole-paper/rendered-symbol audit. Directional LF cone root/weighted-CFL algebra is separately authored and independently crosschecked,not a transplanted HLL solver or claimed general Riemann-fan bound. Actual generalized directional LF core passed762component checks,then all166fixed geometry gates. The authored LFcone proof is separate from the paper;no general nonlinearRiemannfan bound is claimed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/radiation-geometry/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/radiation-geometry/inputs.json",
    "/code/validated-examples/2026-11-24/radiation-geometry/acceptance.json",
    "/code/validated-examples/2026-11-24/radiation-geometry/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/radiation-geometry/results/shadow-absorber2d-preview.png",
    "/code/validated-examples/2026-11-24/radiation-geometry/results/opposing-beams2d-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/radiation-geometry/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/radiation-geometry/README.md",
    "/code/validated-examples/2026-11-24/radiation-geometry/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#shadow-absorber2d-ja",
  "execution": "/numerical-methods-atlas/validation/shadow-absorber2d/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#radiation-3-en

## Stochastic MC, MCMC and SDEs

### Fixed GBM / OU inputs separating weak errors from confidence intervals

ID: stochastic-1 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Compare analytic moments, discrete weak errors, shared Brownian motion, independent seeds and MCSE for GBM and scalar OU. Distinguish this from existing GBM strong-convergence checks or verification of the entire harmonic Langevin system.

Proposed additions and minimum checks:

- Separately from existing GBM strong-convergence path comparisons, measure weak convergence of expectations, variances and related quantities across repeated seeds.
- Do not label existing OU/Langevin examples in other chapters as unimplemented. Independently check weak-order claims in the general SDE chapter.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · sde.limitations
- `catalog/atlas-detailed-reading.json` · sde.verification

Sources and review scope:

- [Higham (2001), An Algorithmic Introduction to Numerical Simulation of SDEs](<https://epubs.siam.org/doi/10.1137/S0036144500378302>)
  The SIAM original-paper page was checked for EM, Milstein and the treatment of strong/weak convergence.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/stochastic-accuracy/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/stochastic-accuracy/inputs.json",
    "/code/validated-examples/2026-11-24/stochastic-accuracy/acceptance.json",
    "/code/validated-examples/2026-11-24/stochastic-accuracy/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments-preview.png",
    "/code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/stochastic-accuracy/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/stochastic-accuracy/README.md",
    "/code/validated-examples/2026-11-24/stochastic-accuracy/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#gbm-sde-ja",
  "execution": "/numerical-methods-atlas/validation/gbm-weak-moments/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#stochastic-1-en

### Importance sampling / variance reduction for normal tails and related probabilities

ID: stochastic-2 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Compare ordinary importance weights, known variance and finite interval coverage over 64 independent seeds for normal-tail thresholds a=3,6. A zero-hit direct-MC sample is not a zero probability or a zero-width confidence interval. This does not guarantee general 95% coverage.

Proposed additions and minimum checks:

- For rare events with a known erfc reference, check estimator unbiasedness, weights, measured variance and interval coverage.
- Distinguish this from a simple uniform x² integral or MCMC diagnostics.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `catalog/atlas-execution-examples.json` · mc-integral.scope
- `catalog/atlas-detailed-reading.json` · monte-carlo.verification describes proposals; not all entries have been executed.

Sources and review scope:

- [Monte Carlo theory,methods and examples,Chapter9: importance sampling](<https://artowen.su.domains/mc/Ch-var-is.pdf>)
  Selected author-chapter support,ordinary estimator,second moments and diagnostics were read during preparation. Current refetch returned403. No full-book or PERT experiment reproduction.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/stochastic-estimation/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/stochastic-estimation/inputs.json",
    "/code/validated-examples/2026-11-24/stochastic-estimation/acceptance.json",
    "/code/validated-examples/2026-11-24/stochastic-estimation/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/stochastic-estimation/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/stochastic-estimation/README.md",
    "/code/validated-examples/2026-11-24/stochastic-estimation/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#normal-tail-importance-ja",
  "execution": "/numerical-methods-atlas/validation/normal-tail-importance/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#stochastic-2-en

### Correlated multivariate Gaussian / banana / funnel targets

ID: stochastic-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Compare isotropic and preconditioned proposals for a 2D Gaussian with correlation 0.95. Separate analytic joint moments and quantity-specific MCSE from 640 ArviZ diagnostic comparisons on identical saved data. Finite-arithmetic quantile compatibility is explicit. Banana/funnel targets, HMC/NUTS and general convergence guarantees are not implemented.

Proposed additions and minimum checks:

- Use correlations, dimensions and local scales differing from the existing 1D symmetric bimodal target to demonstrate diagnostic limitations.
- Check known target moments/variable transformations and quantity-specific MCSE. Introducing HMC/NUTS is not itself mandatory.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · probability.next
- `code/validated-examples/2026-11-22/mcmc/cases.json` · mcmc-multimodal-mixing.limits

Sources and review scope:

- [Hoffman & Gelman (2014), The No-U-Turn Sampler](<https://www.jmlr.org/papers/v15/hoffman14a.html>)
  The JMLR original-paper page was checked for the motivation to compare high-dimensional correlated targets. This does not make a NUTS implementation mandatory here.
- [Rank-normalization,folding,and localization: An improved R-hat for assessing convergence of MCMC](<https://arxiv.org/pdf/1903.08008>)
  Read selected original rank/foldedRhat,ESS and corrected Blom equation. No multivariate global-convergence certificate.
- [ArviZ0.20.0 public diagnostics API and selected implementation](<https://python.arviz.org/en/v0.20.0/api/generated/arviz.mcse.html>)
  Read official0.20.0 ESS/MCSE source and API. Cache640values from128same-data observable/prefix arrays of8fixed chainsets in a separate process. Independence is the diagnostic engine,not an independent sampler.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/stochastic-estimation/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/stochastic-estimation/inputs.json",
    "/code/validated-examples/2026-11-24/stochastic-estimation/acceptance.json",
    "/code/validated-examples/2026-11-24/stochastic-estimation/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/stochastic-estimation/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/stochastic-estimation/README.md",
    "/code/validated-examples/2026-11-24/stochastic-estimation/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#correlated-gaussian-mcmc-ja",
  "execution": "/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#stochastic-3-en

### Compare GBM strong convergence orders using the Milstein method

ID: stochastic-4 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Compare EM and Milstein strong errors for GBM using the same Brownian motion, with analytic RMS errors and finite-sample intervals. Do not generalize to non-Lipschitz systems or general positivity.

Proposed additions and minimum checks:

- Compare strong orders 1/2 and 1 using the same Brownian paths as the existing EM method.
- Do not generalize to positivity or non-Lipschitz systems; first restrict the comparison to a small example with an analytic solution.

Scope and limitations:

Fixed inputs, references, acceptance conditions and failure histories were retained, and all fixed inputs were rerun from an independently extracted ZIP. Actual delivery on HR and public-ZIP Linux verification are checked in records separate from this local validation.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · sde.example_scope
- `catalog/atlas-execution-examples.json` · gbm-sde

Sources and review scope:

- [Higham (2001), An Algorithmic Introduction to Numerical Simulation of SDEs](<https://epubs.siam.org/doi/10.1137/S0036144500378302>)
  The SIAM original-paper page was checked for EM, Milstein and the treatment of strong/weak convergence.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24/stochastic-accuracy/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/stochastic-accuracy/inputs.json",
    "/code/validated-examples/2026-11-24/stochastic-accuracy/acceptance.json",
    "/code/validated-examples/2026-11-24/stochastic-accuracy/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/stochastic-accuracy/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/stochastic-accuracy/README.md",
    "/code/validated-examples/2026-11-24/stochastic-accuracy/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#gbm-sde-ja",
  "execution": "/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#stochastic-4-en

## Maxwell equations and FDTD

### Mie scattering: start with a 2D cylinder, with a 3D sphere if needed

ID: maxwell-fdtd-1 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- Compare curved boundaries and scattering cross sections, unlike the existing planar interface, against analytic series.
- Distinguish reference formulas for a 2D cylinder and a 3D sphere. Check the grid approximation of curved boundaries, incident-field subtraction and flux integration.

Evidence and passages checked in the survey:

- `code/fdtd/2026-11-22-r6/inputs` · The existing eight inputs contain no curved-boundary scattering case.

Sources and review scope:

- [Official Meep documentation: Mie Scattering of a Lossless Dielectric Sphere.](<https://meep.readthedocs.io/en/latest/Scheme_Tutorials/Basics/>)
  Checked the official example comparing sphere scattering efficiency with the analytic Mie solution. Reduction to a 2D cylinder is a proposal; do not reuse sphere formulas for a cylinder.
- [Mie scattering 2D](<https://optics.ansys.com/hc/en-us/articles/360042703373-Mie-scattering-2D>)
  Read the complete substantive benchmark description: two-dimensional dielectric cylinder, TFSF, angular far field and lossless cross sections. Did not read the associated simulation files, theory table or cited book; no external numerical data imported. Publication and revision dates have not been verified. Accessed on 2026-11-24; this is a consultation date, not a publication year.
- [Bessel and Hankel Wronskians, section10.5](<https://dlmf.nist.gov/10.5>)
  Read section 10.5, especially equation 10.5.3 for the ordinary J/Hankel1 Wronskian; version 1.2.8. Cylinder boundary algebra is independently derived here. The year 2026 denotes DLMF version 1.2.8, released on 2026-09-15, not its initial publication year. Accessed on 2026-11-24.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/inputs.json",
    "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/README.md",
    "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#cylinder-mie2d-ja",
  "execution": "/numerical-methods-atlas/validation/cylinder-mie2d/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#maxwell-fdtd-1-en

### Oblique-incidence Fresnel checks for lossy / Lorentz-dispersive slabs

ID: maxwell-fdtd-2 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- Simply combining existing r5 lossless s/p oblique incidence with r6 1D dispersive normal incidence does not establish verification.
- Compare complex angles/wave numbers, R/T, directly measured dissipation and material energy against spectral references.

Evidence and passages checked in the survey:

- `code/fdtd/2026-11-22-r6/README.md` · r6 scope
- `code/fdtd/2026-11-22-r6/inputs/loss-dispersion.json`

Sources and review scope:

- [Official Meep documentation: Materials.](<https://meep.readthedocs.io/en/latest/Materials/>)
  Read Material Dispersion, Numerical Stability, Loss and Gain, and Conductivity. Confirmed the exp(-i omega t) convention, Lorentz polarization and dispersive-PML warning. Our sigma E conductivity and midpoint update differ from Meep. Unversioned latest documentation; no original Yee or Roden-Gedney paper claim. Publication and revision dates have not been verified. Accessed on 2026-11-24; this is a consultation date, not a publication year.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/maxwell-lorentz/inputs.json",
    "/code/validated-examples/2026-11-24-r2/maxwell-lorentz/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/maxwell-lorentz/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/maxwell-lorentz/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/maxwell-lorentz/README.md",
    "/code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#lorentz-oblique-sp-ja",
  "execution": "/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#maxwell-fdtd-2-en

### PML at shallow incidence, long times and in dispersive media

ID: maxwell-fdtd-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- Retain existing x-face and four-side/corner PML tests. Check near-grazing incidence and long-time residuals as separate fixed inputs.
- When combining PML with dispersive media, check auxiliary-variable stability and the interpretation of direct work/dissipation.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · fdtd.limitations
- `code/fdtd/2026-11-22-r6/README.md` · no dispersive PML

Sources and review scope:

- [Official Meep documentation: Materials.](<https://meep.readthedocs.io/en/latest/Materials/>)
  Read Material Dispersion, Numerical Stability, Loss and Gain, and Conductivity. Confirmed the exp(-i omega t) convention, Lorentz polarization and dispersive-PML warning. Our sigma E conductivity and midpoint update differ from Meep. Unversioned latest documentation; no original Yee or Roden-Gedney paper claim. Publication and revision dates have not been verified. Accessed on 2026-11-24; this is a consultation date, not a publication year.
- [Notes on Perfectly Matched Layers](<https://arxiv.org/html/2108.05348v1>)
  Read sections 3.2–4.2, equations 7–8 and the time-domain ADE discussion, plus sections 5–7.2 on homogeneity, evanescent fields and grazing/discretization limitations. The served text is updated 2026-08-24. The trapezoidal filter is our derivation; no full original Berenger/Roden-Gedney paper review is claimed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/maxwell-grazing/inputs.json",
    "/code/validated-examples/2026-11-24-r2/maxwell-grazing/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/maxwell-grazing/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/maxwell-grazing/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/maxwell-grazing/README.md",
    "/code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#dispersive-grazing-pml-ja",
  "execution": "/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#maxwell-fdtd-3-en

## Linear algebra and linear systems

### Independent direct-solver examples: pivoted LU, Cholesky and iterative refinement

ID: linear-algebra-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- Fix small SPD, nearly singular and Hilbert matrices, plus Wilkinson-type matrices exhibiting pivot growth, as inputs.
- Separate residuals, componentwise backward errors, forward errors and condition numbers; compare with LAPACK.

Scope and limitations:

Existing code uses numpy/scipy solve internally. Independent method chapters and verification examples were insufficient.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · cg/gmres/bicgstab/ilu0/amg/qr-svd
- `code/validated-examples/2026-11-22/foundations/cases.json` · sa-amg/qr-svd-factorization
- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · amg-conditioning/qr-svd-conditioning

Sources and review scope:

- [LAPACK Users Guide: Linear Equations](<https://netlib.org/lapack/lug/node38.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [PETSc KSP manual](<https://petsc.org/release/manual/ksp/>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/inputs.json",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/acceptance.json",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/README.md",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#pivoted-direct-refinement-ja",
  "execution": "/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#linear-algebra-1-en

### Saddle-point and symmetric-indefinite systems: MINRES and block preconditioning

ID: linear-algebra-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- Use small mixed Poisson/Stokes-type block systems to demonstrate where CG is inapplicable.
- Compare MINRES/GMRES and Schur-complement preconditioning under the same convergence criteria.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · cg/gmres/bicgstab/ilu0/amg/qr-svd
- `code/validated-examples/2026-11-22/foundations/cases.json` · sa-amg/qr-svd-factorization
- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · amg-conditioning/qr-svd-conditioning

Sources and review scope:

- [LAPACK Users Guide: Linear Equations](<https://netlib.org/lapack/lug/node38.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [PETSc KSP manual](<https://petsc.org/release/manual/ksp/>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Paige and Saunders: Stanford SOL MINRES](<https://web.stanford.edu/group/SOL/software/minres/>)
  Selected discussion of symmetric indefinite systems, SPD preconditioners and the original residual was read. The original 1975 paper was not read. This stored-basis Lanczos least-squares variant is not a copy of the production short recurrence.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/inputs.json",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/acceptance.json",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/README.md",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#symmetric-saddle-minres-ja",
  "execution": "/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#linear-algebra-2-en

## Eigenvalue and singular-value problems

### Interior eigenvalues using restarted Krylov and shift-invert

ID: eigenvalues-1 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- Compare extreme and interior eigenvalues against the known spectrum of a discrete Laplacian.
- Record restart lengths, matrix-action counts, and errors/failures of shifted linear solves.

Scope and limitations:

Do not treat the existing unrestarted Arnoldi/Lanczos methods as absent.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · eigensolvers/qr-svd
- `code/validated-examples/2026-11-22/foundations/cases.json` · krylov-eigenvalues
- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · krylov-eigen-conditioning/qr-svd-conditioning
- `code/molecular-hf/2026-11-22/molecular_hf.py` · eigh(F,S)

Sources and review scope:

- [SLEPc: EPS eigensolver manual](<https://slepc.upv.es/release/documentation/manual/eps.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SLEPc: Krylov-Schur](<https://slepc.upv.es/release/manualpages/EPS/EPSKRYLOVSCHUR.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/inputs.json",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/acceptance.json",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/README.md",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#restarted-shift-invert-ja",
  "execution": "/numerical-methods-atlas/validation/restarted-shift-invert/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#eigenvalues-1-en

### Independent generalized-eigenvalue verification with a mass matrix

ID: eigenvalues-2 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- For 1D FEM string vibration Kx=λMx, check M-orthogonality, residuals and convergence to known eigenvalues.
- Use a small dense eigh calculation as a reference; compare generalized Krylov/LOBPCG methods.

Scope and limitations:

Generalized eigenvalue problems were already used in molecular HF.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · eigensolvers/qr-svd
- `code/validated-examples/2026-11-22/foundations/cases.json` · krylov-eigenvalues
- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · krylov-eigen-conditioning/qr-svd-conditioning
- `code/molecular-hf/2026-11-22/molecular_hf.py` · eigh(F,S)

Sources and review scope:

- [SLEPc: EPS eigensolver manual](<https://slepc.upv.es/release/documentation/manual/eps.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SLEPc: Krylov-Schur](<https://slepc.upv.es/release/manualpages/EPS/EPSKRYLOVSCHUR.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SciPy 1.14.1 LOBPCG API](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.sparse.linalg.lobpcg.html>)
  Selected discussion of SPD B, preconditioner M, the history tuple, the 3k eigensolve, the 5k > n fallback and the rod example was read. This maintained-library comparison shares reduced LAPACK primitives; LOBPCG is not independently authored here.
- [SciPy 1.14.1 LOBPCG adapter and initial B-orthonormalization](<https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/sparse/linalg/_eigen/lobpcg/lobpcg.py>)
  Selected _makeMatMat, _b_orthonormalize and API lines were read. The installed pinned file is bound separately. No full reading of the original LOBPCG paper or byte equality between wheel and Web source formatting is claimed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/inputs.json",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/acceptance.json",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/README.md",
    "/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#fem-mass-eigen-ja",
  "execution": "/numerical-methods-atlas/validation/fem-mass-eigen/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#eigenvalues-2-en

### Identify the cited sections of the original Arnoldi / Lanczos papers

ID: eigenvalues-3 · P3 · Published · Reference curation

Coverage at the time of the survey: Insufficient source documentation.

Status recorded in the survey:

Published the scope of selected original-source reading. Selected pages of the original Lanczos text are distinguished from publicly available Arnoldi OCR. Unchecked original page images/equation symbols and AMS 403 access are explicit. This is not a new numerical example.

Proposed additions and minimum checks:

- Retain the existing metadata-level status of arnoldi1951/lanczos1950; additionally check the original passages supporting the recurrences and orthogonalization actually used.

Scope and limitations:

The gap concerns how much original text the citation registry has checked, rather than missing numerical verification.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · eigensolvers/qr-svd
- `code/validated-examples/2026-11-22/foundations/cases.json` · krylov-eigenvalues
- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · krylov-eigen-conditioning/qr-svd-conditioning
- `code/molecular-hf/2026-11-22/molecular_hf.py` · eigh(F,S)

Sources and review scope:

- [SLEPc: EPS eigensolver manual](<https://slepc.upv.es/release/documentation/manual/eps.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SLEPc: Krylov-Schur](<https://slepc.upv.es/release/manualpages/EPS/EPSKRYLOVSCHUR.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.

Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/catalog/atlas-method-primary-references.json",
    "/catalog/atlas-detailed-reading.json"
  ],
  "proof": [
    "/catalog/atlas-method-primary-references.json",
    "/catalog/atlas-detailed-reading.json"
  ],
  "note": "Selected Lanczos original NIST pages266–267/271 were visually checked. Selected Arnoldi original-paper prose was read from a disclosed public OCR copy; the original scan/equation symbols remain unverified and AMS requests returned403. This is source curation, not another numerical implementation.",
  "references": [
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#eigenvalues-3-en

## Nonlinear equations and globalization

### Pseudo-arclength continuation through the Bratu fold and both branches

ID: nonlinear-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- Use the existing analytic solution family to compare the upper/lower branches and fold near the maximum λ.
- Retain failures of fixed-λ Newton solves and changes in continuation steps, tangents and singular values.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · newton/newton-krylov
- `numerical-methods-atlas/ja/read/sparse-nonlinear/index.html` · Bratu
- `code/numerical-methods-atlas/2026-11-21/numart/krylov.py`

Sources and review scope:

- [PETSc SNES: nonlinear solvers](<https://petsc.org/release/manual/snes/>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Condition Estimates for Pseudo-Arclength Continuation](<https://ipsen.math.ncsu.edu/ps/sinum65438.pdf>)
  Section2.2, printedpp265–266, Eqs2.2–2.5; tangent null equation, unit Euclidean tangent, augmented system and tangent hyperplane. Weighted h-sum metric is the implementation’s stated discrete variation. No full condition-number proof or original paper numerical benchmark is borrowed.
- [Finite differences for the1D Bratu problem,Problem8](<https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html>)
  Problem8/Eq52: boundary-value equation, analytic cosh family, branch count and printed rounded critical value. The author’s parameter equals2 times our theta. Independent Decimal80 exact-family qualification remains the numerical reference; the printed rounded anchor is a separate coarse check.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/inputs.json",
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-fold-continuation-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/README.md",
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#bratu-fold-continuation-ja",
  "execution": "/numerical-methods-atlas/validation/bratu-fold-continuation/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#nonlinear-1-en

### Genuinely matrix-free JFNK and inexact-Newton forcing

ID: nonlinear-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, and public-ZIP Linux/JUnit checks of all 52 groups, 106 examples and 1352 pytest checks passed. See individual release records for conditions and history.

Proposed additions and minimum checks:

- Compare analytic Jv, finite-difference Jv and AD Jv on the existing Bratu problem.
- Record linear tolerances, nonlinear convergence, function-evaluation counts and stopping reasons.

Scope and limitations:

Existing newton-krylov uses an assembled Jacobian. Its name alone does not establish a JFNK implementation.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · newton/newton-krylov
- `numerical-methods-atlas/ja/read/sparse-nonlinear/index.html` · Bratu
- `code/numerical-methods-atlas/2026-11-21/numart/krylov.py`

Sources and review scope:

- [PETSc SNES: nonlinear solvers](<https://petsc.org/release/manual/snes/>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Jacobian-free Newton-Krylov methods: a survey of approaches and applications](<https://inf.ufes.br/~luciac/comcie/JFNK-Knoll.pdf>)
  Selectedsec2.3,2.3.1,2.3.2 and2.4.1, printedpp361–363: matrix-free Jv action, perturbation scaling, inexact forcing Eq16 and line-search globalization. Actual central difference denominator2h and eps_machine^(1/3) scaling are independently specified/qualified, not an attribution to a PETSc default. No whole41-page audit or paper solver result reuse.
- [Choosing the Forcing Terms in an Inexact Newton Method](<https://users.wpi.edu/~walker/Papers/forcing_terms,SISC_17,1996,16-32.pdf>)
  Section1 AlgorithmIN/Eq1.2; selectedsec2 Choice2/Eq2.6; practical-safeguard paragraphssec2.1, printedpp16,20,22–23. Core eta=gamma*(||F_k||/||F_{k-1}||)^alpha is Choice2-style. Our gamma.9/alpha1.5 with eta_initial.3 and fixed[.001,.5] clamp omits the paper’s previous-eta safeguard. This is a declared variant, not its complete safeguarded algorithm or an asymptotic convergence certification.
- [Finite differences for the1D Bratu problem,Problem8](<https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html>)
  Problem8/Eq52: boundary-value equation, analytic cosh family, branch count and printed rounded critical value. The author’s parameter equals2 times our theta. Independent Decimal80 exact-family qualification remains the numerical reference; the printed rounded anchor is a separate coarse check.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/inputs.json",
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-matrix-free-jfnk-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/README.md",
    "/code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch48-57-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#bratu-matrix-free-jfnk-ja",
  "execution": "/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=ja"
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#nonlinear-2-en

### Compare trust regions and line searches from difficult initial guesses

ID: nonlinear-3 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- Use the same initial-guess sets for Bratu and a small poorly scaled nonlinear system.
- Retain failures, singular Jacobians and stagnation as distinct outcomes.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · newton/newton-krylov
- `numerical-methods-atlas/ja/read/sparse-nonlinear/index.html` · Bratu
- `code/numerical-methods-atlas/2026-11-21/numart/krylov.py`

Sources and review scope:

- [PETSc SNES: nonlinear solvers](<https://petsc.org/release/manual/snes/>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/globalization-controls/inputs.json",
    "/code/validated-examples/2026-11-24/globalization-controls/acceptance.json",
    "/code/validated-examples/2026-11-24/globalization-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png",
    "/code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/globalization-controls/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/globalization-controls/README.md",
    "/code/validated-examples/2026-11-24/globalization-controls/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/globalization-controls/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#globalization-difficult-starts-ja",
  "execution": "/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=ja#globalization-difficult-starts-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#nonlinear-3-en

## Automatic differentiation

### Implement reverse-mode VJPs and check JVP / VJP duality

ID: automatic-differentiation-1 · P1 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- For the Bratu residual, compare dot(Jv,w)=dot(v,Jᵀw) with analytic values and directional differences.
- Compare evaluation counts and memory for multiple-output/many-input problems.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · automatic-differentiation
- `numerical-methods-atlas/ja/read/automatic-differentiation/index.html`
- `code/autodiff/2026-11-22/numart/autodiff.py`

Sources and review scope:

- [JAX advanced automatic differentiation](<https://docs.jax.dev/en/latest/301/index.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [The Autodiff Cookbook](<https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html>)
  Selected definitions and composition formulas only. A new educational tape will implement the stated finite subset. No JAX installation, execution, timing replication or implementation-source audit. Unread: Original reverse-mode/HVP papers, JAX transformation implementation, Unselected cookbook sections. Publication year not established (n.d.).
- [Frequently asked questions: undefined branches and ordering](<https://docs.jax.dev/en/latest/faq.html>)
  Read invalid inactive-branch and ordering discussions. We use an explicitly different strict nondifferentiability policy, not a universal JAX tie rule. Unread: Linked issue threads, Generalized derivative original papers. Publication year not established (n.d.).

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/acceptance.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/README.md",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#reverse-vjp-duality-ja",
  "execution": "/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=ja#reverse-vjp-duality-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#automatic-differentiation-1-en

### Verify Hessian-vector products and second derivatives

ID: automatic-differentiation-2 · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- Check Hessian-vector products on a small known quadratic and the Bratu objective.
- Distinguish partial derivatives with a fixed state from total derivatives through an implicit function.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · automatic-differentiation
- `numerical-methods-atlas/ja/read/automatic-differentiation/index.html`
- `code/autodiff/2026-11-22/numart/autodiff.py`

Sources and review scope:

- [JAX advanced automatic differentiation](<https://docs.jax.dev/en/latest/301/index.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [The Autodiff Cookbook](<https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html>)
  Selected definitions and composition formulas only. A new educational tape will implement the stated finite subset. No JAX installation, execution, timing replication or implementation-source audit. Unread: Original reverse-mode/HVP papers, JAX transformation implementation, Unselected cookbook sections. Publication year not established (n.d.).
- [Frequently asked questions: undefined branches and ordering](<https://docs.jax.dev/en/latest/faq.html>)
  Read invalid inactive-branch and ordering discussions. We use an explicitly different strict nondifferentiability policy, not a universal JAX tie rule. Unread: Linked issue threads, Generalized derivative original papers. Publication year not established (n.d.).

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/acceptance.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/README.md",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#hessian-vector-products-ja",
  "execution": "/numerical-methods-atlas/validation/hessian-vector-products/?lang=ja#hessian-vector-products-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#automatic-differentiation-2-en

### Branches, nonsmooth operations and the scope of differentiation

ID: automatic-differentiation-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- Use simple examples involving abs/max, box-constraint boundaries and iterative stopping conditions to display directional dependence and failures.
- Distinguish derivatives of a smooth discretized residual from derivatives of algorithmic branches.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · automatic-differentiation
- `numerical-methods-atlas/ja/read/automatic-differentiation/index.html`
- `code/autodiff/2026-11-22/numart/autodiff.py`

Sources and review scope:

- [JAX advanced automatic differentiation](<https://docs.jax.dev/en/latest/301/index.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [The Autodiff Cookbook](<https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html>)
  Selected definitions and composition formulas only. A new educational tape will implement the stated finite subset. No JAX installation, execution, timing replication or implementation-source audit. Unread: Original reverse-mode/HVP papers, JAX transformation implementation, Unselected cookbook sections. Publication year not established (n.d.).
- [Frequently asked questions: undefined branches and ordering](<https://docs.jax.dev/en/latest/faq.html>)
  Read invalid inactive-branch and ordering discussions. We use an explicitly different strict nondifferentiability policy, not a universal JAX tie rule. Unread: Linked issue threads, Generalized derivative original papers. Publication year not established (n.d.).

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/acceptance.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/reverse-higher-ad/README.md",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/reverse-higher-ad/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#kink-branch-derivatives-ja",
  "execution": "/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=ja#kink-branch-derivatives-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#automatic-differentiation-3-en

## Implicit differentiation, sensitivities and adjoints

### Discrete adjoints and checkpointing for time-dependent problems

ID: sensitivity-adjoint-1 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- Use a terminal objective for a small spatially semidiscretized diffusion ODE or a known linear ODE.
- Compare forward sensitivities, discrete adjoints and directional differences, and compare storing the entire trajectory with checkpoint recomputation.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · adjoint
- `numerical-methods-atlas/ja/read/adjoint/index.html`
- `code/bratu-sensitivity/2026-11-22/numart/bratu_sensitivity.py`
- `code/bratu-multinverse/2026-11-22/numart/bratu_multinverse.py`

Sources and review scope:

- [SUNDIALS CVODES adjoint usage](<https://sundials.readthedocs.io/en/latest/cvodes/Usage/ADJ.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [JAX advanced automatic differentiation](<https://docs.jax.dev/en/latest/301/index.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [JAX vjp API](<https://docs.jax.dev/en/latest/_autosummary/jax.vjp.html>)
  Reverse-mode cotangent map definition and input/output shapes. Terminology only; no JAX implementation, library-equivalence or framework execution claim.
- [Python3.12.16 decimal documentation](<https://docs.python.org/3.12/library/decimal.html>)
  Decimal.exp correctly rounded half-even and from_float exact binary-float conversion. This supports arithmetic choices, not an already qualified numerical oracle.
- [Dickson,Kelley,Ipsen,Kevrekidis:Condition Estimates for Pseudo-Arclength Continuation](<https://ipsen.math.ncsu.edu/ps/sinum65438.pdf>)
  Section2.1 implicit sensitivity and2.2 simple-fold definition/arclength equations, printed265–267. Full proofs/experiments not audited; no reference table copied. Continuation already exists in56.
- [Author-hosted INF5620 nonlinear exercises,Problem8,Eq52](<https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html>)
  Bratu BVP/cosh family/critical value and FD exercise. Source theta=2*the alpha in old sensitivity module. Continuum family only, never the exact discrete fold/state.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/adjoint/inputs.json",
    "/code/validated-examples/2026-11-24/adjoint/acceptance.json",
    "/code/validated-examples/2026-11-24/adjoint/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png",
    "/code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/adjoint/run.py",
    "/code/validated-examples/2026-11-24/adjoint/operators.py",
    "/code/validated-examples/2026-11-24/adjoint/krylov.py",
    "/code/validated-examples/2026-11-24/adjoint/newton.py",
    "/code/validated-examples/2026-11-24/adjoint/time_adjoint.py",
    "/code/validated-examples/2026-11-24/adjoint/references/modal_decimal.py",
    "/code/validated-examples/2026-11-24/adjoint/references/shooting_decimal.py",
    "/code/validated-examples/2026-11-24/adjoint/references/linear_oracle.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/adjoint/README.md",
    "/code/validated-examples/2026-11-24/adjoint/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/adjoint/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#diffusion-discrete-adjoint-ja",
  "execution": "/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=ja#diffusion-discrete-adjoint-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#sensitivity-adjoint-1-en

### Sensitivities and solver tolerances near folds / ill-conditioned states

ID: sensitivity-adjoint-2 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- As a sequence approaches the critical Bratu λ, retain the smallest singular value, sensitivities and finite-difference-step dependence.
- Separate the effects of state/adjoint linear residuals on gradient errors.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · adjoint
- `numerical-methods-atlas/ja/read/adjoint/index.html`
- `code/bratu-sensitivity/2026-11-22/numart/bratu_sensitivity.py`
- `code/bratu-multinverse/2026-11-22/numart/bratu_multinverse.py`

Sources and review scope:

- [SUNDIALS CVODES adjoint usage](<https://sundials.readthedocs.io/en/latest/cvodes/Usage/ADJ.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [JAX advanced automatic differentiation](<https://docs.jax.dev/en/latest/301/index.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [JAX vjp API](<https://docs.jax.dev/en/latest/_autosummary/jax.vjp.html>)
  Reverse-mode cotangent map definition and input/output shapes. Terminology only; no JAX implementation, library-equivalence or framework execution claim.
- [Python3.12.16 decimal documentation](<https://docs.python.org/3.12/library/decimal.html>)
  Decimal.exp correctly rounded half-even and from_float exact binary-float conversion. This supports arithmetic choices, not an already qualified numerical oracle.
- [Dickson,Kelley,Ipsen,Kevrekidis:Condition Estimates for Pseudo-Arclength Continuation](<https://ipsen.math.ncsu.edu/ps/sinum65438.pdf>)
  Section2.1 implicit sensitivity and2.2 simple-fold definition/arclength equations, printed265–267. Full proofs/experiments not audited; no reference table copied. Continuation already exists in56.
- [Author-hosted INF5620 nonlinear exercises,Problem8,Eq52](<https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html>)
  Bratu BVP/cosh family/critical value and FD exercise. Source theta=2*the alpha in old sensitivity module. Continuum family only, never the exact discrete fold/state.
- [Python3.12.16 math documentation,math.sumprod](<https://docs.python.org/3.12/library/math.html#math.sumprod>)
  Selected math.sumprod definition,matching-length error,added-in3.12 and builtinfloat/mixedfloat intermediate arithmetic semantics only. No full CPython C implementation audit by this author. Documented extended intermediate precision; no wholeCPython audit or universal correctrounding claim.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/adjoint/inputs.json",
    "/code/validated-examples/2026-11-24/adjoint/acceptance.json",
    "/code/validated-examples/2026-11-24/adjoint/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png",
    "/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/adjoint/run.py",
    "/code/validated-examples/2026-11-24/adjoint/operators.py",
    "/code/validated-examples/2026-11-24/adjoint/krylov.py",
    "/code/validated-examples/2026-11-24/adjoint/newton.py",
    "/code/validated-examples/2026-11-24/adjoint/fold_study.py",
    "/code/validated-examples/2026-11-24/adjoint/references/modal_decimal.py",
    "/code/validated-examples/2026-11-24/adjoint/references/shooting_decimal.py",
    "/code/validated-examples/2026-11-24/adjoint/references/linear_oracle.py",
    "/code/validated-examples/2026-11-24/adjoint/balanced_operator.py",
    "/code/validated-examples/2026-11-24/adjoint/state_linear.py",
    "/code/validated-examples/2026-11-24/adjoint/state_expansion.py",
    "/code/validated-examples/2026-11-24/adjoint/state_krylov.py",
    "/code/validated-examples/2026-11-24/adjoint/state_jacobian.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/adjoint/README.md",
    "/code/validated-examples/2026-11-24/adjoint/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/adjoint/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#bratu-fold-sensitivity-ja",
  "execution": "/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja#bratu-fold-sensitivity-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#sensitivity-adjoint-2-en

### Matrix-free VJPs for many spatial parameters

ID: sensitivity-adjoint-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- Extend from two basis functions to a small distributed coefficient and compare with forming the full Jacobian.
- Measure work while distinguishing the number of objectives from the number of parameters.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · adjoint
- `numerical-methods-atlas/ja/read/adjoint/index.html`
- `code/bratu-sensitivity/2026-11-22/numart/bratu_sensitivity.py`
- `code/bratu-multinverse/2026-11-22/numart/bratu_multinverse.py`

Sources and review scope:

- [SUNDIALS CVODES adjoint usage](<https://sundials.readthedocs.io/en/latest/cvodes/Usage/ADJ.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [JAX advanced automatic differentiation](<https://docs.jax.dev/en/latest/301/index.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [JAX vjp API](<https://docs.jax.dev/en/latest/_autosummary/jax.vjp.html>)
  Reverse-mode cotangent map definition and input/output shapes. Terminology only; no JAX implementation, library-equivalence or framework execution claim.
- [Python3.12.16 decimal documentation](<https://docs.python.org/3.12/library/decimal.html>)
  Decimal.exp correctly rounded half-even and from_float exact binary-float conversion. This supports arithmetic choices, not an already qualified numerical oracle.
- [Dickson,Kelley,Ipsen,Kevrekidis:Condition Estimates for Pseudo-Arclength Continuation](<https://ipsen.math.ncsu.edu/ps/sinum65438.pdf>)
  Section2.1 implicit sensitivity and2.2 simple-fold definition/arclength equations, printed265–267. Full proofs/experiments not audited; no reference table copied. Continuation already exists in56.
- [Author-hosted INF5620 nonlinear exercises,Problem8,Eq52](<https://hplgit.github.io/INF5620/doc/pub/._main_nonlin005.html>)
  Bratu BVP/cosh family/critical value and FD exercise. Source theta=2*the alpha in old sensitivity module. Continuum family only, never the exact discrete fold/state.
- [Python3.12.16 math documentation,math.sumprod](<https://docs.python.org/3.12/library/math.html#math.sumprod>)
  Selected math.sumprod definition,matching-length error,added-in3.12 and builtinfloat/mixedfloat intermediate arithmetic semantics only. No full CPython C implementation audit by this author. Documented extended intermediate precision; no wholeCPython audit or universal correctrounding claim.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/adjoint/inputs.json",
    "/code/validated-examples/2026-11-24/adjoint/acceptance.json",
    "/code/validated-examples/2026-11-24/adjoint/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png",
    "/code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/adjoint/run.py",
    "/code/validated-examples/2026-11-24/adjoint/operators.py",
    "/code/validated-examples/2026-11-24/adjoint/krylov.py",
    "/code/validated-examples/2026-11-24/adjoint/newton.py",
    "/code/validated-examples/2026-11-24/adjoint/distributed.py",
    "/code/validated-examples/2026-11-24/adjoint/references/modal_decimal.py",
    "/code/validated-examples/2026-11-24/adjoint/references/shooting_decimal.py",
    "/code/validated-examples/2026-11-24/adjoint/references/linear_oracle.py",
    "/code/validated-examples/2026-11-24/adjoint/balanced_operator.py",
    "/code/validated-examples/2026-11-24/adjoint/state_linear.py",
    "/code/validated-examples/2026-11-24/adjoint/state_expansion.py",
    "/code/validated-examples/2026-11-24/adjoint/state_krylov.py",
    "/code/validated-examples/2026-11-24/adjoint/state_jacobian.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/adjoint/README.md",
    "/code/validated-examples/2026-11-24/adjoint/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/adjoint/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#bratu-distributed-vjp-ja",
  "execution": "/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=ja#bratu-distributed-vjp-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#sensitivity-adjoint-3-en

## Inverse problems, optimization and regularization

### Gauss–Newton / Levenberg–Marquardt and bounded least squares

ID: inverse-optimization-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- On the existing two-parameter Bratu problem, compare with projected gradients using identical observations and error criteria.
- Retain stopping reasons and linear-solver details under changes in weights, variable scaling and ill-conditioned sensitivities.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · optimization
- `numerical-methods-atlas/ja/read/optimization/index.html`
- `numerical-methods-atlas/ja/read/bratu-inverse/index.html`
- `numerical-methods-atlas/ja/read/bratu-multi-inverse/index.html`
- `code/bratu-multinverse/2026-11-22/numart/bratu_multinverse.py`
- `numerical-methods-atlas/references.json` · fletcher1970

Sources and review scope:

- [SciPy least_squares official documentation](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.least_squares.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SciPy 1.14.1 least_squares documentation](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.least_squares.html>)
  Parameters, bounds, callable Jacobian, method-specific ftol/xtol/gtol and x_scale, max_nfev, returned status and Notes on LM and TRF. LM does not handle bounds and requires at least as many residual rows as variables; TRF supports bounds. MINPACK/STIR original papers were not read in this preparation.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/inverse-optimization/inputs.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/acceptance.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png",
    "/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/inverse-optimization/run.py",
    "/code/validated-examples/2026-11-24/inverse-optimization/least_squares.py",
    "/code/validated-examples/2026-11-24/inverse-optimization/model.py",
    "/code/validated-examples/2026-11-24/inverse-optimization/references/thomas.py",
    "/code/validated-examples/2026-11-24/inverse-optimization/references/oracles.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/inverse-optimization/README.md",
    "/code/validated-examples/2026-11-24/inverse-optimization/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#bratu-gn-lm-bounds-ja",
  "execution": "/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=ja#bratu-gn-lm-bounds-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#inverse-optimization-1-en

### Fixed BFGS / L-BFGS verification on standard Rosenbrock problems

ID: inverse-optimization-2 · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- Retain gradient checks and curvature conditions for known SPD quadratics and multiple initial guesses of the Rosenbrock problem.
- Distinguish quasi-Newton methods from regularized inverse problems. Fletcher 1970 is currently at metadata level; supplement the passages actually used.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · optimization
- `numerical-methods-atlas/ja/read/optimization/index.html`
- `numerical-methods-atlas/ja/read/bratu-inverse/index.html`
- `numerical-methods-atlas/ja/read/bratu-multi-inverse/index.html`
- `code/bratu-multinverse/2026-11-22/numart/bratu_multinverse.py`
- `numerical-methods-atlas/references.json` · fletcher1970

Sources and review scope:

- [SciPy least_squares official documentation](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.least_squares.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [On the limited memory BFGS method for large scale optimization](<https://users.iems.northwestern.edu/~nocedal/PDFfiles/limited-memory.pdf>)
  Author-hosted PDF selected physical pages 3–5 (printed 2–4), rendered locally and visually inspected: limited storage, deletion of oldest correction, Eq. (2.1) inverse-BFGS, Algorithm 2.1 and Eq. (2.6) retained-update construction. No full-paper/proof/experiment or Section 4 scaling review. The selected original uses weak Wolfe; this study deliberately uses a separately specified strong-Wolfe line search. Current-gamma least-squares scaling is independently derived here, not attributed to unread text.
- [SciPy 1.14.1 line_search documentation](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.line_search.html>)
  Signature, c1/c2, descent-direction requirement, returned failure None and evaluation counts. Cited textbook pages were not read.
- [SciPy 1.14.1 BFGS documentation](<https://docs.scipy.org/doc/scipy-1.14.1/reference/optimize.minimize-bfgs.html>)
  Options gtol, norm, c1/c2, hess_inv0 and precision-loss notes; no claim of reading a BFGS original paper.
- [SciPy 1.14.1 L-BFGS-B documentation](<https://docs.scipy.org/doc/scipy-1.14.1/reference/optimize.minimize-lbfgsb.html>)
  Options maxcor, ftol, gtol/projected-gradient convention, maxfun, maxiter and maxls.
- [A new approach to variable metric algorithms](<https://academic.oup.com/comjnl/article-abstract/13/3/317/345520?login=false>)
  Prior saved publisher metadata/abstract-search record only. Original article full text remains unavailable/unread; no new request was made and no derivation is claimed to have been checked against it.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/inverse-optimization/inputs.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/acceptance.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png",
    "/code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/inverse-optimization/run.py",
    "/code/validated-examples/2026-11-24/inverse-optimization/quasi_newton.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/inverse-optimization/README.md",
    "/code/validated-examples/2026-11-24/inverse-optimization/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#bfgs-lbfgs-controls-ja",
  "execution": "/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=ja#bfgs-lbfgs-controls-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#inverse-optimization-2-en

### Regularization choices and estimation uncertainty under noise / discretization mismatch

ID: inverse-optimization-3 · P1 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed-input code and saved figures on HR. Anonymous public-file comparisons, actual HR Japanese/English screens, public-ZIP Linux checks of all 56 groups, 116 examples and 1456 pytest checks, and all 56 JUnit records passed. See individual release records for conditions at publication, reference-reading depth and failure histories.

Proposed additions and minimum checks:

- Generate observations on a separate finer grid and estimate on a coarser grid to separate the inverse crime.
- Verify a small number of fixed-noise repetitions, γ choices such as discrepancy/L-curve methods, estimation bias and stability.
- If providing local linearized covariance, state its assumptions. Do not reinterpret the existing data-only SVD as a statistical guarantee.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · optimization
- `numerical-methods-atlas/ja/read/optimization/index.html`
- `numerical-methods-atlas/ja/read/bratu-inverse/index.html`
- `numerical-methods-atlas/ja/read/bratu-multi-inverse/index.html`
- `code/bratu-multinverse/2026-11-22/numart/bratu_multinverse.py`
- `numerical-methods-atlas/references.json` · fletcher1970

Sources and review scope:

- [SciPy least_squares official documentation](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.least_squares.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Regularization Tools, Version 4.1 for Matlab 7.3](<https://www2.compute.dtu.dk/~pcha/Regutools/RTv4manual.pdf>)
  Official author manual: selected text around Section 2.5 and Section 2.9; physical pages 20 and 37 (printed 18 and 35) rendered locally and visually inspected. L-curve residual/solution norm tradeoff and discrepancy equation (2.61) were read. Four-point chord curvature here is a finite-list diagnostic, not the manual spline/corner algorithm, a theorem of optimal regularization or coverage. Original software (1994) and later article (2007) are separate bibliographic works and were not read.
- [SciPy 1.14.1 curve_fit documentation](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.curve_fit.html>)
  sigma/absolute_sigma and covariance interpretation sections. The penalized sandwich covariance in this study is derived independently; it is not presented as curve_fit output.
- [SciPy 1.14.1 least_squares documentation](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.least_squares.html>)
  Parameters, bounds, callable Jacobian, method-specific ftol/xtol/gtol and x_scale, max_nfev, returned status and Notes on LM and TRF. LM does not handle bounds and requires at least as many residual rows as variables; TRF supports bounds. MINPACK/STIR original papers were not read in this preparation.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/inverse-optimization/inputs.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/acceptance.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png",
    "/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/inverse-optimization/run.py",
    "/code/validated-examples/2026-11-24/inverse-optimization/regularization.py",
    "/code/validated-examples/2026-11-24/inverse-optimization/least_squares.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/inverse-optimization/README.md",
    "/code/validated-examples/2026-11-24/inverse-optimization/cases.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch58-67-public.json",
    "/code/validated-examples/2026-11-24/inverse-optimization/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#bratu-noise-regularization-ja",
  "execution": "/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=ja#bratu-noise-regularization-ja-measurements",
  "note": {
    "ja": "固定入力の正規source実行と独立展開ZIPのpytest/全入力再実行が合格。これは保存した局所科学検証で、同一SHAのHR公開後HTTP/UI/外部Linux確認の完了を意味しません。",
    "en": "Canonical source execution and independently extracted ZIP pytest/all-input reruns passed. This is saved local scientific verification, not a claim that same-SHA post-publication HR HTTP/UI/external Linux checks are complete."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#inverse-optimization-3-en

## ODEs and time integration

### Standard stiff benchmarks: Robertson reactions and van der Pol

ID: ode-time-1 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Use only lightweight fixed μ values and time intervals; compare stiffness transitions, conservation/positivity, tolerances and actual errors.
- Compare BDF2/SDIRK2 against independent Radau/BDF methods; retain Jacobian-reuse details and failure records.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · bdf2/sdirk2/imex-euler/step-doubling/lie-trotter/strang-splitting
- `code/numerical-methods-atlas/2026-11-21/numart/time_integration.py`
- `code/numerical-methods-atlas/2026-11-21/numart/stiff.py`
- `code/validated-examples/2026-11-22/splitting/cases.json` · reaction-diffusion-splitting

Sources and review scope:

- [SciPy solve_ivp official documentation](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SUNDIALS IDA mathematical considerations](<https://sundials.readthedocs.io/en/latest/ida/Mathematics_link.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Official SUNDIALS cvRoberts_dns model definition](<https://raw.githubusercontent.com/LLNL/sundials/main/examples/cvode/serial/cvRoberts_dns.c>)
  Read the model, initial values and Jacobian in selected official source sections. The observed main URL is not an immutable release pin. Our T = 0.4 scope does not reproduce the original paper, the long 4e10 benchmark or its numerical tables.
- [SciPy1.14.1 solve_ivp and selected official source](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html>)
  Read selected fixed-version method, API, local-tolerance and termination sections. This is not a full audit of the original research papers.
- [scikit-sundae official van der Pol example](<https://scikit-sundae.readthedocs.io/en/stable/examples/van_der_pol.html>)
  Read the equations and initial state in the official binding example. Our mu = 1 and 100, T = 2 inputs are an authored early-transient scope, not an original-paper or full mu = 1000 cycle reproduction.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics-preview.png",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/run.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/experiments.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/io_contract.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/reference_eval.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/models.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/stiff.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/reporting_policy.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/README.md",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#robertson-stiff-kinetics-ja",
  "execution": "/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=ja#robertson-stiff-kinetics-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  },
  "case_ids": [
    "robertson-stiff-kinetics",
    "van-der-pol-stiff-transition"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#ode-time-1-en

### Embedded RK45, dense output and event location

ID: ode-time-2 · P1 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Use a damped oscillator or falling-body problem with a known crossing time to check interpolation errors and event times.
- Retain accepted/rejected steps, relative/absolute tolerances and maximum-step dependence.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · bdf2/sdirk2/imex-euler/step-doubling/lie-trotter/strang-splitting
- `code/numerical-methods-atlas/2026-11-21/numart/time_integration.py`
- `code/numerical-methods-atlas/2026-11-21/numart/stiff.py`
- `code/validated-examples/2026-11-22/splitting/cases.json` · reaction-diffusion-splitting

Sources and review scope:

- [SciPy solve_ivp official documentation](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SUNDIALS IDA mathematical considerations](<https://sundials.readthedocs.io/en/latest/ida/Mathematics_link.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SciPy1.14.1 RK45 coefficient and dense-output source](<https://github.com/scipy/scipy/blob/v1.14.1/scipy/integrate/_ivp/rk.py>)
  Read C, A, B, E, P, stage evaluation, accepted/rejected FSAL updates and quartic evaluation. The original Dormand–Prince 1980 and Shampine 1986 papers remain unread beyond bibliography. The adapted coefficient BSD notice is retained.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/run.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/experiments.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/io_contract.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/reference_eval.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/dopri.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/tableau.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/README.md",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#rk45-dense-events-ja",
  "execution": "/numerical-methods-atlas/validation/rk45-dense-events/?lang=ja#rk45-dense-events-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#ode-time-2-en

### Boundary / time dependence and order reduction in splitting methods

ID: ode-time-3 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Preserve existing periodic, fixed-grid Schnakenberg verification. Add one nonhomogeneous boundary or time-dependent coefficient.
- Separate temporal and spatial errors, recording conditions under which ideal second-order Strang behavior is lost.

Scope and limitations:

Lie/Strang splitting itself was already included.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · bdf2/sdirk2/imex-euler/step-doubling/lie-trotter/strang-splitting
- `code/numerical-methods-atlas/2026-11-21/numart/time_integration.py`
- `code/numerical-methods-atlas/2026-11-21/numart/stiff.py`
- `code/validated-examples/2026-11-22/splitting/cases.json` · reaction-diffusion-splitting

Sources and review scope:

- [SciPy solve_ivp official documentation](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SUNDIALS IDA mathematical considerations](<https://sundials.readthedocs.io/en/latest/ida/Mathematics_link.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Overcoming order reduction in diffusion-reaction splitting. Part1: Dirichlet boundary conditions](<https://arxiv.org/abs/1411.0465>)
  Read selected extracted text from the 2014 v1 preprint: section 2, Algorithm 2, the constant-boundary example, section 3.2 assumptions and result, and the one-dimensional example. This was not a full-proof or whole-PDF visual audit; the present linear specialization does not reproduce the nonlinear tables.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/acceptance.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/run.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/experiments.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/io_contract.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/reference_eval.py",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/boundary.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/README.md",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json",
    "/code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#strang-boundary-order-reduction-ja",
  "execution": "/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=ja#strang-boundary-order-reduction-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#ode-time-3-en

### Linear-mode damping using Jameson-type steady multistage RK

ID: ode-time-additional · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Compare the reference-state multistage formula and stability polynomial in the existing steady-runge-kutta chapter against residual decay for a small linear problem.
- Distinguish classical RK4's fourth-order unsteady accuracy, convergence in pseudo-time and global convergence of a nonlinear steady solver.

Evidence and passages checked in the survey:

- `catalog/atlas-detailed-reading.json` · steady-runge-kutta
- `numerical-methods-atlas/ja/read/steady-runge-kutta/index.html`

Sources and review scope:

- [PERFORM time integration schemes](<https://perform.readthedocs.io/en/latest/solver/timeschemes.html>)
  Selected four-stage base-state recurrence. No full JST 1981 paper reading or compressible-flow implementation claim.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/steady-rk/inputs.json",
    "/code/validated-examples/2026-11-24/steady-rk/acceptance.json",
    "/code/validated-examples/2026-11-24/steady-rk/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png",
    "/code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/steady-rk/run.py",
    "/code/validated-examples/2026-11-24/steady-rk/steady.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/steady-rk/README.md",
    "/code/validated-examples/2026-11-24/steady-rk/cases.json",
    "/code/validated-examples/2026-11-24/steady-rk/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#jameson-steady-linear-modes-ja",
  "execution": "/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=ja#jameson-steady-linear-modes-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#ode-time-additional-en

## Differential-algebraic equations (DAEs)

### Minimal index-1 DAE implementation with consistent initialization

ID: dae-1 · P1 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Use a semi-explicit index-1 system with a constructible analytic solution to check differential/algebraic residuals and overall order.
- Retain consistent/inconsistent initial values, initialization-Newton success/failure and tolerances.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · dae
- `numerical-methods-atlas/ja/read/dae/index.html`
- `numerical-methods-atlas/references.json` · gear1971

Sources and review scope:

- [SUNDIALS IDA mathematical considerations](<https://sundials.readthedocs.io/en/latest/ida/Mathematics_link.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SUNDIALS v7.1.1 IDA mathematics, section 5.2](<https://sundials.readthedocs.io/en/v7.1.1/ida/Mathematics_link.html>)
  Residual form, BDF/Newton and consistent initialization sections selected. Section5.2 is not an IDA version. This authored MMS/BE solver is not IDA.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/dae-controls/inputs.json",
    "/code/validated-examples/2026-11-24/dae-controls/acceptance.json",
    "/code/validated-examples/2026-11-24/dae-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png",
    "/code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/dae-controls/run.py",
    "/code/validated-examples/2026-11-24/dae-controls/models.py",
    "/code/validated-examples/2026-11-24/dae-controls/newton.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/dae-controls/README.md",
    "/code/validated-examples/2026-11-24/dae-controls/cases.json",
    "/code/validated-examples/2026-11-24/dae-controls/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#index1-dae-consistent-initialization-ja",
  "execution": "/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=ja#index1-dae-consistent-initialization-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#dae-1-en

### Named DAE benchmark: the Robertson conservation-law DAE formulation

ID: dae-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Compare the ODE formulation against an index-1 formulation replacing one conservation law with an algebraic equation, using identical inputs.
- Use IDA as an independent reference. Check concentration conservation, residuals and initial-value consistency separately.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · dae
- `numerical-methods-atlas/ja/read/dae/index.html`
- `numerical-methods-atlas/references.json` · gear1971

Sources and review scope:

- [SUNDIALS IDA mathematical considerations](<https://sundials.readthedocs.io/en/latest/ida/Mathematics_link.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SUNDIALS v7.1.1 idaRoberts_dns example](<https://github.com/LLNL/sundials/blob/v7.1.1/examples/ida/serial/idaRoberts_dns.c>)
  Read residual/Jacobian, initialization, tolerances and print format. Own first two residual rows have opposite sign and the same zero set.
- [Stored official v7.1.1 IDA Robertson output](<https://github.com/LLNL/sundials/blob/v7.1.1/examples/ida/serial/idaRoberts_dns.out>)
  Selected printed t=0.4 and4 values only, with Decimal rounding intervals. These approximate IDA values are not exact truth; no IDA run is performed here.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/dae-controls/inputs.json",
    "/code/validated-examples/2026-11-24/dae-controls/acceptance.json",
    "/code/validated-examples/2026-11-24/dae-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png",
    "/code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/dae-controls/run.py",
    "/code/validated-examples/2026-11-24/dae-controls/models.py",
    "/code/validated-examples/2026-11-24/dae-controls/newton.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/dae-controls/README.md",
    "/code/validated-examples/2026-11-24/dae-controls/cases.json",
    "/code/validated-examples/2026-11-24/dae-controls/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#robertson-stiff-kinetics-ja",
  "execution": "/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=ja#robertson-conservation-dae-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#dae-2-en

### Index reduction and constraint drift in higher-index systems

ID: dae-3 · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Display drift of the original constraint, velocity constraint and energy on a small constrained pendulum.
- Explain conditions that preclude direct treatment as an index-1 system, and connect the discussion to geometric integration with RATTLE.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · dae
- `numerical-methods-atlas/ja/read/dae/index.html`
- `numerical-methods-atlas/references.json` · gear1971

Sources and review scope:

- [SUNDIALS IDA mathematical considerations](<https://sundials.readthedocs.io/en/latest/ida/Mathematics_link.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [NIST DLMF section22.19(i), pendulum](<https://dlmf.nist.gov/22.19>)
  Selected pendulum formulas, phase and modulus convention. Authored Cartesian conversion uses K-t; SciPy takes parameter m=k². No full chapter reading claimed.
- [NIST DLMF section19.8(i), arithmetic-geometric mean](<https://dlmf.nist.gov/19.8>)
  Selected AGM/K identity; independent Decimal Machin pi and sine with explicit finite remainders qualify a single fixed modulus.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/dae-controls/inputs.json",
    "/code/validated-examples/2026-11-24/dae-controls/acceptance.json",
    "/code/validated-examples/2026-11-24/dae-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png",
    "/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/dae-controls/run.py",
    "/code/validated-examples/2026-11-24/dae-controls/models.py",
    "/code/validated-examples/2026-11-24/dae-controls/newton.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/dae-controls/README.md",
    "/code/validated-examples/2026-11-24/dae-controls/cases.json",
    "/code/validated-examples/2026-11-24/dae-controls/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#high-index-pendulum-ja",
  "execution": "/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja#high-index-pendulum-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#dae-3-en

## Geometric integration and Hamiltonian systems

### SHAKE / RATTLE: fixed-input comparisons for a constrained pendulum

ID: geometric-1 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Compare position/velocity constraint residuals, time reversal and long-time energy behavior.
- Distinguish constraint-solver tolerances from time-step errors.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · symplectic-euler/verlet/yoshida4
- `numerical-methods-atlas/ja/read/symplectic/index.html`
- `code/numerical-methods-atlas/2026-11-21/tests/test_time_geometry.py`

Sources and review scope:

- [Hairer: Geometric Numerical Integration introductory lecture](<https://unige.ch/~hairer/poly_geoint/intro.pdf>)
  The scope concerning constrained systems and geometric integration was checked in author-hosted lectures.
- [Hairer: Important aspects of geometric numerical integration](<https://www.unige.ch/~hairer/preprints/hairer-pisa.pdf>)
  The scope concerning structure, long-time behavior and highly oscillatory problems was checked in the author-hosted manuscript.
- [Solving Differential Equations on Manifolds](<https://www.unige.ch/~hairer/poly-sde-mani.pdf>)
  Author-hosted lecture notes, selected printed page50, SectionV.5, equations5.1–5.3 and Theorem5.1 statement, rendered and visually read. Centered SHAKE momentum and RATTLE final tangency are explicit. The original1977 SHAKE and1983 RATTLE articles remain full-text unread; no full proof review is claimed. Source date: 2011 (date displayed on lecture notes); this is not asserted as the publication year.
- [Lecture2: Symplectic integrators](<https://www.unige.ch/~hairer/poly_geoint/week2.pdf>)
  Author-hosted course notes, selected rendered printed pages2,12–13: Verlet kick/drift form, symplectic statement, Lie and symmetric Strang compositions. This does not qualify every state-dependent step rule or the authored coupled resonance experiment. Source date: 2010 (displayed course date); this is not asserted as the publication year.
- [DLMF22.4: Periods, Poles, and Zeros](<https://dlmf.nist.gov/22.4>)
  Official Table22.4.1 selected real periods: sn and cn have4K, dn has2K. Version date is not an initial publication date. Common-period reduction and direct-library periodicity qualification are separate from the independent angular DOP853 state comparison. Source date: 2026 (version); this is not asserted as the publication year.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/geometric-controls/inputs.json",
    "/code/validated-examples/2026-11-24/geometric-controls/acceptance.json",
    "/code/validated-examples/2026-11-24/geometric-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png",
    "/code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/geometric-controls/run.py",
    "/code/validated-examples/2026-11-24/geometric-controls/physics.py",
    "/code/validated-examples/2026-11-24/geometric-controls/diagnostics.py",
    "/code/validated-examples/2026-11-24/geometric-controls/references/analytic.py",
    "/code/validated-examples/2026-11-24/geometric-controls/references/discrete.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/geometric-controls/README.md",
    "/code/validated-examples/2026-11-24/geometric-controls/cases.json",
    "/code/validated-examples/2026-11-24/geometric-controls/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#high-index-pendulum-ja",
  "execution": "/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja#shake-rattle-pendulum-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#geometric-1-en

### Kepler eccentricity dependence and periapsis errors

ID: geometric-2 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- Retain phase, angular-momentum and energy errors separately for a known elliptic orbit.
- Use a small comparison to show how structure changes between fixed steps and naively varying steps.

Scope and limitations:

Existing N-body gravity and orbit-integration examples are not absent. This extends a framework for systematic comparisons of geometric integration.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · symplectic-euler/verlet/yoshida4
- `numerical-methods-atlas/ja/read/symplectic/index.html`
- `code/numerical-methods-atlas/2026-11-21/tests/test_time_geometry.py`

Sources and review scope:

- [Hairer: Geometric Numerical Integration introductory lecture](<https://unige.ch/~hairer/poly_geoint/intro.pdf>)
  The scope concerning constrained systems and geometric integration was checked in author-hosted lectures.
- [Hairer: Important aspects of geometric numerical integration](<https://www.unige.ch/~hairer/preprints/hairer-pisa.pdf>)
  The scope concerning structure, long-time behavior and highly oscillatory problems was checked in the author-hosted manuscript.
- [Lecture2: Symplectic integrators](<https://www.unige.ch/~hairer/poly_geoint/week2.pdf>)
  Author-hosted course notes, selected rendered printed pages2,12–13: Verlet kick/drift form, symplectic statement, Lie and symmetric Strang compositions. This does not qualify every state-dependent step rule or the authored coupled resonance experiment. Source date: 2010 (displayed course date); this is not asserted as the publication year.
- [Approximate Positions of the Planets](<https://ssd.jpl.nasa.gov/planets/approx_pos.html>)
  Official JPL page, selected steps3–4 and Kepler equation. Only the eccentric-anomaly equation and elliptic coordinate transformation are used; no planetary coefficient tables, fitted ephemeris accuracy or Horizons calculation is claimed. Publication date was not verified.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/geometric-controls/inputs.json",
    "/code/validated-examples/2026-11-24/geometric-controls/acceptance.json",
    "/code/validated-examples/2026-11-24/geometric-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png",
    "/code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/geometric-controls/run.py",
    "/code/validated-examples/2026-11-24/geometric-controls/physics.py",
    "/code/validated-examples/2026-11-24/geometric-controls/diagnostics.py",
    "/code/validated-examples/2026-11-24/geometric-controls/references/analytic.py",
    "/code/validated-examples/2026-11-24/geometric-controls/references/discrete.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/geometric-controls/README.md",
    "/code/validated-examples/2026-11-24/geometric-controls/cases.json",
    "/code/validated-examples/2026-11-24/geometric-controls/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#gravity-kepler-ja",
  "execution": "/numerical-methods-atlas/validation/kepler-eccentricity/?lang=ja#kepler-eccentricity-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#geometric-2-en

### Resonance and stability limits in multifrequency / highly oscillatory systems

ID: geometric-3 · P3 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Published fixed inputs and figures on HR. Public-Linux checks of all 60 groups, 127 examples and 1572 pytest checks, all 60 JUnit records, and publication verification at the same SHA passed. Original unmet accuracy goals are displayed and retained separately from verification PASS.

Proposed additions and minimum checks:

- For a small coupled oscillator or short FPU chain, perform a limited sweep of frequency ratios and time steps.
- Check intermodal energy exchange as well as total energy.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · symplectic-euler/verlet/yoshida4
- `numerical-methods-atlas/ja/read/symplectic/index.html`
- `code/numerical-methods-atlas/2026-11-21/tests/test_time_geometry.py`

Sources and review scope:

- [Hairer: Geometric Numerical Integration introductory lecture](<https://unige.ch/~hairer/poly_geoint/intro.pdf>)
  The scope concerning constrained systems and geometric integration was checked in author-hosted lectures.
- [Hairer: Important aspects of geometric numerical integration](<https://www.unige.ch/~hairer/preprints/hairer-pisa.pdf>)
  The scope concerning structure, long-time behavior and highly oscillatory problems was checked in the author-hosted manuscript.
- [Lecture2: Symplectic integrators](<https://www.unige.ch/~hairer/poly_geoint/week2.pdf>)
  Author-hosted course notes, selected rendered printed pages2,12–13: Verlet kick/drift form, symplectic statement, Lie and symmetric Strang compositions. This does not qualify every state-dependent step rule or the authored coupled resonance experiment. Source date: 2010 (displayed course date); this is not asserted as the publication year.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-24/geometric-controls/inputs.json",
    "/code/validated-examples/2026-11-24/geometric-controls/acceptance.json",
    "/code/validated-examples/2026-11-24/geometric-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png",
    "/code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-24/geometric-controls/run.py",
    "/code/validated-examples/2026-11-24/geometric-controls/physics.py",
    "/code/validated-examples/2026-11-24/geometric-controls/diagnostics.py",
    "/code/validated-examples/2026-11-24/geometric-controls/references/analytic.py",
    "/code/validated-examples/2026-11-24/geometric-controls/references/discrete.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-24/geometric-controls/README.md",
    "/code/validated-examples/2026-11-24/geometric-controls/cases.json",
    "/code/validated-examples/2026-11-24/geometric-controls/verification.json",
    "/numerical-methods-atlas/validation/verification/2026-11-24-batch68-77-public.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#multifrequency-resonance-ja",
  "execution": "/numerical-methods-atlas/validation/multifrequency-resonance/?lang=ja#multifrequency-resonance-ja-measurements",
  "note": {
    "ja": "固定入力の正規実行と独立展開ZIPのpytest・全入力再実行が合格しました。公開後の同一SHAによるHTTP・UI・Linuxの確認は別に記録します。",
    "en": "Canonical execution and independently extracted ZIP pytest/all-input reruns passed. Same-SHA post-publication HTTP, UI and Linux checks are recorded separately."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#geometric-3-en

## Numerical quadrature

### Choose quadrature for infinite intervals, oscillatory weights and known singularities

ID: quadrature-1 · P2 · Published · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Gauss–Legendre construction/polynomial moments, adaptive Simpson and analytic atan/QUADPACK references already exist. Additional conditioning cases have verified narrow Lorentz peaks, cancellation, square-root endpoints, zero integrals, an intentionally missed bump and overconfidence in error estimates.

Proposed additions and minimum checks:

- Add small fixed examples for Gaussian integrals over infinite intervals, sin(ωx)-type integrals and interval splitting at interior singularities.
- Compare evaluation counts, warnings and actual errors between general-purpose Simpson integration and suitable QUADPACK routines.

Scope and limitations:

Square-root endpoint and cancellation tests already exist. Do not simply state that singular functions are unverified.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · quadrature
- `code/validated-examples/2026-11-22/foundations/cases.json` · gauss-adaptive-quadrature
- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · quadrature-conditioning

Sources and review scope:

- [Netlib QUADPACK source index](<https://netlib.org/quadpack/>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Chebfun guide: Integration and Differentiation](<https://www.chebfun.org/docs/guide/guide02.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [quad: adaptive integration and QUADPACK dispatch](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.quad.html>)
  Selected parameters/full_output and routine dispatch; no complete QUADPACK book/proof audit.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quadrature-controls/inputs.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png",
    "/code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quadrature-controls/run.py",
    "/code/validated-examples/2026-11-25/quadrature-controls/quadpack_adapter.py",
    "/code/validated-examples/2026-11-25/quadrature-controls/simpson_baseline.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quadrature-controls/README.md",
    "/code/validated-examples/2026-11-25/quadrature-controls/cases.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/source-reading.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#quadpack-domain-selection-ja",
  "execution": "/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=ja#quadpack-domain-selection-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quadrature-1-en

### Compare educational Gauss–Kronrod and double-exponential-transform implementations

ID: quadrature-2 · P2 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Gauss–Legendre construction/polynomial moments, adaptive Simpson and analytic atan/QUADPACK references already exist. Additional conditioning cases have verified narrow Lorentz peaks, cancellation, square-root endpoints, zero integrals, an intentionally missed bump and overconfidence in error estimates.

Proposed additions and minimum checks:

- Check analytic integrals and independent references for smooth functions and integrable endpoint singularities.
- Connect to the bump example to show that an error estimate is not a guaranteed upper bound.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · quadrature
- `code/validated-examples/2026-11-22/foundations/cases.json` · gauss-adaptive-quadrature
- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · quadrature-conditioning

Sources and review scope:

- [Netlib QUADPACK source index](<https://netlib.org/quadpack/>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Chebfun guide: Integration and Differentiation](<https://www.chebfun.org/docs/guide/guide02.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Pinned SciPy1.14.1 bundled dqk15](<https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/integrate/quadpack/dqk15.f>)
  Displayed table and nesting/resasc safeguards; coefficients are shared-origin, not independently regenerated.
- [Double Exponential Formulas for Numerical Integration](<https://ems.press/doi/pdf/10.2977/prims/1195192451>)
  Selected extracted pp722/724/730 equations; rendered equation screenshots failed. No whole-paper proof/optimality audit.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quadrature-controls/inputs.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png",
    "/code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quadrature-controls/run.py",
    "/code/validated-examples/2026-11-25/quadrature-controls/gk15.py",
    "/code/validated-examples/2026-11-25/quadrature-controls/double_exponential.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quadrature-controls/README.md",
    "/code/validated-examples/2026-11-25/quadrature-controls/cases.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/source-reading.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#gk15-double-exponential-ja",
  "execution": "/numerical-methods-atlas/validation/gk15-double-exponential/?lang=ja#gk15-double-exponential-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quadrature-2-en

### Dimension dependence of multidimensional quadrature: tensor products and sparse grids

ID: quadrature-3 · P3 · Published · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Gauss–Legendre construction/polynomial moments, adaptive Simpson and analytic atan/QUADPACK references already exist. Additional conditioning cases have verified narrow Lorentz peaks, cancellation, square-root endpoints, zero integrals, an intentionally missed bump and overconfidence in error estimates.

Proposed additions and minimum checks:

- Make lightweight comparisons using only separable integrals with known values in 2–4 dimensions.
- Retain sample counts, orders, actual errors and the effects of interaction terms.

Scope and limitations:

Use a shared entry point if coverage overlaps with Monte Carlo/QMC.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · quadrature
- `code/validated-examples/2026-11-22/foundations/cases.json` · gauss-adaptive-quadrature
- `code/validated-examples/2026-11-22/foundations-conditioning/cases.json` · quadrature-conditioning

Sources and review scope:

- [Netlib QUADPACK source index](<https://netlib.org/quadpack/>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Chebfun guide: Integration and Differentiation](<https://www.chebfun.org/docs/guide/guide02.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [Fast Construction of the Fejer and Clenshaw-Curtis Quadrature Rules](<https://www.sam.math.ethz.ch/sam_reports/reports_final/reports2008/2008-07.pdf>)
  Selected cover/introduction/sec2 extracted equations2.1–2.6; not the entire DFT proof or performance study. This report supports the Clenshaw-Curtis rule only. The Smolyak Delta/combination assembly is independently derived here; the Smolyak1963 and Gerstner-Griebel1998 original bodies remain unread.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quadrature-controls/inputs.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png",
    "/code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quadrature-controls/run.py",
    "/code/validated-examples/2026-11-25/quadrature-controls/cubature.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quadrature-controls/README.md",
    "/code/validated-examples/2026-11-25/quadrature-controls/cases.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/source-reading.json",
    "/code/validated-examples/2026-11-25/quadrature-controls/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#tensor-smolyak-dimensions-ja",
  "execution": "/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=ja#tensor-smolyak-dimensions-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quadrature-3-en

## Interpolation, approximation and wavelets

### Runge function: uniform / Chebyshev nodes and barycentric / Clenshaw evaluation

ID: interpolation-approximation-1 · P1 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Chapters, formulas and citations for splines/chebyshev/wavelets already exist, but their statuses are planned. Legendre/nodal bases, GLL versus uniform nodes, L² projection, triangular P1/P2 elements and mass matrices are implemented separately.

Proposed additions and minimum checks:

- Retain errors on an independent fine evaluation grid for 1/(1+25x²) and nonsmooth |x|.
- Distinguish interpolation, least squares/projection and minimax approximation. Do not judge accuracy only at the interpolation nodes.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · splines/chebyshev/wavelets/legendre-basis/nodal-basis
- `numerical-methods-atlas/ja/read/splines/index.html`
- `numerical-methods-atlas/ja/read/chebyshev/index.html`
- `numerical-methods-atlas/ja/read/wavelets/index.html`
- `code/numerical-methods-atlas/2026-11-21/numart/basis.py`

Sources and review scope:

- [SciPy BarycentricInterpolator](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.BarycentricInterpolator.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SciPy PchipInterpolator](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.PchipInterpolator.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [NIST DLMF §3.11(ii): Chebyshev series and Clenshaw summation](<https://dlmf.nist.gov/3.11>)
  Selected E7, E9, E11 and E15 with endpoint-halving conventions; no original Clenshaw paper reading. The implementation uses full coefficients, so its final combination is derived explicitly.
- [SciPy 1.14.1 BarycentricInterpolator documentation](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.interpolate.BarycentricInterpolator.html>)
  Selected barycentric formula and interpolation-conditioning notes read during the preceding preparation. The Berrut–Trefethen paper is a bibliographic lead, not a full-text reading.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/approximation-controls/inputs.json",
    "/code/validated-examples/2026-11-25/approximation-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/approximation-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png",
    "/code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/approximation-controls/run.py",
    "/code/validated-examples/2026-11-25/approximation-controls/interpolation.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/approximation-controls/README.md",
    "/code/validated-examples/2026-11-25/approximation-controls/cases.json",
    "/code/validated-examples/2026-11-25/approximation-controls/source-reading.json",
    "/code/validated-examples/2026-11-25/approximation-controls/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#runge-barycentric-clenshaw-ja",
  "execution": "/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=ja#runge-barycentric-clenshaw-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#interpolation-approximation-1-en

### Compare de Boor splines and PCHIP on monotone data

ID: interpolation-approximation-2 · P1 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Chapters, formulas and citations for splines/chebyshev/wavelets already exist, but their statuses are planned. Legendre/nodal bases, GLL versus uniform nodes, L² projection, triangular P1/P2 elements and mass matrices are implemented separately.

Proposed additions and minimum checks:

- Check boundary conditions, continuity and derivatives for natural splines and splines with prescribed endpoint derivatives.
- Use monotone step-like data to check overshoot, positivity and PCHIP shape preservation.

Scope and limitations:

B-splines/de Boor are in the chapter. PCHIP is a candidate additional method.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · splines/chebyshev/wavelets/legendre-basis/nodal-basis
- `numerical-methods-atlas/ja/read/splines/index.html`
- `numerical-methods-atlas/ja/read/chebyshev/index.html`
- `numerical-methods-atlas/ja/read/wavelets/index.html`
- `code/numerical-methods-atlas/2026-11-21/numart/basis.py`

Sources and review scope:

- [SciPy BarycentricInterpolator](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.BarycentricInterpolator.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SciPy PchipInterpolator](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.PchipInterpolator.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SciPy 1.14.1 PCHIP documentation and selected source](<https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/interpolate/_cubic.py>)
  Selected lines 202–225, 243–254, 275–298: harmonic interior derivatives, endpoint sign and 3-slope limiter, two-point case. The original Fritsch–Butland paper has not been read in full. Own formulas are independently expressed as scalar Hermite polynomials.
- [SciPy 1.14.1 BSpline and CubicSpline documentation](<https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.interpolate.CubicSpline.html>)
  Natural and clamped boundary conditions and the BSpline recurrence were read during preparation. No de Boor original full-text claim. SciPy is a secondary numerical companion; the rational second-derivative system is the independent reference.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/approximation-controls/inputs.json",
    "/code/validated-examples/2026-11-25/approximation-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/approximation-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png",
    "/code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/approximation-controls/run.py",
    "/code/validated-examples/2026-11-25/approximation-controls/splines.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/approximation-controls/README.md",
    "/code/validated-examples/2026-11-25/approximation-controls/cases.json",
    "/code/validated-examples/2026-11-25/approximation-controls/source-reading.json",
    "/code/validated-examples/2026-11-25/approximation-controls/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#spline-shape-controls-ja",
  "execution": "/numerical-methods-atlas/validation/spline-shape-controls/?lang=ja#spline-shape-controls-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#interpolation-approximation-2-en

### Execute and verify Mallat transforms, thresholding and boundary extension

ID: interpolation-approximation-3 · P3 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Chapters, formulas and citations for splines/chebyshev/wavelets already exist, but their statuses are planned. Legendre/nodal bases, GLL versus uniform nodes, L² projection, triangular P1/P2 elements and mass matrices are implemented separately.

Proposed additions and minimum checks:

- Check perfect reconstruction and energy in an orthogonal system using a short known signal.
- Retain how thresholding a discontinuous signal and choosing periodic/symmetric boundary extensions affect errors.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · splines/chebyshev/wavelets/legendre-basis/nodal-basis
- `numerical-methods-atlas/ja/read/splines/index.html`
- `numerical-methods-atlas/ja/read/chebyshev/index.html`
- `numerical-methods-atlas/ja/read/wavelets/index.html`
- `code/numerical-methods-atlas/2026-11-21/numart/basis.py`

Sources and review scope:

- [SciPy BarycentricInterpolator](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.BarycentricInterpolator.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [SciPy PchipInterpolator](<https://docs.scipy.org/doc/scipy/reference/generated/scipy.interpolate.PchipInterpolator.html>)
  Relevant functionality and applicability were checked in official materials. This was not an audit of all text or proofs.
- [S. Mallat, A Theory for Multiresolution Signal Decomposition: The Wavelet Representation](<https://www.di.ens.fr/~mallat/papiers/MallatTheory89.pdf>)
  During preparation: title/abstract, Haar example on printed p. 679, selected §III-B/C filter/downsample/inverse-pyramid and border-symmetry prose on p. 681. Extracted formula glyphs were imperfect; no complete proof or numerical-table audit is claimed.
- [PyWavelets documentation: Signal extension modes](<https://pywavelets.readthedocs.io/en/latest/ref/signal-extension-modes.html>)
  Periodic and half-sample symmetric extension and the redundancy caveat. This example defines its own append-at-each-odd-level/crop convention; it does not claim PyWavelets coefficient-layout equivalence or require PyWavelets.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/approximation-controls/inputs.json",
    "/code/validated-examples/2026-11-25/approximation-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/approximation-controls/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png",
    "/code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/approximation-controls/run.py",
    "/code/validated-examples/2026-11-25/approximation-controls/haar.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/approximation-controls/README.md",
    "/code/validated-examples/2026-11-25/approximation-controls/cases.json",
    "/code/validated-examples/2026-11-25/approximation-controls/source-reading.json",
    "/code/validated-examples/2026-11-25/approximation-controls/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#haar-mallat-boundary-threshold-ja",
  "execution": "/numerical-methods-atlas/validation/haar-mallat-boundary-threshold/?lang=ja#haar-mallat-boundary-threshold-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#interpolation-approximation-3-en

## PINNs and neural operators

### Minimal comparison of a manufactured Poisson PINN with a conventional method

ID: pinn-neural-operators-1 · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

The pinn-operators chapter distinguishes PINNs from FNOs and explains residuals, boundaries, scaling, problem-wise splits, OOD tests and multiple seeds. Its status is planned, without training code or saved benchmarks. Citations raissi2019/li2021fno are reviewed at abstract-and-metadata level.

Proposed additions and minimum checks:

- With a small fixed network and a few seeds, retain solution errors on an independent grid, PDE residuals and boundary errors.
- Separate training/inference times from finite-difference/FEM solver conditions. Training loss alone must not determine a pass.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · pinn-operators
- `numerical-methods-atlas/ja/read/pinn-operators/index.html`
- `numerical-methods-atlas/references.json` · raissi2019/li2021fno

Sources and review scope:

- [Raissi et al.: Physics Informed Deep Learning Part I](<https://arxiv.org/abs/1711.10561>)
  The abstract and scope of the author-submitted original preprint were checked. This differs from a full-text audit of the existing 2019 paper itself.
- [Li et al.: Fourier Neural Operator](<https://arxiv.org/abs/2010.08895>)
  The abstract, revision history and scope of problem-family learning in the author-submitted original preprint were checked. OpenReview required browser verification, so the paper text was not retrieved there.
- [Physics Informed Deep Learning (Part I): Data-driven Solutions of Nonlinear Partial Differential Equations](<https://arxiv.org/pdf/1711.10561>)
  Extracted PDF text selected pp.4–6, §2 continuous-time residual, Eq(2)–(4), Burgers setup and loss/optimizer discussion; not all 22 pages and not visual PDF audit.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/small-models/inputs.json",
    "/code/validated-examples/2026-11-25/small-models/acceptance.json",
    "/code/validated-examples/2026-11-25/small-models/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png",
    "/code/validated-examples/2026-11-25/small-models/results/pinn-poisson-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/small-models/run.py",
    "/code/validated-examples/2026-11-25/small-models/experiments.py",
    "/code/validated-examples/2026-11-25/small-models/io_utils.py",
    "/code/validated-examples/2026-11-25/small-models/pinn.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/small-models/README.md",
    "/code/validated-examples/2026-11-25/small-models/cases.json",
    "/code/validated-examples/2026-11-25/small-models/source-reading.json",
    "/code/validated-examples/2026-11-25/small-models/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#poisson-1d-dirichlet-ja",
  "execution": "/numerical-methods-atlas/validation/pinn-poisson/?lang=ja#pinn-poisson-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  },
  "original_goal_summary": {
    "met": 12,
    "total": 15,
    "all_met": false
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#pinn-neural-operators-1-en

### Problem-wise FNO train / test splits, resolution and out-of-distribution verification

ID: pinn-neural-operators-2 · P3 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

The pinn-operators chapter distinguishes PINNs from FNOs and explains residuals, boundaries, scaling, problem-wise splits, OOD tests and multiple seeds. Its status is planned, without training code or saved benchmarks. Citations raissi2019/li2021fno are reviewed at abstract-and-metadata level.

Proposed additions and minimum checks:

- Publish fixed data and a computational budget for a small periodic diffusion or Burgers family.
- Avoid splitting points from the same trajectory between datasets. Compare errors for unseen parameters and resolutions.

Scope and limitations:

Large-scale GPU training and reproduction of every benchmark in the original paper are unnecessary.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · pinn-operators
- `numerical-methods-atlas/ja/read/pinn-operators/index.html`
- `numerical-methods-atlas/references.json` · raissi2019/li2021fno

Sources and review scope:

- [Raissi et al.: Physics Informed Deep Learning Part I](<https://arxiv.org/abs/1711.10561>)
  The abstract and scope of the author-submitted original preprint were checked. This differs from a full-text audit of the existing 2019 paper itself.
- [Li et al.: Fourier Neural Operator](<https://arxiv.org/abs/2010.08895>)
  The abstract, revision history and scope of problem-family learning in the author-submitted original preprint were checked. OpenReview required browser verification, so the paper text was not retrieved there.
- [Fourier Neural Operator for Parametric Partial Differential Equations](<https://arxiv.org/html/2010.08895v3>)
  Selected HTML §2 learning operators; §3 Eq(2); §4 Eq(4)–(5), FFT/truncation/reality; §5 setup and §5.1 Burgers. PDF header/edition only; not full paper or appendix audit.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/small-models/inputs.json",
    "/code/validated-examples/2026-11-25/small-models/acceptance.json",
    "/code/validated-examples/2026-11-25/small-models/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png",
    "/code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/small-models/run.py",
    "/code/validated-examples/2026-11-25/small-models/experiments.py",
    "/code/validated-examples/2026-11-25/small-models/io_utils.py",
    "/code/validated-examples/2026-11-25/small-models/fno.py",
    "/code/validated-examples/2026-11-25/small-models/data_family.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/small-models/README.md",
    "/code/validated-examples/2026-11-25/small-models/cases.json",
    "/code/validated-examples/2026-11-25/small-models/source-reading.json",
    "/code/validated-examples/2026-11-25/small-models/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#heat-periodic-ja",
  "execution": "/numerical-methods-atlas/validation/fno-periodic-heat/?lang=ja#fno-periodic-heat-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  },
  "original_goal_summary": {
    "met": 6,
    "total": 8,
    "all_met": false
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#pinn-neural-operators-2-en

### Cite original PINN / FNO passages for losses, splits and applicability

ID: pinn-neural-operators-3 · P3 · Published · Reference curation

Coverage at the time of the survey: Insufficient source documentation.

Status recorded in the survey:

The pinn-operators chapter distinguishes PINNs from FNOs and explains residuals, boundaries, scaling, problem-wise splits, OOD tests and multiple seeds. Its status is planned, without training code or saved benchmarks. Citations raissi2019/li2021fno are reviewed at abstract-and-metadata level.

Proposed additions and minimum checks:

- Retain the existing abstract-and-metadata status; additionally check the body sections, equations and experimental conditions actually used.
- Do not transfer performance values from the original paper into performance guarantees for a small educational example.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · pinn-operators
- `numerical-methods-atlas/ja/read/pinn-operators/index.html`
- `numerical-methods-atlas/references.json` · raissi2019/li2021fno

Sources and review scope:

- [Raissi et al.: Physics Informed Deep Learning Part I](<https://arxiv.org/abs/1711.10561>)
  The abstract and scope of the author-submitted original preprint were checked. This differs from a full-text audit of the existing 2019 paper itself.
- [Li et al.: Fourier Neural Operator](<https://arxiv.org/abs/2010.08895>)
  The abstract, revision history and scope of problem-family learning in the author-submitted original preprint were checked. OpenReview required browser verification, so the paper text was not retrieved there.
- [Physics Informed Deep Learning (Part I): Data-driven Solutions of Nonlinear Partial Differential Equations](<https://arxiv.org/pdf/1711.10561>)
  Extracted PDF text selected pp.4–6, §2 continuous-time residual, Eq(2)–(4), Burgers setup and loss/optimizer discussion; not all 22 pages and not visual PDF audit.
- [Fourier Neural Operator for Parametric Partial Differential Equations](<https://arxiv.org/html/2010.08895v3>)
  Selected HTML §2 learning operators; §3 Eq(2); §4 Eq(4)–(5), FFT/truncation/reality; §5 setup and §5.1 Burgers. PDF header/edition only; not full paper or appendix audit.

Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "kind": "reference-curation",
  "numerical_case_delta": 0,
  "shared_case_ids": [
    "pinn-poisson",
    "fno-periodic-heat"
  ],
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/small-models/source-reading.json"
  ],
  "references": [
    "https://arxiv.org/pdf/1711.10561",
    "https://arxiv.org/html/2010.08895v3",
    "/code/validated-examples/2026-11-25/small-models/verification.json"
  ],
  "reading": {
    "ja": "/numerical-methods-atlas/ja/read/pinn-operators/#selected-original-source-roles",
    "en": "/numerical-methods-atlas/en/read/pinn-operators/#selected-original-source-roles"
  },
  "note": {
    "ja": "選択閲読の役割を追記します。既存2019論文の抄録/書誌記録を保持し、別の数値例を加算しません。",
    "en": "Append the roles of selected original passages. Preserve the existing 2019 abstract/bibliographic record and add no numerical case."
  },
  "targets": [
    "/numerical-methods-atlas/ja/read/pinn-operators/#selected-original-source-roles",
    "/numerical-methods-atlas/en/read/pinn-operators/#selected-original-source-roles"
  ],
  "proof": [
    "/code/validated-examples/2026-11-25/small-models/source-reading.json",
    "/catalog/atlas-detailed-reading.json"
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#pinn-neural-operators-3-en

## Biological and chemical ODEs and stochastic reactions

### Small reference calculations for Michaelis–Menten reactions, Lotka–Volterra and SEIR

ID: biology-ode-1 · P2 · Published · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Scoped examples of logistic growth, closed SIR and spatially uniform FitzHugh–Nagumo have been executed. This is not an implementation of all 22 biological model families.

Proposed additions and minimum checks:

- Separate enzyme conservation laws from errors of the quasi-steady-state approximation.
- Check predator–prey invariants and positivity, plus total-population conservation and the early linearized limit of SEIR.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · biology
- `numerical-methods-atlas/assets/biological-models.json`

Sources and review scope:

- [Rigorous estimates for the quasi-steady state approximation of the Michaelis–Menten reaction mechanism at low enzyme concentrations](<https://arxiv.org/html/2305.12602v2>)
  Selected §1 Eq(1)–(8) and selected discussion around transient-time estimates Eq(32); proofs and complete quantitative bounds unread.
- [Experiments in MATLAB, Chapter16: Predator-Prey Model](<https://www.mathworks.com/content/dam/mathworks/mathworks-dot-com/moler/exm/chapters/predprey.pdf>)
  Selected extracted text pp3–6: normalized LV equations, equilibrium, periodic-orbit discussion and numerical illustration. No original Lotka/Volterra paper read.
- [The Mathematics of Infectious Diseases](<https://math.uchicago.edu/~shmuel/Modeling/hethcote2000%20Mathematics%20of%20Infectious%20diseases.pdf>)
  Header, selected introduction compartment definitions and §3.1 printedpp618–619, displayed mass-action numbers and Eq(3.1); search around3.2/SEIR limit. Not whole55pages or visual diagram audit.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/numerical-methods-atlas/validation/verification/2026-11-25-batch78-87-public.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/small-models/inputs.json",
    "/code/validated-examples/2026-11-25/small-models/acceptance.json",
    "/code/validated-examples/2026-11-25/small-models/pre-run-contract.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png",
    "/code/validated-examples/2026-11-25/small-models/results/enzyme-qssa-preview.png",
    "/code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png",
    "/code/validated-examples/2026-11-25/small-models/results/lotka-volterra-preview.png",
    "/code/validated-examples/2026-11-25/small-models/results/seir-linearization.png",
    "/code/validated-examples/2026-11-25/small-models/results/seir-linearization-preview.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/small-models/run.py",
    "/code/validated-examples/2026-11-25/small-models/experiments.py",
    "/code/validated-examples/2026-11-25/small-models/io_utils.py",
    "/code/validated-examples/2026-11-25/small-models/biology.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/small-models/README.md",
    "/code/validated-examples/2026-11-25/small-models/cases.json",
    "/code/validated-examples/2026-11-25/small-models/source-reading.json",
    "/code/validated-examples/2026-11-25/small-models/verification.json"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#enzyme-qssa-ja",
  "execution": "/numerical-methods-atlas/validation/enzyme-qssa/?lang=ja#enzyme-qssa-ja-measurements",
  "note": {
    "ja": "正規sourceと独立展開ZIPの固定再現検査を確認しました。元の精度/学習目標は別に保持し、全達成とはみなしません。公開後の同一SHAのCI・Linux・HTTP・画面確認は別です。",
    "en": "Canonical source and independently extracted ZIP reproduction checks passed. Original accuracy and learning goals remain separate; this does not mean every goal was met. Same-SHA post-publication CI, Linux, HTTP and browser checks are separate."
  },
  "case_ids": [
    "enzyme-qssa",
    "lotka-volterra",
    "seir-linearization"
  ],
  "original_goal_summary": {
    "met": 42,
    "total": 42,
    "all_met": true
  }
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#biology-ode-1-en

### Verify Hodgkin–Huxley voltage clamp, resting equilibrium and spike times

ID: biology-ode-2 · P2 · Verified · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Scoped examples of logistic growth, closed SIR and spatially uniform FitzHugh–Nagumo have been executed. This is not an implementation of all 22 biological model families.

Proposed additions and minimum checks:

- Fix sign, temperature, unit and rate-constant conventions from the original paper and sources such as CellML.
- Check gate bounds, removable singularities, independent solutions and time-step convergence.

Scope and limitations:

Scoped additions on 2026-11-25: independent ODE references, stage ownership, pulse intervals and Hermite spike diagnostics for fixed Hodgkin–Huxley inputs. Qualification of interpolation-polynomial roots does not prove general completeness of ODE event detection.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · biology
- `numerical-methods-atlas/assets/biological-models.json`

Sources and review scope:

- [Hodgkin–Huxley (1952), A quantitative description of membrane current…](<https://pmc.ncbi.nlm.nih.gov/articles/PMC1392413/>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/biology-ode-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json",
    "/code/validated-examples/2026-11-25/biology-ode-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/biology-ode-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls-diagnostics.png",
    "/code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/biology-ode-controls/run.py",
    "/code/validated-examples/2026-11-25/biology-ode-controls/hh.py",
    "/code/validated-examples/2026-11-25/biology-ode-controls/common.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/biology-ode-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-hodgkin-huxley-controls-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#hodgkin-huxley-controls-ja",
  "execution": "/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=ja",
  "case_ids": [
    "hodgkin-huxley-controls"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/biology-ode-controls/results/result.json",
      "case_id": "hodgkin-huxley-controls",
      "json_pointer": "/cases/0",
      "source_sha256": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
      "input_sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#biology-ode-2-en

### Gillespie SSA for an immigration–death reaction

ID: biology-ode-3 · P2 · Verified · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Scoped examples of logistic growth, closed SIR and spatially uniform FitzHugh–Nagumo have been executed. This is not an implementation of all 22 biological model families.

Proposed additions and minimum checks:

- Compare the known stationary Poisson distribution, mean, variance and finite-time distribution.
- Distinguish a single-seed trajectory from ensemble statistical verification.

Scope and limitations:

Scoped additions on 2026-11-25: fixed SSA inputs for an immigration–death process were checked using interval-based Poisson/binomial laws, identification of actual initial PCG states and finite-sample diagnostics of independent replicas. This does not guarantee general PRNG coverage or arbitrary reaction networks.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · biology
- `numerical-methods-atlas/assets/biological-models.json`

Sources and review scope:


Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/biology-ode-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json",
    "/code/validated-examples/2026-11-25/biology-ode-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/biology-ode-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa-diagnostics.png",
    "/code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/biology-ode-controls/run.py",
    "/code/validated-examples/2026-11-25/biology-ode-controls/ssa.py",
    "/code/validated-examples/2026-11-25/biology-ode-controls/common.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/biology-ode-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-immigration-death-ssa-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#immigration-death-ssa-ja",
  "execution": "/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja",
  "case_ids": [
    "immigration-death-ssa"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/biology-ode-controls/results/result.json",
      "case_id": "immigration-death-ssa",
      "json_pointer": "/cases/1",
      "source_sha256": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
      "input_sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#biology-ode-3-en

## Reaction–diffusion and spatial biological models

### Fisher–KPP Ablowitz–Zeppetella exact traveling front

ID: biology-space-1 · P1 · Verified · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Existing cases include linear onset, nonlinear evolution and post-growth patterns in 1D periodic Schnakenberg, plus reaction–diffusion splitting comparisons. Fisher–KPP was literature explanation only.

Proposed additions and minimum checks:

- Distinguish the special exact wave speed from the general minimum propagation speed.
- Separate waveform, front-position and positivity checks, finite-domain boundary effects, and spatial/temporal convergence.

Scope and limitations:

Scoped additions on 2026-11-25: fixed-input transport/reaction calculations against a particular closed-form Fisher–KPP traveling wave and an independent MOL reference. Do not extend the result to wave-speed selection for arbitrary initial data or general positivity theorems.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · biology
- `numerical-methods-atlas/assets/biological-models.json` · fisher-kpp

Sources and review scope:

- [Ablowitz–Zeppetella (1979), Explicit solutions of Fisher's equation for a special wave speed](<https://doi.org/10.1007/BF02462380>)
  Publisher search-result bibliography and special-front conditions in the existing biology registry were checked. The full derivation was not examined in detail in this round.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/biology-space-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/biology-space-controls/inputs.json",
    "/code/validated-examples/2026-11-25/biology-space-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/biology-space-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front-diagnostics.png",
    "/code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/biology-space-controls/run.py",
    "/code/validated-examples/2026-11-25/biology-space-controls/fisher.py",
    "/code/validated-examples/2026-11-25/biology-space-controls/common.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/biology-space-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-fisher-kpp-special-front-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#fisher-kpp-special-front-ja",
  "execution": "/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja",
  "case_ids": [
    "fisher-kpp-special-front"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/biology-space-controls/results/result.json",
      "case_id": "fisher-kpp-special-front",
      "json_pointer": "/cases/0",
      "source_sha256": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
      "input_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#biology-space-1-en

### 2D / nonperiodic Schnakenberg cases and pattern selection

ID: biology-space-2 · P2 · Verified · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Existing cases include linear onset, nonlinear evolution and post-growth patterns in 1D periodic Schnakenberg, plus reaction–diffusion splitting comparisons. Fisher–KPP was literature explanation only.

Proposed additions and minimum checks:

- Do not generalize results for fixed symmetric 1D initial conditions to general pattern selection.
- Vary 2D space, boundaries and initial perturbations, retaining the independent reference's resolution sensitivity.

Scope and limitations:

Scoped additions on 2026-11-25: fixed Schnakenberg Neumann/Dirichlet conditions and FV/Galerkin references. The earlier D-reference row and failure histories are retained; qualification of the independent reference's K/Q/tolerances is treated separately.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · biology.supplemental_examples
- `numerical-methods-atlas/assets/biological-models.json` · schnakenberg

Sources and review scope:

- [Schnakenberg (1979), Simple chemical reaction systems with limit cycle behaviour](<https://pubmed.ncbi.nlm.nih.gov/537379/>)
  The original bibliography was checked. Do not conflate the existing 1D execution with the original reaction law.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/biology-space-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/biology-space-controls/inputs.json",
    "/code/validated-examples/2026-11-25/biology-space-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/biology-space-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes-diagnostics.png",
    "/code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/biology-space-controls/run.py",
    "/code/validated-examples/2026-11-25/biology-space-controls/schnakenberg.py",
    "/code/validated-examples/2026-11-25/biology-space-controls/common.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/biology-space-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-schnakenberg-2d-boundary-modes-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#schnakenberg-2d-boundary-modes-ja",
  "execution": "/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja",
  "case_ids": [
    "schnakenberg-2d-boundary-modes"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/biology-space-controls/results/result.json",
      "case_id": "schnakenberg-2d-boundary-modes",
      "json_pointer": "/cases/1",
      "source_sha256": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
      "input_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#biology-space-2-en

### Smooth manufactured solutions for Keller–Segel / advection–reaction–diffusion

ID: biology-space-3 · P2 · Verified · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Existing cases include linear onset, nonlinear evolution and post-growth patterns in 1D periodic Schnakenberg, plus reaction–diffusion splitting comparisons. Fisher–KPP was literature explanation only.

Proposed additions and minimum checks:

- First use a manufactured solution to check conserved quantities, positivity and cross fluxes.
- Distinguish peak formation, true blow-up and numerical oscillations; measure coupling and splitting errors.

Scope and limitations:

Scoped additions on 2026-11-25: a limited example comparing physical face fluxes, boundary budgets and SSP stages of a manufactured Keller–Segel field against an independent spatial reference. General chemotactic blow-up and biological parameter inference remain unverified.

Evidence and passages checked in the survey:

- `numerical-methods-atlas/assets/biological-models.json` · keller-segel
- `catalog/atlas-crossovers.json` · reaction-transport

Sources and review scope:


Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/biology-space-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/biology-space-controls/inputs.json",
    "/code/validated-examples/2026-11-25/biology-space-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/biology-space-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux-diagnostics.png",
    "/code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/biology-space-controls/run.py",
    "/code/validated-examples/2026-11-25/biology-space-controls/keller_segel.py",
    "/code/validated-examples/2026-11-25/biology-space-controls/common.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/biology-space-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-keller-segel-forced-flux-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#keller-segel-forced-flux-ja",
  "execution": "/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja",
  "case_ids": [
    "keller-segel-forced-flux"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/biology-space-controls/results/result.json",
      "case_id": "keller-segel-forced-flux",
      "json_pointer": "/cases/2",
      "source_sha256": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
      "input_sha256": "96095517a632f1706713360c82ce01c6d4b68682faa96fecae11e46cb87a1b80"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#biology-space-3-en

## Classical molecular dynamics and thermostats

### Compare Nosé–Hoover / chains with Berendsen and velocity scaling

ID: thermostats-md-1 · P2 · Verified · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

Langevin and CSVR have been verified for two-degree-of-freedom harmonic/quartic systems using the same OBABO splitting, and down to the CSVR kernel. The other ten methods have no dedicated implementations.

Proposed additions and minimum checks:

- Examine canonical distributions, temperature fluctuations and nonergodicity as well as mean temperature.
- Use the same small systems, observables and splitting conditions as the existing Langevin/CSVR comparisons.

Scope and limitations:

Scoped additions on 2026-11-25: fixed examples checking actual NH/NHC subflows, physical reversal, eta ownership, and the distinction between a local inverse Berendsen map and rescaling. Statistics from short deterministic trajectories are not a proof of ergodicity.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · temperature
- `catalog/atlas-methods.json` · nose-hoover

Sources and review scope:

- [Official LAMMPS documentation: Nosé–Hoover nvt/npt.](<https://docs.lammps.org/fix_nh.html>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.
- [Bussi–Donadio–Parrinello (2007), Canonical sampling through velocity rescaling](<https://arxiv.org/abs/0803.4060>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts-diagnostics.png",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/run.py",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/deterministic.py",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/common.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-deterministic-thermostat-contrasts-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#thermostatted-quartic-ja",
  "execution": "/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=ja",
  "case_ids": [
    "deterministic-thermostat-contrasts"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json",
      "case_id": "deterministic-thermostat-contrasts",
      "json_pointer": "/cases/0",
      "source_sha256": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
      "input_sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#thermostats-md-1-en

### Canonical statistics with center-of-mass removal, constraints and many degrees of freedom

ID: thermostats-md-2 · P2 · Verified · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Langevin and CSVR have been verified for two-degree-of-freedom harmonic/quartic systems using the same OBABO splitting, and down to the CSVR kernel. The other ten methods have no dedicated implementations.

Proposed additions and minimum checks:

- Match effective degrees of freedom to the kinetic-energy distribution.
- Evaluate time steps, coupling times, sampling errors and temporal correlations separately.

Scope and limitations:

Scoped additions on 2026-11-25: a limited example distinguishing actual degrees of freedom and mass-weighted projection for linear constraints, transient and discrete stationary Langevin covariances, signed CSVR statistics and negative examples with incorrect DOF.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · temperature
- `catalog/atlas-methods.json` · nose-hoover

Sources and review scope:

- [Official LAMMPS documentation: Nosé–Hoover nvt/npt.](<https://docs.lammps.org/fix_nh.html>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof-diagnostics.png",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/run.py",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/constrained.py",
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/common.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/thermostat-constraint-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-projected-canonical-dof-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#projected-canonical-dof-ja",
  "execution": "/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja",
  "case_ids": [
    "projected-canonical-dof"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json",
      "case_id": "projected-canonical-dof",
      "json_pointer": "/cases/1",
      "source_sha256": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
      "input_sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#thermostats-md-2-en

### BOMD / CPMD coupling to thermostats and long NVE trajectories

ID: thermostats-md-3 · P3 · Verified · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Langevin and CSVR have been verified for two-degree-of-freedom harmonic/quartic systems using the same OBABO splitting, and down to the CSVR kernel. The other ten methods have no dedicated implementations.

Proposed additions and minimum checks:

- Do not treat the existing short local BOMD comparison as verification of long-time energy conservation or of the entire coupled system.
- When a concrete application is defined, separate force, SCF and integration errors from thermostat contributions.

Scope and limitations:

Scoped additions on 2026-11-25: a custom BO/CP-type model with a normalized two-level electronic angle and one nuclear coordinate, short NVE runs and one nuclear OU thermostat. M=20 and fictitious angular masses μ=.04/.01 are not cp.x emass or first-principles CPMD. Remaining unverified scope: long first-principles NVE, general multiorbital orthogonality constraints, SCF/force errors, adiabatic separation, general electronic/nuclear thermostats, canonical equilibrium, ergodicity and real materials.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · temperature
- `catalog/atlas-methods.json` · nose-hoover

Sources and review scope:


Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quantum-small/inputs.json",
    "/code/validated-examples/2026-11-25/quantum-small/acceptance.json",
    "/code/validated-examples/2026-11-25/quantum-small/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quantum-small/run.py",
    "/code/validated-examples/2026-11-25/quantum-small/coupled_md.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-two-state-bo-cp-ou-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#two-state-bo-cp-model-ja",
  "execution": "/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja",
  "case_ids": [
    "two-state-bo-cp-ou"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/quantum-small/results/result.json",
      "case_id": "two-state-bo-cp-ou",
      "json_pointer": "/cases/0",
      "source_sha256": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
      "input_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#thermostats-md-3-en

## Schrödinger equations and isolated atoms

### Register existing H / He equations, normalization and sources as independent reference cards

ID: quantum-atomic-1 · P1 · Verified · Reference curation

Coverage at the time of the survey: Insufficient source documentation.

Status recorded in the survey:

Existing results include analytic hydrogenic atoms, spherical-He closed-shell HF/exchange-only LDA, radial-grid and SCF checks, and independent PySCF references.

Proposed additions and minimum checks:

- Collect hydrogen eigenvalues, radial functions, units, degeneracy and boundary conditions.
- Distinguish finite-basis He HF/LDA references from physically exact values including correlation.

Scope and limitations:

Scoped additions on 2026-11-25: cards rechecking existing H/He equations, the u/p/n measures, units and three saved finite-basis reference rows. There were 0 new SCF/electronic-state calculations or external-reference regenerations.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · quantum-atoms
- `catalog/atlas-quantum.json` · hydrogen

Sources and review scope:

- [Official PySCF documentation: Self-consistent field methods.](<https://pyscf.org/user/scf.html>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.

Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/code/validated-examples/2026-11-25/quantum-small/saved-data/atom-reference.json",
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
  ],
  "proof": [
    "/code/validated-examples/2026-11-25/quantum-small/verification.json",
    "/code/validated-examples/2026-11-25/quantum-small/source-manifest.json",
    "/code/validated-examples/2026-11-25/quantum-small/results/result.json"
  ],
  "note": "保存済み参照の再照合であり、新SCF/電子状態計算は0回。既存H/Heの式、u/p/nの測度、単位と保存した3行の有限基底参照を再照合するカード。新しいSCF/電子状態計算・外部参照の再生成は0回です。",
  "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quantum-small/inputs.json",
    "/code/validated-examples/2026-11-25/quantum-small/acceptance.json",
    "/code/validated-examples/2026-11-25/quantum-small/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quantum-small/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-atomic-reference-cards-ja"
  ],
  "case_ids": [
    "atomic-reference-cards"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#helium-ground-state-ja",
  "execution": "/numerical-methods-atlas/validation/atomic-reference-cards/?lang=ja",
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/quantum-small/results/result.json",
      "case_id": "atomic-reference-cards",
      "json_pointer": "/cases/1",
      "source_sha256": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
      "input_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quantum-atomic-1-en

### Lightweight eigenvalue benchmarks, including a box well and harmonic oscillator

ID: quantum-atomic-2 · P2 · Verified · New implementation

Coverage at the time of the survey: Not included at the time of the survey.

Status recorded in the survey:

Existing results include analytic hydrogenic atoms, spherical-He closed-shell HF/exchange-only LDA, radial-grid and SCF checks, and independent PySCF references.

Proposed additions and minimum checks:

- Confirm new registration after a detailed comparison with the teaching material and existing code.
- Check normalization, orthogonality, nodes, eigenpair residuals, domain errors and grid errors in addition to eigenvalues.

Scope and limitations:

A candidate identified from an overview of registry entries, distributed Python names and registered problems; this was not a detailed assessment of overlap with equations throughout all teaching material. Scoped additions on 2026-11-25: eigenpairs from eight fixed 1D box-well/finite-box-HO matrices were checked against native normalization, residuals and closed-form references. This does not separately guarantee HO wall/grid errors or rigorously prove node counts.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · quantum-atoms
- `catalog/atlas-quantum.json` · hydrogen

Sources and review scope:


Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quantum-small/inputs.json",
    "/code/validated-examples/2026-11-25/quantum-small/acceptance.json",
    "/code/validated-examples/2026-11-25/quantum-small/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quantum-small/run.py",
    "/code/validated-examples/2026-11-25/quantum-small/eigenpairs.py",
    "/code/validated-examples/2026-11-25/quantum-small/io_utils.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-quantum-box-ho-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#quantum-box-ho-ja",
  "execution": "/numerical-methods-atlas/validation/quantum-box-ho/?lang=ja",
  "case_ids": [
    "quantum-box-ho"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/quantum-small/results/result.json",
      "case_id": "quantum-box-ho",
      "json_pointer": "/cases/2",
      "source_sha256": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
      "input_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quantum-atomic-2-en

## Molecular HF and electron correlation

### Minimal-basis H₂ RHF / UHF / FCI comparison

ID: quantum-molecule-1 · P2 · Verified · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

H₂ RHF using custom s-Gaussian integrals and independent PySCF comparisons already exists. A comparison in the same finite basis is distinct from verification of angular momentum, the complete-basis limit or correlation.

Proposed additions and minimum checks:

- Use a small fixed basis to demonstrate symmetry breaking and correlation errors during dissociation.
- Do not call finite-basis FCI an exact continuum-space solution. Do not require heavy basis sweeps.

Scope and limitations:

Scoped additions on 2026-11-25: RHF/UHF/finite-basis FCI comparisons for H2 in the same explicit STO-3G 2AO basis at two fixed separations. αβ spin contamination is retained. FCI is not presented as exact continuum-space chemistry or a general dissociation curve.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · quantum-molecular
- `catalog/atlas-quantum.json` · h2-hf-dft

Sources and review scope:

- [Official PySCF documentation: Self-consistent field methods.](<https://pyscf.org/user/scf.html>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quantum-small/inputs.json",
    "/code/validated-examples/2026-11-25/quantum-small/acceptance.json",
    "/code/validated-examples/2026-11-25/quantum-small/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quantum-small/run.py",
    "/code/validated-examples/2026-11-25/quantum-small/molecules.py",
    "/code/validated-examples/2026-11-25/quantum-small/io_utils.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-h2-rhf-uhf-fci-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#h2-rhf-ja",
  "execution": "/numerical-methods-atlas/validation/h2-rhf-uhf-fci/?lang=ja",
  "case_ids": [
    "h2-rhf-uhf-fci"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/quantum-small/results/result.json",
      "case_id": "h2-rhf-uhf-fci",
      "json_pointer": "/cases/3",
      "source_sha256": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
      "input_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quantum-molecule-1-en

### Demonstrate general molecules, molecular DFT, MP2 / CC and multireference methods

ID: quantum-molecule-2 · P3 · Verified · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

H₂ RHF using custom s-Gaussian integrals and independent PySCF comparisons already exists. A comparison in the same finite basis is distinct from verification of angular momentum, the complete-basis limit or correlation.

Proposed additions and minimum checks:

- Select individual cases once their application and computational budget are defined.
- Separate numerical basis/SCF errors from physical approximation errors due to functionals and electron correlation.

Scope and limitations:

Scoped additions on 2026-11-25: RHF/MP2/finite-basis FCI for one asymmetric three-center H3+ system with two electrons/three s orbitals. Independent operator assembly and the two-electron RS2 identity are distinguished from independent scalar references provided by an external chemistry engine. Remaining unimplemented/unverified scope: general molecular DFT, CC, general multireference methods, large bases, broad molecular sets, chemical accuracy/precision energies and geometry optimization. MP2 is not a variational upper bound.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · quantum-molecular
- `catalog/atlas-quantum.json` · h2-hf-dft

Sources and review scope:

- [Official PySCF documentation: Self-consistent field methods.](<https://pyscf.org/user/scf.html>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quantum-small/inputs.json",
    "/code/validated-examples/2026-11-25/quantum-small/acceptance.json",
    "/code/validated-examples/2026-11-25/quantum-small/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quantum-small/run.py",
    "/code/validated-examples/2026-11-25/quantum-small/molecules.py",
    "/code/validated-examples/2026-11-25/quantum-small/io_utils.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-h3plus-mp2-fci-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#h3plus-minimal-ja",
  "execution": "/numerical-methods-atlas/validation/h3plus-mp2-fci/?lang=ja",
  "case_ids": [
    "h3plus-mp2-fci"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/quantum-small/results/result.json",
      "case_id": "h3plus-mp2-fci",
      "json_pointer": "/cases/4",
      "source_sha256": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
      "input_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quantum-molecule-2-en

## Periodic DFT, forces and first-principles MD

### Collect existing He reference energies / forces and their sources

ID: quantum-periodic-1 · P1 · Verified · Reference curation

Coverage at the time of the survey: Insufficient source documentation.

Status recorded in the survey:

Existing results cover fixed-He static LDA, forces in all six coordinates of asymmetric He₂, independent Gaussian/plane-wave comparisons and a short local BOMD check.

Proposed additions and minimum checks:

- Pin geometry, GTH edition, Libxc specification, units, electron count and code version in reference cards.
- Connect analytic forces, energy finite differences, independent plane-wave references and each residual.

Scope and limitations:

Scoped additions on 2026-11-25: a reference audit rechecking saved energies and six-coordinate forces of an artificial 2He/four-electron/5bohr cell, local GTH, LDA_X+VWN and an earlier code edition. There were 0 new SCF/DFTK/PySCF calculations or k-point/basis/cutoff sweeps.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · quantum-periodic
- `catalog/atlas-forces-reading.json`

Sources and review scope:

- [Official DFTK documentation: Pseudopotentials.](<https://docs.dftk.org/stable/examples/pseudopotentials/>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.

Completion criteria:

- Identify the edited target passages and records.
- Keep the citation/scope correction and its checked evidence.
- Verify the real target and evidence before marking complete.

Checked completion evidence:

```json
{
  "targets": [
    "/code/validated-examples/2026-11-25/quantum-small/saved-data/periodic-he-reference.json",
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-he-reference-cards-ja"
  ],
  "proof": [
    "/code/validated-examples/2026-11-25/quantum-small/verification.json",
    "/code/validated-examples/2026-11-25/quantum-small/source-manifest.json",
    "/code/validated-examples/2026-11-25/quantum-small/results/result.json"
  ],
  "note": "保存済み参照の再照合であり、新SCF/電子状態計算は0回。人工2He・4電子・5bohrセル、局所GTH・LDA_X+VWN・旧コード版の保存エネルギー/6座標力を再照合する参照監査。新SCF/DFTK/PySCF計算やk点/基底/cutoff走査は0回です。",
  "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quantum-small/inputs.json",
    "/code/validated-examples/2026-11-25/quantum-small/acceptance.json",
    "/code/validated-examples/2026-11-25/quantum-small/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quantum-small/run.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-he-reference-cards-ja"
  ],
  "case_ids": [
    "periodic-he-reference-cards"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#periodic-he-forces-ja",
  "execution": "/numerical-methods-atlas/validation/periodic-he-reference-cards/?lang=ja",
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/quantum-small/results/result.json",
      "case_id": "periodic-he-reference-cards",
      "json_pointer": "/cases/5",
      "source_sha256": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
      "input_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quantum-periodic-1-en

### General materials, metals, nonlocal pseudopotentials and long-time MD

ID: quantum-periodic-2 · P3 · Verified · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

Existing results cover fixed-He static LDA, forces in all six coordinates of asymmetric He₂, independent Gaussian/plane-wave comparisons and a short local BOMD check.

Proposed additions and minimum checks:

- Do not extrapolate successful fixed-He calculations to general materials, metals or CPMD.
- Retain the current lightweight maintenance policy; make individual plans when a necessary application is identified.

Scope and limitations:

Scoped additions on 2026-11-25: a custom rank-one nonlocal kernel with G=-1,0,1 and two fixed k points, mean Fermi occupation N=1.5 and fixed-N Helmholtz-free-energy forces. This is not an integer-particle canonical many-body system, a real metal or an element-fitted norm-conserving PSP. Remaining unimplemented/unverified scope: real materials, general metals, element-fitted norm-conserving pseudopotentials, self-consistent Hartree/XC, basis/k-point/cutoff convergence and long first-principles MD.

Evidence and passages checked in the survey:

- `catalog/atlas-depth.json` · quantum-periodic
- `catalog/atlas-forces-reading.json`

Sources and review scope:

- [Official DFTK documentation: Pseudopotentials.](<https://docs.dftk.org/stable/examples/pseudopotentials/>)
  The scope of bibliographic records, abstracts or official documentation was checked. No new numerical reproduction or audit of every equation was performed.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/quantum-small/inputs.json",
    "/code/validated-examples/2026-11-25/quantum-small/acceptance.json",
    "/code/validated-examples/2026-11-25/quantum-small/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/quantum-small/run.py",
    "/code/validated-examples/2026-11-25/quantum-small/periodic_projector.py",
    "/code/validated-examples/2026-11-25/quantum-small/io_utils.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/quantum-small/provenance.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-periodic-projector-occupations-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#finite-projector-fermi-ja",
  "execution": "/numerical-methods-atlas/validation/periodic-projector-occupations/?lang=ja",
  "case_ids": [
    "periodic-projector-occupations"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/quantum-small/results/result.json",
      "case_id": "periodic-projector-occupations",
      "json_pointer": "/cases/6",
      "source_sha256": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
      "input_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#quantum-periodic-2-en

## SPH and Godunov SPH

### GSPH 1D Sod shock tube

ID: sph-gsph-1 · P2 · Verified · New implementation

Coverage at the time of the survey: Explanation only.

Status recorded in the survey:

SPH has kernel-reconstruction implementations and checks. An explanation follows the original GSPH paper, but dedicated particle-fluid time evolution was not implemented at the time of the survey.

Proposed additions and minimum checks:

- Match the existing exact Sod Riemann reference to particle positions and volume weights.
- Verify particle-pair momentum/energy conservation, variable smoothing lengths and time updates together.

Scope and limitations:

Scoped additions on 2026-11-25: actual GSPH for Sod using Gaussian linear-specific-volume convolution, symmetric variable h, independent pairwise Riemann solves and antisymmetric total-energy exchange. This is not ordinary SPH with p* substituted, or a reproduction of the paper's cubic/MUSCL method.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · sph/gsph
- `numerical-methods-atlas/references.json` · inutsuka2002

Sources and review scope:

- [Inutsuka (2002), Reformulation of Smoothed Particle Hydrodynamics with Riemann Solver](<https://arxiv.org/abs/astro-ph/0206401>)
  Publisher abstract and bibliography were checked. The existing Atlas has reading records for sections 2–4 of the author manuscript. No new implementation or numerical reproduction of the original paper was performed in this survey.

Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/continuum-particle-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/gsph-sod-preview.png",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/gsph-sod.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/run.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/gsph.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/reference_riemann.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/failure_support.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-gsph-sod-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#sod-ja",
  "execution": "/numerical-methods-atlas/validation/gsph-sod/?lang=ja",
  "case_ids": [
    "gsph-sod"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json",
      "case_id": "gsph-sod",
      "json_pointer": "/cases/3",
      "source_sha256": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
      "input_sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#sph-gsph-1-en

### Particle-layout dependence of uniform pressure and linear acoustic waves

ID: sph-gsph-2 · P2 · Verified · Extend verification

Coverage at the time of the survey: Insufficient verification scope.

Status recorded in the survey:

SPH has kernel-reconstruction implementations and checks. An explanation follows the original GSPH paper, but dedicated particle-fluid time evolution was not implemented at the time of the survey.

Proposed additions and minimum checks:

- Distinguish kernel-interpolation errors from fluid-update errors.
- Make small comparisons over regular/perturbed particle layouts, smoothing lengths, boundary treatments, sound speeds and amplitude decay.

Scope and limitations:

Scoped additions on 2026-11-25: SPH/GSPH comparisons of uniform pressure and small-amplitude acoustic waves on regular/perturbed particles. The figure's initial kernel error 0.011834 exceeds A=.001. Acceptance uses fixed conditions such as phase/amplitude of the fundamental Fourier mode, not a claim of high pointwise accuracy.

Evidence and passages checked in the survey:

- `catalog/atlas-methods.json` · sph/gsph
- `numerical-methods-atlas/references.json` · inutsuka2002

Sources and review scope:


Completion criteria:

- Save fixed inputs, scope, and a cited exact or independent reference.
- Provide real code/checks and a saved passed=true verification receipt.
- Save a figure showing errors, refinement and limits.
- Check the actual gallery, execution, input and figure targets.

Checked completion evidence:

```json
{
  "verification": "/code/validated-examples/2026-11-25/continuum-particle-controls/verification.json",
  "inputs": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/acceptance.json",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/freeze.json"
  ],
  "plots": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/sph-pressure-acoustics-preview.png",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/results/sph-pressure-acoustics.png"
  ],
  "code": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/run.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/gsph.py",
    "/code/validated-examples/2026-11-25/continuum-particle-controls/failure_support.py"
  ],
  "references": [
    "/code/validated-examples/2026-11-25/continuum-particle-controls/source-reading.json",
    "/numerical-methods-atlas/solutions/?lang=ja#solution-sph-pressure-acoustics-ja"
  ],
  "gallery": "/numerical-methods-atlas/gallery/?lang=ja#sph-pressure-acoustics-ja",
  "execution": "/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=ja",
  "case_ids": [
    "sph-pressure-acoustics"
  ],
  "primary_diagnostics": [
    {
      "path": "/code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json",
      "case_id": "sph-pressure-acoustics",
      "json_pointer": "/cases/4",
      "source_sha256": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
      "input_sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5"
    }
  ]
}
```

Japanese original and bilingual page: https://hrkoyama.github.io/numerical-methods-atlas/backlog/?lang=en#sph-gsph-2-en
