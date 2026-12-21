---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Finite-Knudsen Couette and Fourier flows\". Linked methods: DSMC and kinetic transport; DSMC and kinetic transport; DSMC and kinetic transport. Scope of linked resources: Disjoint cell-local random pairs with even/odd finite-N physical-time sigma*g acceptance,energy-based safe majorant and predeclared bounded subcycling; no probability caps. Exact flight-to-wall and flux-conditioned diffuse/reservoir velocities with remaining flight time. Linked equations: Hard-sphere Boltzmann transport,walls and reservoirs; Hard-sphere Boltzmann transport,walls and reservoirs; Hard-sphere Boltzmann transport,walls and reservoirs; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: 1D space,3D velocity monatomic gas. Physical-time speed-dependent hard-sphere collisions,wall flux distributions and open reservoirs. {\"kind\":\"wall\",\"cells\":16,\"length\":2,\"weight\":0.001953125,\"dt\":0.02,\"burn_in\":20,\"sample_time\":40,\"blocks\":5,\"bins\":8,\"sample_every\":10,\"hist_velocity\":[-6,6],\"temperatures\":[1,1],\"speeds\":[-0.5,0.5]} Four independent seeds; primary fixed-weight mesh,particle-weight,and half-step companions each retain seed1. Linked references: Hard-sphere DSMC finite-Kn Couette flow — references and comparison conditions; Finite-Kn hard-sphere Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction — references and comparison conditions; Finite-Kn hard-sphere Fourier heat conduction; Finite-Kn hard-sphere Couette flow; Finite-Kn hard-sphere Fourier heat conduction; Hard-sphere DSMC finite-Kn Couette flow — references and checks; Finite-Kn hard-sphere Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction — references and checks; Finite-Kn hard-sphere Fourier heat conduction. Scope of linked resources: Predeclare18pytest per group and14new fixed primary runs. Separate boundary-inclusive budgets,local lambda/collision-time diagnostics,reference error,whole-seed precision and block stationarity. Reference36runs/87qualifiers already passed; primary results remain pending until the frozen run. Linked code: Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction. Scope of linked resources: Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields. Linked figures: Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-dsmc-wall",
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
      "en": "Finite-Knudsen Couette and Fourier flows",
      "ja": "有限Knudsen数のCouette・Fourier流"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-dsmc-wall. See the original record for evidence and limitations."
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
        "id": "validation-dsmc-wall",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "dsmc-couette",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Couette flow",
                  "ja": "硬球DSMCの有限Kn Couette流"
                },
                "note": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-fourier",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "note": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "dsmc-couette",
                "id": "hard-sphere-boltzmann",
                "name": {
                  "en": "Hard-sphere Boltzmann transport,walls and reservoirs",
                  "ja": "剛体球Boltzmann輸送と壁・流入出"
                },
                "note": {
                  "en": "1D space,3D velocity monatomic gas. Physical-time speed-dependent hard-sphere collisions,wall flux distributions and open reservoirs. {\"kind\":\"wall\",\"cells\":16,\"length\":2,\"weight\":0.001953125,\"dt\":0.02,\"burn_in\":20,\"sample_time\":40,\"blocks\":5,\"bins\":8,\"sample_every\":10,\"hist_velocity\":[-6,6],\"temperatures\":[1,1],\"speeds\":[-0.5,0.5]} Four independent seeds; primary fixed-weight mesh,particle-weight,and half-step companions each retain seed1.",
                  "ja": "1D空間・3D速度の単原子気体。速度依存の剛体球衝突、壁の流束分布と開境界を実時間で扱います。 1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。壁温1、壁速度±.5。16セル、N=1024、dt=.02、burn20/sample40、4seed。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hard-sphere-boltzmann-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hard-sphere-boltzmann-ja"
                }
              },
              {
                "context_problem_id": "dsmc-fourier",
                "id": "hard-sphere-boltzmann",
                "name": {
                  "en": "Hard-sphere Boltzmann transport,walls and reservoirs",
                  "ja": "剛体球Boltzmann輸送と壁・流入出"
                },
                "note": {
                  "en": "1D space,3D velocity monatomic gas. Physical-time speed-dependent hard-sphere collisions,wall flux distributions and open reservoirs. {\"kind\":\"wall\",\"cells\":16,\"length\":2,\"weight\":0.001953125,\"dt\":0.02,\"burn_in\":20,\"sample_time\":40,\"blocks\":5,\"bins\":8,\"sample_every\":10,\"hist_velocity\":[-6,6],\"temperatures\":[1,2],\"speeds\":[0,0]} Four independent seeds; primary fixed-weight mesh,particle-weight,and half-step companions each retain seed1.",
                  "ja": "1D空間・3D速度の単原子気体。速度依存の剛体球衝突、壁の流束分布と開境界を実時間で扱います。 1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。静止壁、左温度1・右2。16セル、N=1024、dt=.02、burn20/sample40、4seed。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hard-sphere-boltzmann-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hard-sphere-boltzmann-ja"
                }
              },
              {
                "id": "hard-sphere-boltzmann",
                "name": {
                  "en": "Hard-sphere Boltzmann transport,walls and reservoirs",
                  "ja": "剛体球Boltzmann輸送と壁・流入出"
                },
                "note": {
                  "en": "1D space,3D velocity monatomic gas. Physical-time speed-dependent hard-sphere collisions,wall flux distributions and open reservoirs.",
                  "ja": "1D空間・3D速度の単原子気体。速度依存の剛体球衝突、壁の流束分布と開境界を実時間で扱います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hard-sphere-boltzmann-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hard-sphere-boltzmann-ja"
                }
              },
              {
                "id": "formulation-dsmc-couette",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Disjoint cell-local random pairs with even/odd finite-N physical-time sigma*g acceptance,energy-based safe majorant and predeclared bounded subcycling; no probability caps. Exact flight-to-wall and flux-conditioned diffuse/reservoir velocities with remaining flight time.",
                  "ja": "セル内の非重複ランダム対へ、偶数・奇数粒子数を区別した物理時間のσg衝突確率を適用。エネルギーによる安全上界で事前にsubcycle数を定め、確率clipはしません。壁・流入はflux重み付き分布と実際の残り飛行時間を用います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=en#dsmc-couette-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=ja#dsmc-couette-ja-algorithm"
                }
              },
              {
                "id": "formulation-dsmc-fourier",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Disjoint cell-local random pairs with even/odd finite-N physical-time sigma*g acceptance,energy-based safe majorant and predeclared bounded subcycling; no probability caps. Exact flight-to-wall and flux-conditioned diffuse/reservoir velocities with remaining flight time.",
                  "ja": "セル内の非重複ランダム対へ、偶数・奇数粒子数を区別した物理時間のσg衝突確率を適用。エネルギーによる安全上界で事前にsubcycle数を定め、確率clipはしません。壁・流入はflux重み付き分布と実際の残り飛行時間を用います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=en#dsmc-fourier-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=ja#dsmc-fourier-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "dsmc-couette",
                "image": {
                  "caption": {
                    "en": "Actual saved particle position-velocity histograms; phase space of1D position and molecular velocity,not2D physical flow.",
                    "ja": "保存した実粒子の位置–速度ヒストグラム。1次元位置と分子速度の位相空間であり、2D物理流れではありません。"
                  },
                  "height": 704,
                  "sha256": "cbb25893cb6b520b4516aa8efe0faa863b48460ff18e5b5d2cca0141cc28f439",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette-preview.png",
                  "width": 2176
                },
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Couette flow",
                  "ja": "硬球DSMCの有限Kn Couette流"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-couette/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-couette/?lang=ja"
                }
              },
              {
                "id": "dsmc-fourier",
                "image": {
                  "caption": {
                    "en": "Actual saved particle position-velocity histograms; phase space of1D position and molecular velocity,not2D physical flow.",
                    "ja": "保存した実粒子の位置–速度ヒストグラム。1次元位置と分子速度の位相空間であり、2D物理流れではありません。"
                  },
                  "height": 704,
                  "sha256": "87bfad63ef3230c67e56fb2c6e252f69075f311e2af565a363584461a2039a2a",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier-preview.png",
                  "width": 2176
                },
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-fourier/?lang=ja"
                }
              },
              {
                "id": "dsmc-couette",
                "image": {
                  "caption": {
                    "en": "Hard-sphere DSMC finite-Kn Couette flow: saved validation figure for this execution.",
                    "ja": "硬球DSMCの有限Kn Couette流：この実行例の保存済み検証図。"
                  },
                  "height": 1280,
                  "kind": "case-validation",
                  "sha256": "d122d7866e7a6d2b6d61e11c1d6401d2d9cea4a16a183d65b1e98d3fcf36bcd9",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette.png",
                  "width": 1820
                },
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Couette flow",
                  "ja": "硬球DSMCの有限Kn Couette流"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "dsmc-couette",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette.png"
                }
              },
              {
                "id": "dsmc-fourier",
                "image": {
                  "caption": {
                    "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction: saved validation figure for this execution.",
                    "ja": "硬球DSMCの有限Kn Fourier熱伝導：この実行例の保存済み検証図。"
                  },
                  "height": 1280,
                  "kind": "case-validation",
                  "sha256": "1c8a01a81e2bb848e188aae3d6bb27183ea779f03ca53cd8a355a01dc72aa980",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier.png",
                  "width": 1820
                },
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "dsmc-fourier",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "dsmc-couette",
                "id": "dsmc",
                "name": {
                  "en": "DSMC and kinetic transport",
                  "ja": "DSMC・運動論輸送"
                },
                "note": {
                  "en": "Disjoint cell-local random pairs with even/odd finite-N physical-time sigma*g acceptance,energy-based safe majorant and predeclared bounded subcycling; no probability caps. Exact flight-to-wall and flux-conditioned diffuse/reservoir velocities with remaining flight time.",
                  "ja": "セル内の非重複ランダム対へ、偶数・奇数粒子数を区別した物理時間のσg衝突確率を適用。エネルギーによる安全上界で事前にsubcycle数を定め、確率clipはしません。壁・流入はflux重み付き分布と実際の残り飛行時間を用います。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja"
                }
              },
              {
                "context_problem_id": "dsmc-fourier",
                "id": "dsmc",
                "name": {
                  "en": "DSMC and kinetic transport",
                  "ja": "DSMC・運動論輸送"
                },
                "note": {
                  "en": "Disjoint cell-local random pairs with even/odd finite-N physical-time sigma*g acceptance,energy-based safe majorant and predeclared bounded subcycling; no probability caps. Exact flight-to-wall and flux-conditioned diffuse/reservoir velocities with remaining flight time.",
                  "ja": "セル内の非重複ランダム対へ、偶数・奇数粒子数を区別した物理時間のσg衝突確率を適用。エネルギーによる安全上界で事前にsubcycle数を定め、確率clipはしません。壁・流入はflux重み付き分布と実際の残り飛行時間を用います。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja"
                }
              },
              {
                "id": "dsmc",
                "name": {
                  "en": "DSMC and kinetic transport",
                  "ja": "DSMC・運動論輸送"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-dsmc-couette",
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Couette flow — references and comparison conditions",
                  "ja": "硬球DSMCの有限Kn Couette流：参照・比較条件"
                },
                "note": {
                  "en": "Predeclare18pytest per group and14new fixed primary runs. Separate boundary-inclusive budgets,local lambda/collision-time diagnostics,reference error,whole-seed precision and block stationarity. Reference36runs/87qualifiers already passed; primary results remain pending until the frozen run.",
                  "ja": "各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-couette/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-couette/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "dsmc-couette",
                "id": "dsmc-couette",
                "name": {
                  "en": "Finite-Kn hard-sphere Couette flow",
                  "ja": "硬球DSMCの有限Kn Couette流"
                },
                "note": {
                  "en": "Finite-grid numerical reference H=2lambda0; diffuse Twalls1, tangential Uwalls+/-0.5; nonlinear viscous heating retained. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Finite-particle finite-grid independent stochastic reference,empirically qualified; no rigorous continuum bound,linear-response/general-DSMC/VHS or spatial-order claim. AtKn.5,continuum straight/no-slip profiles are not exact. Saved phase space is not a2D physical flow.",
                  "ja": "有限格子の数値参照 1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。壁温1、壁速度±.5。16セル、N=1024、dt=.02、burn20/sample40、4seed。 各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dsmc-couette-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dsmc-couette-ja"
                }
              },
              {
                "id": "problem-dsmc-fourier",
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction — references and comparison conditions",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導：参照・比較条件"
                },
                "note": {
                  "en": "Predeclare18pytest per group and14new fixed primary runs. Separate boundary-inclusive budgets,local lambda/collision-time diagnostics,reference error,whole-seed precision and block stationarity. Reference36runs/87qualifiers already passed; primary results remain pending until the frozen run.",
                  "ja": "各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-fourier/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dsmc-fourier/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "dsmc-fourier",
                "id": "dsmc-fourier",
                "name": {
                  "en": "Finite-Kn hard-sphere Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "note": {
                  "en": "Finite-grid numerical reference H=2lambda0; diffuse Tleft1,Tright2; fixed walls; no continuum linear-temperature reference. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Finite-particle finite-grid independent stochastic reference,empirically qualified; no rigorous continuum bound,linear-response/general-DSMC/VHS or spatial-order claim. AtKn.5,continuum straight/no-slip profiles are not exact. Saved phase space is not a2D physical flow.",
                  "ja": "有限格子の数値参照 1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。静止壁、左温度1・右2。16セル、N=1024、dt=.02、burn20/sample40、4seed。 各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dsmc-fourier-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dsmc-fourier-ja"
                }
              },
              {
                "id": "dsmc-couette",
                "name": {
                  "en": "Finite-Kn hard-sphere Couette flow",
                  "ja": "硬球DSMCの有限Kn Couette流"
                },
                "note": {
                  "en": "Finite-grid numerical reference H=2lambda0; diffuse Twalls1, tangential Uwalls+/-0.5; nonlinear viscous heating retained. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs.",
                  "ja": "有限格子の数値参照 1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。壁温1、壁速度±.5。16セル、N=1024、dt=.02、burn20/sample40、4seed。 各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dsmc-couette-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dsmc-couette-ja"
                }
              },
              {
                "id": "dsmc-fourier",
                "name": {
                  "en": "Finite-Kn hard-sphere Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "note": {
                  "en": "Finite-grid numerical reference H=2lambda0; diffuse Tleft1,Tright2; fixed walls; no continuum linear-temperature reference. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs.",
                  "ja": "有限格子の数値参照 1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。静止壁、左温度1・右2。16セル、N=1024、dt=.02、burn20/sample40、4seed。 各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dsmc-fourier-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dsmc-fourier-ja"
                }
              },
              {
                "id": "validation-dsmc-couette",
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Couette flow — references and checks",
                  "ja": "硬球DSMCの有限Kn Couette流：参照・検証"
                },
                "note": {
                  "en": "Predeclare18pytest per group and14new fixed primary runs. Separate boundary-inclusive budgets,local lambda/collision-time diagnostics,reference error,whole-seed precision and block stationarity. Reference36runs/87qualifiers already passed; primary results remain pending until the frozen run.",
                  "ja": "各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=en#dsmc-couette-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=ja#dsmc-couette-ja-validation"
                }
              },
              {
                "context_execution_id": "dsmc-couette",
                "id": "dsmc-couette",
                "name": {
                  "en": "Finite-Kn hard-sphere Couette flow",
                  "ja": "硬球DSMCの有限Kn Couette流"
                },
                "note": {
                  "en": "Finite-grid numerical reference H=2lambda0; diffuse Twalls1, tangential Uwalls+/-0.5; nonlinear viscous heating retained. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Finite-particle finite-grid independent stochastic reference,empirically qualified; no rigorous continuum bound,linear-response/general-DSMC/VHS or spatial-order claim. AtKn.5,continuum straight/no-slip profiles are not exact. Saved phase space is not a2D physical flow.",
                  "ja": "有限格子の数値参照 1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。壁温1、壁速度±.5。16セル、N=1024、dt=.02、burn20/sample40、4seed。 各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dsmc-couette-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dsmc-couette-ja"
                }
              },
              {
                "id": "validation-dsmc-fourier",
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction — references and checks",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導：参照・検証"
                },
                "note": {
                  "en": "Predeclare18pytest per group and14new fixed primary runs. Separate boundary-inclusive budgets,local lambda/collision-time diagnostics,reference error,whole-seed precision and block stationarity. Reference36runs/87qualifiers already passed; primary results remain pending until the frozen run.",
                  "ja": "各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=en#dsmc-fourier-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=ja#dsmc-fourier-ja-validation"
                }
              },
              {
                "context_execution_id": "dsmc-fourier",
                "id": "dsmc-fourier",
                "name": {
                  "en": "Finite-Kn hard-sphere Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "note": {
                  "en": "Finite-grid numerical reference H=2lambda0; diffuse Tleft1,Tright2; fixed walls; no continuum linear-temperature reference. All velocities3D; physical position1D. Four independent SPARTA seeds per configuration, fixed native inputs. Finite-particle finite-grid independent stochastic reference,empirically qualified; no rigorous continuum bound,linear-response/general-DSMC/VHS or spatial-order claim. AtKn.5,continuum straight/no-slip profiles are not exact. Saved phase space is not a2D physical flow.",
                  "ja": "有限格子の数値参照 1次元位置・3次元速度、H=2、Kn0=.5、完全拡散壁。静止壁、左温度1・右2。16セル、N=1024、dt=.02、burn20/sample40、4seed。 各群18pytestを事前固定。新しい固定計算は群で14本。境界込みの質量・運動量・エネルギー、局所λ/衝突時間、独立参照への誤差とseed精度、時間block定常性を別に判定します。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。 有限粒子・有限格子の独立確率参照との限定比較です。線形応答、連続体極限、全DSMC、VHS一般、空間次数を認証しません。Kn=.5で連続体の直線・no-slip分布を厳密解としません。図は保存した粒子位相空間であり、2D物理流れではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-dsmc-fourier-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-dsmc-fourier-ja"
                }
              }
            ]
          },
          "id": "validation-dsmc-wall",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare physical-time hard-sphere collisions,flux-weighted wall reemission and budgets with independent SPARTA references.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 物理時間の剛体球衝突、壁の流束重み付き再放出、保存収支を独立SPARTA参照と比較します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-dsmc-wall/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-dsmc-wall/"
        },
        "title": {
          "en": "Finite-Knudsen Couette and Fourier flows",
          "ja": "有限Knudsen数のCouette・Fourier流"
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
        "pointer": "/chapters/validation-dsmc-wall",
        "record_sha256": "fb9d92c4ccbb4077b44f6bbe5637a37f250ee4ff9ce19a9ea222d67779b89d8f",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-dsmc-wall/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-dsmc-wall/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Finite-Knudsen Couette and Fourier flows\". Linked methods: DSMC and kinetic transport; DSMC and kinetic transport; DSMC and kinetic transport. Scope of linked resources: Disjoint cell-local random pairs with even/odd finite-N physical-time sigma*g acceptance,energy-based safe majorant and predeclared bounded subcycling; no probability caps. Exact flight-to-wall and flux-conditioned diffuse/reservoir velocities with remaining flight time. Linked equations: Hard-sphere Boltzmann transport,walls and reservoirs; Hard-sphere Boltzmann transport,walls and reservoirs; Hard-sphere Boltzmann transport,walls and reservoirs; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: 1D space,3D velocity monatomic gas. Physical-time speed-dependent hard-sphere collisions,wall flux distributions and open reservoirs. {\"kind\":\"wall\",\"cells\":16,\"length\":2,\"weight\":0.001953125,\"dt\":0.02,\"burn_in\":20,\"sample_time\":40,\"blocks\":5,\"bins\":8,\"sample_every\":10,\"hist_velocity\":[-6,6],\"temperatures\":[1,1],\"speeds\":[-0.5,0.5]} Four independent seeds; primary fixed-weight mesh,particle-weight,and half-step companions each retain seed1. Linked references: Hard-sphere DSMC finite-Kn Couette flow — references and comparison conditions; Finite-Kn hard-sphere Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction — references and comparison conditions; Finite-Kn hard-sphere Fourier heat conduction; Finite-Kn hard-sphere Couette flow; Finite-Kn hard-sphere Fourier heat conduction; Hard-sphere DSMC finite-Kn Couette flow — references and checks; Finite-Kn hard-sphere Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction — references and checks; Finite-Kn hard-sphere Fourier heat conduction. Scope of linked resources: Predeclare18pytest per group and14new fixed primary runs. Separate boundary-inclusive budgets,local lambda/collision-time diagnostics,reference error,whole-seed precision and block stationarity. Reference36runs/87qualifiers already passed; primary results remain pending until the frozen run. Linked code: Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction. Scope of linked resources: Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields. Linked figures: Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Finite-Knudsen Couette and Fourier flows",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-dsmc-wall"
    },
    "coverage": "Resource metadata for chapter validation-dsmc-wall. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_dsmc_wall.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-dsmc-wall-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Finite-Knudsen Couette and Fourier flows\". Linked methods: DSMC and kinetic transport; DSMC and kinetic transport; DSMC and kinetic transport. Scope of linked resources: Disjoint cell-local random pairs with even/odd finite-N physical-time sigma*g acceptance,energy-based safe majorant and predeclared bounded subcycling; no probability caps. Exact flight-to-wall and flux-conditioned diffuse/reservoir velocities with remaining flight time. Linked equations: Hard-sphere Boltzmann transport,walls and reservoirs; Hard-sphere Boltzmann transport,walls and reservoirs; Hard-sphere Boltzmann transport,walls and reservoirs; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: 1D space,3D velocity monatomic gas. Physical-time speed-dependent hard-sphere collisions,wall flux distributions and open reservoirs. {\"kind\":\"wall\",\"cells\":16,\"length\":2,\"weight\":0.001953125,\"dt\":0.02,\"burn_in\":20,\"sample_time\":40,\"blocks\":5,\"bins\":8,\"sample_every\":10,\"hist_velocity\":[-6,6],\"temperatures\":[1,1],\"speeds\":[-0.5,0.5]} Four independent seeds; primary fixed-weight mesh,particle-weight,and half-step companions each retain seed1. Linked references: Hard-sphere DSMC finite-Kn Couette flow — references and comparison conditions; Finite-Kn hard-sphere Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction — references and comparison conditions; Finite-Kn hard-sphere Fourier heat conduction; Finite-Kn hard-sphere Couette flow; Finite-Kn hard-sphere Fourier heat conduction; Hard-sphere DSMC finite-Kn Couette flow — references and checks; Finite-Kn hard-sphere Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction — references and checks; Finite-Kn hard-sphere Fourier heat conduction. Scope of linked resources: Predeclare18pytest per group and14new fixed primary runs. Separate boundary-inclusive budgets,local lambda/collision-time diagnostics,reference error,whole-seed precision and block stationarity. Reference36runs/87qualifiers already passed; primary results remain pending until the frozen run. Linked code: Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction. Scope of linked resources: Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields. Linked figures: Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-dsmc-wall",
          "有限Knudsen数のCouette・Fourier流",
          "Finite-Knudsen Couette and Fourier flows",
          "nma-chapter-validation-dsmc-wall"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Finite-Knudsen Couette and Fourier flows",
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
  "id": "nma-chapter-validation-dsmc-wall",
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
    "validation-dsmc-wall",
    "有限Knudsen数のCouette・Fourier流",
    "Finite-Knudsen Couette and Fourier flows",
    "nma-chapter-validation-dsmc-wall"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Finite-Knudsen Couette and Fourier flows",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-dsmc-wall",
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

# Finite-Knudsen Couette and Fourier flows

NaN metadata entry for the chapter "Finite-Knudsen Couette and Fourier flows". Linked methods: DSMC and kinetic transport; DSMC and kinetic transport; DSMC and kinetic transport. Scope of linked resources: Disjoint cell-local random pairs with even/odd finite-N physical-time sigma*g acceptance,energy-based safe majorant and predeclared bounded subcycling; no probability caps. Exact flight-to-wall and flux-conditioned diffuse/reservoir velocities with remaining flight time. Linked equations: Hard-sphere Boltzmann transport,walls and reservoirs; Hard-sphere Boltzmann transport,walls and reservoirs; Hard-sphere Boltzmann transport,walls and reservoirs; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: 1D space,3D velocity monatomic gas. Physical-time speed-dependent hard-sphere collisions,wall flux distributions and open reservoirs. {"kind":"wall","cells":16,"length":2,"weight":0.001953125,"dt":0.02,"burn_in":20,"sample_time":40,"blocks":5,"bins":8,"sample_every":10,"hist_velocity":[-6,6],"temperatures":[1,1],"speeds":[-0.5,0.5]} Four independent seeds; primary fixed-weight mesh,particle-weight,and half-step companions each retain seed1. Linked references: Hard-sphere DSMC finite-Kn Couette flow — references and comparison conditions; Finite-Kn hard-sphere Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction — references and comparison conditions; Finite-Kn hard-sphere Fourier heat conduction; Finite-Kn hard-sphere Couette flow; Finite-Kn hard-sphere Fourier heat conduction; Hard-sphere DSMC finite-Kn Couette flow — references and checks; Finite-Kn hard-sphere Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction — references and checks; Finite-Kn hard-sphere Fourier heat conduction. Scope of linked resources: Predeclare18pytest per group and14new fixed primary runs. Separate boundary-inclusive budgets,local lambda/collision-time diagnostics,reference error,whole-seed precision and block stationarity. Reference36runs/87qualifiers already passed; primary results remain pending until the frozen run. Linked code: Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction. Scope of linked resources: Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields. Linked figures: Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-dsmc-wall
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-dsmc-wall
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

有限Knudsen数のCouette・Fourier流



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
