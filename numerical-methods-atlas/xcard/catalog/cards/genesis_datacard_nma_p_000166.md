---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Turing instability: linear growth and small-amplitude patterns\". Problem family: biology. Reading chapter: validation-models. Published availability label: saved-output. Related fixed execution: Finite-amplitude Schnakenberg transient: nonlinearity and independent reference. Related fixed execution: Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence. Related fixed execution: Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input. Related execution scope (not a general validation claim): Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input: Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "/atlas/records/0/supplemental_examples/2/name",
      "/atlas/records/0/supplemental_examples/3/name",
      "card:NMA-C-000133#/atlas/original_metadata_description/en"
    ],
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
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem turing-schnakenberg. See the original record for evidence and limitations."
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
  "description": "NaN metadata entry for the problem \"Turing instability: linear growth and small-amplitude patterns\". Problem family: biology. Reading chapter: validation-models. Published availability label: saved-output. Related fixed execution: Finite-amplitude Schnakenberg transient: nonlinearity and independent reference. Related fixed execution: Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence. Related fixed execution: Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input. Related execution scope (not a general validation claim): Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input: Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison.",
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
      "title": "Turing instability: linear growth and small-amplitude patterns",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000166"
    },
    "coverage": "Resource metadata for problem turing-schnakenberg. Original Japanese/English records and scientific evidence scope are retained.",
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
        "dataset_summary": "NaN metadata entry for the problem \"Turing instability: linear growth and small-amplitude patterns\". Problem family: biology. Reading chapter: validation-models. Published availability label: saved-output. Related fixed execution: Finite-amplitude Schnakenberg transient: nonlinearity and independent reference. Related fixed execution: Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence. Related fixed execution: Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input. Related execution scope (not a general validation claim): Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input: Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison.",
        "keywords": [
          "problem",
          "turing-schnakenberg",
          "Turing不安定性：線形成長率と小振幅パターン",
          "Turing instability: linear growth and small-amplitude patterns",
          "NMA-P-000166"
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
    "Turing instability: linear growth and small-amplitude patterns",
    "NMA-P-000166"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Turing instability: linear growth and small-amplitude patterns",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000166",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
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

NaN metadata entry for the problem "Turing instability: linear growth and small-amplitude patterns". Problem family: biology. Reading chapter: validation-models. Published availability label: saved-output. Related fixed execution: Finite-amplitude Schnakenberg transient: nonlinearity and independent reference. Related fixed execution: Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence. Related fixed execution: Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input. Related execution scope (not a general validation claim): Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input: Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison.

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
