---
{
  "atlas": {
    "description": {
      "en": "Source-preserving metadata for problem opposing-beams2d. See the original record for evidence and limitations."
    },
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000106",
      "kind": "problem",
      "legacy_ids": [
        "opposing-beams2d"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000106/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "a240c64dc9bb3e9ae0b44152398cdbdcfc27b651833364618085806eda976bfd"
            }
          ],
          "label": {
            "en": "Opposing beams and information loss in the M1 closure",
            "ja": "2D反向beamとM1閉包の情報損失"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "opposing-beams2d",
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
      "en": "Opposing beams and information loss in the M1 closure",
      "ja": "2D反向beamとM1閉包の情報損失"
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-radiation-geometry",
        "code_base": "/code/validated-examples/2026-11-24/radiation-geometry/",
        "commands": [
          "python -W error -m pytest -q -p no:cacheprovider",
          "python -W error run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-24/radiation-geometry/results/result.json",
            "where": {
              "id": "opposing-beams2d"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-24/radiation-geometry/results/opposing-beams2d-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-24/radiation-geometry/verification.json"
          }
        ],
        "group": "transport",
        "id": "opposing-beams2d",
        "name": {
          "en": "Opposing beams and information loss in the M1 closure",
          "ja": "2D反向beamとM1閉包の情報損失"
        },
        "reading_section": "opposing-beams2d",
        "supplemental_examples": [
          {
            "id": "opposing-beams2d",
            "name": {
              "en": "Opposing beams and information loss in the M1 closure",
              "ja": "2D反向beamとM1閉包の情報損失"
            },
            "url": "/numerical-methods-atlas/validation/opposing-beams2d/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-24/radiation-geometry/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000108"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/119",
        "record_sha256": "59583827ad6dc0e29642e3e4b06af30dbbebbc574f1d041c12a70a8cdfd933eb",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas problem resource. Source-preserving metadata for problem opposing-beams2d. See the original record for evidence and limitations.",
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
        "filename": "genesis_datacard_nma_p_000106.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000106-metadata"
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
        "dataset_summary": "Metadata record for problem opposing-beams2d. Original scientific scope and rights are retained.",
        "keywords": [
          "problem",
          "opposing-beams2d",
          "2D反向beamとM1閉包の情報損失",
          "Opposing beams and information loss in the M1 closure"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Opposing beams and information loss in the M1 closure",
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
  "id": "NMA-P-000106",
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
    "opposing-beams2d",
    "2D反向beamとM1閉包の情報損失",
    "Opposing beams and information loss in the M1 closure"
  ],
  "last_updated": "2026-12-21",
  "name": "Opposing beams and information loss in the M1 closure",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000106",
  "relationships": [
    {
      "target": "NMA-C-000108",
      "target_label": "Opposing beams and information loss in the M1 closure",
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

# Opposing beams and information loss in the M1 closure

Metadata record describing an atlas problem resource. Source-preserving metadata for problem opposing-beams2d. See the original record for evidence and limitations.

## Identity and scope

- Card ID: NMA-P-000106
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/119
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

2D反向beamとM1閉包の情報損失



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000108 — Opposing beams and information loss in the M1 closure
