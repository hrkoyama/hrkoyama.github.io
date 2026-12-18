---
xCard:
  card_type: data
  version: '0.1'
id: nan-atlas-agent-resource-catalog
name: NaN Atlas Agent Resource Catalog
description: Public machine-readable resource catalog for NaN, the Numerical Methods Atlas by Hiroshi
  Koyama. It links numerical methods, equations, test problems, reference solutions, scoped executable
  examples, validation records and agent task profiles. Use it to locate published conditions, versioned
  code, inputs, reference values, tolerances and acceptance criteria for numerical implementation
  and verification. This card describes the agent resource catalog identified by its live manifest,
  not a trained model or hosted solver. Reading-only, planned and executable resources have different
  evidence scopes.
science:
- applied-mathematics
- computational-science
- computational-physics
keywords: &id001
- numerical methods
- numerical test problems
- reference solutions
- code verification
- Euler equations
- MHD
- advection
- RKDG
- agent resource catalog
- 数値計算
- テスト問題
- 参照解
- 検証
sensitivity: general
developed_by:
- Hiroshi Koyama
version: 0.3.1
last_updated: '2026-12-18'
io_contract:
  input_modes: []
  output_modes:
  - application/json
  modalities:
  - text
  task_tags:
  - resource-discovery
  - numerical-code-verification
  dataset_role: final
relationships: []
extension:
  supports_discoverability: 'Yes'
  supports_accessibility: 'Yes'
  supports_interoperability: 'No'
  supports_reusability: 'No'
  supports_governed_use: 'No'
  supports_ai_usability: 'No'
  discoverability:
    datacard:
      template_version: 2.0.0
      datacard_version: 0.2.0
      filename: genesis_datacard_nan_atlas_agent_resource_catalog.md
      language: en
      id:
        type: local
        value: nan-atlas-agent-resource-catalog-card
      sensitivity:
        overall_sensitivity: Public
        source_marking_string: not_applicable
        source_marking_scheme: None
        classified_status: 'No'
        cui_status: 'No'
        ucni_status: 'No'
      creation_method: Automated
      created_date: '2026-12-18'
      updated_date: '2026-12-18'
      change_log:
      - change_date: '2026-12-18'
        datacard_version: 0.2.0
        summary: Independent xCard demonstration based on the public NaN agent catalog. No ModCon
          registration.
      created_by:
      - contribution_date: '2026-12-18'
        description: AI-assisted metadata preparation from the public resource; no human review asserted.
        creator:
          software:
            name: OpenAI Codex
            identifier:
              type: local
              value: openai-codex
            relationship: used_to_create
    identification:
      name: NaN Atlas Agent Resource Catalog
      project: numerical-methods-atlas
      version: 0.3.1
      primary_id:
        type: url
        value: https://hrkoyama.github.io/numerical-methods-atlas/agent/manifest.json
    dataset_description:
      dataset_summary: Public machine-readable resource catalog for NaN, the Numerical Methods Atlas
        by Hiroshi Koyama. It links numerical methods, equations, test problems, reference solutions,
        scoped executable examples, validation records and agent task profiles. Use it to locate published
        conditions, versioned code, inputs, reference values, tolerances and acceptance criteria for
        numerical implementation and verification. This card describes the agent resource catalog
        identified by its live manifest, not a trained model or hosted solver. Reading-only, planned
        and executable resources have different evidence scopes.
      keywords: *id001
    product_type: Collection
    release_status: Published
    contact:
      person:
        given_name: Hiroshi
        family_name: Koyama
        email: hrkoyamacontact@gmail.com
    authors:
    - person:
        given_name: Hiroshi
        family_name: Koyama
        email: hrkoyamacontact@gmail.com
    sponsor_organizations: []
    research_organizations: []
    sensitivity:
      overall_sensitivity: Public
      source_marking_string: not_applicable
      source_marking_scheme: None
      classified_status: 'No'
      cui_status: 'No'
      ucni_status: 'No'
    workflow:
      state: Published
    dataset_publisher:
      name: Hiroshi Koyama
  accessibility:
    access_policy:
      access_level: Open
    access:
      current_location: https://hrkoyama.github.io/numerical-methods-atlas/agent/manifest.json
---
# NaN Atlas Agent Resource Catalog

## What is described

The public agent resource catalog of NaN / 数値計算アトラス. Its manifest version
is 0.3.1, updated 2026-12-11 and retrieved 2026-12-18. This version identifies
the routing manifest only: it is not a version pin for the entire website,
linked files, example code, or scientific content. Card metadata version is
0.2.0. Individual executable resources retain their own release and input pins.

## Access and intended use

- Atlas: https://hrkoyama.github.io/numerical-methods-atlas/
- Human agent guide: https://hrkoyama.github.io/numerical-methods-atlas/agent/
- Primary resource: https://hrkoyama.github.io/numerical-methods-atlas/agent/manifest.json
- Published use policy: https://hrkoyama.github.io/rights/

Read the small resource catalog to find relevant task profiles and indexes.
Follow exact problem conditions, release pins and acceptance checks for any
later execution. The resource has no hosted solver invocation endpoint and
accepts no solver input payload; its I/O contract declares JSON retrieval.

## Evidence and limits

This independent demonstration reads the public catalog and presents an xCard.
No numerical calculations were rerun. It asserts no ModCon/AmSC registration,
review, endorsement, or discovery search result. The published status applies
to the source resource, not to approval or registration of this card.
Affiliation, ORCID and funding information are not inferred. Empty organization
lists mean that this demonstration supplies no organization entries, not that
the underlying project has no funding or institutional support.

## Rights and AI use

Original implementation code is MIT where the maintainer can license it.
Text, figures, PDFs, data and third-party materials have separate terms.
Public search, indexing, summaries, source-linked quotation and research/learning
analysis are welcomed by the published policy. This card grants no additional
redistribution or training rights. Its optional reusability and AI-use capability
blocks are not asserted; 'No' means not declared in this minimal card, not a
blanket prohibition on using the resource. Retrieval is open; reuse is governed
by the specific resource terms. Cite Hiroshi Koyama, the specific resource URL,
version where available and access date.

## Validation scope

The data extension is validated against JSON Schema generated from the official
Genesis Datacard LinkML schema distributed in AI-ModCon/genesis-skills. The
common xCard spine follows the official discovery-local template and passes
its placeholder/I/O checker. No complete xCard Registry validation is claimed.
