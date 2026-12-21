---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the release group \"Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem\". Compare short-time nonlinear Schnakenberg reaction–diffusion with the same initial field, grid, subsolvers and observation times. This lightweight addition checks temporal convergence and numerical-reference sensitivity while retaining existing spatial and long-time pattern records. Published edition: 2026-11-22. Fixed case identifiers: reaction-diffusion-splitting. Tests reported by the existing release record: 16."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/intro",
      "/atlas/records/0/edition",
      "/atlas/records/0/case_ids",
      "/atlas/records/0/passed_tests"
    ],
    "legacy_id": "splitting",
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
      "en": "Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem",
      "ja": "作用素分割：同じ反応拡散でLie–TrotterとStrangを比較"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for release-group splitting. See the original record for evidence and limitations."
    },
    "records": [
      {
        "case_ids": [
          "reaction-diffusion-splitting"
        ],
        "edition": "2026-11-22",
        "fields": [
          "biology"
        ],
        "id": "splitting",
        "independent_rerun_seconds": 0.38964129199666786,
        "intro": {
          "en": "Compare short-time nonlinear Schnakenberg reaction–diffusion with the same initial field, grid, subsolvers and observation times. This lightweight addition checks temporal convergence and numerical-reference sensitivity while retaining existing spatial and long-time pattern records.",
          "ja": "短い時間区間の非線形Schnakenberg反応拡散を、同じ初期場・格子・部分ソルバー・出力時刻で比較します。時間の収束と数値参照の感度を調べる軽量な追加例です。既存の空間収束・長時間パターンの記録は保持します。"
        },
        "passed_tests": 16,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/splitting/",
        "title": {
          "en": "Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem",
          "ja": "作用素分割：同じ反応拡散でLie–TrotterとStrangを比較"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/splitting/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/10",
        "record_sha256": "69057b7e87358dac6f2e758b9a41ad373a340150c477ec736a8c41cf8ef65075",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the release group \"Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem\". Compare short-time nonlinear Schnakenberg reaction–diffusion with the same initial field, grid, subsolvers and observation times. This lightweight addition checks temporal convergence and numerical-reference sensitivity while retaining existing spatial and long-time pattern records. Published edition: 2026-11-22. Fixed case identifiers: reaction-diffusion-splitting. Tests reported by the existing release record: 16.",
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
      "title": "Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-splitting"
    },
    "coverage": "Resource metadata for release-group splitting. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_release_group_splitting.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-splitting-metadata"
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
        "dataset_summary": "NaN metadata entry for the release group \"Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem\". Compare short-time nonlinear Schnakenberg reaction–diffusion with the same initial field, grid, subsolvers and observation times. This lightweight addition checks temporal convergence and numerical-reference sensitivity while retaining existing spatial and long-time pattern records. Published edition: 2026-11-22. Fixed case identifiers: reaction-diffusion-splitting. Tests reported by the existing release record: 16.",
        "keywords": [
          "release-group",
          "splitting",
          "作用素分割：同じ反応拡散でLie–TrotterとStrangを比較",
          "Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem",
          "nma-release-group-splitting"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem",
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
  "id": "nma-release-group-splitting",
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
    "splitting",
    "作用素分割：同じ反応拡散でLie–TrotterとStrangを比較",
    "Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem",
    "nma-release-group-splitting"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-splitting",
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

# Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem

NaN metadata entry for the release group "Operator splitting: Lie–Trotter and Strang on the same reaction–diffusion problem". Compare short-time nonlinear Schnakenberg reaction–diffusion with the same initial field, grid, subsolvers and observation times. This lightweight addition checks temporal convergence and numerical-reference sensitivity while retaining existing spatial and long-time pattern records. Published edition: 2026-11-22. Fixed case identifiers: reaction-diffusion-splitting. Tests reported by the existing release record: 16.

## Identity and scope

- Card ID: nma-release-group-splitting
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/10
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

作用素分割：同じ反応拡散でLie–TrotterとStrangを比較



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
