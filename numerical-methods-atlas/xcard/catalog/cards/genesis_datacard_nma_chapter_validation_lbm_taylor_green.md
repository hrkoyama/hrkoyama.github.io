---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"LBM Taylor–Green vortex and finite-Mach errors\". Linked methods: D2Q9–BGK collision and streaming. Linked equations: This execution’s formulation and conditions; Isothermal lattice BGK; Incompressible Navier–Stokes. Scope of linked resources: Standard BGK and fully periodic streaming. Convert/gauge pressure ascs²(rho−meanrho)(dx/dt)². No analytic field injection after initialization; independently qualify the continuum field by Fourier differentiation. Linked references: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity — references and checks; Viscous flow / 2D Taylor–Green; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; Periodic Taylor–Green vortex — references and comparison conditions; Viscous flow / 2D Taylor–Green; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. Scope of linked resources: Analytic reference Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Scope of linked resources: Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe. Scope of linked resources: The saved validation figure for this execution itself."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-lbm-taylor-green",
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
      "en": "LBM Taylor–Green vortex and finite-Mach errors",
      "ja": "LBMのTaylor–Green渦と低Mach誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-lbm-taylor-green. See the original record for evidence and limitations."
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
        "id": "validation-lbm-taylor-green",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "lbm-taylor-green",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
                  "ja": "LBM Taylor–Green渦：格子・刻み・Machの結合感度"
                },
                "note": {
                  "en": "Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe.",
                  "ja": "周期2Dの非線形渦を実際に時間発展し、連続解析場への速度・圧力・エネルギー誤差を保存します。amplitude感度と同格子のcoupled刻み感度も分けて示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "id": "formulation-lbm-taylor-green",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Standard BGK and fully periodic streaming. Convert/gauge pressure ascs²(rho−meanrho)(dx/dt)². No analytic field injection after initialization; independently qualify the continuum field by Fourier differentiation.",
                  "ja": "標準BGKと完全周期streaming。p=cs²(rho−平均rho)(dx/dt)²で圧力単位とゲージを揃えます。解析場は初期値以外に注入せず、微分を独立Fourier演算で資格確認します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=en#lbm-taylor-green-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=ja#lbm-taylor-green-ja-algorithm"
                }
              },
              {
                "id": "bgk",
                "name": {
                  "en": "Isothermal lattice BGK",
                  "ja": "等温格子BGK"
                },
                "note": {
                  "en": "Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow.",
                  "ja": "格子単位Δx=Δt=1の衝突・並進更新。D2Q9等温・低Mach数のせん断波とPoiseuille流を扱います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bgk-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bgk-ja"
                }
              },
              {
                "id": "navier-stokes",
                "name": {
                  "en": "Incompressible Navier–Stokes",
                  "ja": "非圧縮Navier–Stokes"
                },
                "note": {
                  "en": "Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity.",
                  "ja": "一定密度・粘性の代表形。周期2D MAC射影・Taylor–Green渦に加え、圧力を消去する非周期Re100キャビティを別配布で検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#navier-stokes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#navier-stokes-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "lbm-taylor-green",
                "image": {
                  "caption": {
                    "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity: saved validation figure for this execution.",
                    "ja": "LBM Taylor–Green渦：格子・刻み・Machの結合感度：この実行例の保存済み検証図。"
                  },
                  "height": 1200,
                  "kind": "case-validation",
                  "sha256": "6dfa4f79ffabe83e6292ffab222102f557e5b2e6a8a6ea56ce36d308d6e38871",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green.png",
                  "width": 1650
                },
                "name": {
                  "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
                  "ja": "LBM Taylor–Green渦：格子・刻み・Machの結合感度"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "taylor-green",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green.png"
                }
              },
              {
                "context_chapter_id": "validation-lbm-taylor-green",
                "id": "taylor-green",
                "image": {
                  "caption": {
                    "en": "Stored Taylor–Green velocity and pressure fields.",
                    "ja": "保存済みTaylor–Green渦の速度と圧力。"
                  },
                  "height": 690,
                  "sha256": "89d51b4bdc8650fd270de49d92f3109e0d2b0feb27f3e62ae509ea550fe33a19",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/field-taylor-green.png",
                  "width": 1575
                },
                "name": {
                  "en": "Periodic Taylor–Green vortex",
                  "ja": "周期Taylor–Green渦"
                },
                "note": {
                  "en": "Use the exact periodic vortex to examine coupled grid/time/Mach errors and amplitude effects. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "周期渦の解析解を使い、格子・時間刻み・Mach数が結び付く誤差と振幅依存性を調べます。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/taylor-green/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/taylor-green/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "d2q9-bgk",
                "name": {
                  "en": "D2Q9–BGK collision and streaming",
                  "ja": "D2Q9–BGK衝突・並進"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "lbm-taylor-green",
                "name": {
                  "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
                  "ja": "LBMのTaylor–Green渦：格子・時間・Mach数が結び付く感度"
                },
                "note": {
                  "en": "Analytic reference Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density.",
                  "ja": "解析解 [0,2pi)²、ν.1、基本U.2、N24/32/64、dt=.2dx²、tau.56、T=.2pi²、144/256/1024steps。N32/U.4,.8とN32/U.2/dt=.1dx²/tau.53/512stepsを追加。初期圧力整合rhoを使用。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lbm-taylor-green-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lbm-taylor-green-ja"
                }
              },
              {
                "id": "validation-lbm-taylor-green",
                "name": {
                  "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity — references and checks",
                  "ja": "LBM Taylor–Green渦：格子・刻み・Machの結合感度：参照・検証"
                },
                "note": {
                  "en": "22pytest and79gates,sixfixed evolutions. Require finest velocity relativeL2.03,pressure.08,combined velocity order≥1.5,energy.03anddivergence/periodic mass/mean momentum. Save five analyticPDEqualifiers distinctly. Retain the initial N16energy failure5.0018%; refine only thatcoarsegrid to24against the unchanged3%gate. Report order only for thefinest32/64pair.",
                  "ja": "22pytestと79判定、6固定発展。最細速度相対L2.03、圧力.08、combined速度次数1.5以上、エネルギー.03、発散・周期質量・平均運動量を判定。解析PDE5資格を区別して保存します。 最粗N16の初回エネルギー誤差5.0018%未達を保持し、同じ3%基準へ最粗だけN24へ細分化。次数は最細32/64対だけで評価します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=en#lbm-taylor-green-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=ja#lbm-taylor-green-ja-validation"
                }
              },
              {
                "context_execution_id": "lbm-taylor-green",
                "id": "taylor-green",
                "name": {
                  "en": "Viscous flow / 2D Taylor–Green",
                  "ja": "粘性流／2次元Taylor–Green渦"
                },
                "note": {
                  "en": "Analytic reference Periodic [0,2π]²; unit density; viscosity 0.1; zero mean pressure. Web profile is an x-slice at y=π/4. Taylor–Green: x-slice at y = π/4. These are point values, not two-dimensional cell averages. The analytic model shares ν=0.1 and periodic [0,2π]², but the card displays an x-slice at y=π/4, not full 2D velocity/pressure or mesh-error arrays.",
                  "ja": "解析解 周期領域[0,2π]²、単位密度、動粘性係数0.1、圧力平均ゼロ。Webではy=π/4のx方向断面を表示します。 Taylor–Green：y = π/4のx方向断面です。2次元セル平均ではなく点値を表示します。 同じν=0.1・周期[0,2π]²の解析モデルですが、参照カードはy=π/4のx断面表示です。2次元速度・圧力場や格子誤差の配列とは一致しません。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-taylor-green-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-taylor-green-ja"
                }
              },
              {
                "context_execution_id": "lbm-taylor-green",
                "id": "lbm-taylor-green",
                "name": {
                  "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
                  "ja": "LBMのTaylor–Green渦：格子・時間・Mach数が結び付く感度"
                },
                "note": {
                  "en": "Analytic reference Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density.",
                  "ja": "解析解 [0,2pi)²、ν.1、基本U.2、N24/32/64、dt=.2dx²、tau.56、T=.2pi²、144/256/1024steps。N32/U.4,.8とN32/U.2/dt=.1dx²/tau.53/512stepsを追加。初期圧力整合rhoを使用。 [0,2pi)²、ν.1、基本U.2、N24/32/64、dt=.2dx²、tau.56、T=.2pi²、144/256/1024steps。N32/U.4,.8とN32/U.2/dt=.1dx²/tau.53/512stepsを追加。初期圧力整合rhoを使用。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lbm-taylor-green-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lbm-taylor-green-ja"
                }
              },
              {
                "context_chapter_id": "validation-lbm-taylor-green",
                "id": "problem-taylor-green",
                "name": {
                  "en": "Periodic Taylor–Green vortex — references and comparison conditions",
                  "ja": "周期Taylor–Green渦：参照・比較条件"
                },
                "note": {
                  "en": "Use the exact periodic vortex to examine coupled grid/time/Mach errors and amplitude effects. Check analytic 2D periodic Taylor–Green velocity/pressure, viscous decay and discrete divergence. The library display is a y=π/4 slice rather than the full 2D computed field.",
                  "ja": "周期渦の解析解を使い、格子・時間刻み・Mach数が結び付く誤差と振幅依存性を調べます。 2次元周期Taylor–Green渦の速度・圧力の解析解、粘性減衰と離散発散を確認します。参照解一覧の表示はy=π/4の断面であり、2次元計算全体のデータではありません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/taylor-green/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/taylor-green/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-lbm-taylor-green",
                "context_problem_id": "taylor-green",
                "id": "taylor-green",
                "name": {
                  "en": "Viscous flow / 2D Taylor–Green",
                  "ja": "粘性流／2次元Taylor–Green渦"
                },
                "note": {
                  "en": "Use the exact periodic vortex to examine coupled grid/time/Mach errors and amplitude effects. Analytic reference Periodic [0,2π]²; unit density; viscosity 0.1; zero mean pressure. Web profile is an x-slice at y=π/4. Taylor–Green: x-slice at y = π/4. These are point values, not two-dimensional cell averages. The analytic model shares ν=0.1 and periodic [0,2π]², but the card displays an x-slice at y=π/4, not full 2D velocity/pressure or mesh-error arrays.",
                  "ja": "周期渦の解析解を使い、格子・時間刻み・Mach数が結び付く誤差と振幅依存性を調べます。 解析解 周期領域[0,2π]²、単位密度、動粘性係数0.1、圧力平均ゼロ。Webではy=π/4のx方向断面を表示します。 Taylor–Green：y = π/4のx方向断面です。2次元セル平均ではなく点値を表示します。 同じν=0.1・周期[0,2π]²の解析モデルですが、参照カードはy=π/4のx断面表示です。2次元速度・圧力場や格子誤差の配列とは一致しません。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-taylor-green-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-taylor-green-ja"
                }
              },
              {
                "context_chapter_id": "validation-lbm-taylor-green",
                "context_problem_id": "taylor-green",
                "id": "lbm-taylor-green",
                "name": {
                  "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
                  "ja": "LBMのTaylor–Green渦：格子・時間・Mach数が結び付く感度"
                },
                "note": {
                  "en": "Use the exact periodic vortex to examine coupled grid/time/Mach errors and amplitude effects. Analytic reference Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density.",
                  "ja": "周期渦の解析解を使い、格子・時間刻み・Mach数が結び付く誤差と振幅依存性を調べます。 解析解 [0,2pi)²、ν.1、基本U.2、N24/32/64、dt=.2dx²、tau.56、T=.2pi²、144/256/1024steps。N32/U.4,.8とN32/U.2/dt=.1dx²/tau.53/512stepsを追加。初期圧力整合rhoを使用。 [0,2pi)²、ν.1、基本U.2、N24/32/64、dt=.2dx²、tau.56、T=.2pi²、144/256/1024steps。N32/U.4,.8とN32/U.2/dt=.1dx²/tau.53/512stepsを追加。初期圧力整合rhoを使用。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lbm-taylor-green-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lbm-taylor-green-ja"
                }
              }
            ]
          },
          "id": "validation-lbm-taylor-green",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Use the exact periodic vortex to examine coupled grid/time/Mach errors and amplitude effects.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 周期渦の解析解を使い、格子・時間刻み・Mach数が結び付く誤差と振幅依存性を調べます。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-lbm-taylor-green/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-lbm-taylor-green/"
        },
        "title": {
          "en": "LBM Taylor–Green vortex and finite-Mach errors",
          "ja": "LBMのTaylor–Green渦と低Mach誤差"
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
        "pointer": "/chapters/validation-lbm-taylor-green",
        "record_sha256": "cd39527b53207f0a1af30562ec7f9a7a382c84e6023e796fd919a4c4e033e80e",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-lbm-taylor-green/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-lbm-taylor-green/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"LBM Taylor–Green vortex and finite-Mach errors\". Linked methods: D2Q9–BGK collision and streaming. Linked equations: This execution’s formulation and conditions; Isothermal lattice BGK; Incompressible Navier–Stokes. Scope of linked resources: Standard BGK and fully periodic streaming. Convert/gauge pressure ascs²(rho−meanrho)(dx/dt)². No analytic field injection after initialization; independently qualify the continuum field by Fourier differentiation. Linked references: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity — references and checks; Viscous flow / 2D Taylor–Green; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; Periodic Taylor–Green vortex — references and comparison conditions; Viscous flow / 2D Taylor–Green; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. Scope of linked resources: Analytic reference Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Scope of linked resources: Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe. Scope of linked resources: The saved validation figure for this execution itself.",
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
      "title": "LBM Taylor–Green vortex and finite-Mach errors",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-lbm-taylor-green"
    },
    "coverage": "Resource metadata for chapter validation-lbm-taylor-green. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_lbm_taylor_green.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-lbm-taylor-green-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"LBM Taylor–Green vortex and finite-Mach errors\". Linked methods: D2Q9–BGK collision and streaming. Linked equations: This execution’s formulation and conditions; Isothermal lattice BGK; Incompressible Navier–Stokes. Scope of linked resources: Standard BGK and fully periodic streaming. Convert/gauge pressure ascs²(rho−meanrho)(dx/dt)². No analytic field injection after initialization; independently qualify the continuum field by Fourier differentiation. Linked references: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity — references and checks; Viscous flow / 2D Taylor–Green; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; Periodic Taylor–Green vortex — references and comparison conditions; Viscous flow / 2D Taylor–Green; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. Scope of linked resources: Analytic reference Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Scope of linked resources: Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe. Scope of linked resources: The saved validation figure for this execution itself.",
        "keywords": [
          "chapter",
          "validation-lbm-taylor-green",
          "LBMのTaylor–Green渦と低Mach誤差",
          "LBM Taylor–Green vortex and finite-Mach errors",
          "nma-chapter-validation-lbm-taylor-green"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "LBM Taylor–Green vortex and finite-Mach errors",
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
  "id": "nma-chapter-validation-lbm-taylor-green",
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
    "validation-lbm-taylor-green",
    "LBMのTaylor–Green渦と低Mach誤差",
    "LBM Taylor–Green vortex and finite-Mach errors",
    "nma-chapter-validation-lbm-taylor-green"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "LBM Taylor–Green vortex and finite-Mach errors",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-lbm-taylor-green",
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

# LBM Taylor–Green vortex and finite-Mach errors

NaN metadata entry for the chapter "LBM Taylor–Green vortex and finite-Mach errors". Linked methods: D2Q9–BGK collision and streaming. Linked equations: This execution’s formulation and conditions; Isothermal lattice BGK; Incompressible Navier–Stokes. Scope of linked resources: Standard BGK and fully periodic streaming. Convert/gauge pressure ascs²(rho−meanrho)(dx/dt)². No analytic field injection after initialization; independently qualify the continuum field by Fourier differentiation. Linked references: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity — references and checks; Viscous flow / 2D Taylor–Green; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; Periodic Taylor–Green vortex — references and comparison conditions; Viscous flow / 2D Taylor–Green; LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity. Scope of linked resources: Analytic reference Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Scope of linked resources: Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe. Scope of linked resources: The saved validation figure for this execution itself.

## Identity and scope

- Card ID: nma-chapter-validation-lbm-taylor-green
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-lbm-taylor-green
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

LBMのTaylor–Green渦と低Mach誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
