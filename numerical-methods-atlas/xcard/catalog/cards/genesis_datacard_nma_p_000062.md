---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Constrained planar pendulum\". Problem family: time. Reading chapter: validation-dae-controls. Published availability label: saved-output. Related fixed execution: Index reduction, constraint drift and explicit stabilization for a pendulum. Related fixed execution: SHAKE and RATTLE: constraints and momentum ownership. Related execution scope (not a general validation claim): Index reduction, constraint drift and explicit stabilization for a pendulum: Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000074#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000062",
      "kind": "problem",
      "legacy_ids": [
        "high-index-pendulum"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000062/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "b3e17710cb32b250b9c81863f813a54f617d584482a0acf144390aeee7b46c4a"
            }
          ],
          "label": {
            "en": "Constrained planar pendulum",
            "ja": "拘束付き振り子"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "high-index-pendulum",
    "metadata_author_scope": "Authors/contact describe the atlas metadata, not authorship of third-party publications or software.",
    "missing_metadata": [
      "Resource-specific rights must be read at the original source."
    ],
    "modcon": {
      "content_type": "text/vnd.genesis.data-card+markdown",
      "registry_type": "data_card",
      "schema_sha256": "a211d3f94d8999654a54f876c1d43accb47d3dce7836f2066b193ccc1fb3ced0",
      "upstream_commit": "162659aa0aec6e6926d75c85e2621aecd1153767"
    },
    "name": {
      "en": "Constrained planar pendulum",
      "ja": "拘束付き振り子"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem high-index-pendulum. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-dae-controls",
        "code_base": "/code/validated-examples/2026-11-24/dae-controls/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-24/dae-controls/results/result.json",
            "where": {
              "id": "high-index-pendulum"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-24/dae-controls/verification.json"
          }
        ],
        "group": "time",
        "id": "high-index-pendulum",
        "name": {
          "en": "Constrained planar pendulum",
          "ja": "拘束付き振り子"
        },
        "reading_section": "high-index-pendulum",
        "supplemental_examples": [
          {
            "id": "high-index-pendulum",
            "name": {
              "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
              "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
            },
            "url": "/numerical-methods-atlas/validation/high-index-pendulum/"
          },
          {
            "id": "shake-rattle-pendulum",
            "name": {
              "en": "SHAKE and RATTLE: constraints and momentum ownership",
              "ja": "SHAKEとRATTLE：拘束と運動量の違い"
            },
            "url": "/numerical-methods-atlas/validation/shake-rattle-pendulum/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-24/dae-controls/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000074",
      "NMA-C-000150"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/147",
        "record_sha256": "d9940f53852592a00476005eed68ae42b762901c39c23b075ef8c050f3fd6400",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Constrained planar pendulum\". Problem family: time. Reading chapter: validation-dae-controls. Published availability label: saved-output. Related fixed execution: Index reduction, constraint drift and explicit stabilization for a pendulum. Related fixed execution: SHAKE and RATTLE: constraints and momentum ownership. Related execution scope (not a general validation claim): Index reduction, constraint drift and explicit stabilization for a pendulum: Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Constrained planar pendulum",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000062"
    },
    "coverage": "Resource metadata for problem high-index-pendulum. Original Japanese/English records and scientific evidence scope are retained.",
    "discoverability": {
      "authors": [
        {
          "person": {
            "email": "hrkoyamacontact@gmail.com",
            "family_name": "Koyama",
            "given_name": "Hiroshi"
          }
        }
      ],
      "contact": {
        "person": {
          "email": "hrkoyamacontact@gmail.com",
          "family_name": "Koyama",
          "given_name": "Hiroshi"
        }
      },
      "datacard": {
        "change_log": [
          {
            "change_date": "2026-12-21",
            "datacard_version": "1.1.0",
            "summary": "Registry-native Markdown and standard relationship conversion from the public Atlas. No new scientific run or external Registry registration."
          }
        ],
        "created_by": [
          {
            "contribution_date": "2026-12-18",
            "creator": {
              "software": {
                "identifier": {
                  "type": "local",
                  "value": "openai-codex"
                },
                "name": "OpenAI Codex",
                "relationship": "used_to_create"
              }
            },
            "description": "AI-assisted metadata preparation from the public resource; no human review asserted."
          }
        ],
        "created_date": "2026-12-18",
        "creation_method": "Automated",
        "datacard_version": "1.1.0",
        "filename": "genesis_datacard_nma_p_000062.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000062-metadata"
        },
        "language": "en",
        "sensitivity": {
          "classified_status": "No",
          "cui_status": "No",
          "overall_sensitivity": "Public",
          "source_marking_scheme": "None",
          "source_marking_string": "not_applicable",
          "ucni_status": "No"
        },
        "template_version": "2.0.0",
        "updated_date": "2026-12-21"
      },
      "dataset_description": {
        "dataset_summary": "NaN metadata entry for the problem \"Constrained planar pendulum\". Problem family: time. Reading chapter: validation-dae-controls. Published availability label: saved-output. Related fixed execution: Index reduction, constraint drift and explicit stabilization for a pendulum. Related fixed execution: SHAKE and RATTLE: constraints and momentum ownership. Related execution scope (not a general validation claim): Index reduction, constraint drift and explicit stabilization for a pendulum: Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts.",
        "keywords": [
          "problem",
          "high-index-pendulum",
          "拘束付き振り子",
          "Constrained planar pendulum",
          "NMA-P-000062"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Constrained planar pendulum",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
        },
        "version": "1.0.0"
      },
      "product_type": "Collection",
      "release_status": "Published",
      "research_organizations": [],
      "sensitivity": {
        "classified_status": "No",
        "cui_status": "No",
        "overall_sensitivity": "Public",
        "source_marking_scheme": "None",
        "source_marking_string": "not_applicable",
        "ucni_status": "No"
      },
      "sponsor_organizations": [],
      "workflow": {
        "state": "Published"
      }
    },
    "encoding": "UTF-8",
    "formats": [
      "JSON",
      "Markdown"
    ],
    "product_type": "Data",
    "schema_fields": [
      "xCard",
      "id",
      "name",
      "description",
      "science",
      "keywords",
      "developed_by",
      "persistent_id",
      "relationships",
      "io_contract",
      "extension",
      "atlas"
    ],
    "supports_accessibility": "Yes",
    "supports_ai_usability": "No",
    "supports_discoverability": "Yes",
    "supports_governed_use": "No",
    "supports_interoperability": "No",
    "supports_reusability": "No",
    "use_governance": {
      "policy_url": "https://hrkoyama.github.io/rights/",
      "scope": "Consult original per-resource terms before reuse. No blanket permission for AI training or third-party redistribution is inferred."
    }
  },
  "id": "NMA-P-000062",
  "io_contract": {
    "dataset_role": "final",
    "input_modes": [],
    "modalities": [
      "text"
    ],
    "output_modes": [
      "application/json",
      "text/markdown"
    ],
    "task_tags": [
      "resource-discovery"
    ]
  },
  "keywords": [
    "problem",
    "high-index-pendulum",
    "拘束付き振り子",
    "Constrained planar pendulum",
    "NMA-P-000062"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Constrained planar pendulum",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000062",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000074",
      "target_label": "Index reduction, constraint drift and explicit stabilization for a pendulum",
      "type": "references"
    },
    {
      "target": "NMA-C-000150",
      "target_label": "SHAKE and RATTLE: constraints and momentum ownership",
      "type": "references"
    }
  ],
  "science": [
    "applied-mathematics",
    "computational-science"
  ],
  "sensitivity": "general",
  "version": "1.1.0",
  "xCard": {
    "card_type": "data",
    "version": "0.1"
  }
}
---

# Constrained planar pendulum

NaN metadata entry for the problem "Constrained planar pendulum". Problem family: time. Reading chapter: validation-dae-controls. Published availability label: saved-output. Related fixed execution: Index reduction, constraint drift and explicit stabilization for a pendulum. Related fixed execution: SHAKE and RATTLE: constraints and momentum ownership. Related execution scope (not a general validation claim): Index reduction, constraint drift and explicit stabilization for a pendulum: Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts.

## Identity and scope

- Card ID: NMA-P-000062
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/147
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

拘束付き振り子



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000074 — Index reduction, constraint drift and explicit stabilization for a pendulum
- NMA-C-000150 — SHAKE and RATTLE: constraints and momentum ownership
