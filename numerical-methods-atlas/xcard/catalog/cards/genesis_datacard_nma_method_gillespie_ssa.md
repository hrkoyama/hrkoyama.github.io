---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Draw an exponential waiting time and a reaction channel from state-dependent propensities to generate a continuous-time reaction path. The fixed example is immigration–death. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
      "ja": "状態ごとの反応propensityから指数待ち時間と反応種を抽選し、連続時間の反応軌道を生成します。固定例は移入–死亡反応です。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "gillespie-ssa",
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
      "en": "Gillespie direct stochastic simulation (SSA)",
      "ja": "Gillespie直接確率シミュレーション（SSA）"
    },
    "original_metadata_description": {
      "en": "Draw an exponential waiting time and a reaction channel from state-dependent propensities to generate a continuous-time reaction path. The fixed example is immigration–death.",
      "ja": "状態ごとの反応propensityから指数待ち時間と反応種を抽選し、連続時間の反応軌道を生成します。固定例は移入–死亡反応です。"
    },
    "records": [
      {
        "aliases": [
          "Gillespie SSA",
          "direct method",
          "chemical master equation",
          "chemical reaction SSA",
          "確率反応シミュレーション"
        ],
        "assumptions": [
          "Use immigration6, per-particle death1 and observations0/0.5/2/4. Compare initial0,5 and nominal stationary Poisson(6), two seeds each and2,048paths per record.",
          "Well-mixed continuous-time Markov jump model with nonnegative reaction propensities."
        ],
        "assumptions_ja": [
          "移入率6、粒子ごとの死亡率1、時刻0/0.5/2/4。初期0・5・名目上のPoisson(6)定常標本を2seedずつ、各2,048本で比較します。",
          "非負の反応propensityを持つ、空間なしの連続時間Markov跳躍模型。"
        ],
        "boundary_conditions": "Nonnegative integer counts; death propensity vanishes at N=0.",
        "boundary_conditions_ja": "Nは0以上の整数。N=0では死亡propensityが0。",
        "caution": {
          "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
          "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
        },
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "immigration-death-ssa"
          ],
          "edition": "2026-11-25",
          "group": "biology-ode-controls"
        },
        "depth_scope": {
          "en": "Separate one displayed path from12,288fixed ensemble paths.",
          "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
        },
        "group": {
          "en": "Optimization & stochastic methods",
          "id": "stochastic",
          "ja": "最適化・確率・逆問題"
        },
        "id": "gillespie-ssa",
        "limitations": {
          "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
          "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
        },
        "metadata_review": {
          "level": "Selected original method passages, authored transient-law derivation, fixed-input execution with explicit finite-sample limits; publication requires canonical ZIP and public Linux proof.",
          "on": "2026-11-25"
        },
        "name": {
          "en": "Gillespie direct stochastic simulation (SSA)",
          "ja": "Gillespie直接確率シミュレーション（SSA）"
        },
        "next_deliverable": {
          "en": "Maintain the fixed immigration–death inputs, references and acceptance contract, retaining unmet study goals.",
          "ja": "固定した移入–死亡の入力・参照・受入条件を維持し、未達の目標も表示する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/probability-learning-steps/#gillespie-ssa",
          "ja": "/numerical-methods-atlas/ja/read/probability-learning-steps/#gillespie-ssa"
        },
        "references": [
          {
            "kind": "primary-paper",
            "label": "Gillespie(1977), Exact stochastic simulation of coupled chemical reactions",
            "scope": "Selected original article pp2343–2345, section III A–C, equations8–21 and algorithm0–3, carried forward from documented 2026-11-24 reading. Remaining article and earlier1976 derivation unread.",
            "url": "https://doi.org/10.1021/j100540a008"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Draw an exponential waiting time and a reaction channel from state-dependent propensities to generate a continuous-time reaction path. The fixed example is immigration–death.",
          "ja": "状態ごとの反応propensityから指数待ち時間と反応種を抽選し、連続時間の反応軌道を生成します。固定例は移入–死亡反応です。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
                "ja": "有限時間の決定論的初期状態を定常分布とは呼びません。区間の保証は理想IID法則の参照に限り、PRNG・対数演算を含むソフトウェア全体の被覆率保証や単一軌跡の代表性を主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "immigration-death-ssa"
              ],
              "edition": "2026-11-25",
              "group": "biology-ode-controls"
            },
            "scope": {
              "en": "Separate one displayed path from12,288fixed ensemble paths.",
              "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
            }
          }
        ],
        "test_files": [],
        "tier": "basic",
        "units": "Integer particle counts and a fixed time unit; death rate 1 per particle and immigration rate 6.",
        "units_ja": "粒子数は無次元の整数。時間単位を固定し、死亡率1、移入率6。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/167",
        "record_sha256": "ccd5a12e0ab00dec7781d2ff2ae13ff42439ef11cee701c4c983fc388af73f24",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/probability-learning-steps/#gillespie-ssa",
      "ja": "/numerical-methods-atlas/ja/read/probability-learning-steps/#gillespie-ssa"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Draw an exponential waiting time and a reaction channel from state-dependent propensities to generate a continuous-time reaction path. The fixed example is immigration–death. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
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
      "title": "Gillespie direct stochastic simulation (SSA)",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-gillespie-ssa"
    },
    "coverage": "Resource metadata for method gillespie-ssa. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_gillespie_ssa.md",
        "id": {
          "type": "local",
          "value": "nma-method-gillespie-ssa-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Draw an exponential waiting time and a reaction channel from state-dependent propensities to generate a continuous-time reaction path. The fixed example is immigration–death. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.",
        "keywords": [
          "method",
          "gillespie-ssa",
          "Gillespie直接確率シミュレーション（SSA）",
          "Gillespie direct stochastic simulation (SSA)",
          "Gillespie SSA",
          "direct method",
          "chemical master equation",
          "chemical reaction SSA",
          "確率反応シミュレーション",
          "nma-method-gillespie-ssa"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Gillespie direct stochastic simulation (SSA)",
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
  "id": "nma-method-gillespie-ssa",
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
    "gillespie-ssa",
    "Gillespie直接確率シミュレーション（SSA）",
    "Gillespie direct stochastic simulation (SSA)",
    "Gillespie SSA",
    "direct method",
    "chemical master equation",
    "chemical reaction SSA",
    "確率反応シミュレーション",
    "nma-method-gillespie-ssa"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Gillespie direct stochastic simulation (SSA)",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-gillespie-ssa",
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

# Gillespie direct stochastic simulation (SSA)

Metadata record describing an atlas method resource. Draw an exponential waiting time and a reaction channel from state-dependent propensities to generate a continuous-time reaction path. The fixed example is immigration–death. Finite deterministic-start transients are not stationary. Interval qualification concerns the idealIID reference law, without a whole-software PRNG/logarithm coverage guarantee or a claim that one path represents the ensemble.

## Identity and scope

- Card ID: nma-method-gillespie-ssa
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/167
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Gillespie直接確率シミュレーション（SSA）

状態ごとの反応propensityから指数待ち時間と反応種を抽選し、連続時間の反応軌道を生成します。固定例は移入–死亡反応です。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
