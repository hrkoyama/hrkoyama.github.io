---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Noh problem: cold converging flow and outward shock\". Problem family: fluid. Reading chapter: validation-noh-cartesian. Published availability label: saved-output. Related fixed execution: Noh shocks: zero-pressure planar, cylindrical and spherical flow. Related fixed execution: Noh problem: an actual 2D Cartesian Euler calculation. Related execution scope (not a general validation claim): Noh problem: an actual 2D Cartesian Euler calculation: A small 2D Euler finite-volume calculation evolves density, both momenta and total energy over the full square. Three grids,32²/64²/128², measure Noh-reference errors, budgets and grid orientation effects. The picture shows the actual evolved 2D array."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000105#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000100",
      "kind": "problem",
      "legacy_ids": [
        "noh"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000100/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "d59bd7a75d11dda1f5cd686e8973add8d621e3ab9d3f6ada307ebbcd2e481a61"
            }
          ],
          "label": {
            "en": "Noh problem: cold converging flow and outward shock",
            "ja": "Noh問題：冷たい収束流と外向き衝撃波"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "noh",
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
      "en": "Noh problem: cold converging flow and outward shock",
      "ja": "Noh問題：冷たい収束流と外向き衝撃波"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem noh. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-noh-cartesian",
        "code_base": "/code/validated-examples/2026-11-23-r2/noh-cartesian/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23-r5/noh/results/result.json",
            "where": {
              "id": "noh-shock"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23-r5/noh/results/noh-shock-preview.png"
          },
          {
            "json_pointer": "/cases/noh-shock",
            "path": "code/validated-examples/2026-11-23-r5/noh/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23-r5/noh/verification.json"
          },
          {
            "json_pointer": "/passed",
            "path": "code/validated-examples/2026-11-23-r5/noh/exactpack-reference-receipt.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json",
            "where": {
              "id": "noh-cartesian-2d"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json"
          }
        ],
        "group": "fluid",
        "id": "noh",
        "name": {
          "en": "Noh problem: cold converging flow and outward shock",
          "ja": "Noh問題：冷たい収束流と外向き衝撃波"
        },
        "reading_section": "noh-cartesian-2d",
        "supplemental_examples": [
          {
            "id": "noh-shock",
            "name": {
              "en": "Noh shocks: zero-pressure planar, cylindrical and spherical flow",
              "ja": "Noh衝撃波：初期圧力ゼロの平面・円筒・球対称計算"
            },
            "url": "/numerical-methods-atlas/validation/noh-shock/"
          },
          {
            "id": "noh-cartesian-2d",
            "name": {
              "en": "Noh problem: an actual 2D Cartesian Euler calculation",
              "ja": "Noh問題：実際の2次元Cartesian Euler計算"
            },
            "url": "/numerical-methods-atlas/validation/noh-cartesian-2d/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000105",
      "NMA-C-000106"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/83",
        "record_sha256": "b566d2ca099c1b393cd83436c26de7841e216686ea754f3ce312eb855bbceac5",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Noh problem: cold converging flow and outward shock\". Problem family: fluid. Reading chapter: validation-noh-cartesian. Published availability label: saved-output. Related fixed execution: Noh shocks: zero-pressure planar, cylindrical and spherical flow. Related fixed execution: Noh problem: an actual 2D Cartesian Euler calculation. Related execution scope (not a general validation claim): Noh problem: an actual 2D Cartesian Euler calculation: A small 2D Euler finite-volume calculation evolves density, both momenta and total energy over the full square. Three grids,32²/64²/128², measure Noh-reference errors, budgets and grid orientation effects. The picture shows the actual evolved 2D array.",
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
      "title": "Noh problem: cold converging flow and outward shock",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000100"
    },
    "coverage": "Resource metadata for problem noh. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000100.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000100-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Noh problem: cold converging flow and outward shock\". Problem family: fluid. Reading chapter: validation-noh-cartesian. Published availability label: saved-output. Related fixed execution: Noh shocks: zero-pressure planar, cylindrical and spherical flow. Related fixed execution: Noh problem: an actual 2D Cartesian Euler calculation. Related execution scope (not a general validation claim): Noh problem: an actual 2D Cartesian Euler calculation: A small 2D Euler finite-volume calculation evolves density, both momenta and total energy over the full square. Three grids,32²/64²/128², measure Noh-reference errors, budgets and grid orientation effects. The picture shows the actual evolved 2D array.",
        "keywords": [
          "problem",
          "noh",
          "Noh問題：冷たい収束流と外向き衝撃波",
          "Noh problem: cold converging flow and outward shock",
          "NMA-P-000100"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Noh problem: cold converging flow and outward shock",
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
  "id": "NMA-P-000100",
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
    "noh",
    "Noh問題：冷たい収束流と外向き衝撃波",
    "Noh problem: cold converging flow and outward shock",
    "NMA-P-000100"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Noh problem: cold converging flow and outward shock",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000100",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000105",
      "target_label": "Noh problem: an actual 2D Cartesian Euler calculation",
      "type": "references"
    },
    {
      "target": "NMA-C-000106",
      "target_label": "Noh shocks: zero-pressure planar, cylindrical and spherical flow",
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

# Noh problem: cold converging flow and outward shock

NaN metadata entry for the problem "Noh problem: cold converging flow and outward shock". Problem family: fluid. Reading chapter: validation-noh-cartesian. Published availability label: saved-output. Related fixed execution: Noh shocks: zero-pressure planar, cylindrical and spherical flow. Related fixed execution: Noh problem: an actual 2D Cartesian Euler calculation. Related execution scope (not a general validation claim): Noh problem: an actual 2D Cartesian Euler calculation: A small 2D Euler finite-volume calculation evolves density, both momenta and total energy over the full square. Three grids,32²/64²/128², measure Noh-reference errors, budgets and grid orientation effects. The picture shows the actual evolved 2D array.

## Identity and scope

- Card ID: NMA-P-000100
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/83
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Noh問題：冷たい収束流と外向き衝撃波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000105 — Noh problem: an actual 2D Cartesian Euler calculation
- NMA-C-000106 — Noh shocks: zero-pressure planar, cylindrical and spherical flow
