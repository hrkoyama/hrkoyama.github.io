---
{
  "atlas": {
    "description": {
      "en": "Source-preserving metadata for problem turing-schnakenberg. See the original record for evidence and limitations."
    },
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000166",
      "kind": "problem",
      "legacy_ids": [
        "turing-schnakenberg"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000166/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "a33ddd3d758a3a70ad28db5078b136c66eb79acef3b50dd06a05e5c56d352a0c"
            }
          ],
          "label": {
            "en": "Turing instability: linear growth and small-amplitude patterns",
            "ja": "Turing不安定性：線形成長率と小振幅パターン"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "turing-schnakenberg",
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
      "en": "Turing instability: linear growth and small-amplitude patterns",
      "ja": "Turing不安定性：線形成長率と小振幅パターン"
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-models",
        "code_base": "/code/validated-examples/2026-11-22/models/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/models/results/result.json",
            "where": {
              "id": "turing-schnakenberg"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/models/verification.json"
          }
        ],
        "group": "biology",
        "id": "turing-schnakenberg",
        "name": {
          "en": "Turing instability: linear growth and small-amplitude patterns",
          "ja": "Turing不安定性：線形成長率と小振幅パターン"
        },
        "reading_section": "turing-schnakenberg",
        "supplemental_examples": [
          {
            "id": "turing-schnakenberg",
            "name": {
              "en": "Turing instability: linear growth and small-amplitude patterns",
              "ja": "Turing不安定性：線形成長率と小振幅パターン"
            },
            "url": "/numerical-methods-atlas/validation/turing-schnakenberg/"
          },
          {
            "id": "schnakenberg-nonlinear",
            "name": {
              "en": "Finite-amplitude Schnakenberg transient: nonlinearity and independent reference",
              "ja": "Schnakenberg有限振幅過渡：非線形性と独立参照"
            },
            "url": "/numerical-methods-atlas/validation/schnakenberg-nonlinear/"
          },
          {
            "id": "schnakenberg-pattern",
            "name": {
              "en": "Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence",
              "ja": "Schnakenberg飽和パターン：近定常性と格子・時間収束"
            },
            "url": "/numerical-methods-atlas/validation/schnakenberg-pattern/"
          },
          {
            "id": "reaction-diffusion-splitting",
            "name": {
              "en": "Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input",
              "ja": "同じ非線形反応拡散でLie–TrotterとStrangを比較する"
            },
            "url": "/numerical-methods-atlas/validation/reaction-diffusion-splitting/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/models/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000133",
      "NMA-C-000145",
      "NMA-C-000146",
      "NMA-C-000173"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/73",
        "record_sha256": "c19a5c309a8f2ee379751945d6ecd5d0e447c14690da42c1ceb94f31b9852aea",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas problem resource. Source-preserving metadata for problem turing-schnakenberg. See the original record for evidence and limitations.",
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
        "filename": "genesis_datacard_nma_p_000166.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000166-metadata"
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
        "dataset_summary": "Metadata record for problem turing-schnakenberg. Original scientific scope and rights are retained.",
        "keywords": [
          "problem",
          "turing-schnakenberg",
          "Turing不安定性：線形成長率と小振幅パターン",
          "Turing instability: linear growth and small-amplitude patterns"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Turing instability: linear growth and small-amplitude patterns",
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
    "supports_accessibility": "Yes",
    "supports_ai_usability": "No",
    "supports_discoverability": "Yes",
    "supports_governed_use": "No",
    "supports_interoperability": "No",
    "supports_reusability": "No"
  },
  "id": "NMA-P-000166",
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
    "turing-schnakenberg",
    "Turing不安定性：線形成長率と小振幅パターン",
    "Turing instability: linear growth and small-amplitude patterns"
  ],
  "last_updated": "2026-12-21",
  "name": "Turing instability: linear growth and small-amplitude patterns",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000166",
  "relationships": [
    {
      "target": "NMA-C-000133",
      "target_label": "Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input",
      "type": "references"
    },
    {
      "target": "NMA-C-000145",
      "target_label": "Finite-amplitude Schnakenberg transient: nonlinearity and independent reference",
      "type": "references"
    },
    {
      "target": "NMA-C-000146",
      "target_label": "Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence",
      "type": "references"
    },
    {
      "target": "NMA-C-000173",
      "target_label": "Turing instability: linear growth and small-amplitude patterns",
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

# Turing instability: linear growth and small-amplitude patterns

Metadata record describing an atlas problem resource. Source-preserving metadata for problem turing-schnakenberg. See the original record for evidence and limitations.

## Identity and scope

- Card ID: NMA-P-000166
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/73
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Turing不安定性：線形成長率と小振幅パターン



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000133 — Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input
- NMA-C-000145 — Finite-amplitude Schnakenberg transient: nonlinearity and independent reference
- NMA-C-000146 — Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence
- NMA-C-000173 — Turing instability: linear growth and small-amplitude patterns
