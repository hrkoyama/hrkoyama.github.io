---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Tensor and Smolyak controls in two to four dimensions\". Problem family: approximation. Reading chapter: validation-quadrature-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Tensor and Smolyak controls in two to four dimensions: Forty-two fixed cubatures compare a smooth product and an interaction product."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000170#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000160",
      "kind": "problem",
      "legacy_ids": [
        "tensor-smolyak-dimensions"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000160/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "43a8ab0bcee3efe1dc8e57b11b74e3defa1e3692fcda2fce0df59d7981f1f53b"
            }
          ],
          "label": {
            "en": "Tensor and Smolyak controls in two to four dimensions",
            "ja": "2〜4次元テンソル・Smolyak対照"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "tensor-smolyak-dimensions",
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
      "en": "Tensor and Smolyak controls in two to four dimensions",
      "ja": "2〜4次元テンソル・Smolyak対照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem tensor-smolyak-dimensions. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-quadrature-controls",
        "code_base": "/code/validated-examples/2026-11-25/quadrature-controls/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-25/quadrature-controls/results/result.json",
            "where": {
              "id": "tensor-smolyak-dimensions"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-25/quadrature-controls/verification.json"
          }
        ],
        "group": "approximation",
        "id": "tensor-smolyak-dimensions",
        "name": {
          "en": "Tensor and Smolyak controls in two to four dimensions",
          "ja": "2〜4次元テンソル・Smolyak対照"
        },
        "reading_section": "tensor-smolyak-dimensions",
        "supplemental_examples": [
          {
            "id": "tensor-smolyak-dimensions",
            "name": {
              "en": "Tensor and Smolyak controls in two to four dimensions",
              "ja": "2〜4次元テンソル・Smolyak対照"
            },
            "url": "/numerical-methods-atlas/validation/tensor-smolyak-dimensions/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-25/quadrature-controls/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000170"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/151",
        "record_sha256": "1dbfaabf1c312c573ea2c70d7b2affbf2dcdcb0f6f833538436d7482cb5f29ac",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Tensor and Smolyak controls in two to four dimensions\". Problem family: approximation. Reading chapter: validation-quadrature-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Tensor and Smolyak controls in two to four dimensions: Forty-two fixed cubatures compare a smooth product and an interaction product.",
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
      "title": "Tensor and Smolyak controls in two to four dimensions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000160"
    },
    "coverage": "Resource metadata for problem tensor-smolyak-dimensions. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000160.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000160-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Tensor and Smolyak controls in two to four dimensions\". Problem family: approximation. Reading chapter: validation-quadrature-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Tensor and Smolyak controls in two to four dimensions: Forty-two fixed cubatures compare a smooth product and an interaction product.",
        "keywords": [
          "problem",
          "tensor-smolyak-dimensions",
          "2〜4次元テンソル・Smolyak対照",
          "Tensor and Smolyak controls in two to four dimensions",
          "NMA-P-000160"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Tensor and Smolyak controls in two to four dimensions",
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
  "id": "NMA-P-000160",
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
    "tensor-smolyak-dimensions",
    "2〜4次元テンソル・Smolyak対照",
    "Tensor and Smolyak controls in two to four dimensions",
    "NMA-P-000160"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Tensor and Smolyak controls in two to four dimensions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000160",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000170",
      "target_label": "Tensor and Smolyak controls in two to four dimensions",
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

# Tensor and Smolyak controls in two to four dimensions

NaN metadata entry for the problem "Tensor and Smolyak controls in two to four dimensions". Problem family: approximation. Reading chapter: validation-quadrature-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Tensor and Smolyak controls in two to four dimensions: Forty-two fixed cubatures compare a smooth product and an interaction product.

## Identity and scope

- Card ID: NMA-P-000160
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/151
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

2〜4次元テンソル・Smolyak対照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000170 — Tensor and Smolyak controls in two to four dimensions
