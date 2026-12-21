---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Read about Mean-preserving positive-state scaling, follow the original references and inspect related educational code and checks. Distinguish the earlier standalone helper checks from the new scoped one-dimensional MUSCL/Lax–Friedrichs/SSPRK(3,3) update. Its stage positivity is checked under the stated CFL/wave-speed conditions and fixed inputs, without certifying all existing Euler, WENO, DG or MHD updates.",
      "ja": "「平均を保つ正値状態スケーリング」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "positive-scaling",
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
      "en": "Mean-preserving positive-state scaling",
      "ja": "平均を保つ正値状態スケーリング"
    },
    "original_metadata_description": {
      "en": "Read about Mean-preserving positive-state scaling, follow the original references and inspect related educational code and checks.",
      "ja": "「平均を保つ正値状態スケーリング」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
    },
    "records": [
      {
        "aliases": [
          "正値性スケーリング",
          "正値性保持スケーリング",
          "positive state scaling",
          "mean preserving scaling"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "limiters"
        ],
        "depth_previous_status": "educational-example",
        "depth_release": {
          "case_ids": [
            "euler-double-rarefaction-positivity"
          ],
          "edition": "2026-11-23-r2",
          "group": "euler-positivity"
        },
        "depth_scope": {
          "en": "The additional double rarefaction connects one-dimensional conservative MUSCL, shared Lax–Friedrichs fluxes, mean-preserving positive-state scaling and SSPRK(3,3). Check the admissible CFL/wave-speed conditions, means and faces at each forward-Euler candidate/SSP stage, and conservation budgets; this does not certify general Euler, WENO, DG or MHD positivity.",
          "ja": "追加の二重膨張波は1次元保存量MUSCL・共有Lax–Friedrichs流束・平均を保つ正値状態スケーリング・SSPRK(3,3)を接続した限定例です。許容CFLと波速条件、各前進Euler候補・SSP段の平均と面状態、保存収支を測り、一般のEuler・WENO・DG・MHDの正値性保証へ拡張しません。"
        },
        "group": {
          "en": "Limiters & admissibility",
          "id": "limiters",
          "ja": "制限関数と許容性"
        },
        "id": "positive-scaling",
        "limitations": {
          "en": "Distinguish the earlier standalone helper checks from the new scoped one-dimensional MUSCL/Lax–Friedrichs/SSPRK(3,3) update. Its stage positivity is checked under the stated CFL/wave-speed conditions and fixed inputs, without certifying all existing Euler, WENO, DG or MHD updates.",
          "ja": "旧配布版の部品検査と、新しい1次元MUSCL＋Lax–Friedrichs＋SSPRK(3,3)の限定更新を区別します。追加版のCFL・波速条件と固定入力で段階正値性を調べますが、既存Euler・WENO・DG・MHD全体の保証ではありません。"
        },
        "metadata_review": {
          "level": "chapter-linked; detailed method-specific curation in progress",
          "on": "2026-11-21"
        },
        "name": {
          "en": "Mean-preserving positive-state scaling",
          "ja": "平均を保つ正値状態スケーリング"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/advanced-limiters/#a-mean-preserving-scaling-building-block",
          "ja": "/numerical-methods-atlas/ja/read/advanced-limiters/#a-mean-preserving-scaling-building-block"
        },
        "references": [
          {
            "label": "TVB Runge-Kutta local projection discontinuous Galerkin finite element method for conservation laws. II. General framework (1989)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1090/S0025-5718-1989-0983311-4"
          },
          {
            "label": "On positivity-preserving high order discontinuous Galerkin schemes for compressible Euler equations on rectangular meshes (2010)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/j.jcp.2010.08.016"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Read about Mean-preserving positive-state scaling, follow the original references and inspect related educational code and checks.",
          "ja": "「平均を保つ正値状態スケーリング」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
        },
        "test_files": [
          "test_limiters"
        ],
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
        "pointer": "/methods/26",
        "record_sha256": "611513ed4c0b8171f4d18568f8e5e188d1d9f65e5b9b51fe2e07a9c5091970f6",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/advanced-limiters/#a-mean-preserving-scaling-building-block",
      "ja": "/numerical-methods-atlas/ja/read/advanced-limiters/#a-mean-preserving-scaling-building-block"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Read about Mean-preserving positive-state scaling, follow the original references and inspect related educational code and checks. Distinguish the earlier standalone helper checks from the new scoped one-dimensional MUSCL/Lax–Friedrichs/SSPRK(3,3) update. Its stage positivity is checked under the stated CFL/wave-speed conditions and fixed inputs, without certifying all existing Euler, WENO, DG or MHD updates.",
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
      "title": "Mean-preserving positive-state scaling",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-positive-scaling"
    },
    "coverage": "Resource metadata for method positive-scaling. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_positive_scaling.md",
        "id": {
          "type": "local",
          "value": "nma-method-positive-scaling-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Read about Mean-preserving positive-state scaling, follow the original references and inspect related educational code and checks. Distinguish the earlier standalone helper checks from the new scoped one-dimensional MUSCL/Lax–Friedrichs/SSPRK(3,3) update. Its stage positivity is checked under the stated CFL/wave-speed conditions and fixed inputs, without certifying all existing Euler, WENO, DG or MHD updates.",
        "keywords": [
          "method",
          "positive-scaling",
          "平均を保つ正値状態スケーリング",
          "Mean-preserving positive-state scaling",
          "正値性スケーリング",
          "正値性保持スケーリング",
          "positive state scaling",
          "mean preserving scaling",
          "nma-method-positive-scaling"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mean-preserving positive-state scaling",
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
  "id": "nma-method-positive-scaling",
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
    "positive-scaling",
    "平均を保つ正値状態スケーリング",
    "Mean-preserving positive-state scaling",
    "正値性スケーリング",
    "正値性保持スケーリング",
    "positive state scaling",
    "mean preserving scaling",
    "nma-method-positive-scaling"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Mean-preserving positive-state scaling",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-positive-scaling",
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

# Mean-preserving positive-state scaling

Metadata record describing an atlas method resource. Read about Mean-preserving positive-state scaling, follow the original references and inspect related educational code and checks. Distinguish the earlier standalone helper checks from the new scoped one-dimensional MUSCL/Lax–Friedrichs/SSPRK(3,3) update. Its stage positivity is checked under the stated CFL/wave-speed conditions and fixed inputs, without certifying all existing Euler, WENO, DG or MHD updates.

## Identity and scope

- Card ID: nma-method-positive-scaling
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/26
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

平均を保つ正値状態スケーリング

「平均を保つ正値状態スケーリング」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
