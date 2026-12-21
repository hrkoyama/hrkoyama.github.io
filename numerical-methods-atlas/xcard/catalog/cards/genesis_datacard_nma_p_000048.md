---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Itô SDE: strong convergence with coupled Brownian paths\". Problem family: probability. Reading chapter: sde. Published availability label: saved-output. Related fixed execution: GBM weak bias and Monte Carlo error. Related fixed execution: Milstein and EM on identical Brownian paths. Related execution scope (not a general validation claim): Milstein and EM on identical Brownian paths: Compare compensated Milstein and EM endpoint L2RMS against exact endpoints and finite-moment identities."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000057#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000048",
      "kind": "problem",
      "legacy_ids": [
        "gbm-sde"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000048/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "b3b713799274e3518c7465c4a45631f3aa8e5c26ca90614444e130749142358d"
            }
          ],
          "label": {
            "en": "Itô SDE: strong convergence with coupled Brownian paths",
            "ja": "Itô SDE：共有Brown運動による強収束"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "gbm-sde",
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
      "en": "Itô SDE: strong convergence with coupled Brownian paths",
      "ja": "Itô SDE：共有Brown運動による強収束"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem gbm-sde. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "sde",
        "code_base": "/code/model-benchmarks/2026-11-22/",
        "commands": [
          "python -m pytest -q test_models.py",
          "python run.py --input inputs/gbm-sde.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/metrics",
            "path": "code/model-benchmarks/2026-11-22/results/gbm-sde/result.json"
          },
          {
            "path": "code/model-benchmarks/2026-11-22/test_models.py",
            "python_symbol": "test_fixed_case"
          }
        ],
        "group": "probability",
        "id": "gbm-sde",
        "name": {
          "en": "Itô SDE: strong convergence with coupled Brownian paths",
          "ja": "Itô SDE：共有Brown運動による強収束"
        },
        "reading_section": "publication-scope",
        "supplemental_examples": [
          {
            "id": "gbm-weak-moments",
            "name": {
              "en": "GBM weak bias and Monte Carlo error",
              "ja": "GBMのweak誤差とMonte Carlo標準誤差"
            },
            "url": "/numerical-methods-atlas/validation/gbm-weak-moments/"
          },
          {
            "id": "gbm-milstein-strong",
            "name": {
              "en": "Milstein and EM on identical Brownian paths",
              "ja": "同じBrownian経路のMilstein・EM strong比較"
            },
            "url": "/numerical-methods-atlas/validation/gbm-milstein-strong/"
          }
        ],
        "verification": "/code/model-benchmarks/2026-11-22/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000057",
      "NMA-C-000059"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/63",
        "record_sha256": "a477ef1ee61c140d2e7466d3e2d4a826eac1d42715efab15421f896fbd084893",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Itô SDE: strong convergence with coupled Brownian paths\". Problem family: probability. Reading chapter: sde. Published availability label: saved-output. Related fixed execution: GBM weak bias and Monte Carlo error. Related fixed execution: Milstein and EM on identical Brownian paths. Related execution scope (not a general validation claim): Milstein and EM on identical Brownian paths: Compare compensated Milstein and EM endpoint L2RMS against exact endpoints and finite-moment identities.",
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
      "title": "Itô SDE: strong convergence with coupled Brownian paths",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000048"
    },
    "coverage": "Resource metadata for problem gbm-sde. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000048.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000048-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Itô SDE: strong convergence with coupled Brownian paths\". Problem family: probability. Reading chapter: sde. Published availability label: saved-output. Related fixed execution: GBM weak bias and Monte Carlo error. Related fixed execution: Milstein and EM on identical Brownian paths. Related execution scope (not a general validation claim): Milstein and EM on identical Brownian paths: Compare compensated Milstein and EM endpoint L2RMS against exact endpoints and finite-moment identities.",
        "keywords": [
          "problem",
          "gbm-sde",
          "Itô SDE：共有Brown運動による強収束",
          "Itô SDE: strong convergence with coupled Brownian paths",
          "NMA-P-000048"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Itô SDE: strong convergence with coupled Brownian paths",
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
  "id": "NMA-P-000048",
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
    "gbm-sde",
    "Itô SDE：共有Brown運動による強収束",
    "Itô SDE: strong convergence with coupled Brownian paths",
    "NMA-P-000048"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Itô SDE: strong convergence with coupled Brownian paths",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000048",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000057",
      "target_label": "Milstein and EM on identical Brownian paths",
      "type": "references"
    },
    {
      "target": "NMA-C-000059",
      "target_label": "GBM weak bias and Monte Carlo error",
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

# Itô SDE: strong convergence with coupled Brownian paths

NaN metadata entry for the problem "Itô SDE: strong convergence with coupled Brownian paths". Problem family: probability. Reading chapter: sde. Published availability label: saved-output. Related fixed execution: GBM weak bias and Monte Carlo error. Related fixed execution: Milstein and EM on identical Brownian paths. Related execution scope (not a general validation claim): Milstein and EM on identical Brownian paths: Compare compensated Milstein and EM endpoint L2RMS against exact endpoints and finite-moment identities.

## Identity and scope

- Card ID: NMA-P-000048
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/63
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Itô SDE：共有Brown運動による強収束



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000057 — Milstein and EM on identical Brownian paths
- NMA-C-000059 — GBM weak bias and Monte Carlo error
