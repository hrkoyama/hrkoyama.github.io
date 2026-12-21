---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Map learned solutions/operators, error and generalization. Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
      "ja": "学習した解・演算子の位置付けと誤差・汎化を整理する。 固定した教育用実行例：1D Poisson PINNと独立格子誤差、小型FNOの問題単位検証。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "pinn-operators",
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
      "en": "PINNs and neural operators",
      "ja": "PINN・ニューラル演算子"
    },
    "original_metadata_description": {
      "en": "Map learned solutions/operators, error and generalization. Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems.",
      "ja": "学習した解・演算子の位置付けと誤差・汎化を整理する。 固定した教育用実行例：1D Poisson PINNと独立格子誤差、小型FNOの問題単位検証。"
    },
    "records": [
      {
        "aliases": [
          "PINN",
          "PINN法",
          "physics informed neural network",
          "物理情報ニューラルネットワーク",
          "neural operator",
          "ニューラルオペレーター"
        ],
        "assumptions": [
          "Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points.",
          "Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters."
        ],
        "assumptions_ja": [
          "無次元区間[0,1]で −uₓₓ=π²sin(πx)、u(0)=u(1)=0。中間層16素子・49実パラメータ、固定seed 8401–8403、学習64点と独立評価257点を用います。",
          "周期区間[0,2π)、uₜ=νuₓₓ、T=0.25。同じ関数の点を分散させず、全46問題を学習24・検証6・未見ID8・νのOOD4・周波数のOOD4に分けます。2固定seed、93実パラメータです。"
        ],
        "boundary_conditions": "See the exact case-specific domain and boundary conventions.",
        "boundary_conditions_ja": "各例の正確な領域・境界の定義を確認してください。",
        "code_mapping_scope": "Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems.",
        "code_mapping_scope_ja": "固定した教育用実行例：1D Poisson PINNと独立格子誤差、小型FNOの問題単位検証。",
        "code_modules": [],
        "depth_previous_status": "planned",
        "depth_release": {
          "case_ids": [
            "pinn-poisson",
            "fno-periodic-heat"
          ],
          "edition": "2026-11-25",
          "group": "small-models"
        },
        "depth_scope": {
          "en": "Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems.",
          "ja": "固定した教育用実行例：1D Poisson PINNと独立格子誤差、小型FNOの問題単位検証。"
        },
        "group": {
          "en": "Optimization & stochastic methods",
          "id": "stochastic",
          "ja": "最適化・確率・逆問題"
        },
        "id": "pinn-operators",
        "limitations": {
          "en": "This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
          "ja": "1つの滑らかなPoisson問題と3seedの固定予算実験です。小さい学習損失だけで独立点精度の達成や一般的なPINN学習成功を保証しません。未達目標も表示します。 固定された小型離散作用素の比較で、任意の解像度・分布に対する一般化やOOD精度を保証しません。N=64から32への差には非線形aliasingが含まれ、連続体離散化誤差とは呼びません。最適化収束と固定予算終了は別です。"
        },
        "metadata_review": {
          "level": "Release-specific educational promotion, backed by actual canonical source and independent ZIP verification.",
          "on": "2026-11-25",
          "prior_reading_metadata": {
            "limitations": {
              "en": "Detailed bilingual reading, representative equations and sources are published. No dedicated implementation or numerical verification result is provided yet.",
              "ja": "日英の詳細解説・代表式・出典を公開。専用の実装・数値検証結果はまだありません。"
            },
            "metadata_review": {
              "level": "candidate outline; scientific derivation and literature review incomplete",
              "on": "2026-11-21"
            },
            "references": [
              {
                "label": "Physics-informed neural networks: A deep learning framework for solving forward and inverse problems involving nonlinear partial differential equations (2019)",
                "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
                "url": "https://doi.org/10.1016/j.jcp.2018.10.045"
              },
              {
                "label": "Fourier Neural Operator for Parametric Partial Differential Equations (2021)",
                "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
                "url": "https://openreview.net/forum?id=c8P9NQVtmnO"
              }
            ],
            "summary": {
              "en": "Map learned solutions/operators, error and generalization.",
              "ja": "学習した解・演算子の位置付けと誤差・汎化を整理する。"
            }
          },
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "name": {
          "en": "PINNs and neural operators",
          "ja": "PINN・ニューラル演算子"
        },
        "next_deliverable": {
          "en": "Preserve the fixed scope and qualify extensions separately.",
          "ja": "固定範囲を保持し、拡張は別に検証する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/probability-learning-steps/#pinn-operators",
          "ja": "/numerical-methods-atlas/ja/read/probability-learning-steps/#pinn-operators"
        },
        "references": [
          {
            "label": "Physics-informed neural networks: A deep learning framework for solving forward and inverse problems involving nonlinear partial differential equations (2019)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1016/j.jcp.2018.10.045"
          },
          {
            "label": "Fourier Neural Operator for Parametric Partial Differential Equations (2021)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://openreview.net/forum?id=c8P9NQVtmnO"
          },
          {
            "label": "Physics Informed Deep Learning (Part I): Data-driven Solutions of Nonlinear Partial Differential Equations",
            "scope": "Extracted PDF text selected pp.4–6, §2 continuous-time residual, Eq(2)–(4), Burgers setup and loss/optimizer discussion; not all 22 pages and not visual PDF audit.",
            "url": "https://arxiv.org/pdf/1711.10561"
          },
          {
            "label": "Fourier Neural Operator for Parametric Partial Differential Equations",
            "scope": "Selected HTML §2 learning operators; §3 Eq(2); §4 Eq(4)–(5), FFT/truncation/reality; §5 setup and §5.1 Burgers. PDF header/edition only; not full paper or appendix audit.",
            "url": "https://arxiv.org/html/2010.08895v3"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Map learned solutions/operators, error and generalization. Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems.",
          "ja": "学習した解・演算子の位置付けと誤差・汎化を整理する。 固定した教育用実行例：1D Poisson PINNと独立格子誤差、小型FNOの問題単位検証。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible.",
                "ja": "1つの滑らかなPoisson問題と3seedの固定予算実験です。小さい学習損失だけで独立点精度の達成や一般的なPINN学習成功を保証しません。未達目標も表示します。"
              },
              {
                "en": "This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
                "ja": "固定された小型離散作用素の比較で、任意の解像度・分布に対する一般化やOOD精度を保証しません。N=64から32への差には非線形aliasingが含まれ、連続体離散化誤差とは呼びません。最適化収束と固定予算終了は別です。"
              }
            ],
            "release": {
              "case_ids": [
                "pinn-poisson",
                "fno-periodic-heat"
              ],
              "edition": "2026-11-25",
              "group": "small-models"
            },
            "scope": {
              "en": "Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems.",
              "ja": "固定した教育用実行例：1D Poisson PINNと独立格子誤差、小型FNOの問題単位検証。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless fixed educational examples.",
        "units_ja": "無次元の固定教育用例です。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/130",
        "record_sha256": "a4216355dbef1677e5f38b4e103ff4d248d70c9dc4e9884b1f8d77e735d6eede",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/probability-learning-steps/#pinn-operators",
      "ja": "/numerical-methods-atlas/ja/read/probability-learning-steps/#pinn-operators"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Map learned solutions/operators, error and generalization. Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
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
      "title": "PINNs and neural operators",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-pinn-operators"
    },
    "coverage": "Resource metadata for method pinn-operators. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_pinn_operators.md",
        "id": {
          "type": "local",
          "value": "nma-method-pinn-operators-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Map learned solutions/operators, error and generalization. Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
        "keywords": [
          "method",
          "pinn-operators",
          "PINN・ニューラル演算子",
          "PINNs and neural operators",
          "PINN",
          "PINN法",
          "physics informed neural network",
          "物理情報ニューラルネットワーク",
          "neural operator",
          "ニューラルオペレーター",
          "nma-method-pinn-operators"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "PINNs and neural operators",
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
  "id": "nma-method-pinn-operators",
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
    "pinn-operators",
    "PINN・ニューラル演算子",
    "PINNs and neural operators",
    "PINN",
    "PINN法",
    "physics informed neural network",
    "物理情報ニューラルネットワーク",
    "neural operator",
    "ニューラルオペレーター",
    "nma-method-pinn-operators"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "PINNs and neural operators",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-pinn-operators",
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

# PINNs and neural operators

Metadata record describing an atlas method resource. Map learned solutions/operators, error and generalization. Fixed educational executions: Poisson PINN: independent grid error, Tiny FNO on held-out heat problems. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.

## Identity and scope

- Card ID: nma-method-pinn-operators
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/130
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

PINN・ニューラル演算子

学習した解・演算子の位置付けと誤差・汎化を整理する。 固定した教育用実行例：1D Poisson PINNと独立格子誤差、小型FNOの問題単位検証。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
