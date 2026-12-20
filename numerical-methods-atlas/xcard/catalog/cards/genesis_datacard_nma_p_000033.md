---
{
  "atlas": {
    "description": {
      "en": "Source-preserving metadata for problem double-rarefaction. See the original record for evidence and limitations."
    },
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000033",
      "kind": "problem",
      "legacy_ids": [
        "double-rarefaction"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000033/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "a03207f54be3ef4607ac09c44fc6d1da272cbbb73de3959d0292e8b470c26304"
            }
          ],
          "label": {
            "en": "Euler double rarefaction",
            "ja": "Euler二重膨張波"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "double-rarefaction",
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
      "en": "Euler double rarefaction",
      "ja": "Euler二重膨張波"
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "benchmarks",
        "evidence": [
          {
            "path": "code/numerical-methods-atlas/2026-11-21/tests/test_numerics.py",
            "python_symbol": "test_benchmark_default_horizon_smoke"
          },
          {
            "json_pointer": "/cases/double-rarefaction",
            "path": "numerical-methods-atlas/gallery/calculations.json"
          }
        ],
        "group": "fluid",
        "id": "double-rarefaction",
        "name": {
          "en": "Euler double rarefaction",
          "ja": "Euler二重膨張波"
        },
        "supplemental_examples": [
          {
            "id": "euler-double-rarefaction-positivity",
            "name": {
              "en": "Euler double rarefaction: positivity at every stage",
              "ja": "Euler二重膨張波：段階ごとの正値性"
            },
            "url": "/numerical-methods-atlas/validation/euler-double-rarefaction-positivity/"
          }
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000044"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/14",
        "record_sha256": "cbc16d0f809f508e1c2ef9ee349aa750b83d868b63e3be5f729577f3ca2cd7ec",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas problem resource. Source-preserving metadata for problem double-rarefaction. See the original record for evidence and limitations.",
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
        "filename": "genesis_datacard_nma_p_000033.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000033-metadata"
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
        "dataset_summary": "Metadata record for problem double-rarefaction. Original scientific scope and rights are retained.",
        "keywords": [
          "problem",
          "double-rarefaction",
          "Euler二重膨張波",
          "Euler double rarefaction"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Euler double rarefaction",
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
  "id": "NMA-P-000033",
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
    "double-rarefaction",
    "Euler二重膨張波",
    "Euler double rarefaction"
  ],
  "last_updated": "2026-12-21",
  "name": "Euler double rarefaction",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000033",
  "relationships": [
    {
      "target": "NMA-C-000044",
      "target_label": "Euler double rarefaction: positivity at every stage",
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

# Euler double rarefaction

Metadata record describing an atlas problem resource. Source-preserving metadata for problem double-rarefaction. See the original record for evidence and limitations.

## Identity and scope

- Card ID: NMA-P-000033
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/14
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Euler二重膨張波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000044 — Euler double rarefaction: positivity at every stage
