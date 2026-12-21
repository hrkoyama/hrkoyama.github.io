---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Evaluate stable transformed products with a finite full-endpoint trapezoidal sum. Distinguish continuous finite-window tails from finite-sum errors. No bound on an omitted infinite-grid sum is claimed.",
      "ja": "安定な変換積を有限の全端点重み台形和で評価します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "tanh-sinh",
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
      "en": "Tanh–sinh double-exponential quadrature",
      "ja": "tanh–sinh二重指数求積"
    },
    "original_metadata_description": {
      "en": "Evaluate stable transformed products with a finite full-endpoint trapezoidal sum.",
      "ja": "安定な変換積を有限の全端点重み台形和で評価します。"
    },
    "records": [
      {
        "aliases": [
          "tanh–sinh二重指数求積",
          "Tanh–sinh double-exponential quadrature"
        ],
        "assumptions": [
          "Only the release-specific fixed inputs are qualified."
        ],
        "assumptions_ja": [
          "配布版で固定した入力だけを検証します。"
        ],
        "boundary_conditions": "The fixed integration domain or interpolation endpoints are stated in each case.",
        "boundary_conditions_ja": "固定の積分領域・補間端点を各例に明示します。",
        "code_mapping_scope": "Evaluate stable transformed products with a finite full-endpoint trapezoidal sum.",
        "code_mapping_scope_ja": "安定な変換積を有限の全端点重み台形和で評価します。",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "gk15-double-exponential"
          ],
          "edition": "2026-11-25",
          "group": "quadrature-controls"
        },
        "depth_scope": {
          "en": "Evaluate stable transformed products with a finite full-endpoint trapezoidal sum.",
          "ja": "安定な変換積を有限の全端点重み台形和で評価します。"
        },
        "group": {
          "en": "Approximation & quadrature",
          "id": "approximation",
          "ja": "近似・変換・数値積分"
        },
        "id": "tanh-sinh",
        "limitations": {
          "en": "Distinguish continuous finite-window tails from finite-sum errors. No bound on an omitted infinite-grid sum is claimed.",
          "ja": "有限窓の連続tailと離散和の誤差を区別します。無限格子の省略和を保証したとは表示しません。"
        },
        "metadata_review": {
          "level": "Release-specific fixed inputs, independent references and original source read scope; canonical source and independently extracted ZIP evidence are required before registration.",
          "on": "2026-11-25",
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "name": {
          "en": "Tanh–sinh double-exponential quadrature",
          "ja": "tanh–sinh二重指数求積"
        },
        "next_deliverable": {
          "en": "Preserve this fixed scope; qualify extensions with separate inputs, references and criteria.",
          "ja": "既存の固定範囲を保ち、拡張は別の入力・参照・基準で確認する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#tanh-sinh",
          "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#tanh-sinh"
        },
        "references": [
          {
            "label": "Double Exponential Formulas for Numerical Integration",
            "scope": "Selected extracted pp722/724/730 equations; rendered equation screenshots failed. No whole-paper proof/optimality audit.",
            "url": "https://ems.press/doi/pdf/10.2977/prims/1195192451",
            "verification": {
              "checked_on": "2026-11-25",
              "level": "selected-primary-body-text"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Evaluate stable transformed products with a finite full-endpoint trapezoidal sum.",
          "ja": "安定な変換積を有限の全端点重み台形和で評価します。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided.",
                "ja": "半無限exp-sinh/全実線sinh-sinhは未実装。無限台形SUMの省略項のboundは提供しません。"
              }
            ],
            "release": {
              "case_ids": [
                "gk15-double-exponential"
              ],
              "edition": "2026-11-25",
              "group": "quadrature-controls"
            },
            "scope": {
              "en": "Fixed educational executions: G7/K15 and finite-interval tanh-sinh.",
              "ja": "固定した教育用実行例：G7/K15と有限区間tanh-sinh。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless mathematical examples.",
        "units_ja": "無次元の数学的な例です。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/164",
        "record_sha256": "91fc2aa2bf8130b9855e36a91f6de846cf390161f0f0ac87ac32bb775914f81f",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#tanh-sinh",
      "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#tanh-sinh"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Evaluate stable transformed products with a finite full-endpoint trapezoidal sum. Distinguish continuous finite-window tails from finite-sum errors. No bound on an omitted infinite-grid sum is claimed.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Tanh–sinh double-exponential quadrature",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-tanh-sinh"
    },
    "coverage": "Resource metadata for method tanh-sinh. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_tanh_sinh.md",
        "id": {
          "type": "local",
          "value": "nma-method-tanh-sinh-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Evaluate stable transformed products with a finite full-endpoint trapezoidal sum. Distinguish continuous finite-window tails from finite-sum errors. No bound on an omitted infinite-grid sum is claimed.",
        "keywords": [
          "method",
          "tanh-sinh",
          "tanh–sinh二重指数求積",
          "Tanh–sinh double-exponential quadrature",
          "nma-method-tanh-sinh"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Tanh–sinh double-exponential quadrature",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-tanh-sinh",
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
    "method",
    "tanh-sinh",
    "tanh–sinh二重指数求積",
    "Tanh–sinh double-exponential quadrature",
    "nma-method-tanh-sinh"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Tanh–sinh double-exponential quadrature",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-tanh-sinh",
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

# Tanh–sinh double-exponential quadrature

Metadata record describing an atlas method resource. Evaluate stable transformed products with a finite full-endpoint trapezoidal sum. Distinguish continuous finite-window tails from finite-sum errors. No bound on an omitted infinite-grid sum is claimed.

## Identity and scope

- Card ID: nma-method-tanh-sinh
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/164
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

tanh–sinh二重指数求積

安定な変換積を有限の全端点重み台形和で評価します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
