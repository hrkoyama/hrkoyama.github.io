---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"A-stability, L-stability and error norms\". Linked methods: Forward Euler; Backward Euler; Crank–Nicolson; Implicit midpoint; L-stable SDIRK2; BDF2. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Temporal initial-value problems using the existing two-stage SDIRK2. Main case: t=1 and 1000/2000/4000 steps. These example formulas are separate from the 46-model inventory, not new heat-PDE or general stiff-system entries. Linked references: Stiff cosine-tracking ODE: SDIRK2 — references and checks; Stiff cosine-tracking ODE: SDIRK2. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. A representative problem figure; its grid, time and initial data may differ from this fixed input."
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
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "accuracy-stability",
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
      "en": "A-stability, L-stability and error norms",
      "ja": "A安定性、L安定性、誤差ノルム"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter accuracy-stability. See the original record for evidence and limitations."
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
        "id": "accuracy-stability",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "context_chapter_id": "accuracy-stability",
                "id": "stiff-cosine",
                "method_ids": [
                  "sdirk2"
                ],
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。 既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_chapter_id": "accuracy-stability",
                "id": "formulation-stiff-cosine",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Temporal initial-value problems using the existing two-stage SDIRK2. Main case: t=1 and 1000/2000/4000 steps. These example formulas are separate from the 46-model inventory, not new heat-PDE or general stiff-system entries.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。 既存2段SDIRK2を使う時間初期値問題。主問題はt=1、1000/2000/4000刻み。46モデル台帳とは別の実行例の式で、熱PDEや汎用硬い系の新規モデルとして数えない。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-stiff-cosine-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-stiff-cosine-ja"
                }
              }
            ],
            "figures": [
              {
                "context_chapter_id": "accuracy-stability",
                "id": "stiff-cosine",
                "image": {
                  "caption": {
                    "en": "Stored fixed-step errors for the stiff cosine-tracking ODE.",
                    "ja": "保存済みの硬い余弦追従ODEの固定刻み誤差。"
                  },
                  "height": 494,
                  "kind": "problem-representative",
                  "sha256": "2627f7779b6ac5bf9dd4ef5726f7b95dd0c91805fd5ead1ca5b0132cdd7ad230",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/stiff-cosine.png",
                  "width": 832
                },
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. A representative problem figure; its grid, time and initial data may differ from this fixed input.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。 問題の代表図です。固定入力の格子・時刻・初期値とは異なる場合があります。"
                },
                "problem_id": "stiff-cosine",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_chapter_id": "accuracy-stability",
                "id": "forward-euler",
                "name": {
                  "en": "Forward Euler",
                  "ja": "前進Euler法"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja"
                }
              },
              {
                "context_chapter_id": "accuracy-stability",
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "context_chapter_id": "accuracy-stability",
                "id": "crank-nicolson",
                "name": {
                  "en": "Crank–Nicolson",
                  "ja": "Crank–Nicolson法"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=ja"
                }
              },
              {
                "context_chapter_id": "accuracy-stability",
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              },
              {
                "context_chapter_id": "accuracy-stability",
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              },
              {
                "context_chapter_id": "accuracy-stability",
                "id": "bdf2",
                "name": {
                  "en": "BDF2",
                  "ja": "BDF2"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "context_chapter_id": "accuracy-stability",
                "id": "validation-stiff-cosine",
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2 — references and checks",
                  "ja": "硬い余弦追従ODE：SDIRK2：参照・検証"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。 CSVは最細刻みの数値解・解析解・絶対誤差。観測次数は全時刻最大誤差から計算。旧保存例の粗格子で約1台になる挙動と、今回の解像した刻みでの次数を混同しない。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=en#stiff-cosine-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=ja#stiff-cosine-ja-validation"
                }
              },
              {
                "context_chapter_id": "accuracy-stability",
                "context_execution_id": "stiff-cosine",
                "id": "stiff-cosine-exact",
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "note": {
                  "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Analytic reference rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
                  "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。 解析解 rate=1000、1000/2000/4000ステップでrate*h=1,0.5,0.25。固定γ=1−1/√2と既存Newton段階解法を使用。別の減衰はy′=−10⁸y、y(0)=1、h=1。適応刻み法ではない。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-stiff-cosine-exact-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-stiff-cosine-exact-ja"
                }
              }
            ]
          },
          "id": "accuracy-stability",
          "kind": "chapter",
          "note": {
            "en": "Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings.",
            "ja": "章で比較する時間積分法と、関連するSDIRK2の硬い余弦追従ODEを案内します。固定入力stiff-cosineの誤差・段階残差・刻み比較は、その条件の実行検証です。A/L安定性の一般的な証明や、列挙した全手法の同一条件での検証を意味しません。誤差ノルムと安定性の役割は分けて読みます。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/accuracy-stability/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/accuracy-stability/"
        },
        "title": {
          "en": "A-stability, L-stability and error norms",
          "ja": "A安定性、L安定性、誤差ノルム"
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
        "pointer": "/chapters/accuracy-stability",
        "record_sha256": "d019147bdf54d526329bfe073abc8050bd75d05551a660e58c42cd8d31d759db",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/accuracy-stability/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/accuracy-stability/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"A-stability, L-stability and error norms\". Linked methods: Forward Euler; Backward Euler; Crank–Nicolson; Implicit midpoint; L-stable SDIRK2; BDF2. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Temporal initial-value problems using the existing two-stage SDIRK2. Main case: t=1 and 1000/2000/4000 steps. These example formulas are separate from the 46-model inventory, not new heat-PDE or general stiff-system entries. Linked references: Stiff cosine-tracking ODE: SDIRK2 — references and checks; Stiff cosine-tracking ODE: SDIRK2. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. A representative problem figure; its grid, time and initial data may differ from this fixed input.",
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
      "title": "A-stability, L-stability and error norms",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-accuracy-stability"
    },
    "coverage": "Resource metadata for chapter accuracy-stability. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_accuracy_stability.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-accuracy-stability-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"A-stability, L-stability and error norms\". Linked methods: Forward Euler; Backward Euler; Crank–Nicolson; Implicit midpoint; L-stable SDIRK2; BDF2. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Temporal initial-value problems using the existing two-stage SDIRK2. Main case: t=1 and 1000/2000/4000 steps. These example formulas are separate from the 46-model inventory, not new heat-PDE or general stiff-system entries. Linked references: Stiff cosine-tracking ODE: SDIRK2 — references and checks; Stiff cosine-tracking ODE: SDIRK2. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. A representative problem figure; its grid, time and initial data may differ from this fixed input.",
        "keywords": [
          "chapter",
          "accuracy-stability",
          "A安定性、L安定性、誤差ノルム",
          "A-stability, L-stability and error norms",
          "nma-chapter-accuracy-stability"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "A-stability, L-stability and error norms",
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
  "id": "nma-chapter-accuracy-stability",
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
    "accuracy-stability",
    "A安定性、L安定性、誤差ノルム",
    "A-stability, L-stability and error norms",
    "nma-chapter-accuracy-stability"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "A-stability, L-stability and error norms",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-accuracy-stability",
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

# A-stability, L-stability and error norms

NaN metadata entry for the chapter "A-stability, L-stability and error norms". Linked methods: Forward Euler; Backward Euler; Crank–Nicolson; Implicit midpoint; L-stable SDIRK2; BDF2. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Temporal initial-value problems using the existing two-stage SDIRK2. Main case: t=1 and 1000/2000/4000 steps. These example formulas are separate from the 46-model inventory, not new heat-PDE or general stiff-system entries. Linked references: Stiff cosine-tracking ODE: SDIRK2 — references and checks; Stiff cosine-tracking ODE: SDIRK2. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. Scope of linked resources: Links to the time integrators compared in the chapter and a related SDIRK2 stiff cosine-tracking ODE. Errors, stage residuals and step refinement for stiff-cosine validate that fixed input; they are neither a general A/L-stability proof nor a matched verification of every listed method. Error norms and stability retain their different meanings. A representative problem figure; its grid, time and initial data may differ from this fixed input.

## Identity and scope

- Card ID: nma-chapter-accuracy-stability
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/accuracy-stability
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

A安定性、L安定性、誤差ノルム



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
