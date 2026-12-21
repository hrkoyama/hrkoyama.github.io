---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Runge interpolation: nodes, representation and rounding\". Problem family: approximation. Reading chapter: validation-approximation-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Runge interpolation: nodes, representation and rounding: Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000141#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000135",
      "kind": "problem",
      "legacy_ids": [
        "runge-barycentric-clenshaw"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000135/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "14ad62507b9af2d089ff817ecedefdbcd89faba1e2dbee1d4a6c0c994dbde517"
            }
          ],
          "label": {
            "en": "Runge interpolation: nodes, representation and rounding",
            "ja": "節点・表現・丸めを分けるRunge補間"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "runge-barycentric-clenshaw",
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
      "en": "Runge interpolation: nodes, representation and rounding",
      "ja": "節点・表現・丸めを分けるRunge補間"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem runge-barycentric-clenshaw. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-approximation-controls",
        "code_base": "/code/validated-examples/2026-11-25/approximation-controls/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-25/approximation-controls/results/result.json",
            "where": {
              "id": "runge-barycentric-clenshaw"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-25/approximation-controls/verification.json"
          }
        ],
        "group": "approximation",
        "id": "runge-barycentric-clenshaw",
        "name": {
          "en": "Runge interpolation: nodes, representation and rounding",
          "ja": "節点・表現・丸めを分けるRunge補間"
        },
        "reading_section": "runge-barycentric-clenshaw",
        "supplemental_examples": [
          {
            "id": "runge-barycentric-clenshaw",
            "name": {
              "en": "Runge interpolation: nodes, representation and rounding",
              "ja": "節点・表現・丸めを分けるRunge補間"
            },
            "url": "/numerical-methods-atlas/validation/runge-barycentric-clenshaw/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-25/approximation-controls/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000141"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/152",
        "record_sha256": "3a4dc017424419345b7cb55264df08bea5c438953bb80cb03d71ede8d8074f40",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Runge interpolation: nodes, representation and rounding\". Problem family: approximation. Reading chapter: validation-approximation-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Runge interpolation: nodes, representation and rounding: Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation.",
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
      "title": "Runge interpolation: nodes, representation and rounding",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000135"
    },
    "coverage": "Resource metadata for problem runge-barycentric-clenshaw. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000135.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000135-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Runge interpolation: nodes, representation and rounding\". Problem family: approximation. Reading chapter: validation-approximation-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Runge interpolation: nodes, representation and rounding: Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation.",
        "keywords": [
          "problem",
          "runge-barycentric-clenshaw",
          "節点・表現・丸めを分けるRunge補間",
          "Runge interpolation: nodes, representation and rounding",
          "NMA-P-000135"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Runge interpolation: nodes, representation and rounding",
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
  "id": "NMA-P-000135",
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
    "runge-barycentric-clenshaw",
    "節点・表現・丸めを分けるRunge補間",
    "Runge interpolation: nodes, representation and rounding",
    "NMA-P-000135"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Runge interpolation: nodes, representation and rounding",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000135",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000141",
      "target_label": "Runge interpolation: nodes, representation and rounding",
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

# Runge interpolation: nodes, representation and rounding

NaN metadata entry for the problem "Runge interpolation: nodes, representation and rounding". Problem family: approximation. Reading chapter: validation-approximation-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Runge interpolation: nodes, representation and rounding: Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation.

## Identity and scope

- Card ID: NMA-P-000135
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/152
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

節点・表現・丸めを分けるRunge補間



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000141 — Runge interpolation: nodes, representation and rounding
