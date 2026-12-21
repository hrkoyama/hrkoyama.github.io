---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"LBM lid-driven cavity at Re100\". Linked methods: D2Q9–BGK collision and streaming. Linked equations: This execution’s formulation and conditions; Isothermal lattice BGK; Incompressible Navier–Stokes. Scope of linked resources: Standard D2Q9equilibrium/BGK collision, nonperiodic link streaming and moving halfway reflection atq=.5. Sum actual population wall impulses without density repair/interior reset. Compile shipped C++17temporarily and call fromPython. Linked references: LBM Re100 cavity: actual2D fields and Ghia centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines — references and checks; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Re100 lid-driven cavity — references and comparison conditions; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines. Scope of linked resources: Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Scope of linked resources: Advance genuine four-wall BGK flow on three fixed grids, checking nominal-lid Ghia centerlines, primary vortex, stationarity and wall momentum budgets. Scope of linked resources: The saved validation figure for this execution itself."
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
    "legacy_id": "validation-lbm-cavity",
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
      "en": "LBM lid-driven cavity at Re100",
      "ja": "LBMのRe100蓋駆動キャビティ"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-lbm-cavity. See the original record for evidence and limitations."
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
        "id": "validation-lbm-cavity",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "lbm-cavity-re100",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBM Re100蓋駆動キャビティ：実2D場とGhia中心線"
                },
                "note": {
                  "en": "Advance genuine four-wall BGK flow on three fixed grids, checking nominal-lid Ghia centerlines, primary vortex, stationarity and wall momentum budgets.",
                  "ja": "4壁のBGK更新を3固定格子で実行し、nominal蓋速度で正規化したGhia中心線、主渦、定常性と壁運動量収支を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "id": "formulation-lbm-cavity-re100",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Standard D2Q9equilibrium/BGK collision, nonperiodic link streaming and moving halfway reflection atq=.5. Sum actual population wall impulses without density repair/interior reset. Compile shipped C++17temporarily and call fromPython.",
                  "ja": "標準D2Q9平衡分布とBGK衝突、非周期link streaming、q=.5の移動halfway反射。流出入分布ごとに壁impulseを加算し、密度補正や内部速度resetをしません。C++17を一時領域でcompileしPythonから呼びます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=en#lbm-cavity-re100-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=ja#lbm-cavity-re100-ja-algorithm"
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
                "id": "lbm-cavity-re100",
                "image": {
                  "caption": {
                    "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines: saved validation figure for this execution.",
                    "ja": "LBM Re100蓋駆動キャビティ：実2D場とGhia中心線：この実行例の保存済み検証図。"
                  },
                  "height": 1200,
                  "kind": "case-validation",
                  "sha256": "76ebf22ef9d76d6d302a4976a01d0a02d866314f10c37b9aa4af61a214a2abf1",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100.png",
                  "width": 1650
                },
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBM Re100蓋駆動キャビティ：実2D場とGhia中心線"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "lid-driven-cavity",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100.png"
                }
              },
              {
                "context_chapter_id": "validation-lbm-cavity",
                "id": "lid-driven-cavity",
                "image": {
                  "caption": {
                    "en": "Saved finest Re100 streamlines and speed. Red dot: computed grid primary vortex; hollow dot: original Ghia TableV location.",
                    "ja": "保存した最細Re100計算の流線と速さ。赤点は格子上の主渦、白抜き点はGhia表Vの主渦位置です。"
                  },
                  "height": 909,
                  "sha256": "ce88c820d7513d83c054892f36ee234d938cf180428f3a6783899deb3b9f77b5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100-preview.png",
                  "width": 1038
                },
                "name": {
                  "en": "Re100 lid-driven cavity",
                  "ja": "Re100の蓋駆動キャビティ"
                },
                "note": {
                  "en": "Advance a four-wall Re100 LBM flow and compare Ghia centerlines and the primary vortex, recording wall momentum exchange. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "LBMで四壁に囲まれたRe100の流れを進め、Ghiaの中心線と主渦に照合します。壁との運動量交換も記録します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=ja"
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
                "id": "lbm-cavity-re100",
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBMのRe100キャビティ：実2D場とGhia中心線"
                },
                "note": {
                  "en": "Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest.",
                  "ja": "有限格子の数値参照 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lbm-cavity-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lbm-cavity-re100-ja"
                }
              },
              {
                "id": "validation-lbm-cavity-re100",
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines — references and checks",
                  "ja": "LBM Re100蓋駆動キャビティ：実2D場とGhia中心線：参照・検証"
                },
                "note": {
                  "en": "22pytest and37case gates. Fixed60k/80k/120ksteps reach t*=100with90/95/100saved. Finest u/v max error.03,vortex distance.06,late relativeL2 change2e-4andmass/wall-inclusive momentum gates are frozen.",
                  "ja": "各群22pytestと37判定。60k/80k/120k整数stepsでt*=100へ進み90/95/100を保存。最細u/v中心線最大誤差.03、主渦距離.06、95→100相対L2変化2e-4、質量・壁込み運動量ledgerを事前固定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=en#lbm-cavity-re100-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=ja#lbm-cavity-re100-ja-validation"
                }
              },
              {
                "context_execution_id": "lbm-cavity-re100",
                "id": "ghia-re100",
                "name": {
                  "en": "Ghia Re100: original finite-grid velocity centerlines",
                  "ja": "Ghia Re100：原著の有限格子速度中心線"
                },
                "note": {
                  "en": "Finite-grid numerical reference Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver. Educational Re100 checks on three fixed grids. Lid/sidewall corner velocities are discontinuous; stationary corners take precedence. Ghia values are rounded numerical references, not an exact solution, and printed four-decimal coordinates are preserved. No high-Re, turbulence, original-algorithm reproduction or cavity-pressure validation is claimed.",
                  "ja": "有限格子の数値参照 単位正方形、Re100、蓋速度1、他壁静止。Ghia原著の表I/IIのRe100列から速度u(0.5,y)とv(x,0.5)各17点を直接確認して転記し、印刷された4桁座標を保持します。表Vの格子上の主渦位置(.6172,.7344)を別に比較します。丸めを含む有限格子数値表で、厳密な連続解でも今回のソルバー出力でもありません。 Re=100・3固定格子の教育用検査です。蓋と側壁の角に速度の不連続があり、角の速度は静止側を優先します。Ghia値は丸めた数値参照で厳密解ではなく、4桁座標をそのまま使います。高Re・乱流・原著アルゴリズムの再現・キャビティ圧力を検証したとは主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ghia-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ghia-re100-ja"
                }
              },
              {
                "context_execution_id": "lbm-cavity-re100",
                "id": "lbm-cavity-re100",
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBMのRe100キャビティ：実2D場とGhia中心線"
                },
                "note": {
                  "en": "Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest.",
                  "ja": "有限格子の数値参照 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lbm-cavity-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lbm-cavity-re100-ja"
                }
              },
              {
                "context_chapter_id": "validation-lbm-cavity",
                "id": "problem-lid-driven-cavity",
                "name": {
                  "en": "Re100 lid-driven cavity — references and comparison conditions",
                  "ja": "Re100の蓋駆動キャビティ：参照・比較条件"
                },
                "note": {
                  "en": "Advance a four-wall Re100 LBM flow and compare Ghia centerlines and the primary vortex, recording wall momentum exchange. Freeze21 pytest checks and94group gates. Linearly interpolate to17points per velocity transcribed after direct visual reading of original TablesI/II, printed398–399. Require finest component maximum errors≤.03, refinement decrease and steady residual≤1e−7. Also check primary-vortex grid location from TableV, wall values, Poisson residual and discrete divergence.",
                  "ja": "LBMで四壁に囲まれたRe100の流れを進め、Ghiaの中心線と主渦に照合します。壁との運動量交換も記録します。 21単体検査と群全体94判定を事前固定。原著の表I/II（印刷398–399頁）を直接確認して転記した17点ずつへ線形補間し、最細の各速度最大誤差≤.03、細分化で減少、定常残差≤1e−7を検査します。表Vの主渦位置・壁値・Poisson残差・離散発散も確認します。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-lbm-cavity",
                "context_problem_id": "lid-driven-cavity",
                "id": "ghia-re100",
                "name": {
                  "en": "Ghia Re100: original finite-grid velocity centerlines",
                  "ja": "Ghia Re100：原著の有限格子速度中心線"
                },
                "note": {
                  "en": "Advance a four-wall Re100 LBM flow and compare Ghia centerlines and the primary vortex, recording wall momentum exchange. Finite-grid numerical reference Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver. Educational Re100 checks on three fixed grids. Lid/sidewall corner velocities are discontinuous; stationary corners take precedence. Ghia values are rounded numerical references, not an exact solution, and printed four-decimal coordinates are preserved. No high-Re, turbulence, original-algorithm reproduction or cavity-pressure validation is claimed.",
                  "ja": "LBMで四壁に囲まれたRe100の流れを進め、Ghiaの中心線と主渦に照合します。壁との運動量交換も記録します。 有限格子の数値参照 単位正方形、Re100、蓋速度1、他壁静止。Ghia原著の表I/IIのRe100列から速度u(0.5,y)とv(x,0.5)各17点を直接確認して転記し、印刷された4桁座標を保持します。表Vの格子上の主渦位置(.6172,.7344)を別に比較します。丸めを含む有限格子数値表で、厳密な連続解でも今回のソルバー出力でもありません。 Re=100・3固定格子の教育用検査です。蓋と側壁の角に速度の不連続があり、角の速度は静止側を優先します。Ghia値は丸めた数値参照で厳密解ではなく、4桁座標をそのまま使います。高Re・乱流・原著アルゴリズムの再現・キャビティ圧力を検証したとは主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ghia-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ghia-re100-ja"
                }
              },
              {
                "context_chapter_id": "validation-lbm-cavity",
                "context_problem_id": "lid-driven-cavity",
                "id": "lbm-cavity-re100",
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBMのRe100キャビティ：実2D場とGhia中心線"
                },
                "note": {
                  "en": "Advance a four-wall Re100 LBM flow and compare Ghia centerlines and the primary vortex, recording wall momentum exchange. Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest.",
                  "ja": "LBMで四壁に囲まれたRe100の流れを進め、Ghiaの中心線と主渦に照合します。壁との運動量交換も記録します。 有限格子の数値参照 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lbm-cavity-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lbm-cavity-re100-ja"
                }
              }
            ]
          },
          "id": "validation-lbm-cavity",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Advance a four-wall Re100 LBM flow and compare Ghia centerlines and the primary vortex, recording wall momentum exchange.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 LBMで四壁に囲まれたRe100の流れを進め、Ghiaの中心線と主渦に照合します。壁との運動量交換も記録します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-lbm-cavity/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-lbm-cavity/"
        },
        "title": {
          "en": "LBM lid-driven cavity at Re100",
          "ja": "LBMのRe100蓋駆動キャビティ"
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
        "pointer": "/chapters/validation-lbm-cavity",
        "record_sha256": "8dd1d19da28b0ed72d6c5450120cc954d60a7de62b33b31f0d127993999bc586",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-lbm-cavity/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-lbm-cavity/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"LBM lid-driven cavity at Re100\". Linked methods: D2Q9–BGK collision and streaming. Linked equations: This execution’s formulation and conditions; Isothermal lattice BGK; Incompressible Navier–Stokes. Scope of linked resources: Standard D2Q9equilibrium/BGK collision, nonperiodic link streaming and moving halfway reflection atq=.5. Sum actual population wall impulses without density repair/interior reset. Compile shipped C++17temporarily and call fromPython. Linked references: LBM Re100 cavity: actual2D fields and Ghia centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines — references and checks; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Re100 lid-driven cavity — references and comparison conditions; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines. Scope of linked resources: Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Scope of linked resources: Advance genuine four-wall BGK flow on three fixed grids, checking nominal-lid Ghia centerlines, primary vortex, stationarity and wall momentum budgets. Scope of linked resources: The saved validation figure for this execution itself.",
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
      "title": "LBM lid-driven cavity at Re100",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-lbm-cavity"
    },
    "coverage": "Resource metadata for chapter validation-lbm-cavity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_lbm_cavity.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-lbm-cavity-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"LBM lid-driven cavity at Re100\". Linked methods: D2Q9–BGK collision and streaming. Linked equations: This execution’s formulation and conditions; Isothermal lattice BGK; Incompressible Navier–Stokes. Scope of linked resources: Standard D2Q9equilibrium/BGK collision, nonperiodic link streaming and moving halfway reflection atq=.5. Sum actual population wall impulses without density repair/interior reset. Compile shipped C++17temporarily and call fromPython. Linked references: LBM Re100 cavity: actual2D fields and Ghia centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines — references and checks; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Re100 lid-driven cavity — references and comparison conditions; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines. Scope of linked resources: Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Scope of linked resources: Advance genuine four-wall BGK flow on three fixed grids, checking nominal-lid Ghia centerlines, primary vortex, stationarity and wall momentum budgets. Scope of linked resources: The saved validation figure for this execution itself.",
        "keywords": [
          "chapter",
          "validation-lbm-cavity",
          "LBMのRe100蓋駆動キャビティ",
          "LBM lid-driven cavity at Re100",
          "nma-chapter-validation-lbm-cavity"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "LBM lid-driven cavity at Re100",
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
  "id": "nma-chapter-validation-lbm-cavity",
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
    "validation-lbm-cavity",
    "LBMのRe100蓋駆動キャビティ",
    "LBM lid-driven cavity at Re100",
    "nma-chapter-validation-lbm-cavity"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "LBM lid-driven cavity at Re100",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-lbm-cavity",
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

# LBM lid-driven cavity at Re100

NaN metadata entry for the chapter "LBM lid-driven cavity at Re100". Linked methods: D2Q9–BGK collision and streaming. Linked equations: This execution’s formulation and conditions; Isothermal lattice BGK; Incompressible Navier–Stokes. Scope of linked resources: Standard D2Q9equilibrium/BGK collision, nonperiodic link streaming and moving halfway reflection atq=.5. Sum actual population wall impulses without density repair/interior reset. Compile shipped C++17temporarily and call fromPython. Linked references: LBM Re100 cavity: actual2D fields and Ghia centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines — references and checks; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Re100 lid-driven cavity — references and comparison conditions; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines. Scope of linked resources: Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Scope of linked resources: Advance genuine four-wall BGK flow on three fixed grids, checking nominal-lid Ghia centerlines, primary vortex, stationarity and wall momentum budgets. Scope of linked resources: The saved validation figure for this execution itself.

## Identity and scope

- Card ID: nma-chapter-validation-lbm-cavity
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-lbm-cavity
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

LBMのRe100蓋駆動キャビティ



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
