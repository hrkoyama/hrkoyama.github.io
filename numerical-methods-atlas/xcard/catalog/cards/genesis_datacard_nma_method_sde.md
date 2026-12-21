---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Distinguish stochastic-integration conventions and strong/weak errors. Additional fixed examples: GBM weak bias and Monte Carlo error, OU weak moments with joint Brownian coupling, Milstein and EM on identical Brownian paths. See each release for assumptions and checked scope. Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order. Additional fixed examples: Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. EndpointL2error is distinct from the selected paper L1definition. No general non-Lipschitz/positivity guarantee. This extends existinggbm-sde rather than adding a physical problem.",
      "ja": "確率積分の規約と強・弱誤差を区別する。 追加固定例：GBMのweak誤差とMonte Carlo標準誤差、OUのweakモーメントと同時Brownian結合、同じBrownian経路のMilstein・EM strong比較。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "sde",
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
      "en": "Stochastic differential equations",
      "ja": "確率微分方程式"
    },
    "original_metadata_description": {
      "en": "Distinguish stochastic-integration conventions and strong/weak errors. Additional fixed examples: GBM weak bias and Monte Carlo error, OU weak moments with joint Brownian coupling, Milstein and EM on identical Brownian paths. See each release for assumptions and checked scope.",
      "ja": "確率積分の規約と強・弱誤差を区別する。 追加固定例：GBMのweak誤差とMonte Carlo標準誤差、OUのweakモーメントと同時Brownian結合、同じBrownian経路のMilstein・EM strong比較。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "SDE",
          "SDE法",
          "stochastic differential equation",
          "確率微分方程式法"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "gbm-weak-moments",
            "ou-weak-moments",
            "gbm-milstein-strong"
          ],
          "edition": "2026-11-24",
          "group": "stochastic-accuracy"
        },
        "depth_scope": {
          "en": "Additional fixed examples: GBM weak bias and Monte Carlo error, OU weak moments with joint Brownian coupling, Milstein and EM on identical Brownian paths. See each release for assumptions and checked scope. Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. EndpointL2error is distinct from the selected paper L1definition. No general non-Lipschitz/positivity guarantee. This extends existinggbm-sde rather than adding a physical problem.",
          "ja": "追加固定例：GBMのweak誤差とMonte Carlo標準誤差、OUのweakモーメントと同時Brownian結合、同じBrownian経路のMilstein・EM strong比較。条件と検証範囲は各配布版で確認してください。 弱誤差は期待値の差です。3SEや区間を真の誤差上界・一般被覆保証としません。1D状態×時間の保存例であり2D物理流れではありません。GBMやOU浴成分を新しい物理問題として重複計数しません。 弱誤差は期待値の差です。3SEや区間を真の誤差上界・一般被覆保証としません。1D状態×時間の保存例であり2D物理流れではありません。GBMやOU浴成分を新しい物理問題として重複計数しません。 L2終端誤差を扱い、原著のL1定義と区別。GBM以外の非Lipschitz系・正値性の一般保証はしません。既存gbm-sdeへの手法追加です。"
        },
        "example_scope": {
          "en": "Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.",
          "ja": "スカラー幾何Brown運動のEuler–Maruyama。粗細刻みと解析解で同じBrown運動を共有し、4096経路で強RMS誤差を測定。一般SDE・MCMC・弱収束次数は検証しない。"
        },
        "group": {
          "en": "Optimization & stochastic methods",
          "id": "stochastic",
          "ja": "最適化・確率・逆問題"
        },
        "id": "sde",
        "limitations": {
          "en": "Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order. Additional fixed examples: Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. EndpointL2error is distinct from the selected paper L1definition. No general non-Lipschitz/positivity guarantee. This extends existinggbm-sde rather than adding a physical problem.",
          "ja": "スカラー幾何Brown運動のEuler–Maruyama。粗細刻みと解析解で同じBrown運動を共有し、4096経路で強RMS誤差を測定。一般SDE・MCMC・弱収束次数は検証しない。 今回の追加固定例：弱誤差は期待値の差です。3SEや区間を真の誤差上界・一般被覆保証としません。1D状態×時間の保存例であり2D物理流れではありません。GBMやOU浴成分を新しい物理問題として重複計数しません。 弱誤差は期待値の差です。3SEや区間を真の誤差上界・一般被覆保証としません。1D状態×時間の保存例であり2D物理流れではありません。GBMやOU浴成分を新しい物理問題として重複計数しません。 L2終端誤差を扱い、原著のL1定義と区別。GBM以外の非Lipschitz系・正値性の一般保証はしません。既存gbm-sdeへの手法追加です。"
        },
        "metadata_review": {
          "level": "candidate outline; scientific derivation and literature review incomplete",
          "on": "2026-11-21",
          "supplemental_review": {
            "level": "Frozen fixed-input source,independent review,actual pytest/main and independently extracted ZIP; see each new release for exact reference independence and failed-attempt history.",
            "on": "2026-11-24"
          }
        },
        "model_examples": [
          "gbm-sde"
        ],
        "name": {
          "en": "Stochastic differential equations",
          "ja": "確率微分方程式"
        },
        "next_deliverable": {
          "en": "Add validation against another reference problem before extending application scope.",
          "ja": "既存例の適用範囲を広げる前に、別の参照問題で検証を追加する。"
        },
        "origin": "scoped-fixed-input-implementation",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/sde/#model",
          "ja": "/numerical-methods-atlas/ja/read/sde/#model"
        },
        "references": [
          {
            "label": "Continuous Markov processes and stochastic equations (1955)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1007/bf02846028"
          },
          {
            "label": "An Algorithmic Introduction to Numerical Simulation of Stochastic Differential Equations (2001)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1137/s0036144500378302"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Distinguish stochastic-integration conventions and strong/weak errors. Additional fixed examples: GBM weak bias and Monte Carlo error, OU weak moments with joint Brownian coupling, Milstein and EM on identical Brownian paths. See each release for assumptions and checked scope.",
          "ja": "確率積分の規約と強・弱誤差を区別する。 追加固定例：GBMのweak誤差とMonte Carlo標準誤差、OUのweakモーメントと同時Brownian結合、同じBrownian経路のMilstein・EM strong比較。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused.",
                "ja": "弱誤差は期待値の差です。3SEや区間を真の誤差上界・一般被覆保証としません。1D状態×時間の保存例であり2D物理流れではありません。GBMやOU浴成分を新しい物理問題として重複計数しません。"
              },
              {
                "en": "Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused.",
                "ja": "弱誤差は期待値の差です。3SEや区間を真の誤差上界・一般被覆保証としません。1D状態×時間の保存例であり2D物理流れではありません。GBMやOU浴成分を新しい物理問題として重複計数しません。"
              },
              {
                "en": "EndpointL2error is distinct from the selected paper L1definition. No general non-Lipschitz/positivity guarantee. This extends existinggbm-sde rather than adding a physical problem.",
                "ja": "L2終端誤差を扱い、原著のL1定義と区別。GBM以外の非Lipschitz系・正値性の一般保証はしません。既存gbm-sdeへの手法追加です。"
              }
            ],
            "release": {
              "case_ids": [
                "gbm-weak-moments",
                "ou-weak-moments",
                "gbm-milstein-strong"
              ],
              "edition": "2026-11-24",
              "group": "stochastic-accuracy"
            },
            "scope": {
              "en": "Additional fixed examples: GBM weak bias and Monte Carlo error, OU weak moments with joint Brownian coupling, Milstein and EM on identical Brownian paths. See each release for assumptions and checked scope.",
              "ja": "追加固定例：GBMのweak誤差とMonte Carlo標準誤差、OUのweakモーメントと同時Brownian結合、同じBrownian経路のMilstein・EM strong比較。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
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
        "pointer": "/methods/124",
        "record_sha256": "957bb55ecefccc0ddc02ff8ea53253eded084511c6473a0e7c3d4be63af40ad5",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/sde/#model",
      "ja": "/numerical-methods-atlas/ja/read/sde/#model"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Distinguish stochastic-integration conventions and strong/weak errors. Additional fixed examples: GBM weak bias and Monte Carlo error, OU weak moments with joint Brownian coupling, Milstein and EM on identical Brownian paths. See each release for assumptions and checked scope. Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order. Additional fixed examples: Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. EndpointL2error is distinct from the selected paper L1definition. No general non-Lipschitz/positivity guarantee. This extends existinggbm-sde rather than adding a physical problem.",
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
      "title": "Stochastic differential equations",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-sde"
    },
    "coverage": "Resource metadata for method sde. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_sde.md",
        "id": {
          "type": "local",
          "value": "nma-method-sde-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Distinguish stochastic-integration conventions and strong/weak errors. Additional fixed examples: GBM weak bias and Monte Carlo error, OU weak moments with joint Brownian coupling, Milstein and EM on identical Brownian paths. See each release for assumptions and checked scope. Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order. Additional fixed examples: Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. EndpointL2error is distinct from the selected paper L1definition. No general non-Lipschitz/positivity guarantee. This extends existinggbm-sde rather than adding a physical problem.",
        "keywords": [
          "method",
          "sde",
          "確率微分方程式",
          "Stochastic differential equations",
          "SDE",
          "SDE法",
          "stochastic differential equation",
          "確率微分方程式法",
          "nma-method-sde"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Stochastic differential equations",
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
  "id": "nma-method-sde",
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
    "sde",
    "確率微分方程式",
    "Stochastic differential equations",
    "SDE",
    "SDE法",
    "stochastic differential equation",
    "確率微分方程式法",
    "nma-method-sde"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Stochastic differential equations",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-sde",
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

# Stochastic differential equations

Metadata record describing an atlas method resource. Distinguish stochastic-integration conventions and strong/weak errors. Additional fixed examples: GBM weak bias and Monte Carlo error, OU weak moments with joint Brownian coupling, Milstein and EM on identical Brownian paths. See each release for assumptions and checked scope. Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order. Additional fixed examples: Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. Weak error is a difference of expectations. SE/intervals are not true-error bounds or general coverage guarantees. State×time examples are not2Dphysical flow. Existing GBM/OUbath physical families are reused. EndpointL2error is distinct from the selected paper L1definition. No general non-Lipschitz/positivity guarantee. This extends existinggbm-sde rather than adding a physical problem.

## Identity and scope

- Card ID: nma-method-sde
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/124
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

確率微分方程式

確率積分の規約と強・弱誤差を区別する。 追加固定例：GBMのweak誤差とMonte Carlo標準誤差、OUのweakモーメントと同時Brownian結合、同じBrownian経路のMilstein・EM strong比較。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
