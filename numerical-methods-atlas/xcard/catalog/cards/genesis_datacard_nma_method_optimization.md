---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Fit Bratu coefficients from synthetic observations and verify two-parameter adjoint gradients, regularization bias, data-sensitivity singular values and nonidentifiable observations. Additional fixed examples: Bratu comparisons of GN, LM and bounded least squares, BFGS and three-pair L-BFGS at known minima, Noise, model discrepancy and finite gamma paths. See each release for assumptions and checked scope. Educational tests use small smooth lower-branch Bratu problems and fixed synthetic observations. They cover two spatial coefficients, Tikhonov regularization, local data-sensitivity SVD, rank loss with central observations and reflection ambiguity. Prior selection through regularization does not add observational information. Real data, high-dimensional function estimation, global uniqueness, statistical confidence intervals and quasi-Newton methods generally are outside scope. The preceding limitations describe earlier editions. This additional release: A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method. No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread. Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.",
      "ja": "Bratuの合成観測から係数を推定し、2パラメータの随伴勾配、正則化の偏り、観測感度の特異値と識別不能例を検証する。 追加固定例：GN・LMと有界最小二乗のBratu比較、既知最小点でのBFGSと3組L-BFGS、雑音・モデル差と有限γ経路の正則化。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "optimization",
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
      "en": "Gradient and quasi-Newton optimization",
      "ja": "勾配法・準Newton法"
    },
    "original_metadata_description": {
      "en": "Fit Bratu coefficients from synthetic observations and verify two-parameter adjoint gradients, regularization bias, data-sensitivity singular values and nonidentifiable observations. Additional fixed examples: Bratu comparisons of GN, LM and bounded least squares, BFGS and three-pair L-BFGS at known minima, Noise, model discrepancy and finite gamma paths. See each release for assumptions and checked scope.",
      "ja": "Bratuの合成観測から係数を推定し、2パラメータの随伴勾配、正則化の偏り、観測感度の特異値と識別不能例を検証する。 追加固定例：GN・LMと有界最小二乗のBratu比較、既知最小点でのBFGSと3組L-BFGS、雑音・モデル差と有限γ経路の正則化。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "数値最適化",
          "勾配降下法",
          "準Newton法",
          "準ニュートン法",
          "gradient descent",
          "quasi Newton",
          "Bratu",
          "λ推定",
          "パラメータ推定",
          "逆問題",
          "inverse problem",
          "parameter identification",
          "projected gradient",
          "Armijo",
          "複数パラメータ推定",
          "正則化",
          "識別可能性",
          "Tikhonov regularization",
          "identifiability",
          "singular values",
          "multi-parameter inverse problem"
        ],
        "assumptions": [
          "Smooth lower-branch Bratu states on a fixed mesh with a locally nonsingular state Jacobian and fixed zero Dirichlet data.",
          "The new spatial coefficient is lambda(x)=a+b(2x-1), with a in [1,2.8] and b in [-0.5,0.5]; this extends the earlier constant-lambda model.",
          "Fixed synthetic observations, positive weights and explicitly stated parameter scales, priors and regularization strengths; data-only sensitivity rank is separate from a regularized system rank."
        ],
        "assumptions_ja": [
          "固定格子・固定ゼロDirichlet境界の滑らかなBratu下側分枝を用い、状態ヤコビ行列が局所的に可逆である。",
          "新しい空間係数はλ(x)=a+b(2x−1)、a∈[1,2.8]、b∈[−0.5,0.5]であり、以前の定数λモデルを拡張する。",
          "合成観測と正の重みを固定し、パラメータの尺度・事前値・正則化強度を明記する。データだけの感度行列の階数と、正則化後の系の階数を区別する。"
        ],
        "boundary_conditions": "u(0)=u(1)=0 independent of both coefficients; fixed observation locations on [0,1].",
        "boundary_conditions_ja": "u(0)=u(1)=0を両係数に依存せず固定し、観測位置も区間[0,1]内で固定する。",
        "code_mapping_scope": "Primary immutable two-parameter spatial-coefficient Bratu supplement with adjoint fitting, Tikhonov regularization and data-only SVD identifiability checks. The previous scalar inverse supplement remains available as scalar_inverse_release; neither edition establishes general inverse-problem validity.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "bratu-gn-lm-bounds",
            "bfgs-lbfgs-controls",
            "bratu-noise-regularization"
          ],
          "edition": "2026-11-24",
          "group": "inverse-optimization"
        },
        "group": {
          "en": "Optimization & stochastic methods",
          "id": "stochastic",
          "ja": "最適化・確率・逆問題"
        },
        "id": "optimization",
        "inverse_release": {
          "archive": "bratu-inverse-2026-11-22.zip",
          "base": "/code/bratu-inverse/2026-11-22/",
          "edition": "2026-11-22",
          "evidence": "docs/figures/bratu-inverse.json",
          "manifest": "source-manifest.json",
          "verification": "verification.json"
        },
        "limitations": {
          "en": "Educational tests use small smooth lower-branch Bratu problems and fixed synthetic observations. They cover two spatial coefficients, Tikhonov regularization, local data-sensitivity SVD, rank loss with central observations and reflection ambiguity. Prior selection through regularization does not add observational information. Real data, high-dimensional function estimation, global uniqueness, statistical confidence intervals and quasi-Newton methods generally are outside scope. The preceding limitations describe earlier editions. This additional release: A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method. No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread. Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.",
          "ja": "小規模な滑らかなBratu下側分枝と固定合成観測による教育用検証。2パラメータ空間係数の推定、Tikhonov正則化、局所的なデータ感度のSVD、中央観測の階数不足と反射対称性による曖昧さを扱う。正則化による事前値の選択を観測情報の増加と解釈しない。実測データ、多数係数の関数推定、大域的一意性、統計的信頼区間、準Newton法全般は検証しない。 上記の制限は既存配布版の範囲です。今回の追加配布版：小さい滑らかな分枝の局所比較。SciPy最適化ライブラリは参照側でも共有し、大域最小・一意性を証明しません。LMに箱制約があるとは説明しません。 厳密線形探索ではないためn反復終了や一般的Rosenbrock大域収束を主張しません。原著選択箇所は弱Wolfeであり、本例のstrong Wolfeと区別。Fletcher1970本文は未読です。 楕円は選択γを固定した局所Gauss–Newton線形モデルのplug-inです。非線形残差の二階微分、γ選択のランダム性、選択事象で条件づけた共分散、事後分布、被覆率を扱いません。全γ連続経路・実測データも未検証。"
        },
        "metadata_review": {
          "level": "two-parameter adjoint fitting; regularization and data-only identifiability checks; earlier scalar supplement retained",
          "on": "2026-11-22",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "multi_inverse_release": {
          "archive": "bratu-multinverse-2026-11-22.zip",
          "base": "/code/bratu-multinverse/2026-11-22/",
          "edition": "2026-11-22",
          "evidence": "docs/figures/bratu-multinverse.json",
          "manifest": "source-manifest.json",
          "verification": "verification.json"
        },
        "name": {
          "en": "Gradient and quasi-Newton optimization",
          "ja": "勾配法・準Newton法"
        },
        "next_deliverable": {
          "en": "Separate validation for data-driven regularization selection, many coefficients, real data and more general optimization methods.",
          "ja": "データに基づく正則化強度の選択、多数係数、実測データ、より一般的な最適化法の独立検証。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/nonlinear-equation-steps/#optimization",
          "ja": "/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#optimization"
        },
        "references": [
          {
            "label": "A new approach to variable metric algorithms (1970)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1093/comjnl/13.3.317"
          },
          {
            "label": "Minimization of functions having Lipschitz continuous first partial derivatives (1966)",
            "scope": "Original sufficient-decrease and backtracking construction; the detailed chapter distinguishes the local projected implementation from the original theorem.",
            "url": "https://doi.org/10.2140/pjm.1966.16.1"
          },
          {
            "label": "Regularization Tools, Version 4.1 manual (March 2008)",
            "scope": "Author official manual; the detailed chapter records the selected SVD and standard-form Tikhonov/nonzero-prior passages consulted. The local Bratu implementation is independent of the MATLAB toolbox.",
            "url": "https://www.imm.dtu.dk/~pcha/Regutools/RTv4manual.pdf"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Fit Bratu coefficients from synthetic observations and verify two-parameter adjoint gradients, regularization bias, data-sensitivity singular values and nonidentifiable observations. Additional fixed examples: Bratu comparisons of GN, LM and bounded least squares, BFGS and three-pair L-BFGS at known minima, Noise, model discrepancy and finite gamma paths. See each release for assumptions and checked scope.",
          "ja": "Bratuの合成観測から係数を推定し、2パラメータの随伴勾配、正則化の偏り、観測感度の特異値と識別不能例を検証する。 追加固定例：GN・LMと有界最小二乗のBratu比較、既知最小点でのBFGSと3組L-BFGS、雑音・モデル差と有限γ経路の正則化。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method.",
                "ja": "小さい滑らかな分枝の局所比較。SciPy最適化ライブラリは参照側でも共有し、大域最小・一意性を証明しません。LMに箱制約があるとは説明しません。"
              },
              {
                "en": "No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread.",
                "ja": "厳密線形探索ではないためn反復終了や一般的Rosenbrock大域収束を主張しません。原著選択箇所は弱Wolfeであり、本例のstrong Wolfeと区別。Fletcher1970本文は未読です。"
              },
              {
                "en": "Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.",
                "ja": "楕円は選択γを固定した局所Gauss–Newton線形モデルのplug-inです。非線形残差の二階微分、γ選択のランダム性、選択事象で条件づけた共分散、事後分布、被覆率を扱いません。全γ連続経路・実測データも未検証。"
              }
            ],
            "release": {
              "case_ids": [
                "bratu-gn-lm-bounds",
                "bfgs-lbfgs-controls",
                "bratu-noise-regularization"
              ],
              "edition": "2026-11-24",
              "group": "inverse-optimization"
            },
            "scope": {
              "en": "Additional fixed examples: Bratu comparisons of GN, LM and bounded least squares, BFGS and three-pair L-BFGS at known minima, Noise, model discrepancy and finite gamma paths. See each release for assumptions and checked scope.",
              "ja": "追加固定例：GN・LMと有界最小二乗のBratu比較、既知最小点でのBFGSと3組L-BFGS、雑音・モデル差と有限γ経路の正則化。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless state, coordinate and coefficients. Observation weights and parameter scales are explicit; singular values and regularization strengths depend on those scales.",
        "units_ja": "状態・座標・係数は無次元。観測重みとパラメータ尺度を明記し、特異値と正則化強度の尺度依存を区別する。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/121",
        "record_sha256": "ca0cac98173d1f609c8e5b502270659baa8c1101f1dca09f358e38febc629753",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/nonlinear-equation-steps/#optimization",
      "ja": "/numerical-methods-atlas/ja/read/nonlinear-equation-steps/#optimization"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Fit Bratu coefficients from synthetic observations and verify two-parameter adjoint gradients, regularization bias, data-sensitivity singular values and nonidentifiable observations. Additional fixed examples: Bratu comparisons of GN, LM and bounded least squares, BFGS and three-pair L-BFGS at known minima, Noise, model discrepancy and finite gamma paths. See each release for assumptions and checked scope. Educational tests use small smooth lower-branch Bratu problems and fixed synthetic observations. They cover two spatial coefficients, Tikhonov regularization, local data-sensitivity SVD, rank loss with central observations and reflection ambiguity. Prior selection through regularization does not add observational information. Real data, high-dimensional function estimation, global uniqueness, statistical confidence intervals and quasi-Newton methods generally are outside scope. The preceding limitations describe earlier editions. This additional release: A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method. No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread. Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.",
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
      "title": "Gradient and quasi-Newton optimization",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-optimization"
    },
    "coverage": "Resource metadata for method optimization. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_optimization.md",
        "id": {
          "type": "local",
          "value": "nma-method-optimization-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Fit Bratu coefficients from synthetic observations and verify two-parameter adjoint gradients, regularization bias, data-sensitivity singular values and nonidentifiable observations. Additional fixed examples: Bratu comparisons of GN, LM and bounded least squares, BFGS and three-pair L-BFGS at known minima, Noise, model discrepancy and finite gamma paths. See each release for assumptions and checked scope. Educational tests use small smooth lower-branch Bratu problems and fixed synthetic observations. They cover two spatial coefficients, Tikhonov regularization, local data-sensitivity SVD, rank loss with central observations and reflection ambiguity. Prior selection through regularization does not add observational information. Real data, high-dimensional function estimation, global uniqueness, statistical confidence intervals and quasi-Newton methods generally are outside scope. The preceding limitations describe earlier editions. This additional release: A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method. No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread. Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.",
        "keywords": [
          "method",
          "optimization",
          "勾配法・準Newton法",
          "Gradient and quasi-Newton optimization",
          "数値最適化",
          "勾配降下法",
          "準Newton法",
          "準ニュートン法",
          "gradient descent",
          "quasi Newton",
          "Bratu",
          "λ推定",
          "パラメータ推定",
          "逆問題",
          "inverse problem",
          "parameter identification",
          "projected gradient",
          "Armijo",
          "複数パラメータ推定",
          "正則化",
          "識別可能性",
          "Tikhonov regularization",
          "identifiability",
          "singular values",
          "multi-parameter inverse problem",
          "nma-method-optimization"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Gradient and quasi-Newton optimization",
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
  "id": "nma-method-optimization",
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
    "optimization",
    "勾配法・準Newton法",
    "Gradient and quasi-Newton optimization",
    "数値最適化",
    "勾配降下法",
    "準Newton法",
    "準ニュートン法",
    "gradient descent",
    "quasi Newton",
    "Bratu",
    "λ推定",
    "パラメータ推定",
    "逆問題",
    "inverse problem",
    "parameter identification",
    "projected gradient",
    "Armijo",
    "複数パラメータ推定",
    "正則化",
    "識別可能性",
    "Tikhonov regularization",
    "identifiability",
    "singular values",
    "multi-parameter inverse problem",
    "nma-method-optimization"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Gradient and quasi-Newton optimization",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-optimization",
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

# Gradient and quasi-Newton optimization

Metadata record describing an atlas method resource. Fit Bratu coefficients from synthetic observations and verify two-parameter adjoint gradients, regularization bias, data-sensitivity singular values and nonidentifiable observations. Additional fixed examples: Bratu comparisons of GN, LM and bounded least squares, BFGS and three-pair L-BFGS at known minima, Noise, model discrepancy and finite gamma paths. See each release for assumptions and checked scope. Educational tests use small smooth lower-branch Bratu problems and fixed synthetic observations. They cover two spatial coefficients, Tikhonov regularization, local data-sensitivity SVD, rank loss with central observations and reflection ambiguity. Prior selection through regularization does not add observational information. Real data, high-dimensional function estimation, global uniqueness, statistical confidence intervals and quasi-Newton methods generally are outside scope. The preceding limitations describe earlier editions. This additional release: A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method. No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread. Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.

## Identity and scope

- Card ID: nma-method-optimization
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/121
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

勾配法・準Newton法

Bratuの合成観測から係数を推定し、2パラメータの随伴勾配、正則化の偏り、観測感度の特異値と識別不能例を検証する。 追加固定例：GN・LMと有界最小二乗のBratu比較、既知最小点でのBFGSと3組L-BFGS、雑音・モデル差と有限γ経路の正則化。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
