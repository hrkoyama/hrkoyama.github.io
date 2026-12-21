---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Introduce additional heat-bath degrees of freedom and time scaling: a starting point for deterministic constant-temperature molecular dynamics. Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.",
      "ja": "熱浴を表す追加自由度と時間のスケーリングを導入する、決定論的な定温度分子動力学の出発点。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "nose-thermostat",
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
      "en": "Nosé extended-system thermostat",
      "ja": "Noséの拡張系"
    },
    "original_metadata_description": {
      "en": "Introduce additional heat-bath degrees of freedom and time scaling: a starting point for deterministic constant-temperature molecular dynamics.",
      "ja": "熱浴を表す追加自由度と時間のスケーリングを導入する、決定論的な定温度分子動力学の出発点。"
    },
    "records": [
      {
        "aliases": [
          "ノセ",
          "能勢",
          "Nose thermostat",
          "extended system"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "caution": {
          "en": "Distinguish the original extended Hamiltonian from the real-time Nosé–Hoover equations. An invariant distribution alone does not establish ergodicity.",
          "ja": "元の拡張Hamiltonianと実時間でのNosé–Hoover方程式を区別する。分布の不変性だけでは軌道のエルゴード性は保証されない。"
        },
        "code_modules": [],
        "group": {
          "en": "Thermostats and molecular dynamics",
          "id": "thermostats",
          "ja": "温度制御・分子動力学"
        },
        "id": "nose-thermostat",
        "limitations": {
          "en": "Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.",
          "ja": "比較解説を公開。Under construction：専用の実装・数値検証結果はまだありません。"
        },
        "metadata_review": {
          "level": "introductory comparison with primary-reference entry points; full derivation and numerical verification pending",
          "on": "2026-11-21"
        },
        "name": {
          "en": "Nosé extended-system thermostat",
          "ja": "Noséの拡張系"
        },
        "next_deliverable": {
          "en": "Add a dedicated formulation and integration recipe, followed by explicit-input distribution and time-correlation checks with stated degrees of freedom, random seeds and step sizes.",
          "ja": "専用の定式化・積分手順を整理し、固定入力、自由度・乱数・刻み幅を明記した分布と時間相関の検証例を追加する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/thermostat-equations/#nose-thermostat",
          "ja": "/numerical-methods-atlas/ja/read/thermostat-equations/#nose-thermostat"
        },
        "references": [
          {
            "kind": "primary-paper",
            "label": "Nosé (1984), A unified formulation of the constant temperature molecular dynamics methods",
            "scope": "Bibliographic entry and introductory comparison; full derivation and numerical reproduction have not been audited.",
            "url": "https://doi.org/10.1063/1.447334"
          }
        ],
        "status": "planned",
        "summary": {
          "en": "Introduce additional heat-bath degrees of freedom and time scaling: a starting point for deterministic constant-temperature molecular dynamics.",
          "ja": "熱浴を表す追加自由度と時間のスケーリングを導入する、決定論的な定温度分子動力学の出発点。"
        },
        "test_files": [],
        "tier": "basic",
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
        "pointer": "/methods/135",
        "record_sha256": "99ed0ff615df78f177814d639de4f3d80cf8e6519c9b3dcf436d07be2c7cd330",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "planned",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/thermostat-equations/#nose-thermostat",
      "ja": "/numerical-methods-atlas/ja/read/thermostat-equations/#nose-thermostat"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Introduce additional heat-bath degrees of freedom and time scaling: a starting point for deterministic constant-temperature molecular dynamics. Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.",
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
      "title": "Nosé extended-system thermostat",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-nose-thermostat"
    },
    "coverage": "Resource metadata for method nose-thermostat. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_nose_thermostat.md",
        "id": {
          "type": "local",
          "value": "nma-method-nose-thermostat-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Introduce additional heat-bath degrees of freedom and time scaling: a starting point for deterministic constant-temperature molecular dynamics. Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.",
        "keywords": [
          "method",
          "nose-thermostat",
          "Noséの拡張系",
          "Nosé extended-system thermostat",
          "ノセ",
          "能勢",
          "Nose thermostat",
          "extended system",
          "nma-method-nose-thermostat"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Nosé extended-system thermostat",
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
  "id": "nma-method-nose-thermostat",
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
    "nose-thermostat",
    "Noséの拡張系",
    "Nosé extended-system thermostat",
    "ノセ",
    "能勢",
    "Nose thermostat",
    "extended system",
    "nma-method-nose-thermostat"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Nosé extended-system thermostat",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-nose-thermostat",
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

# Nosé extended-system thermostat

Metadata record describing an atlas method resource. Introduce additional heat-bath degrees of freedom and time scaling: a starting point for deterministic constant-temperature molecular dynamics. Comparative reading is available. No dedicated implementation or numerical verification result is provided yet.

## Identity and scope

- Card ID: nma-method-nose-thermostat
- Record type: method
- Status: planned

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/135
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Noséの拡張系

熱浴を表す追加自由度と時間のスケーリングを導入する、決定論的な定温度分子動力学の出発点。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
