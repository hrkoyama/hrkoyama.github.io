# Bounded agent discovery and execution contracts

Start at `/numerical-methods-atlas/agent/discovery/index.json`. Its raw byte and
SHA-256 descriptors bind two selection indexes. Select an exact identity, fetch
its pinned execution specification, then retrieve the required immutable code,
fixed inputs and frozen acceptance evidence. The legacy registries and individual
JSON URLs remain available. Manifest 0.3.1 supports bootstrap 0.2.0 and 0.2.1:
both resolve the current manifest before selecting a task. Immutable older Skill
archives remain supported.

If the selected specification already provides the matching scope, release/input
pins, run/test commands and acceptance criteria or evaluator bindings, do not
also fetch `full_record`, complete JSON registries, release catalogs such as
`releases.json`, or saved verification records. Additional detail is for a stated
metadata gap, ambiguity, provenance audit or broader-scope investigation; retrieve
only the needed evidence. This does not broaden an unknown or mismatched scope.
Always obtain and hash-check the required archive, fixed inputs and unchanged
evaluator/acceptance files, using bundled files where present. Skipping optional
detail never substitutes for executing the supplied checks.

Common examples and supplemental cases keep separate `kind` values, including
when their IDs overlap. Their counts are not additive physical-problem counts.
Each case states whether it has a published receipt or a saved pass/fail/unknown
reproduction result; none of those states means a fresh run.
Case discovery includes a shared Japanese/English method-name and alias
lookup, so a Japanese algorithm name does not require the full method registry.

Common contracts retain the exact inputs, commands, output checks, expected
failures, assumptions, units and boundaries. Supplemental contracts pin the
source manifest, actual input hash, unchanged test files, optional frozen
acceptance documents and saved receipt. Their published command runs **all
fixed cases in the release**; no case-only flag is invented. Keep evaluators
unchanged and use a fresh output directory. Saved outputs and reproduction
checks are not fresh execution or evidence that all original study goals were
met. Full study outcomes remain linked from each complete case record.

`catalog/atlas-agent-case-facets.json` contains reviewed case-specific physical
facets with hash-bound source pointers. Initially common Bratu and supplemental
SA-AMG have reviewed dimensions and governing equations. Other values are
`null`; read their conditions before selecting them. Spatial dimension is not
matrix size or state-vector length. An algorithm formula or an equation
navigation link alone does not establish a case's governing equation.

## Generation and verification

```sh
python3 -B scripts/build-atlas-agent-discovery.py
python3 -B scripts/build-atlas-agent-discovery.py --check
python3 -B -m unittest discover -s scripts -p test_atlas_agent_discovery.py
```

The normal pipeline runs this after complete public registries exist. This
builder executes no solver and installs no numerical dependencies. Missing
hashes, changed facet evidence, duplicate IDs or growth above the explicit
budgets fail generation. Each release manifest is matched to the existing
registry's source hash before input and test hashes are copied.

Raw limits: methods 96 KiB, cases 192 KiB, their sum 256 KiB, root manifest
8 KiB, and each JSON or Markdown contract 32 KiB. Markdown indexes and
contracts are text fallbacks; they cannot grant access when a retrieval tool
or network refuses the URL.

The eight-task paired protocol at
`/numerical-methods-atlas/agent/discovery-evaluation.json` controls model,
tools, environment and budgets and measures selection, transfer, fresh
execution and scope errors. The public file describes the protocol and does not
embed completed trial results. Updating routing instructions alone does not establish model-success
improvement.

Supplemental facet evidence may point to the same case's immutable `cases.json`
in its registered public distribution. The manifest must match the case registry's
source hash, the metadata must match the manifest and the reviewed evidence hash,
and the pointer must stay within that exact case. This keeps unchanged reviewed
statements independent of unrelated changes elsewhere in the aggregate index.
