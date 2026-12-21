---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Reverse mode, HVPs and nonsmooth branches\". Linked methods: Automatic differentiation; Automatic differentiation; Automatic differentiation; Automatic differentiation. Scope of linked resources: Accumulate cotangents in reverse topological order with a separate forward directional path. Linked equations: Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; Finite-dimensional nonlinear maps, roots and differential actions; Finite-dimensional nonlinear maps, roots and differential actions; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract. Linked references: Original reverse-mode VJP and JVP/VJP duality — references and comparison conditions; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Hessian-vector products and fixed-state versus implicit derivatives — references and comparison conditions; Independent references for fixed-state HVPs and second-order implicit rules; Derivative scope at kinks, branches and stopping decisions — references and comparison conditions; Nonsmooth discrete maps: directional derivatives and executed traces; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Independent references for fixed-state HVPs and second-order implicit rules; Nonsmooth discrete maps: directional derivatives and executed traces; Original reverse-mode VJP and JVP/VJP duality — references and checks; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Hessian-vector products and fixed-state versus implicit derivatives — references and checks; Independent references for fixed-state HVPs and second-order implicit rules; Derivative scope at kinks, branches and stopping decisions — references and checks; Nonsmooth discrete maps: directional derivatives and executed traces. Scope of linked resources: Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct. Linked code: Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions. Scope of linked resources: Check a genuine reverse tape, including repeated-index gather and broadcast, against independent Jacobians. Linked figures: Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions; Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-reverse-higher-ad",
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
      "en": "Reverse mode, HVPs and nonsmooth branches",
      "ja": "逆モード・HVP・非滑らか分岐の微分"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-reverse-higher-ad. See the original record for evidence and limitations."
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
        "id": "validation-reverse-higher-ad",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "reverse-vjp-duality",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Original reverse-mode VJP and JVP/VJP duality",
                  "ja": "独自逆モードVJPとJVP/VJP双対性"
                },
                "note": {
                  "en": "Check a genuine reverse tape, including repeated-index gather and broadcast, against independent Jacobians.",
                  "ja": "重複gatherとbroadcastを含む真の逆tapeを独立Jacobianと照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "hessian-vector-products",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Hessian-vector products and fixed-state versus implicit derivatives",
                  "ja": "HVPと状態固定・陰関数全微分の区別"
                },
                "note": {
                  "en": "Check forward-over-reverse HVPs and second-order implicit rules against separate independent references.",
                  "ja": "forward-over-reverse HVPと二階陰関数則を別々の独立参照へ照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "kink-branch-derivatives",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Derivative scope at kinks, branches and stopping decisions",
                  "ja": "非滑らか点・分岐・停止条件の微分範囲"
                },
                "note": {
                  "en": "Distinguish classical, one-sided directional and executed-trace derivatives at fixed kinks and stopping switches.",
                  "ja": "古典微分・一方向微分・実行trace微分を、kinkと停止分岐の固定例で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "reverse-vjp-duality",
                "id": "finite-dimensional-nonlinear-map",
                "name": {
                  "en": "Finite-dimensional nonlinear maps, roots and differential actions",
                  "ja": "有限次元非線形写像・根と微分作用"
                },
                "note": {
                  "en": "Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract.",
                  "ja": "有限の代数写像に対する根・JVP/VJP・HVP・分岐規約です。nは空間次元ではなく変数数で、非滑らか点に古典微分を強制しません。 小さな固定入力・実数・無次元。詳しい入力と適用範囲は対応する契約に限定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-nonlinear-map-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-nonlinear-map-ja"
                }
              },
              {
                "context_problem_id": "reverse-vjp-duality",
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。 小さな固定入力・実数・無次元。詳しい入力と適用範囲は対応する契約に限定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "context_problem_id": "hessian-vector-products",
                "id": "finite-dimensional-nonlinear-map",
                "name": {
                  "en": "Finite-dimensional nonlinear maps, roots and differential actions",
                  "ja": "有限次元非線形写像・根と微分作用"
                },
                "note": {
                  "en": "Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract.",
                  "ja": "有限の代数写像に対する根・JVP/VJP・HVP・分岐規約です。nは空間次元ではなく変数数で、非滑らか点に古典微分を強制しません。 小さな固定入力・実数・無次元。詳しい入力と適用範囲は対応する契約に限定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-nonlinear-map-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-nonlinear-map-ja"
                }
              },
              {
                "context_problem_id": "hessian-vector-products",
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。 小さな固定入力・実数・無次元。詳しい入力と適用範囲は対応する契約に限定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "context_problem_id": "kink-branch-derivatives",
                "id": "finite-dimensional-nonlinear-map",
                "name": {
                  "en": "Finite-dimensional nonlinear maps, roots and differential actions",
                  "ja": "有限次元非線形写像・根と微分作用"
                },
                "note": {
                  "en": "Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract.",
                  "ja": "有限の代数写像に対する根・JVP/VJP・HVP・分岐規約です。nは空間次元ではなく変数数で、非滑らか点に古典微分を強制しません。 小さな固定入力・実数・無次元。詳しい入力と適用範囲は対応する契約に限定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-nonlinear-map-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-nonlinear-map-ja"
                }
              },
              {
                "id": "finite-dimensional-nonlinear-map",
                "name": {
                  "en": "Finite-dimensional nonlinear maps, roots and differential actions",
                  "ja": "有限次元非線形写像・根と微分作用"
                },
                "note": {
                  "en": "Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points.",
                  "ja": "有限の代数写像に対する根・JVP/VJP・HVP・分岐規約です。nは空間次元ではなく変数数で、非滑らか点に古典微分を強制しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-nonlinear-map-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-nonlinear-map-ja"
                }
              },
              {
                "id": "formulation-reverse-vjp-duality",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Accumulate cotangents in reverse topological order with a separate forward directional path.",
                  "ja": "逆topological順のcotangent加算と独立の前向き方向計算です。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=en#reverse-vjp-duality-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=ja#reverse-vjp-duality-ja-algorithm"
                }
              },
              {
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "id": "formulation-hessian-vector-products",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Transport values, tangents, cotangents and cotangent tangents; solve F/R1/R2 for implicit derivatives.",
                  "ja": "値と方向接線、cotangentとその方向接線を伝播し、陰関数はF/R1/R2を解きます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=en#hessian-vector-products-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=ja#hessian-vector-products-ja-algorithm"
                }
              },
              {
                "id": "formulation-kink-branch-derivatives",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Report strict nondifferentiability explicitly and record the literal top-of-loop stopping branch.",
                  "ja": "strict nondifferentiableを明示し、停止前<=判定の実行分岐だけを記録します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=en#kink-branch-derivatives-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=ja#kink-branch-derivatives-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "reverse-vjp-duality",
                "image": {
                  "caption": {
                    "en": "Independent rectangular Jacobian, actual reverse differentiation error and measured sweep counts for fixed wide maps. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                    "ja": "独立矩形Jacobianと実際の逆微分誤差、固定wide写像の実測sweep数。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
                  },
                  "height": 630,
                  "sha256": "19e54c65550a0c7ed69e9acce2a361658bbd2d8a2863cb6be4b9a48a3f49a2f5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality-preview.png",
                  "width": 900
                },
                "name": {
                  "en": "Original reverse-mode VJP and JVP/VJP duality",
                  "ja": "独自逆モードVJPとJVP/VJP双対性"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reverse-vjp-duality/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reverse-vjp-duality/?lang=ja"
                }
              },
              {
                "id": "hessian-vector-products",
                "image": {
                  "caption": {
                    "en": "Saved HVPs and independent references, with fixed-state and total implicit second derivatives shown separately. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                    "ja": "保存HVPと独立参照、状態固定と陰関数全微分の二階曲率を区別した比較。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
                  },
                  "height": 360,
                  "sha256": "f0f8223d65b5f7cc544797aacb52a93d6c251976f73517d88cbce56f14534a4f",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products-preview.png",
                  "width": 1080
                },
                "name": {
                  "en": "Hessian-vector products and fixed-state versus implicit derivatives",
                  "ja": "HVPと状態固定・陰関数全微分の区別"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hessian-vector-products/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hessian-vector-products/?lang=ja"
                }
              },
              {
                "id": "kink-branch-derivatives",
                "image": {
                  "caption": {
                    "en": "Saved nonsmooth values and stopped-map samples, distinguishing undefined classical derivatives from trace derivatives. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                    "ja": "保存した非滑らか関数値と停止写像、古典微分が未定義な点とtrace微分を分けた表示。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
                  },
                  "height": 360,
                  "sha256": "b299ec917c1c29c046ca5c2bf87e8ea904005f5caf3e39ccf4dd2e5944af5356",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives-preview.png",
                  "width": 1080
                },
                "name": {
                  "en": "Derivative scope at kinks, branches and stopping decisions",
                  "ja": "非滑らか点・分岐・停止条件の微分範囲"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kink-branch-derivatives/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kink-branch-derivatives/?lang=ja"
                }
              },
              {
                "id": "reverse-vjp-duality",
                "image": {
                  "caption": {
                    "en": "Original reverse-mode VJP and JVP/VJP duality: saved validation figure for this execution.",
                    "ja": "独自逆モードVJPとJVP/VJP双対性：この実行例の保存済み検証図。"
                  },
                  "height": 1120,
                  "kind": "case-validation",
                  "sha256": "e75030219736de92e19b2f2ded569a0d19de5fbf3916c1db2ce3d55e9ea0f433",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png",
                  "width": 1600
                },
                "name": {
                  "en": "Original reverse-mode VJP and JVP/VJP duality",
                  "ja": "独自逆モードVJPとJVP/VJP双対性"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "reverse-vjp-duality",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png"
                }
              },
              {
                "id": "hessian-vector-products",
                "image": {
                  "caption": {
                    "en": "Hessian-vector products and fixed-state versus implicit derivatives: saved validation figure for this execution.",
                    "ja": "HVPと状態固定・陰関数全微分の区別：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "b8a41fc333194a9cc5b39df62c894f9ffaaef5827b9375a1ee88e7839d3d6c61",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png",
                  "width": 1920
                },
                "name": {
                  "en": "Hessian-vector products and fixed-state versus implicit derivatives",
                  "ja": "HVPと状態固定・陰関数全微分の区別"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "hessian-vector-products",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png"
                }
              },
              {
                "id": "kink-branch-derivatives",
                "image": {
                  "caption": {
                    "en": "Derivative scope at kinks, branches and stopping decisions: saved validation figure for this execution.",
                    "ja": "非滑らか点・分岐・停止条件の微分範囲：この実行例の保存済み検証図。"
                  },
                  "height": 640,
                  "kind": "case-validation",
                  "sha256": "7fe40a7026b4a60350785f57d21a937604a2a163a5e10da0a23a641de5f173f5",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png",
                  "width": 1920
                },
                "name": {
                  "en": "Derivative scope at kinks, branches and stopping decisions",
                  "ja": "非滑らか点・分岐・停止条件の微分範囲"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "kink-branch-derivatives",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "reverse-vjp-duality",
                "id": "automatic-differentiation",
                "name": {
                  "en": "Automatic differentiation",
                  "ja": "自動微分"
                },
                "note": {
                  "en": "Accumulate cotangents in reverse topological order with a separate forward directional path.",
                  "ja": "逆topological順のcotangent加算と独立の前向き方向計算です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=ja"
                }
              },
              {
                "context_problem_id": "hessian-vector-products",
                "id": "automatic-differentiation",
                "name": {
                  "en": "Automatic differentiation",
                  "ja": "自動微分"
                },
                "note": {
                  "en": "Transport values, tangents, cotangents and cotangent tangents; solve F/R1/R2 for implicit derivatives.",
                  "ja": "値と方向接線、cotangentとその方向接線を伝播し、陰関数はF/R1/R2を解きます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=ja"
                }
              },
              {
                "context_problem_id": "kink-branch-derivatives",
                "id": "automatic-differentiation",
                "name": {
                  "en": "Automatic differentiation",
                  "ja": "自動微分"
                },
                "note": {
                  "en": "Report strict nondifferentiability explicitly and record the literal top-of-loop stopping branch.",
                  "ja": "strict nondifferentiableを明示し、停止前<=判定の実行分岐だけを記録します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=ja"
                }
              },
              {
                "id": "automatic-differentiation",
                "name": {
                  "en": "Automatic differentiation",
                  "ja": "自動微分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-reverse-vjp-duality",
                "name": {
                  "en": "Original reverse-mode VJP and JVP/VJP duality — references and comparison conditions",
                  "ja": "独自逆モードVJPとJVP/VJP双対性：参照・比較条件"
                },
                "note": {
                  "en": "Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct.",
                  "ja": "固定入力・独立参照・保存候補・全判定を同じ120秒予算内で検証します。数値合格と診断用非収束を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reverse-vjp-duality/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reverse-vjp-duality/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "reverse-vjp-duality",
                "id": "reverse-vjp-duality",
                "name": {
                  "en": "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
                  "ja": "離散非線形写像の独立Jacobian・JVP・VJP"
                },
                "note": {
                  "en": "Analytic reference The fixed R4-to-R3 map includes repeated-index gather[0,0,2] and scalar broadcast. Wide maps and fixed Bratu states have sizes 7 and 31. Euclidean pullbacks and adjoints under specified SPD metrics are distinct. Not a general NumPy/JAX replacement or complex AD system.",
                  "ja": "解析解 固定R4→R3写像は重複gather[0,0,2]とscalar broadcastを含みます。wide写像と固定Bratu状態はサイズ7/31。Euclidean pullbackと指定SPD計量の随伴を区別します。 一般のNumPy/JAX置換や複素数ADではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-reverse-vjp-duality-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-reverse-vjp-duality-ja"
                }
              },
              {
                "id": "problem-hessian-vector-products",
                "name": {
                  "en": "Hessian-vector products and fixed-state versus implicit derivatives — references and comparison conditions",
                  "ja": "HVPと状態固定・陰関数全微分の区別：参照・比較条件"
                },
                "note": {
                  "en": "Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct.",
                  "ja": "固定入力・独立参照・保存候補・全判定を同じ120秒予算内で検証します。数値合格と診断用非収束を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hessian-vector-products/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hessian-vector-products/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "hessian-vector-products",
                "id": "hessian-vector-products",
                "name": {
                  "en": "Independent references for fixed-state HVPs and second-order implicit rules",
                  "ja": "固定状態HVPと二階陰関数則の独立参照"
                },
                "note": {
                  "en": "Analytic reference Use a four-variable dyadic quadratic and fixed-state Bratu energies of sizes 7 and 31. A separate positive implicit branch u²-theta=0 is solved at theta 4 from initial u 3, distinguishing fixed-state partials from total derivatives. No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives.",
                  "ja": "解析解 4変数のdyadic二次関数とサイズ7/31の固定Bratu energyを用います。別の正枝陰関数u²−θ=0はθ=4、初期値u=3から解き、状態固定偏微分と全微分を分けます。 一般のreduced inverse Hessianや有限Newton traceの数学的陰関数微分とは主張しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hessian-vector-products-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hessian-vector-products-ja"
                }
              },
              {
                "id": "problem-kink-branch-derivatives",
                "name": {
                  "en": "Derivative scope at kinks, branches and stopping decisions — references and comparison conditions",
                  "ja": "非滑らか点・分岐・停止条件の微分範囲：参照・比較条件"
                },
                "note": {
                  "en": "Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct.",
                  "ja": "固定入力・独立参照・保存候補・全判定を同じ120秒予算内で検証します。数値合格と診断用非収束を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kink-branch-derivatives/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/kink-branch-derivatives/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "kink-branch-derivatives",
                "id": "kink-branch-derivatives",
                "name": {
                  "en": "Nonsmooth discrete maps: directional derivatives and executed traces",
                  "ja": "非滑らかな離散写像：一方向微分と実行trace"
                },
                "note": {
                  "en": "Analytic reference Use seven fixed points and directions ±1 for abs, ReLU, clip and a polynomial branch. The stopped iteration starts at x0 = 0, tests |xk - theta| <= 1/8 before updating and allows at mostfive updates. Theta 1/4, 1/2 and 1 are switching points. An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.",
                  "ja": "解析解 abs・ReLU・clip・多項式分岐の固定7点と方向±1を用います。停止反復はx0=0、更新前に|xk−θ|≤1/8を検査し最大5更新。θ=1/4,1/2,1は切替点です。 選択した分岐の微分は普遍的なsubgradientや非滑らかな写像の線形微分ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-kink-branch-derivatives-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-kink-branch-derivatives-ja"
                }
              },
              {
                "id": "reverse-vjp-duality",
                "name": {
                  "en": "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
                  "ja": "離散非線形写像の独立Jacobian・JVP・VJP"
                },
                "note": {
                  "en": "Analytic reference The fixed R4-to-R3 map includes repeated-index gather[0,0,2] and scalar broadcast. Wide maps and fixed Bratu states have sizes 7 and 31. Euclidean pullbacks and adjoints under specified SPD metrics are distinct.",
                  "ja": "解析解 固定R4→R3写像は重複gather[0,0,2]とscalar broadcastを含みます。wide写像と固定Bratu状態はサイズ7/31。Euclidean pullbackと指定SPD計量の随伴を区別します。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-reverse-vjp-duality-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-reverse-vjp-duality-ja"
                }
              },
              {
                "id": "hessian-vector-products",
                "name": {
                  "en": "Independent references for fixed-state HVPs and second-order implicit rules",
                  "ja": "固定状態HVPと二階陰関数則の独立参照"
                },
                "note": {
                  "en": "Analytic reference Use a four-variable dyadic quadratic and fixed-state Bratu energies of sizes 7 and 31. A separate positive implicit branch u²-theta=0 is solved at theta 4 from initial u 3, distinguishing fixed-state partials from total derivatives.",
                  "ja": "解析解 4変数のdyadic二次関数とサイズ7/31の固定Bratu energyを用います。別の正枝陰関数u²−θ=0はθ=4、初期値u=3から解き、状態固定偏微分と全微分を分けます。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hessian-vector-products-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hessian-vector-products-ja"
                }
              },
              {
                "id": "kink-branch-derivatives",
                "name": {
                  "en": "Nonsmooth discrete maps: directional derivatives and executed traces",
                  "ja": "非滑らかな離散写像：一方向微分と実行trace"
                },
                "note": {
                  "en": "Analytic reference Use seven fixed points and directions ±1 for abs, ReLU, clip and a polynomial branch. The stopped iteration starts at x0 = 0, tests |xk - theta| <= 1/8 before updating and allows at mostfive updates. Theta 1/4, 1/2 and 1 are switching points.",
                  "ja": "解析解 abs・ReLU・clip・多項式分岐の固定7点と方向±1を用います。停止反復はx0=0、更新前に|xk−θ|≤1/8を検査し最大5更新。θ=1/4,1/2,1は切替点です。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-kink-branch-derivatives-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-kink-branch-derivatives-ja"
                }
              },
              {
                "id": "validation-reverse-vjp-duality",
                "name": {
                  "en": "Original reverse-mode VJP and JVP/VJP duality — references and checks",
                  "ja": "独自逆モードVJPとJVP/VJP双対性：参照・検証"
                },
                "note": {
                  "en": "Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct.",
                  "ja": "固定入力・独立参照・保存候補・全判定を同じ120秒予算内で検証します。数値合格と診断用非収束を区別します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=en#reverse-vjp-duality-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=ja#reverse-vjp-duality-ja-validation"
                }
              },
              {
                "context_execution_id": "reverse-vjp-duality",
                "id": "reverse-vjp-duality",
                "name": {
                  "en": "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
                  "ja": "離散非線形写像の独立Jacobian・JVP・VJP"
                },
                "note": {
                  "en": "Analytic reference The fixed R4-to-R3 map includes repeated-index gather[0,0,2] and scalar broadcast. Wide maps and fixed Bratu states have sizes 7 and 31. Euclidean pullbacks and adjoints under specified SPD metrics are distinct. Not a general NumPy/JAX replacement or complex AD system.",
                  "ja": "解析解 固定R4→R3写像は重複gather[0,0,2]とscalar broadcastを含みます。wide写像と固定Bratu状態はサイズ7/31。Euclidean pullbackと指定SPD計量の随伴を区別します。 一般のNumPy/JAX置換や複素数ADではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-reverse-vjp-duality-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-reverse-vjp-duality-ja"
                }
              },
              {
                "id": "validation-hessian-vector-products",
                "name": {
                  "en": "Hessian-vector products and fixed-state versus implicit derivatives — references and checks",
                  "ja": "HVPと状態固定・陰関数全微分の区別：参照・検証"
                },
                "note": {
                  "en": "Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct.",
                  "ja": "固定入力・独立参照・保存候補・全判定を同じ120秒予算内で検証します。数値合格と診断用非収束を区別します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=en#hessian-vector-products-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=ja#hessian-vector-products-ja-validation"
                }
              },
              {
                "context_execution_id": "hessian-vector-products",
                "id": "hessian-vector-products",
                "name": {
                  "en": "Independent references for fixed-state HVPs and second-order implicit rules",
                  "ja": "固定状態HVPと二階陰関数則の独立参照"
                },
                "note": {
                  "en": "Analytic reference Use a four-variable dyadic quadratic and fixed-state Bratu energies of sizes 7 and 31. A separate positive implicit branch u²-theta=0 is solved at theta 4 from initial u 3, distinguishing fixed-state partials from total derivatives. No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives.",
                  "ja": "解析解 4変数のdyadic二次関数とサイズ7/31の固定Bratu energyを用います。別の正枝陰関数u²−θ=0はθ=4、初期値u=3から解き、状態固定偏微分と全微分を分けます。 一般のreduced inverse Hessianや有限Newton traceの数学的陰関数微分とは主張しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-hessian-vector-products-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-hessian-vector-products-ja"
                }
              },
              {
                "id": "validation-kink-branch-derivatives",
                "name": {
                  "en": "Derivative scope at kinks, branches and stopping decisions — references and checks",
                  "ja": "非滑らか点・分岐・停止条件の微分範囲：参照・検証"
                },
                "note": {
                  "en": "Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct.",
                  "ja": "固定入力・独立参照・保存候補・全判定を同じ120秒予算内で検証します。数値合格と診断用非収束を区別します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=en#kink-branch-derivatives-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=ja#kink-branch-derivatives-ja-validation"
                }
              },
              {
                "context_execution_id": "kink-branch-derivatives",
                "id": "kink-branch-derivatives",
                "name": {
                  "en": "Nonsmooth discrete maps: directional derivatives and executed traces",
                  "ja": "非滑らかな離散写像：一方向微分と実行trace"
                },
                "note": {
                  "en": "Analytic reference Use seven fixed points and directions ±1 for abs, ReLU, clip and a polynomial branch. The stopped iteration starts at x0 = 0, tests |xk - theta| <= 1/8 before updating and allows at mostfive updates. Theta 1/4, 1/2 and 1 are switching points. An executed-branch derivative is not a universal subgradient or a linear derivative of a nonsmooth map.",
                  "ja": "解析解 abs・ReLU・clip・多項式分岐の固定7点と方向±1を用います。停止反復はx0=0、更新前に|xk−θ|≤1/8を検査し最大5更新。θ=1/4,1/2,1は切替点です。 選択した分岐の微分は普遍的なsubgradientや非滑らかな写像の線形微分ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-kink-branch-derivatives-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-kink-branch-derivatives-ja"
                }
              }
            ]
          },
          "id": "validation-reverse-higher-ad",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Independent hand-derived references check a small original tape, separating fixed-state partials, implicit total derivatives and executed branches.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 小さい独自tapeを独立手計算と照合し、状態固定の偏微分・陰関数全微分・実行分岐を分けます。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-reverse-higher-ad/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/"
        },
        "title": {
          "en": "Reverse mode, HVPs and nonsmooth branches",
          "ja": "逆モード・HVP・非滑らか分岐の微分"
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
        "pointer": "/chapters/validation-reverse-higher-ad",
        "record_sha256": "cae49139f4a6c683c80e62fe322ef5a305ef520527e84c6e99569657830e277d",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-reverse-higher-ad/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Reverse mode, HVPs and nonsmooth branches\". Linked methods: Automatic differentiation; Automatic differentiation; Automatic differentiation; Automatic differentiation. Scope of linked resources: Accumulate cotangents in reverse topological order with a separate forward directional path. Linked equations: Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; Finite-dimensional nonlinear maps, roots and differential actions; Finite-dimensional nonlinear maps, roots and differential actions; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract. Linked references: Original reverse-mode VJP and JVP/VJP duality — references and comparison conditions; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Hessian-vector products and fixed-state versus implicit derivatives — references and comparison conditions; Independent references for fixed-state HVPs and second-order implicit rules; Derivative scope at kinks, branches and stopping decisions — references and comparison conditions; Nonsmooth discrete maps: directional derivatives and executed traces; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Independent references for fixed-state HVPs and second-order implicit rules; Nonsmooth discrete maps: directional derivatives and executed traces; Original reverse-mode VJP and JVP/VJP duality — references and checks; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Hessian-vector products and fixed-state versus implicit derivatives — references and checks; Independent references for fixed-state HVPs and second-order implicit rules; Derivative scope at kinks, branches and stopping decisions — references and checks; Nonsmooth discrete maps: directional derivatives and executed traces. Scope of linked resources: Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct. Linked code: Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions. Scope of linked resources: Check a genuine reverse tape, including repeated-index gather and broadcast, against independent Jacobians. Linked figures: Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions; Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Reverse mode, HVPs and nonsmooth branches",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-reverse-higher-ad"
    },
    "coverage": "Resource metadata for chapter validation-reverse-higher-ad. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_reverse_higher_ad.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-reverse-higher-ad-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Reverse mode, HVPs and nonsmooth branches\". Linked methods: Automatic differentiation; Automatic differentiation; Automatic differentiation; Automatic differentiation. Scope of linked resources: Accumulate cotangents in reverse topological order with a separate forward directional path. Linked equations: Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; Finite-dimensional nonlinear maps, roots and differential actions; Finite-dimensional nonlinear maps, roots and differential actions; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract. Linked references: Original reverse-mode VJP and JVP/VJP duality — references and comparison conditions; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Hessian-vector products and fixed-state versus implicit derivatives — references and comparison conditions; Independent references for fixed-state HVPs and second-order implicit rules; Derivative scope at kinks, branches and stopping decisions — references and comparison conditions; Nonsmooth discrete maps: directional derivatives and executed traces; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Independent references for fixed-state HVPs and second-order implicit rules; Nonsmooth discrete maps: directional derivatives and executed traces; Original reverse-mode VJP and JVP/VJP duality — references and checks; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Hessian-vector products and fixed-state versus implicit derivatives — references and checks; Independent references for fixed-state HVPs and second-order implicit rules; Derivative scope at kinks, branches and stopping decisions — references and checks; Nonsmooth discrete maps: directional derivatives and executed traces. Scope of linked resources: Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct. Linked code: Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions. Scope of linked resources: Check a genuine reverse tape, including repeated-index gather and broadcast, against independent Jacobians. Linked figures: Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions; Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-reverse-higher-ad",
          "逆モード・HVP・非滑らか分岐の微分",
          "Reverse mode, HVPs and nonsmooth branches",
          "nma-chapter-validation-reverse-higher-ad"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Reverse mode, HVPs and nonsmooth branches",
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
  "id": "nma-chapter-validation-reverse-higher-ad",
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
    "validation-reverse-higher-ad",
    "逆モード・HVP・非滑らか分岐の微分",
    "Reverse mode, HVPs and nonsmooth branches",
    "nma-chapter-validation-reverse-higher-ad"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Reverse mode, HVPs and nonsmooth branches",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-reverse-higher-ad",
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

# Reverse mode, HVPs and nonsmooth branches

NaN metadata entry for the chapter "Reverse mode, HVPs and nonsmooth branches". Linked methods: Automatic differentiation; Automatic differentiation; Automatic differentiation; Automatic differentiation. Scope of linked resources: Accumulate cotangents in reverse topological order with a separate forward directional path. Linked equations: Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; Finite-dimensional nonlinear maps, roots and differential actions; Finite-dimensional nonlinear maps, roots and differential actions; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract. Linked references: Original reverse-mode VJP and JVP/VJP duality — references and comparison conditions; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Hessian-vector products and fixed-state versus implicit derivatives — references and comparison conditions; Independent references for fixed-state HVPs and second-order implicit rules; Derivative scope at kinks, branches and stopping decisions — references and comparison conditions; Nonsmooth discrete maps: directional derivatives and executed traces; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Independent references for fixed-state HVPs and second-order implicit rules; Nonsmooth discrete maps: directional derivatives and executed traces; Original reverse-mode VJP and JVP/VJP duality — references and checks; Independent Jacobians, JVPs and VJPs of discrete nonlinear maps; Hessian-vector products and fixed-state versus implicit derivatives — references and checks; Independent references for fixed-state HVPs and second-order implicit rules; Derivative scope at kinks, branches and stopping decisions — references and checks; Nonsmooth discrete maps: directional derivatives and executed traces. Scope of linked resources: Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct. Linked code: Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions. Scope of linked resources: Check a genuine reverse tape, including repeated-index gather and broadcast, against independent Jacobians. Linked figures: Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions; Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-reverse-higher-ad
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-reverse-higher-ad
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

逆モード・HVP・非滑らか分岐の微分



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
