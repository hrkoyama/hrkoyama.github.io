---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"One-dimensional Bratu boundary-value problem\". Problem family: elliptic. Reading chapter: sparse-nonlinear. Published availability label: saved-output."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000010",
      "kind": "problem",
      "legacy_ids": [
        "bratu"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000010/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "a5296c8082a3991938df3007e75411c047f0712999b0fb7f18da60bd7809ec8f"
            }
          ],
          "label": {
            "en": "One-dimensional Bratu boundary-value problem",
            "ja": "1次元Bratu非線形境界値問題"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "bratu",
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
      "en": "One-dimensional Bratu boundary-value problem",
      "ja": "1次元Bratu非線形境界値問題"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem bratu. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "sparse-nonlinear",
        "evidence": [
          {
            "path": "code/numerical-methods-atlas/2026-11-21/tests/test_sparse_fem.py",
            "python_symbol": "test_bratu_newton_krylov_refines_to_continuous_reference"
          },
          {
            "json_pointer": "/cases/bratu",
            "path": "numerical-methods-atlas/gallery/calculations.json"
          },
          {
            "json_pointer": "/grid_runs",
            "path": "code/bratu-sensitivity/2026-11-22/docs/figures/bratu-sensitivity.json"
          },
          {
            "json_pointer": "/grid_runs",
            "path": "code/bratu-inverse/2026-11-22/docs/figures/bratu-inverse.json"
          },
          {
            "json_pointer": "/grid_runs",
            "path": "code/bratu-multinverse/2026-11-22/docs/figures/bratu-multinverse.json"
          }
        ],
        "group": "elliptic",
        "id": "bratu",
        "name": {
          "en": "One-dimensional Bratu boundary-value problem",
          "ja": "1次元Bratu非線形境界値問題"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/42",
        "record_sha256": "98591dd3c6098d3dd9a523b065b0dab7e95d4e60e7d3510e6a22334f5367fb70",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"One-dimensional Bratu boundary-value problem\". Problem family: elliptic. Reading chapter: sparse-nonlinear. Published availability label: saved-output.",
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
      "title": "One-dimensional Bratu boundary-value problem",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000010"
    },
    "coverage": "Resource metadata for problem bratu. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000010.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000010-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"One-dimensional Bratu boundary-value problem\". Problem family: elliptic. Reading chapter: sparse-nonlinear. Published availability label: saved-output.",
        "keywords": [
          "problem",
          "bratu",
          "1次元Bratu非線形境界値問題",
          "One-dimensional Bratu boundary-value problem",
          "NMA-P-000010"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "One-dimensional Bratu boundary-value problem",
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
  "id": "NMA-P-000010",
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
    "bratu",
    "1次元Bratu非線形境界値問題",
    "One-dimensional Bratu boundary-value problem",
    "NMA-P-000010"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "One-dimensional Bratu boundary-value problem",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000010",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [],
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

# One-dimensional Bratu boundary-value problem

NaN metadata entry for the problem "One-dimensional Bratu boundary-value problem". Problem family: elliptic. Reading chapter: sparse-nonlinear. Published availability label: saved-output.

## Identity and scope

- Card ID: NMA-P-000010
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/42
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

1次元Bratu非線形境界値問題



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
