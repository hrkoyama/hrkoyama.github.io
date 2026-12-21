---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Line searches and trust regions from identical starts\". Linked methods: Armijo-damped Newton; Dogleg trust regions for fixed small systems; Armijo-damped Newton; Dogleg trust regions for fixed small systems. Scope of linked resources: Separate the original residual from the scaled merit and retain Euclidean dogleg and trial ledgers. Linked equations: Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem. Scope of linked resources: Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract. Linked references: Line search and trust regions from the same difficult starts — references and comparison conditions; Globalization from identical starts: analytic controls and discrete Bratu corrections; Globalization from identical starts: analytic controls and discrete Bratu corrections; Line search and trust regions from the same difficult starts — references and checks; Globalization from identical starts: analytic controls and discrete Bratu corrections. Scope of linked resources: Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct. Scope of linked resources: Compare Newton, Armijo and dogleg from identical fixed starts, distinguishing roots from stationary nonroots and budget exhaustion. Linked figures: Line search and trust regions from the same difficult starts; Line search and trust regions from the same difficult starts. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-globalization-controls",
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
      "en": "Line searches and trust regions from identical starts",
      "ja": "同じ初期値から線探索と信頼領域を比べる"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-globalization-controls. See the original record for evidence and limitations."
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
        "id": "validation-globalization-controls",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "globalization-difficult-starts",
                "method_ids": [
                  "newton",
                  "dogleg-trust-region"
                ],
                "name": {
                  "en": "Line search and trust regions from the same difficult starts",
                  "ja": "同じ難しい初期値に対する線探索と信頼領域"
                },
                "note": {
                  "en": "Compare Newton, Armijo and dogleg from identical fixed starts, distinguishing roots from stationary nonroots and budget exhaustion.",
                  "ja": "同じ固定初期値からNewton・Armijo・doglegを比較し、真の根と非根停留・予算終了を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "globalization-difficult-starts",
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
                "context_problem_id": "globalization-difficult-starts",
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
                "id": "formulation-globalization-difficult-starts",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Separate the original residual from the scaled merit and retain Euclidean dogleg and trial ledgers.",
                  "ja": "原残差とスケール付きmeritを分離し、Euclidean doglegと全試行ledgerを保存します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=en#globalization-difficult-starts-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=ja#globalization-difficult-starts-ja-algorithm"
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
              }
            ],
            "figures": [
              {
                "id": "globalization-difficult-starts",
                "image": {
                  "caption": {
                    "en": "Saved paths from identical starts, original residuals, trust radii and measured evaluation counts. Failures and nonconvergence remain explicit. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                    "ja": "同一初期値の保存経路、原残差、trust radiusと実測評価回数。失敗・非収束は別記します。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
                  },
                  "height": 720,
                  "sha256": "3bf21a53385abb412ec8cf23b3381150e15c0ab9a0aaebb7816bede00c08fca9",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts-preview.png",
                  "width": 990
                },
                "name": {
                  "en": "Line search and trust regions from the same difficult starts",
                  "ja": "同じ難しい初期値に対する線探索と信頼領域"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/globalization-difficult-starts/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/globalization-difficult-starts/?lang=ja"
                }
              },
              {
                "id": "globalization-difficult-starts",
                "image": {
                  "caption": {
                    "en": "Line search and trust regions from the same difficult starts: saved validation figure for this execution.",
                    "ja": "同じ難しい初期値に対する線探索と信頼領域：この実行例の保存済み検証図。"
                  },
                  "height": 1280,
                  "kind": "case-validation",
                  "sha256": "47b63b55ad7ff1fe1fc698e63b13c7b464a915a2f51a353f9ad3abfa63438feb",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png",
                  "width": 1760
                },
                "name": {
                  "en": "Line search and trust regions from the same difficult starts",
                  "ja": "同じ難しい初期値に対する線探索と信頼領域"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "globalization-difficult-starts",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "globalization-difficult-starts",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "Separate the original residual from the scaled merit and retain Euclidean dogleg and trial ledgers.",
                  "ja": "原残差とスケール付きmeritを分離し、Euclidean doglegと全試行ledgerを保存します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "context_problem_id": "globalization-difficult-starts",
                "id": "dogleg-trust-region",
                "name": {
                  "en": "Dogleg trust regions for fixed small systems",
                  "ja": "小固定系のdogleg信頼領域法"
                },
                "note": {
                  "en": "Separate the original residual from the scaled merit and retain Euclidean dogleg and trial ledgers.",
                  "ja": "原残差とスケール付きmeritを分離し、Euclidean doglegと全試行ledgerを保存します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=ja"
                }
              },
              {
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "id": "dogleg-trust-region",
                "name": {
                  "en": "Dogleg trust regions for fixed small systems",
                  "ja": "小固定系のdogleg信頼領域法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-globalization-difficult-starts",
                "name": {
                  "en": "Line search and trust regions from the same difficult starts — references and comparison conditions",
                  "ja": "同じ難しい初期値に対する線探索と信頼領域：参照・比較条件"
                },
                "note": {
                  "en": "Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct.",
                  "ja": "固定入力・独立参照・保存候補・全判定を同じ120秒予算内で検証します。数値合格と診断用非収束を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/globalization-difficult-starts/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/globalization-difficult-starts/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "globalization-difficult-starts",
                "id": "globalization-difficult-starts",
                "name": {
                  "en": "Globalization from identical starts: analytic controls and discrete Bratu corrections",
                  "ja": "同一初期値の大域化：解析対照と離散Bratu修正"
                },
                "note": {
                  "en": "Finite-grid numerical reference Fixed real dimensionless systems: two Rosenbrock starts and two residual scalings, plus three starts for a 31-interior-node Dirichlet Bratu problem at lambda 3, compared by three methods. The Euclidean state radius is distinct from residual scaling. No all-start guarantee, universal method ranking or equivalence to PETSc implementation.",
                  "ja": "有限格子の数値参照 実数・無次元の固定系。Rosenbrockの2初期値と2残差スケール、31内点・λ=3の同次Dirichlet Bratuの3初期値を3法で比較します。状態半径はEuclideanで、残差スケールとは別です。 全初期値の成功や手法の普遍的優越、PETSc実装との一致を保証しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-globalization-difficult-starts-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-globalization-difficult-starts-ja"
                }
              },
              {
                "id": "globalization-difficult-starts",
                "name": {
                  "en": "Globalization from identical starts: analytic controls and discrete Bratu corrections",
                  "ja": "同一初期値の大域化：解析対照と離散Bratu修正"
                },
                "note": {
                  "en": "Finite-grid numerical reference Fixed real dimensionless systems: two Rosenbrock starts and two residual scalings, plus three starts for a 31-interior-node Dirichlet Bratu problem at lambda 3, compared by three methods. The Euclidean state radius is distinct from residual scaling.",
                  "ja": "有限格子の数値参照 実数・無次元の固定系。Rosenbrockの2初期値と2残差スケール、31内点・λ=3の同次Dirichlet Bratuの3初期値を3法で比較します。状態半径はEuclideanで、残差スケールとは別です。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-globalization-difficult-starts-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-globalization-difficult-starts-ja"
                }
              },
              {
                "id": "validation-globalization-difficult-starts",
                "name": {
                  "en": "Line search and trust regions from the same difficult starts — references and checks",
                  "ja": "同じ難しい初期値に対する線探索と信頼領域：参照・検証"
                },
                "note": {
                  "en": "Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct.",
                  "ja": "固定入力・独立参照・保存候補・全判定を同じ120秒予算内で検証します。数値合格と診断用非収束を区別します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=en#globalization-difficult-starts-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=ja#globalization-difficult-starts-ja-validation"
                }
              },
              {
                "context_execution_id": "globalization-difficult-starts",
                "id": "globalization-difficult-starts",
                "name": {
                  "en": "Globalization from identical starts: analytic controls and discrete Bratu corrections",
                  "ja": "同一初期値の大域化：解析対照と離散Bratu修正"
                },
                "note": {
                  "en": "Finite-grid numerical reference Fixed real dimensionless systems: two Rosenbrock starts and two residual scalings, plus three starts for a 31-interior-node Dirichlet Bratu problem at lambda 3, compared by three methods. The Euclidean state radius is distinct from residual scaling. No all-start guarantee, universal method ranking or equivalence to PETSc implementation.",
                  "ja": "有限格子の数値参照 実数・無次元の固定系。Rosenbrockの2初期値と2残差スケール、31内点・λ=3の同次Dirichlet Bratuの3初期値を3法で比較します。状態半径はEuclideanで、残差スケールとは別です。 全初期値の成功や手法の普遍的優越、PETSc実装との一致を保証しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-globalization-difficult-starts-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-globalization-difficult-starts-ja"
                }
              }
            ]
          },
          "id": "validation-globalization-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Original residuals, scaled merit and complete trial ledgers separate roots, stationary nonroots and budget exhaustion.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 原残差・scaled meritと全試行の記録から、根・非根停留・上限終了を区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-globalization-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-globalization-controls/"
        },
        "title": {
          "en": "Line searches and trust regions from identical starts",
          "ja": "同じ初期値から線探索と信頼領域を比べる"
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
        "pointer": "/chapters/validation-globalization-controls",
        "record_sha256": "96708e6da5014500533a0407749dd3cbcec26b27c929a4eab22db659e9bdf375",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-globalization-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-globalization-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Line searches and trust regions from identical starts\". Linked methods: Armijo-damped Newton; Dogleg trust regions for fixed small systems; Armijo-damped Newton; Dogleg trust regions for fixed small systems. Scope of linked resources: Separate the original residual from the scaled merit and retain Euclidean dogleg and trial ledgers. Linked equations: Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem. Scope of linked resources: Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract. Linked references: Line search and trust regions from the same difficult starts — references and comparison conditions; Globalization from identical starts: analytic controls and discrete Bratu corrections; Globalization from identical starts: analytic controls and discrete Bratu corrections; Line search and trust regions from the same difficult starts — references and checks; Globalization from identical starts: analytic controls and discrete Bratu corrections. Scope of linked resources: Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct. Scope of linked resources: Compare Newton, Armijo and dogleg from identical fixed starts, distinguishing roots from stationary nonroots and budget exhaustion. Linked figures: Line search and trust regions from the same difficult starts; Line search and trust regions from the same difficult starts. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Line searches and trust regions from identical starts",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-globalization-controls"
    },
    "coverage": "Resource metadata for chapter validation-globalization-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_globalization_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-globalization-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Line searches and trust regions from identical starts\". Linked methods: Armijo-damped Newton; Dogleg trust regions for fixed small systems; Armijo-damped Newton; Dogleg trust regions for fixed small systems. Scope of linked resources: Separate the original residual from the scaled merit and retain Euclidean dogleg and trial ledgers. Linked equations: Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem. Scope of linked resources: Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract. Linked references: Line search and trust regions from the same difficult starts — references and comparison conditions; Globalization from identical starts: analytic controls and discrete Bratu corrections; Globalization from identical starts: analytic controls and discrete Bratu corrections; Line search and trust regions from the same difficult starts — references and checks; Globalization from identical starts: analytic controls and discrete Bratu corrections. Scope of linked resources: Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct. Scope of linked resources: Compare Newton, Armijo and dogleg from identical fixed starts, distinguishing roots from stationary nonroots and budget exhaustion. Linked figures: Line search and trust regions from the same difficult starts; Line search and trust regions from the same difficult starts. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-globalization-controls",
          "同じ初期値から線探索と信頼領域を比べる",
          "Line searches and trust regions from identical starts",
          "nma-chapter-validation-globalization-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Line searches and trust regions from identical starts",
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
  "id": "nma-chapter-validation-globalization-controls",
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
    "validation-globalization-controls",
    "同じ初期値から線探索と信頼領域を比べる",
    "Line searches and trust regions from identical starts",
    "nma-chapter-validation-globalization-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Line searches and trust regions from identical starts",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-globalization-controls",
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

# Line searches and trust regions from identical starts

NaN metadata entry for the chapter "Line searches and trust regions from identical starts". Linked methods: Armijo-damped Newton; Dogleg trust regions for fixed small systems; Armijo-damped Newton; Dogleg trust regions for fixed small systems. Scope of linked resources: Separate the original residual from the scaled merit and retain Euclidean dogleg and trial ledgers. Linked equations: Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; Finite-dimensional nonlinear maps, roots and differential actions; Bratu nonlinear boundary-value problem. Scope of linked resources: Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points. Small fixed real dimensionless inputs; assumptions and scope are limited to the matching contract. Linked references: Line search and trust regions from the same difficult starts — references and comparison conditions; Globalization from identical starts: analytic controls and discrete Bratu corrections; Globalization from identical starts: analytic controls and discrete Bratu corrections; Line search and trust regions from the same difficult starts — references and checks; Globalization from identical starts: analytic controls and discrete Bratu corrections. Scope of linked resources: Check fixed inputs, independent references, retained candidates and every gate within the same120-second budget. Numerical success and diagnostic nonconvergence are distinct. Scope of linked resources: Compare Newton, Armijo and dogleg from identical fixed starts, distinguishing roots from stationary nonroots and budget exhaustion. Linked figures: Line search and trust regions from the same difficult starts; Line search and trust regions from the same difficult starts. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-globalization-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-globalization-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

同じ初期値から線探索と信頼領域を比べる



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
