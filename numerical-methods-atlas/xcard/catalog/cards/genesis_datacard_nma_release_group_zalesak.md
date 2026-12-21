---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the release group \"Zalesak-type 2D rotation: conservation, bounds and shape error\". A two-dimensional scalar conservation law transports a slotted disk in a prescribed rigid-rotation velocity. Compare donor-cell upwinding and minmod MUSCL with the same SSPRK(3,3), checking full-turn mass, bounds, shape error and dependence on grid placement and initial angle. The base refinements use64²,128² and256² cells, with separate placement and initial-angle diagnostics at64². Published edition: 2026-11-23. Fixed case identifiers: zalesak-rotation."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/intro",
      "/atlas/records/0/edition",
      "/atlas/records/0/case_ids"
    ],
    "legacy_id": "zalesak",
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
      "en": "Zalesak-type 2D rotation: conservation, bounds and shape error",
      "ja": "Zalesak型2D回転輸送：保存・有界性・形状誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for release-group zalesak. See the original record for evidence and limitations."
    },
    "records": [
      {
        "case_ids": [
          "zalesak-rotation"
        ],
        "edition": "2026-11-23",
        "fields": [
          "fluid"
        ],
        "id": "zalesak",
        "independent_rerun_seconds": 18.980824750000465,
        "intro": {
          "en": "A two-dimensional scalar conservation law transports a slotted disk in a prescribed rigid-rotation velocity. Compare donor-cell upwinding and minmod MUSCL with the same SSPRK(3,3), checking full-turn mass, bounds, shape error and dependence on grid placement and initial angle. The base refinements use64²,128² and256² cells, with separate placement and initial-angle diagnostics at64².",
          "ja": "切り欠き付き円盤を、与えた剛体回転速度で運ぶ2次元スカラー保存則です。一次風上とminmod付きMUSCLを同じSSPRK(3,3)で比較し、一回転後の保存量・範囲・形状誤差と格子位置・初期角度の依存を確認します。 基準系列は64²・128²・256²セルで、64²の位置ずらし・初期角度診断を別に設けます。"
        },
        "passed_tests": 26,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/zalesak/",
        "title": {
          "en": "Zalesak-type 2D rotation: conservation, bounds and shape error",
          "ja": "Zalesak型2D回転輸送：保存・有界性・形状誤差"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/zalesak/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/19",
        "record_sha256": "6d1b976d36ba81a8af7e73180a41102d6784a0e20ce3ac6761e4b2a5bf131373",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the release group \"Zalesak-type 2D rotation: conservation, bounds and shape error\". A two-dimensional scalar conservation law transports a slotted disk in a prescribed rigid-rotation velocity. Compare donor-cell upwinding and minmod MUSCL with the same SSPRK(3,3), checking full-turn mass, bounds, shape error and dependence on grid placement and initial angle. The base refinements use64²,128² and256² cells, with separate placement and initial-angle diagnostics at64². Published edition: 2026-11-23. Fixed case identifiers: zalesak-rotation.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Zalesak-type 2D rotation: conservation, bounds and shape error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-zalesak"
    },
    "coverage": "Resource metadata for release-group zalesak. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_release_group_zalesak.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-zalesak-metadata"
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
        "dataset_summary": "NaN metadata entry for the release group \"Zalesak-type 2D rotation: conservation, bounds and shape error\". A two-dimensional scalar conservation law transports a slotted disk in a prescribed rigid-rotation velocity. Compare donor-cell upwinding and minmod MUSCL with the same SSPRK(3,3), checking full-turn mass, bounds, shape error and dependence on grid placement and initial angle. The base refinements use64²,128² and256² cells, with separate placement and initial-angle diagnostics at64². Published edition: 2026-11-23. Fixed case identifiers: zalesak-rotation.",
        "keywords": [
          "release-group",
          "zalesak",
          "Zalesak型2D回転輸送：保存・有界性・形状誤差",
          "Zalesak-type 2D rotation: conservation, bounds and shape error",
          "nma-release-group-zalesak"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Zalesak-type 2D rotation: conservation, bounds and shape error",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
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
  "id": "nma-release-group-zalesak",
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
    "release-group",
    "zalesak",
    "Zalesak型2D回転輸送：保存・有界性・形状誤差",
    "Zalesak-type 2D rotation: conservation, bounds and shape error",
    "nma-release-group-zalesak"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Zalesak-type 2D rotation: conservation, bounds and shape error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-zalesak",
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

# Zalesak-type 2D rotation: conservation, bounds and shape error

NaN metadata entry for the release group "Zalesak-type 2D rotation: conservation, bounds and shape error". A two-dimensional scalar conservation law transports a slotted disk in a prescribed rigid-rotation velocity. Compare donor-cell upwinding and minmod MUSCL with the same SSPRK(3,3), checking full-turn mass, bounds, shape error and dependence on grid placement and initial angle. The base refinements use64²,128² and256² cells, with separate placement and initial-angle diagnostics at64². Published edition: 2026-11-23. Fixed case identifiers: zalesak-rotation.

## Identity and scope

- Card ID: nma-release-group-zalesak
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/19
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

Zalesak型2D回転輸送：保存・有界性・形状誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
