---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Domain-aware, double-exponential and sparse-grid quadrature\". Linked methods: Gaussian and adaptive quadrature; Gaussian and adaptive quadrature; Gauss–Kronrod G7/K15; Tanh–sinh double-exponential quadrature; Gaussian and adaptive quadrature; Smolyak sparse-grid quadrature; Gaussian and adaptive quadrature; Gauss–Kronrod G7/K15; Tanh–sinh double-exponential quadrature; Smolyak sparse-grid quadrature. Scope of linked resources: Explicit domain/weight dispatch retains active full_output prefixes. The existing Simpson function is unchanged. Linked equations: Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Mathematical quadrature problems with explicit domains, weights, singularities and finite transformed-sum conventions. Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Linked references: QUADPACK dispatch and finite Simpson companions — references and comparison conditions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh — references and comparison conditions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions — references and comparison conditions; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions — references and checks; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh — references and checks; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions — references and checks; Tensor and Smolyak controls in two to four dimensions. Scope of linked resources: Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Scope of linked resources: Fifteen specialized quadratures and fifteen Simpson companions use fixed inputs. Linked figures: QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-quadrature-controls",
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
      "en": "Domain-aware, double-exponential and sparse-grid quadrature",
      "ja": "領域別・二重指数・疎格子求積"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-quadrature-controls. See the original record for evidence and limitations."
    },
    "records": [
      {
        "association_status": "registered",
        "directories": {
          "code": {
            "name": {
              "en": "Code, inputs and validation",
              "ja": "コード・入力・検証"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=ja"
            }
          },
          "equations": {
            "name": {
              "en": "Equations",
              "ja": "方程式"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja"
            }
          },
          "figures": {
            "name": {
              "en": "Test problems by name and figure",
              "ja": "テスト問題の名前と図"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja"
            }
          },
          "methods": {
            "name": {
              "en": "Methods and code reference",
              "ja": "手法・コードの対応表"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=ja"
            }
          },
          "references": {
            "name": {
              "en": "Exact and reference solutions",
              "ja": "厳密解・参照解"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja"
            }
          }
        },
        "id": "validation-quadrature-controls",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "quadpack-domain-selection",
                "method_ids": [
                  "quadrature"
                ],
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions",
                  "ja": "領域別QUADPACKと有限Simpson対照"
                },
                "note": {
                  "en": "Fifteen specialized quadratures and fifteen Simpson companions use fixed inputs.",
                  "ja": "15本の特殊化求積と15本のSimpson対照を固定入力で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "gk15-double-exponential",
                "method_ids": [
                  "quadrature",
                  "gauss-kronrod",
                  "tanh-sinh"
                ],
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh",
                  "ja": "G7/K15と有限区間tanh-sinh"
                },
                "note": {
                  "en": "Nine adaptive GK rows and twenty-four fixed DE sums are compared.",
                  "ja": "9本の適応GKと24本の固定DE和を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "tensor-smolyak-dimensions",
                "method_ids": [
                  "quadrature",
                  "smolyak-sparse-grid"
                ],
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions",
                  "ja": "2〜4次元テンソル・Smolyak対照"
                },
                "note": {
                  "en": "Forty-two fixed cubatures compare a smooth product and an interaction product.",
                  "ja": "滑らかな積と相互作用積の42本の固定cubatureを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "quadpack-domain-selection",
                "id": "definite-integrals",
                "name": {
                  "en": "Finite, improper and multivariate definite integrals",
                  "ja": "有限・無限・多変数の定積分"
                },
                "note": {
                  "en": "Mathematical quadrature problems with explicit domains, weights, singularities and finite transformed-sum conventions. Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0.",
                  "ja": "領域・重み・特異性と有限変換和の定義を確認する数学的求積問題です。 無限Gaussian、有限振動2周波数、半無限Fourier、内部特異点。絶対公差1e-6/1e-8/1e-10、epsrel=0。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#definite-integrals-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#definite-integrals-ja"
                }
              },
              {
                "context_problem_id": "gk15-double-exponential",
                "id": "definite-integrals",
                "name": {
                  "en": "Finite, improper and multivariate definite integrals",
                  "ja": "有限・無限・多変数の定積分"
                },
                "note": {
                  "en": "Mathematical quadrature problems with explicit domains, weights, singularities and finite transformed-sum conventions. Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4.",
                  "ja": "領域・重み・特異性と有限変換和の定義を確認する数学的求積問題です。 exp(x)、x^(-1/3)、−log(x)を[0,1]で積分。h=1/2〜1/16、切断T=3/4。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#definite-integrals-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#definite-integrals-ja"
                }
              },
              {
                "context_problem_id": "tensor-smolyak-dimensions",
                "id": "definite-integrals",
                "name": {
                  "en": "Finite, improper and multivariate definite integrals",
                  "ja": "有限・無限・多変数の定積分"
                },
                "note": {
                  "en": "Mathematical quadrature problems with explicit domains, weights, singularities and finite transformed-sum conventions. The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4.",
                  "ja": "領域・重み・特異性と有限変換和の定義を確認する数学的求積問題です。 [0,1]^d、d=2/3/4。テンソルlevel1/2/3、疎格子level1/2/3/4。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#definite-integrals-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#definite-integrals-ja"
                }
              },
              {
                "id": "definite-integrals",
                "name": {
                  "en": "Finite, improper and multivariate definite integrals",
                  "ja": "有限・無限・多変数の定積分"
                },
                "note": {
                  "en": "Mathematical quadrature problems with explicit domains, weights, singularities and finite transformed-sum conventions.",
                  "ja": "領域・重み・特異性と有限変換和の定義を確認する数学的求積問題です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#definite-integrals-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#definite-integrals-ja"
                }
              },
              {
                "id": "formulation-quadpack-domain-selection",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Explicit domain/weight dispatch retains active full_output prefixes. The existing Simpson function is unchanged.",
                  "ja": "領域と重みを明示しfull_outputの活動prefixを保持。既存Simpson関数は不変。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=en#quadpack-domain-selection-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=ja#quadpack-domain-selection-ja-algorithm"
                }
              },
              {
                "id": "formulation-gk15-double-exponential",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Shared15-node G7 degree13/K15 degree23; DE uses stable logarithmic products and full endpoint weights.",
                  "ja": "共有15節点、G7次数13/K15次数23。DEは安定log式と全端点重みです。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=en#gk15-double-exponential-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=ja#gk15-double-exponential-ja-algorithm"
                }
              },
              {
                "id": "formulation-tensor-smolyak-dimensions",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Canonical dyadic angle keys own shared nodes; signed weights and call ledgers are retained.",
                  "ja": "正規化dyadic角キーで同一節点を所有し、符号付き重みと評価台帳を保持。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=en#tensor-smolyak-dimensions-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=ja#tensor-smolyak-dimensions-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "quadpack-domain-selection",
                "image": {
                  "caption": {
                    "en": "Saved active Fourier contributions and actual errors/call counts The formulas and inputs specify mathematical integration domains and dimensions. Parameter and error axes are not physical spatial coordinates. Passing reproduction checks does not mean that every accuracy goal was met. Original row outcomes: 25 met, 2 unmet and 3 not computable. False/NA outcomes and raw failures are retained.",
                    "ja": "活動Fourier周期の保存寄与と誤差・評価数 数学的な積分領域と次元は式・入力に示します。パラメータや誤差の図軸に物理空間の次元を割り当てません。 再現確認の合格は精度目標の全達成を意味しません。元の目標判定は達成25件・未達2件・計算不能3件です。FALSE/NAと失敗rawを保持します。"
                  },
                  "height": 614,
                  "sha256": "111323aebefd00411d8204b17d38024d3a20920e263f36af487083ecd49259f5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection-preview.png",
                  "width": 1582
                },
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions",
                  "ja": "領域別QUADPACKと有限Simpson対照"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadpack-domain-selection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadpack-domain-selection/?lang=ja"
                }
              },
              {
                "id": "gk15-double-exponential",
                "image": {
                  "caption": {
                    "en": "Saved transformed integrands and finite-window defects; continuous tails are distinct The formulas and inputs specify mathematical integration domains and dimensions. Parameter and error axes are not physical spatial coordinates. Passing reproduction checks does not mean that every accuracy goal was met. Original row outcomes: 26 met, 7 unmet and 0 not computable. False/NA outcomes and raw failures are retained.",
                    "ja": "保存された変換関数と有限窓誤差（連続tailは別量） 数学的な積分領域と次元は式・入力に示します。パラメータや誤差の図軸に物理空間の次元を割り当てません。 再現確認の合格は精度目標の全達成を意味しません。元の目標判定は達成26件・未達7件・計算不能0件です。FALSE/NAと失敗rawを保持します。"
                  },
                  "height": 696,
                  "sha256": "1baba282adda756250570f756dada4aca2ad08a211da1d09f4aa4f012ab8b0dd",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential-preview.png",
                  "width": 2060
                },
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh",
                  "ja": "G7/K15と有限区間tanh-sinh"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gk15-double-exponential/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gk15-double-exponential/?lang=ja"
                }
              },
              {
                "id": "tensor-smolyak-dimensions",
                "image": {
                  "caption": {
                    "en": "Actual two-dimensional nodes and signed integration weights The formulas and inputs specify mathematical integration domains and dimensions. Parameter and error axes are not physical spatial coordinates. Passing reproduction checks does not mean that every accuracy goal was met. Original row outcomes: 24 met, 18 unmet and 0 not computable. False/NA outcomes and raw failures are retained.",
                    "ja": "実2次元節点と符号付き積分重み 数学的な積分領域と次元は式・入力に示します。パラメータや誤差の図軸に物理空間の次元を割り当てません。 再現確認の合格は精度目標の全達成を意味しません。元の目標判定は達成24件・未達18件・計算不能0件です。FALSE/NAと失敗rawを保持します。"
                  },
                  "height": 633,
                  "sha256": "8f0c7101b7ca3062e0789fb9a658f58542024b566a8fafdc38e6a2a9d4263147",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions-preview.png",
                  "width": 1571
                },
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions",
                  "ja": "2〜4次元テンソル・Smolyak対照"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/tensor-smolyak-dimensions/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/tensor-smolyak-dimensions/?lang=ja"
                }
              },
              {
                "id": "quadpack-domain-selection",
                "image": {
                  "caption": {
                    "en": "QUADPACK dispatch and finite Simpson companions: saved validation figure for this execution.",
                    "ja": "領域別QUADPACKと有限Simpson対照：この実行例の保存済み検証図。"
                  },
                  "height": 1098,
                  "kind": "case-validation",
                  "sha256": "9b45e3cc69ef7af27848683d0e7955c215c90da800cd6313d092f0afba36bd5f",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png",
                  "width": 2058
                },
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions",
                  "ja": "領域別QUADPACKと有限Simpson対照"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "quadpack-domain-selection",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png"
                }
              },
              {
                "id": "gk15-double-exponential",
                "image": {
                  "caption": {
                    "en": "G7/K15 and finite-interval tanh-sinh: saved validation figure for this execution.",
                    "ja": "G7/K15と有限区間tanh-sinh：この実行例の保存済み検証図。"
                  },
                  "height": 628,
                  "kind": "case-validation",
                  "sha256": "54eff6035d84c6fa0bed04722537c85d31653911b6b1196391ea6d538f00cb7e",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png",
                  "width": 2060
                },
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh",
                  "ja": "G7/K15と有限区間tanh-sinh"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "gk15-double-exponential",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png"
                }
              },
              {
                "id": "tensor-smolyak-dimensions",
                "image": {
                  "caption": {
                    "en": "Tensor and Smolyak controls in two to four dimensions: saved validation figure for this execution.",
                    "ja": "2〜4次元テンソル・Smolyak対照：この実行例の保存済み検証図。"
                  },
                  "height": 669,
                  "kind": "case-validation",
                  "sha256": "3f503ee0571df93719f30817552dc5f8152a5042975319acd9a450599f2ecbdc",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png",
                  "width": 2060
                },
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions",
                  "ja": "2〜4次元テンソル・Smolyak対照"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "tensor-smolyak-dimensions",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "quadpack-domain-selection",
                "id": "quadrature",
                "name": {
                  "en": "Gaussian and adaptive quadrature",
                  "ja": "Gauss求積・適応積分"
                },
                "note": {
                  "en": "Explicit domain/weight dispatch retains active full_output prefixes. The existing Simpson function is unchanged.",
                  "ja": "領域と重みを明示しfull_outputの活動prefixを保持。既存Simpson関数は不変。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=ja"
                }
              },
              {
                "context_problem_id": "gk15-double-exponential",
                "id": "quadrature",
                "name": {
                  "en": "Gaussian and adaptive quadrature",
                  "ja": "Gauss求積・適応積分"
                },
                "note": {
                  "en": "Shared15-node G7 degree13/K15 degree23; DE uses stable logarithmic products and full endpoint weights.",
                  "ja": "共有15節点、G7次数13/K15次数23。DEは安定log式と全端点重みです。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=ja"
                }
              },
              {
                "context_problem_id": "gk15-double-exponential",
                "id": "gauss-kronrod",
                "name": {
                  "en": "Gauss–Kronrod G7/K15",
                  "ja": "Gauss–Kronrod G7/K15"
                },
                "note": {
                  "en": "Shared15-node G7 degree13/K15 degree23; DE uses stable logarithmic products and full endpoint weights.",
                  "ja": "共有15節点、G7次数13/K15次数23。DEは安定log式と全端点重みです。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-kronrod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-kronrod/?lang=ja"
                }
              },
              {
                "context_problem_id": "gk15-double-exponential",
                "id": "tanh-sinh",
                "name": {
                  "en": "Tanh–sinh double-exponential quadrature",
                  "ja": "tanh–sinh二重指数求積"
                },
                "note": {
                  "en": "Shared15-node G7 degree13/K15 degree23; DE uses stable logarithmic products and full endpoint weights.",
                  "ja": "共有15節点、G7次数13/K15次数23。DEは安定log式と全端点重みです。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tanh-sinh/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tanh-sinh/?lang=ja"
                }
              },
              {
                "context_problem_id": "tensor-smolyak-dimensions",
                "id": "quadrature",
                "name": {
                  "en": "Gaussian and adaptive quadrature",
                  "ja": "Gauss求積・適応積分"
                },
                "note": {
                  "en": "Canonical dyadic angle keys own shared nodes; signed weights and call ledgers are retained.",
                  "ja": "正規化dyadic角キーで同一節点を所有し、符号付き重みと評価台帳を保持。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=ja"
                }
              },
              {
                "context_problem_id": "tensor-smolyak-dimensions",
                "id": "smolyak-sparse-grid",
                "name": {
                  "en": "Smolyak sparse-grid quadrature",
                  "ja": "Smolyak疎格子求積"
                },
                "note": {
                  "en": "Canonical dyadic angle keys own shared nodes; signed weights and call ledgers are retained.",
                  "ja": "正規化dyadic角キーで同一節点を所有し、符号付き重みと評価台帳を保持。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/smolyak-sparse-grid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/smolyak-sparse-grid/?lang=ja"
                }
              },
              {
                "id": "quadrature",
                "name": {
                  "en": "Gaussian and adaptive quadrature",
                  "ja": "Gauss求積・適応積分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=ja"
                }
              },
              {
                "id": "gauss-kronrod",
                "name": {
                  "en": "Gauss–Kronrod G7/K15",
                  "ja": "Gauss–Kronrod G7/K15"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-kronrod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-kronrod/?lang=ja"
                }
              },
              {
                "id": "tanh-sinh",
                "name": {
                  "en": "Tanh–sinh double-exponential quadrature",
                  "ja": "tanh–sinh二重指数求積"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tanh-sinh/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tanh-sinh/?lang=ja"
                }
              },
              {
                "id": "smolyak-sparse-grid",
                "name": {
                  "en": "Smolyak sparse-grid quadrature",
                  "ja": "Smolyak疎格子求積"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/smolyak-sparse-grid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/smolyak-sparse-grid/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-quadpack-domain-selection",
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions — references and comparison conditions",
                  "ja": "領域別QUADPACKと有限Simpson対照：参照・比較条件"
                },
                "note": {
                  "en": "Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value.",
                  "ja": "独立の解析区間参照と実callback数を照合します。有限Gaussianは点値でなく厳密区間です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadpack-domain-selection/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadpack-domain-selection/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "quadpack-domain-selection",
                "id": "quadpack-domain-selection",
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions",
                  "ja": "領域別QUADPACKと有限Simpson対照"
                },
                "note": {
                  "en": "Analytic reference Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Singular-node failures and unmet Simpson goals remain visible; error estimates are not general guarantees.",
                  "ja": "解析解 無限Gaussian、有限振動2周波数、半無限Fourier、内部特異点。絶対公差1e-6/1e-8/1e-10、epsrel=0。 Simpsonの特異節点失敗と未達精度を保存し、推定誤差の一般保証にしません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-quadpack-domain-selection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-quadpack-domain-selection-ja"
                }
              },
              {
                "id": "problem-gk15-double-exponential",
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh — references and comparison conditions",
                  "ja": "G7/K15と有限区間tanh-sinh：参照・比較条件"
                },
                "note": {
                  "en": "Analytic interval references separate total error, continuous tail and finite-window defect.",
                  "ja": "解析区間参照で全誤差、連続tail、有限窓誤差を分離します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gk15-double-exponential/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gk15-double-exponential/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "gk15-double-exponential",
                "id": "gk15-double-exponential",
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh",
                  "ja": "G7/K15と有限区間tanh-sinh"
                },
                "note": {
                  "en": "Analytic reference Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4. Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided.",
                  "ja": "解析解 exp(x)、x^(-1/3)、−log(x)を[0,1]で積分。h=1/2〜1/16、切断T=3/4。 半無限exp-sinh/全実線sinh-sinhは未実装。無限台形SUMの省略項のboundは提供しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gk15-double-exponential-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gk15-double-exponential-ja"
                }
              },
              {
                "id": "problem-tensor-smolyak-dimensions",
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions — references and comparison conditions",
                  "ja": "2〜4次元テンソル・Smolyak対照：参照・比較条件"
                },
                "note": {
                  "en": "Analytic integrals are distinct from companion Delta/combination assembly; interaction underresolution at L<d remains visible.",
                  "ja": "解析積分と独立Delta/combination組立を区別し、L<dの相互作用未解像を可視化。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/tensor-smolyak-dimensions/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/tensor-smolyak-dimensions/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "tensor-smolyak-dimensions",
                "id": "tensor-smolyak-dimensions",
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions",
                  "ja": "2〜4次元テンソル・Smolyak対照"
                },
                "note": {
                  "en": "Analytic reference The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4. No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space.",
                  "ja": "解析解 [0,1]^d、d=2/3/4。テンソルlevel1/2/3、疎格子level1/2/3/4。 一般の誤差単調性、常時正重み、疎格子の費用優位は主張しません。物理PDEの空間ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-tensor-smolyak-dimensions-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-tensor-smolyak-dimensions-ja"
                }
              },
              {
                "id": "quadpack-domain-selection",
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions",
                  "ja": "領域別QUADPACKと有限Simpson対照"
                },
                "note": {
                  "en": "Analytic reference Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0.",
                  "ja": "解析解 無限Gaussian、有限振動2周波数、半無限Fourier、内部特異点。絶対公差1e-6/1e-8/1e-10、epsrel=0。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-quadpack-domain-selection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-quadpack-domain-selection-ja"
                }
              },
              {
                "id": "gk15-double-exponential",
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh",
                  "ja": "G7/K15と有限区間tanh-sinh"
                },
                "note": {
                  "en": "Analytic reference Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4.",
                  "ja": "解析解 exp(x)、x^(-1/3)、−log(x)を[0,1]で積分。h=1/2〜1/16、切断T=3/4。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gk15-double-exponential-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gk15-double-exponential-ja"
                }
              },
              {
                "id": "tensor-smolyak-dimensions",
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions",
                  "ja": "2〜4次元テンソル・Smolyak対照"
                },
                "note": {
                  "en": "Analytic reference The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4.",
                  "ja": "解析解 [0,1]^d、d=2/3/4。テンソルlevel1/2/3、疎格子level1/2/3/4。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-tensor-smolyak-dimensions-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-tensor-smolyak-dimensions-ja"
                }
              },
              {
                "id": "validation-quadpack-domain-selection",
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions — references and checks",
                  "ja": "領域別QUADPACKと有限Simpson対照：参照・検証"
                },
                "note": {
                  "en": "Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value.",
                  "ja": "独立の解析区間参照と実callback数を照合します。有限Gaussianは点値でなく厳密区間です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=en#quadpack-domain-selection-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=ja#quadpack-domain-selection-ja-validation"
                }
              },
              {
                "context_execution_id": "quadpack-domain-selection",
                "id": "quadpack-domain-selection",
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions",
                  "ja": "領域別QUADPACKと有限Simpson対照"
                },
                "note": {
                  "en": "Analytic reference Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Singular-node failures and unmet Simpson goals remain visible; error estimates are not general guarantees.",
                  "ja": "解析解 無限Gaussian、有限振動2周波数、半無限Fourier、内部特異点。絶対公差1e-6/1e-8/1e-10、epsrel=0。 Simpsonの特異節点失敗と未達精度を保存し、推定誤差の一般保証にしません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-quadpack-domain-selection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-quadpack-domain-selection-ja"
                }
              },
              {
                "id": "validation-gk15-double-exponential",
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh — references and checks",
                  "ja": "G7/K15と有限区間tanh-sinh：参照・検証"
                },
                "note": {
                  "en": "Analytic interval references separate total error, continuous tail and finite-window defect.",
                  "ja": "解析区間参照で全誤差、連続tail、有限窓誤差を分離します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=en#gk15-double-exponential-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=ja#gk15-double-exponential-ja-validation"
                }
              },
              {
                "context_execution_id": "gk15-double-exponential",
                "id": "gk15-double-exponential",
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh",
                  "ja": "G7/K15と有限区間tanh-sinh"
                },
                "note": {
                  "en": "Analytic reference Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4. Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided.",
                  "ja": "解析解 exp(x)、x^(-1/3)、−log(x)を[0,1]で積分。h=1/2〜1/16、切断T=3/4。 半無限exp-sinh/全実線sinh-sinhは未実装。無限台形SUMの省略項のboundは提供しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gk15-double-exponential-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gk15-double-exponential-ja"
                }
              },
              {
                "id": "validation-tensor-smolyak-dimensions",
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions — references and checks",
                  "ja": "2〜4次元テンソル・Smolyak対照：参照・検証"
                },
                "note": {
                  "en": "Analytic integrals are distinct from companion Delta/combination assembly; interaction underresolution at L<d remains visible.",
                  "ja": "解析積分と独立Delta/combination組立を区別し、L<dの相互作用未解像を可視化。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=en#tensor-smolyak-dimensions-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=ja#tensor-smolyak-dimensions-ja-validation"
                }
              },
              {
                "context_execution_id": "tensor-smolyak-dimensions",
                "id": "tensor-smolyak-dimensions",
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions",
                  "ja": "2〜4次元テンソル・Smolyak対照"
                },
                "note": {
                  "en": "Analytic reference The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4. No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space.",
                  "ja": "解析解 [0,1]^d、d=2/3/4。テンソルlevel1/2/3、疎格子level1/2/3/4。 一般の誤差単調性、常時正重み、疎格子の費用優位は主張しません。物理PDEの空間ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-tensor-smolyak-dimensions-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-tensor-smolyak-dimensions-ja"
                }
              }
            ]
          },
          "id": "validation-quadrature-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare fixed integrals with domain-aware methods, separating estimated errors, actual errors, budget exits and underresolution controls.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 固定した積分を適用条件に応じて比較し、推定誤差・実誤差・予算終了・未解像対照を区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-quadrature-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-quadrature-controls/"
        },
        "title": {
          "en": "Domain-aware, double-exponential and sparse-grid quadrature",
          "ja": "領域別・二重指数・疎格子求積"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "chapter",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/reading-resources.json",
        "pointer": "/chapters/validation-quadrature-controls",
        "record_sha256": "a58a0cd76f0947868465b06a3708fa136c0363efdaeb2227204b8ec7419efc4a",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-quadrature-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-quadrature-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Domain-aware, double-exponential and sparse-grid quadrature\". Linked methods: Gaussian and adaptive quadrature; Gaussian and adaptive quadrature; Gauss–Kronrod G7/K15; Tanh–sinh double-exponential quadrature; Gaussian and adaptive quadrature; Smolyak sparse-grid quadrature; Gaussian and adaptive quadrature; Gauss–Kronrod G7/K15; Tanh–sinh double-exponential quadrature; Smolyak sparse-grid quadrature. Scope of linked resources: Explicit domain/weight dispatch retains active full_output prefixes. The existing Simpson function is unchanged. Linked equations: Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Mathematical quadrature problems with explicit domains, weights, singularities and finite transformed-sum conventions. Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Linked references: QUADPACK dispatch and finite Simpson companions — references and comparison conditions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh — references and comparison conditions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions — references and comparison conditions; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions — references and checks; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh — references and checks; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions — references and checks; Tensor and Smolyak controls in two to four dimensions. Scope of linked resources: Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Scope of linked resources: Fifteen specialized quadratures and fifteen Simpson companions use fixed inputs. Linked figures: QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Domain-aware, double-exponential and sparse-grid quadrature",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-quadrature-controls"
    },
    "coverage": "Resource metadata for chapter validation-quadrature-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_quadrature_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-quadrature-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Domain-aware, double-exponential and sparse-grid quadrature\". Linked methods: Gaussian and adaptive quadrature; Gaussian and adaptive quadrature; Gauss–Kronrod G7/K15; Tanh–sinh double-exponential quadrature; Gaussian and adaptive quadrature; Smolyak sparse-grid quadrature; Gaussian and adaptive quadrature; Gauss–Kronrod G7/K15; Tanh–sinh double-exponential quadrature; Smolyak sparse-grid quadrature. Scope of linked resources: Explicit domain/weight dispatch retains active full_output prefixes. The existing Simpson function is unchanged. Linked equations: Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Mathematical quadrature problems with explicit domains, weights, singularities and finite transformed-sum conventions. Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Linked references: QUADPACK dispatch and finite Simpson companions — references and comparison conditions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh — references and comparison conditions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions — references and comparison conditions; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions — references and checks; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh — references and checks; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions — references and checks; Tensor and Smolyak controls in two to four dimensions. Scope of linked resources: Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Scope of linked resources: Fifteen specialized quadratures and fifteen Simpson companions use fixed inputs. Linked figures: QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-quadrature-controls",
          "領域別・二重指数・疎格子求積",
          "Domain-aware, double-exponential and sparse-grid quadrature",
          "nma-chapter-validation-quadrature-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Domain-aware, double-exponential and sparse-grid quadrature",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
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
  "id": "nma-chapter-validation-quadrature-controls",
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
    "chapter",
    "validation-quadrature-controls",
    "領域別・二重指数・疎格子求積",
    "Domain-aware, double-exponential and sparse-grid quadrature",
    "nma-chapter-validation-quadrature-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Domain-aware, double-exponential and sparse-grid quadrature",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-quadrature-controls",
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

# Domain-aware, double-exponential and sparse-grid quadrature

NaN metadata entry for the chapter "Domain-aware, double-exponential and sparse-grid quadrature". Linked methods: Gaussian and adaptive quadrature; Gaussian and adaptive quadrature; Gauss–Kronrod G7/K15; Tanh–sinh double-exponential quadrature; Gaussian and adaptive quadrature; Smolyak sparse-grid quadrature; Gaussian and adaptive quadrature; Gauss–Kronrod G7/K15; Tanh–sinh double-exponential quadrature; Smolyak sparse-grid quadrature. Scope of linked resources: Explicit domain/weight dispatch retains active full_output prefixes. The existing Simpson function is unchanged. Linked equations: Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; Finite, improper and multivariate definite integrals; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Mathematical quadrature problems with explicit domains, weights, singularities and finite transformed-sum conventions. Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Linked references: QUADPACK dispatch and finite Simpson companions — references and comparison conditions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh — references and comparison conditions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions — references and comparison conditions; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions — references and checks; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh — references and checks; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions — references and checks; Tensor and Smolyak controls in two to four dimensions. Scope of linked resources: Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Scope of linked resources: Fifteen specialized quadratures and fifteen Simpson companions use fixed inputs. Linked figures: QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-quadrature-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-quadrature-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

領域別・二重指数・疎格子求積



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
