---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Stochastically redraw a component of a nearby pair’s relative velocity while preserving the pair’s center-of-mass momentum. Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.",
      "ja": "近傍粒子対の相対速度の一成分を確率的に再抽選し、対の重心運動量を保つ衝突型の温度制御。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "lowe-andersen",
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
      "en": "Lowe–Andersen thermostat",
      "ja": "Lowe–Andersenサーモスタット"
    },
    "original_metadata_description": {
      "en": "Stochastically redraw a component of a nearby pair’s relative velocity while preserving the pair’s center-of-mass momentum.",
      "ja": "近傍粒子対の相対速度の一成分を確率的に再抽選し、対の重心運動量を保つ衝突型の温度制御。"
    },
    "records": [
      {
        "aliases": [
          "ロウ・アンダーセン",
          "Lowe Andersen"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "caution": {
          "en": "Distinguish from independent-particle Andersen collisions. Collision frequency and neighbor radius affect transport such as viscosity and diffusion.",
          "ja": "独立な粒子速度を引き直すAndersen法と区別する。衝突頻度や近傍半径は粘性・拡散などの輸送に影響する。"
        },
        "code_modules": [],
        "group": {
          "en": "Thermostats and molecular dynamics",
          "id": "thermostats",
          "ja": "温度制御・分子動力学"
        },
        "id": "lowe-andersen",
        "limitations": {
          "en": "Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.",
          "ja": "比較解説を公開。Under construction：専用の実装・数値検証結果はまだありません。"
        },
        "metadata_review": {
          "level": "introductory comparison with primary-reference entry points; full derivation and numerical verification pending",
          "on": "2026-11-21"
        },
        "name": {
          "en": "Lowe–Andersen thermostat",
          "ja": "Lowe–Andersenサーモスタット"
        },
        "next_deliverable": {
          "en": "Add a dedicated formulation and integration recipe, followed by explicit-input distribution and time-correlation checks with stated degrees of freedom, random seeds and step sizes.",
          "ja": "専用の定式化・積分手順を整理し、固定入力、自由度・乱数・刻み幅を明記した分布と時間相関の検証例を追加する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/thermostat-equations/#lowe-andersen",
          "ja": "/numerical-methods-atlas/ja/read/thermostat-equations/#lowe-andersen"
        },
        "references": [
          {
            "kind": "primary-paper",
            "label": "Lowe (1999), An alternative approach to dissipative particle dynamics",
            "scope": "Bibliographic entry and introductory comparison; full derivation and numerical reproduction have not been audited.",
            "url": "https://doi.org/10.1209/epl/i1999-00365-x"
          }
        ],
        "status": "planned",
        "summary": {
          "en": "Stochastically redraw a component of a nearby pair’s relative velocity while preserving the pair’s center-of-mass momentum.",
          "ja": "近傍粒子対の相対速度の一成分を確率的に再抽選し、対の重心運動量を保つ衝突型の温度制御。"
        },
        "test_files": [],
        "tier": "advanced",
        "units": null
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/142",
        "record_sha256": "515b23cd23b956f4e0c856f7843d1fead38946a6a09ef7394057fcedcaf65acd",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "planned",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/thermostat-equations/#lowe-andersen",
      "ja": "/numerical-methods-atlas/ja/read/thermostat-equations/#lowe-andersen"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Stochastically redraw a component of a nearby pair’s relative velocity while preserving the pair’s center-of-mass momentum. Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.",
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
      "title": "Lowe–Andersen thermostat",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-lowe-andersen"
    },
    "coverage": "Resource metadata for method lowe-andersen. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_lowe_andersen.md",
        "id": {
          "type": "local",
          "value": "nma-method-lowe-andersen-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Stochastically redraw a component of a nearby pair’s relative velocity while preserving the pair’s center-of-mass momentum. Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.",
        "keywords": [
          "method",
          "lowe-andersen",
          "Lowe–Andersenサーモスタット",
          "Lowe–Andersen thermostat",
          "ロウ・アンダーセン",
          "Lowe Andersen",
          "nma-method-lowe-andersen"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Lowe–Andersen thermostat",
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
  "id": "nma-method-lowe-andersen",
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
    "lowe-andersen",
    "Lowe–Andersenサーモスタット",
    "Lowe–Andersen thermostat",
    "ロウ・アンダーセン",
    "Lowe Andersen",
    "nma-method-lowe-andersen"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Lowe–Andersen thermostat",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-lowe-andersen",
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

# Lowe–Andersen thermostat

Metadata record describing an atlas method resource. Stochastically redraw a component of a nearby pair’s relative velocity while preserving the pair’s center-of-mass momentum. Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.

## Identity and scope

- Card ID: nma-method-lowe-andersen
- Record type: method
- Status: planned

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/142
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Lowe–Andersenサーモスタット

近傍粒子対の相対速度の一成分を確率的に再抽選し、対の重心運動量を保つ衝突型の温度制御。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
