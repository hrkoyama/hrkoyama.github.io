---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Stiff integration: solve the stage, control the time error\". Linked methods: L-stable SDIRK2; Backward Euler; BDF2; L-stable SDIRK2; IMEX Euler; L-stable SDIRK2. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Robertson chemical kinetics; Van der Pol oscillator; This execution’s formulation and conditions. Scope of linked resources: Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. Linked references: Stiff cosine-tracking ODE — references and comparison conditions; Stiff cosine-tracking ODE: SDIRK2; Nonlinear nonautonomous ODE with rational exact solution — references and comparison conditions; Stiff cosine-tracking ODE: SDIRK2; Stiff cosine-tracking ODE: SDIRK2 — references and checks; Stiff cosine-tracking ODE: SDIRK2. Scope of linked resources: Check fixed/adaptive-step errors against cos t for y′=-1000(y-cos t)-sin t with y(0)=1. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: Stiff cosine-tracking ODE: SDIRK2; Stiff cosine-tracking ODE — code and validation status; Nonlinear nonautonomous ODE with rational exact solution — code and validation status. Scope of linked resources: Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. Linked figures: Stiff cosine-tracking ODE; Nonlinear nonautonomous ODE with rational exact solution. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "stiff-integration",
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
      "en": "Stiff integration: solve the stage, control the time error",
      "ja": "硬い方程式の積分：段階を解き、時間誤差を制御する"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter stiff-integration. See the original record for evidence and limitations."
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
        "id": "stiff-integration",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "stiff-cosine",
                "method_ids": [
                  "sdirk2"
                ],
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "note": {
                  "en": "Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay.",
                  "ja": "既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-stiff-cosine",
                "name": {
                  "en": "Stiff cosine-tracking ODE — code and validation status",
                  "ja": "硬い余弦追従ODE：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-nonlinear-rational-ode",
                "name": {
                  "en": "Nonlinear nonautonomous ODE with rational exact solution — code and validation status",
                  "ja": "有理関数を厳密解に持つ非線形・非自律ODE：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-ode/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-ode/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "id": "robertson-kinetics",
                "name": {
                  "en": "Robertson chemical kinetics",
                  "ja": "Robertson反応系"
                },
                "note": {
                  "en": "Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.",
                  "ja": "3成分の硬い反応ODEと、保存則を代数式に置き換えたindex-1 DAEを区別して比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#robertson-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#robertson-kinetics-ja"
                }
              },
              {
                "id": "van-der-pol",
                "name": {
                  "en": "Van der Pol oscillator",
                  "ja": "van der Pol振動子"
                },
                "note": {
                  "en": "Compare work and error for fixed mu values over a short interval; this does not validate a full relaxation cycle.",
                  "ja": "固定したμと短い時区間で硬さによる仕事量と誤差を比較します。完全な緩和振動周期の検証ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#van-der-pol-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#van-der-pol-ja"
                }
              },
              {
                "id": "formulation-stiff-cosine",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Temporal initial-value problems using the existing two-stage SDIRK2. Main case: t=1 and 1000/2000/4000 steps. These example formulas are separate from the 46-model inventory, not new heat-PDE or general stiff-system entries.",
                  "ja": "既存2段SDIRK2を使う時間初期値問題。主問題はt=1、1000/2000/4000刻み。46モデル台帳とは別の実行例の式で、熱PDEや汎用硬い系の新規モデルとして数えない。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-stiff-cosine-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-stiff-cosine-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "stiff-cosine",
                "image": {
                  "caption": {
                    "en": "Stored fixed-step errors for the stiff cosine-tracking ODE.",
                    "ja": "保存済みの硬い余弦追従ODEの固定刻み誤差。"
                  },
                  "height": 494,
                  "sha256": "2627f7779b6ac5bf9dd4ef5726f7b95dd0c91805fd5ead1ca5b0132cdd7ad230",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/stiff-cosine.png",
                  "width": 832
                },
                "name": {
                  "en": "Stiff cosine-tracking ODE",
                  "ja": "硬い余弦追従ODE"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=ja"
                }
              },
              {
                "id": "nonlinear-rational-ode",
                "image": {
                  "caption": {
                    "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                    "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
                  },
                  "height": 494,
                  "sha256": "e9b4394c6ee0a2d6bc7f97d2a095129e50a98dcdd1ac1928b2ad2833e4713e6c",
                  "source_kind": "computed-preview",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/nonlinear-rational-ode.png",
                  "width": 832
                },
                "name": {
                  "en": "Nonlinear nonautonomous ODE with rational exact solution",
                  "ja": "有理関数を厳密解に持つ非線形・非自律ODE"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-ode/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-ode/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "stiff-cosine",
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-ode",
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "note": {
                  "en": "Public checks include backward Euler, BDF2, SDIRK2 and IMEX Euler; the saved preview uses SDIRK2.",
                  "ja": "公開検査に後退Euler・BDF2・SDIRK2・IMEX Eulerがあり、保存プレビューはSDIRK2です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-ode",
                "id": "bdf2",
                "name": {
                  "en": "BDF2",
                  "ja": "BDF2"
                },
                "note": {
                  "en": "Public checks include backward Euler, BDF2, SDIRK2 and IMEX Euler; the saved preview uses SDIRK2.",
                  "ja": "公開検査に後退Euler・BDF2・SDIRK2・IMEX Eulerがあり、保存プレビューはSDIRK2です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-ode",
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "note": {
                  "en": "Public checks include backward Euler, BDF2, SDIRK2 and IMEX Euler; the saved preview uses SDIRK2.",
                  "ja": "公開検査に後退Euler・BDF2・SDIRK2・IMEX Eulerがあり、保存プレビューはSDIRK2です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-ode",
                "id": "imex-euler",
                "name": {
                  "en": "IMEX Euler",
                  "ja": "IMEX Euler"
                },
                "note": {
                  "en": "Public checks include backward Euler, BDF2, SDIRK2 and IMEX Euler; the saved preview uses SDIRK2.",
                  "ja": "公開検査に後退Euler・BDF2・SDIRK2・IMEX Eulerがあり、保存プレビューはSDIRK2です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/imex-euler/?lang=ja"
                }
              },
              {
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-stiff-cosine",
                "name": {
                  "en": "Stiff cosine-tracking ODE — references and comparison conditions",
                  "ja": "硬い余弦追従ODE：参照・比較条件"
                },
                "note": {
                  "en": "Check fixed/adaptive-step errors against cos t for y′=-1000(y-cos t)-sin t with y(0)=1. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "y′=-1000(y-cos t)-sin t、y(0)=1の厳密解cos tと、固定刻み・適応刻みの誤差を確認します。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "stiff-cosine",
                "id": "stiff-cosine-exact",
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "note": {
                  "en": "Analytic reference rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "解析解 rate=1000、1000/2000/4000ステップでrate*h=1,0.5,0.25。固定γ=1−1/√2と既存Newton段階解法を使用。別の減衰はy′=−10⁸y、y(0)=1、h=1。適応刻み法ではない。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-stiff-cosine-exact-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-stiff-cosine-exact-ja"
                }
              },
              {
                "id": "problem-nonlinear-rational-ode",
                "name": {
                  "en": "Nonlinear nonautonomous ODE with rational exact solution — references and comparison conditions",
                  "ja": "有理関数を厳密解に持つ非線形・非自律ODE：参照・比較条件"
                },
                "note": {
                  "en": "Check temporal refinement against the manufactured exact solution 1/(1+t) for y′=-y²+sin(t)[y-1/(1+t)], y(0)=1.",
                  "ja": "y′=-y²+sin(t)[y-1/(1+t)]、y(0)=1の製造厳密解1/(1+t)と時間収束を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-ode/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-ode/?lang=ja#references-ja"
                }
              },
              {
                "id": "stiff-cosine-exact",
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "note": {
                  "en": "Analytic reference rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping.",
                  "ja": "解析解 rate=1000、1000/2000/4000ステップでrate*h=1,0.5,0.25。固定γ=1−1/√2と既存Newton段階解法を使用。別の減衰はy′=−10⁸y、y(0)=1、h=1。適応刻み法ではない。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-stiff-cosine-exact-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-stiff-cosine-exact-ja"
                }
              },
              {
                "id": "validation-stiff-cosine",
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2 — references and checks",
                  "ja": "硬い余弦追従ODE：SDIRK2：参照・検証"
                },
                "note": {
                  "en": "CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here.",
                  "ja": "CSVは最細刻みの数値解・解析解・絶対誤差。観測次数は全時刻最大誤差から計算。旧保存例の粗格子で約1台になる挙動と、今回の解像した刻みでの次数を混同しない。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=en#stiff-cosine-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=ja#stiff-cosine-ja-validation"
                }
              },
              {
                "context_execution_id": "stiff-cosine",
                "id": "stiff-cosine-exact",
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "note": {
                  "en": "Analytic reference rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "解析解 rate=1000、1000/2000/4000ステップでrate*h=1,0.5,0.25。固定γ=1−1/√2と既存Newton段階解法を使用。別の減衰はy′=−10⁸y、y(0)=1、h=1。適応刻み法ではない。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-stiff-cosine-exact-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-stiff-cosine-exact-ja"
                }
              }
            ]
          },
          "id": "stiff-integration",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stiff-integration/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-integration/"
        },
        "title": {
          "en": "Stiff integration: solve the stage, control the time error",
          "ja": "硬い方程式の積分：段階を解き、時間誤差を制御する"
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
        "pointer": "/chapters/stiff-integration",
        "record_sha256": "270aa7478b9cf2d379fbfd2f1ecc455d8e8df37f611cdb18c77d11c8485e677a",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stiff-integration/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-integration/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Stiff integration: solve the stage, control the time error\". Linked methods: L-stable SDIRK2; Backward Euler; BDF2; L-stable SDIRK2; IMEX Euler; L-stable SDIRK2. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Robertson chemical kinetics; Van der Pol oscillator; This execution’s formulation and conditions. Scope of linked resources: Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. Linked references: Stiff cosine-tracking ODE — references and comparison conditions; Stiff cosine-tracking ODE: SDIRK2; Nonlinear nonautonomous ODE with rational exact solution — references and comparison conditions; Stiff cosine-tracking ODE: SDIRK2; Stiff cosine-tracking ODE: SDIRK2 — references and checks; Stiff cosine-tracking ODE: SDIRK2. Scope of linked resources: Check fixed/adaptive-step errors against cos t for y′=-1000(y-cos t)-sin t with y(0)=1. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: Stiff cosine-tracking ODE: SDIRK2; Stiff cosine-tracking ODE — code and validation status; Nonlinear nonautonomous ODE with rational exact solution — code and validation status. Scope of linked resources: Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. Linked figures: Stiff cosine-tracking ODE; Nonlinear nonautonomous ODE with rational exact solution. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Stiff integration: solve the stage, control the time error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-stiff-integration"
    },
    "coverage": "Resource metadata for chapter stiff-integration. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_stiff_integration.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-stiff-integration-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Stiff integration: solve the stage, control the time error\". Linked methods: L-stable SDIRK2; Backward Euler; BDF2; L-stable SDIRK2; IMEX Euler; L-stable SDIRK2. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Robertson chemical kinetics; Van der Pol oscillator; This execution’s formulation and conditions. Scope of linked resources: Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. Linked references: Stiff cosine-tracking ODE — references and comparison conditions; Stiff cosine-tracking ODE: SDIRK2; Nonlinear nonautonomous ODE with rational exact solution — references and comparison conditions; Stiff cosine-tracking ODE: SDIRK2; Stiff cosine-tracking ODE: SDIRK2 — references and checks; Stiff cosine-tracking ODE: SDIRK2. Scope of linked resources: Check fixed/adaptive-step errors against cos t for y′=-1000(y-cos t)-sin t with y(0)=1. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: Stiff cosine-tracking ODE: SDIRK2; Stiff cosine-tracking ODE — code and validation status; Nonlinear nonautonomous ODE with rational exact solution — code and validation status. Scope of linked resources: Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. Linked figures: Stiff cosine-tracking ODE; Nonlinear nonautonomous ODE with rational exact solution. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "stiff-integration",
          "硬い方程式の積分：段階を解き、時間誤差を制御する",
          "Stiff integration: solve the stage, control the time error",
          "nma-chapter-stiff-integration"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Stiff integration: solve the stage, control the time error",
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
  "id": "nma-chapter-stiff-integration",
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
    "stiff-integration",
    "硬い方程式の積分：段階を解き、時間誤差を制御する",
    "Stiff integration: solve the stage, control the time error",
    "nma-chapter-stiff-integration"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Stiff integration: solve the stage, control the time error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-stiff-integration",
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

# Stiff integration: solve the stage, control the time error

NaN metadata entry for the chapter "Stiff integration: solve the stage, control the time error". Linked methods: L-stable SDIRK2; Backward Euler; BDF2; L-stable SDIRK2; IMEX Euler; L-stable SDIRK2. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: Robertson chemical kinetics; Van der Pol oscillator; This execution’s formulation and conditions. Scope of linked resources: Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. Linked references: Stiff cosine-tracking ODE — references and comparison conditions; Stiff cosine-tracking ODE: SDIRK2; Nonlinear nonautonomous ODE with rational exact solution — references and comparison conditions; Stiff cosine-tracking ODE: SDIRK2; Stiff cosine-tracking ODE: SDIRK2 — references and checks; Stiff cosine-tracking ODE: SDIRK2. Scope of linked resources: Check fixed/adaptive-step errors against cos t for y′=-1000(y-cos t)-sin t with y(0)=1. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. Linked code: Stiff cosine-tracking ODE: SDIRK2; Stiff cosine-tracking ODE — code and validation status; Nonlinear nonautonomous ODE with rational exact solution — code and validation status. Scope of linked resources: Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. Linked figures: Stiff cosine-tracking ODE; Nonlinear nonautonomous ODE with rational exact solution. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-stiff-integration
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/stiff-integration
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

硬い方程式の積分：段階を解き、時間誤差を制御する



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
