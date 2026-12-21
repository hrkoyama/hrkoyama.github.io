---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
      "ja": "中心(.3,.35)の半径.15の円を速度(.2,.1)でT=1まで平行移動します。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000093",
      "kind": "case",
      "legacy_ids": [
        "level-set-translation"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-23/level-set/cases.json",
              "pointer": "/0",
              "role": "case-definition",
              "sha256": "e16e553406a33b8f97949a76eb09f474f9a88f15732ed22a95db41abfa607771"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/inputs.json",
              "role": "input",
              "sha256": "48b36acc98390bc01af40c9a19d3ae348b6d737df30449bbcbd5850511df7ac2"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/inputs.json",
              "pointer": "/cases/level-set-translation",
              "role": "input",
              "sha256": "9223b2b568ff65f2ac05ff3ec81557c73fe94943fc81b2c335b291237655fe06"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/inputs.json",
              "role": "acceptance",
              "sha256": "48b36acc98390bc01af40c9a19d3ae348b6d737df30449bbcbd5850511df7ac2"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/cases.json",
              "pointer": "/0/formulas",
              "role": "reference",
              "sha256": "7070798c6efd031e9691f4d7f94441e4637578eb4f2005249f9e1ceaf2cdbf24"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/cases.json",
              "pointer": "/0/validation",
              "role": "reference",
              "sha256": "58059cf78c498df8811c6e12f6e6f5d8172e76e868f68ba74b6bab5278692466"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/results/result.json",
              "pointer": "/cases/0",
              "role": "saved-result",
              "sha256": "5ab83e90ec0194fc4ece625fe7b47aa99ec77993021d5b3aaec1174d2d65ff51"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/verification.json",
              "role": "saved-verification",
              "sha256": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042"
            }
          ],
          "label": {
            "en": "2D level-set circle translation: interface, area and redistancing",
            "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
          },
          "problem_refs": [
            "NMA-P-000083@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000045@00"
          ]
        }
      ]
    },
    "legacy_id": "level-set-translation",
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
      "en": "2D level-set circle translation: interface, area and redistancing",
      "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
    },
    "original_metadata_description": {
      "en": "Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
      "ja": "中心(.3,.35)の半径.15の円を速度(.2,.1)でT=1まで平行移動します。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
    },
    "records": [
      {
        "algorithm": {
          "en": "Both modes use the same second-order ENO one-sided differences and Heun RK2, selecting stencils by absolute second differences. Optional redistancing occurs every.1 physical time: five first-order Godunov steps, dtau=.3dx, with the smoothed sign frozen per call. There is no volume correction, interface projection, phi clipping, hidden retry or analytic interior reset.",
          "ja": "移流は両モードで同じ2次ENO片側微分とHeun RK2。2階差分の絶対値でステンシルを選択します。再初期化ありでは物理時刻.1ごとに、呼出し開始時の平滑符号を固定した1次Godunov法をΔτ=.3Δxで5回実行。体積補正、界面への投影、φのclip、隠れたretry、内部の解析解への置換を行いません。"
        },
        "assumptions": {
          "en": "All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
          "ja": "全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。"
        },
        "code_files": [
          "run.py",
          "level_set.py",
          "geometry.py"
        ],
        "edition": "2026-11-23",
        "editorial_note": null,
        "entry": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=ja"
        },
        "execution_navigation": {
          "equations": [
            {
              "id": "level-set-advection",
              "name": {
                "en": "Level-set interface advection",
                "ja": "レベルセット界面の移流"
              },
              "note": {
                "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
              },
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#level-set-advection-en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#level-set-advection-ja"
              }
            }
          ],
          "figure": {
            "caption": {
              "en": "2D level-set circle translation: interface, area and redistancing: saved validation figure for this execution.",
              "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：この実行例の保存済み検証図。"
            },
            "height": 1203,
            "kind": "case-validation",
            "sha256": "4e99dec1449e65944b246b2280dd5439a5dbc59a99633b201f57e5cd0453507e",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/level-set-translation.png",
            "width": 1595
          },
          "formulation": {
            "latex": [
              "\\Gamma(t)=\\{\\mathbf{x}:\\phi(\\mathbf{x},t)=0\\},\\quad \\phi_t+\\mathbf{u}\\cdot\\nabla\\phi=0,\\quad\\phi_{\\rm ref}(\\mathbf{x},t)=\\|\\mathbf{x}-\\mathbf{c}(t)\\|-0.15",
              "\\psi_\\tau+S_\\epsilon(\\phi_0)(\\|\\nabla\\psi\\|-1)=0,\\quad S_\\epsilon(z)=z/\\sqrt{z^2+\\Delta x^2}",
              "E_\\Gamma=\\max_{t\\in\\{.25,.5,.75,1\\}}\\max_{\\mathbf{z}\\in Z_h(t)}\\left|\\|\\mathbf{z}-\\mathbf{c}(t)\\|-r\\right|,\\quad E_A=\\max_t\\left|A_h(t)/(\\pi r^2)-1\\right|"
            ],
            "note": {
              "en": "Both modes use the same second-order ENO one-sided differences and Heun RK2, selecting stencils by absolute second differences. Optional redistancing occurs every.1 physical time: five first-order Godunov steps, dtau=.3dx, with the smoothed sign frozen per call. There is no volume correction, interface projection, phi clipping, hidden retry or analytic interior reset.",
              "ja": "移流は両モードで同じ2次ENO片側微分とHeun RK2。2階差分の絶対値でステンシルを選択します。再初期化ありでは物理時刻.1ごとに、呼出し開始時の平滑符号を固定した1次Godunov法をΔτ=.3Δxで5回実行。体積補正、界面への投影、φのclip、隠れたretry、内部の解析解への置換を行いません。"
            },
            "role": "example-definition",
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=en#level-set-translation-en-algorithm",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=ja#level-set-translation-ja-algorithm"
            }
          },
          "id": "level-set-translation",
          "kind": "supplement",
          "methods": [
            {
              "id": "level-set",
              "name": {
                "en": "Level-set method",
                "ja": "レベルセット法"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/level-set/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/level-set/?lang=ja"
              }
            }
          ],
          "name": {
            "en": "2D level-set circle translation: interface, area and redistancing",
            "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
          },
          "problem": {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=ja"
                },
                "id": "level-set-translation",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "level-set"
                ],
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
                },
                "scope": {
                  "en": "Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
                  "ja": "中心(.3,.35)の半径.15の円を速度(.2,.1)でT=1まで平行移動します。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=ja"
                },
                "id": "level-set-rotation",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "level-set"
                ],
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle",
                  "ja": "偏心したレベルセット円の2D剛体回転"
                },
                "scope": {
                  "en": "Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
                  "ja": "中心(.68,.5)の半径.15の円を(.5,.5)周りに角速度2πで1周回転させます。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=ja"
            },
            "id": "level-set-circle",
            "image": {
              "caption": {
                "en": "Zero contours extracted from actual128² level-set fields: translation(left) and an off-center full rotation(right). Compare analytic interfaces against advection alone and simple redistancing. This is not a VOF calculation, and no area correction is applied.",
                "ja": "実際の128²レベルセット場から抽出した円のゼロ等値線。左は平行移動、右は偏心円の一周回転。解析界面と移流単独・単純な再初期化ありを比較します。VOF計算ではなく、面積保存を補正していません。"
              },
              "height": 652,
              "sha256": "88f72aed9b862da17107f9f1c07c1ca10b3f43e61342de01e03f55379723f730",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/level-set-overview.png",
              "width": 1450
            },
            "name": {
              "en": "Advection of a level-set circle",
              "ja": "レベルセットで表した円の移流"
            }
          },
          "references": {
            "cases": [
              {
                "id": "level-set-translation",
                "kind": "analytic",
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "relation": "same-problem",
                "title": {
                  "en": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-translation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-translation-ja"
                }
              },
              {
                "id": "level-set-rotation",
                "kind": "analytic",
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "relation": "same-problem",
                "title": {
                  "en": "2D rigid rotation of an off-center level-set circle: analytic signed-distance reference",
                  "ja": "偏心したレベルセット円の2D剛体回転：解析的符号付き距離参照"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-rotation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-rotation-ja"
                }
              }
            ],
            "note": {
              "en": "Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity.",
              "ja": "解析的な円の中心運動と符号付き距離を参照し、4つの正の共通時刻の最悪値を測定します。界面位置は格子辺上で線形補間したφ=0点の半径誤差、面積は格子中心間を三角形に分けた区分線形φの負領域から計算。初期の幾何学的な面積偏りも残します。|φ厳密|≤2Δx帯のφ誤差と距離勾配、各再初期化による面積変化、N64でのCourant半減も別記録。"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=en#level-set-translation-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=ja#level-set-translation-ja-validation"
            }
          }
        },
        "formulas": [
          "\\Gamma(t)=\\{\\mathbf{x}:\\phi(\\mathbf{x},t)=0\\},\\quad \\phi_t+\\mathbf{u}\\cdot\\nabla\\phi=0,\\quad\\phi_{\\rm ref}(\\mathbf{x},t)=\\|\\mathbf{x}-\\mathbf{c}(t)\\|-0.15",
          "\\psi_\\tau+S_\\epsilon(\\phi_0)(\\|\\nabla\\psi\\|-1)=0,\\quad S_\\epsilon(z)=z/\\sqrt{z^2+\\Delta x^2}",
          "E_\\Gamma=\\max_{t\\in\\{.25,.5,.75,1\\}}\\max_{\\mathbf{z}\\in Z_h(t)}\\left|\\|\\mathbf{z}-\\mathbf{c}(t)\\|-r\\right|,\\quad E_A=\\max_t\\left|A_h(t)/(\\pi r^2)-1\\right|"
        ],
        "group": "level-set",
        "id": "level-set-translation",
        "limits": {
          "en": "Sampled radial error is not a Hausdorff distance. Observed order refines dx and dt together rather than isolating spatial order. Redistancing need not improve area or position; errors increase here even on the finest grid. No numerical VOF ranking, separate PDE engine, topology change, curvature flow, surface tension or two-phase Navier–Stokes validation is claimed. The two motions are conditions of one transported-circle-interface problem.",
          "ja": "辺上の半径誤差はHausdorff距離ではなく、ΔxとΔtを同時に細分化した観測次数は純粋な空間次数と区別します。再初期化で面積や位置が改善するとは限らず、本例では最細格子でも誤差が増えます。VOFとの数値的な優劣比較、独立PDEエンジン、界面の合体分裂、曲率流・表面張力・二相Navier–Stokesは検証していません。2モードは同じ円の移流問題の追加条件です。"
        },
        "measured": {
          "checks": {
            "advection_finest_area": true,
            "advection_finest_interface": true,
            "advection_interface_refines": true,
            "advection_order_resolved": true,
            "courant_bound": true,
            "fixed_redistance_schedule": true,
            "redistance_finest_area": true,
            "redistance_finest_interface": true,
            "shared_observation_times": true,
            "time_step_sensitivity": true
          },
          "id": "level-set-translation",
          "input_sha256": "c248bdf303d6aa8681e63470de5bf589920a5fcb4165c48d22b4c74ae9ab035a",
          "metrics": {
            "advection_finest_interface_error": 0.00029557712133185254,
            "advection_finest_relative_area_error": 0.002182466628085633,
            "advection_observed_order": 1.8968704888340944,
            "cfl_halving_band_phi_difference_n64": 1.4067607491909376e-05,
            "final_time": 1.0,
            "finest_grid": 128,
            "redistance_finest_interface_error": 0.0011428359418646783,
            "redistance_finest_relative_area_error": 0.00931654728247977,
            "redistance_maximum_area_jump": 0.0005264752370461312
          },
          "passed": true,
          "records": [
            {
              "contours": [
                [
                  [
                    0.15162080241047812,
                    0.328125
                  ],
                  [
                    0.15982270364691473,
                    0.296875
                  ],
                  [
                    0.171875,
                    0.27287308051154985
                  ],
                  [
                    0.17614919316454372,
                    0.265625
                  ],
                  [
                    0.203125,
                    0.23555366639825495
                  ],
                  [
                    0.2045989485778986,
                    0.234375
                  ],
                  [
                    0.234375,
                    0.2152910542926504
                  ],
                  [
                    0.265625,
                    0.20399782174904785
                  ],
                  [
                    0.2723262498055048,
                    0.203125
                  ],
                  [
                    0.296875,
                    0.2000326639391004
                  ],
                  [
                    0.328125,
                    0.2026617296473161
                  ],
                  [
                    0.32973143349821576,
                    0.203125
                  ],
                  [
                    0.359375,
                    0.2123784518779003
                  ],
                  [
                    0.390625,
                    0.23061198166370275
                  ],
                  [
                    0.39520668493444566,
                    0.234375
                  ],
                  [
                    0.421875,
                    0.26282917548737156
                  ],
                  [
                    0.4239522852866616,
                    0.265625
                  ],
                  [
                    0.4401664850499301,
                    0.296875
                  ],
                  [
                    0.44838579572872844,
                    0.328125
                  ],
                  [
                    0.4497052546896086,
                    0.359375
                  ],
                  [
                    0.44433845013432915,
                    0.390625
                  ],
                  [
                    0.431487607041829,
                    0.421875
                  ],
                  [
                    0.421875,
                    0.4365183753740085
                  ],
                  [
                    0.4083898601141615,
                    0.453125
                  ],
                  [
                    0.390625,
                    0.469149859425246
                  ],
                  [
                    0.36574375620557603,
                    0.484375
                  ],
                  [
                    0.359375,
                    0.4877022928344742
                  ],
                  [
                    0.328125,
                    0.4973121036977166
                  ],
                  [
                    0.296875,
                    0.4999670873784263
                  ],
                  [
                    0.265625,
                    0.49596874996447615
                  ],
                  [
                    0.234375,
                    0.4848735605789785
                  ],
                  [
                    0.23348968416587904,
                    0.484375
                  ],
                  [
                    0.203125,
                    0.4641299777401687
                  ],
                  [
                    0.1915533861184244,
                    0.453125
                  ],
                  [
                    0.171875,
                    0.4273762015247824
                  ],
                  [
                    0.1684150177891789,
                    0.421875
                  ],
                  [
                    0.15566915393246736,
                    0.390625
                  ],
                  [
                    0.15029624246412998,
                    0.359375
                  ]
                ],
                [
                  [
                    0.20109972817583274,
                    0.359375
                  ],
                  [
                    0.203125,
                    0.34989901807210816
                  ],
                  [
                    0.20807999627251475,
                    0.328125
                  ],
                  [
                    0.22300408160653618,
                    0.296875
                  ],
                  [
                    0.234375,
                    0.28143781747485336
                  ],
                  [
                    0.24925544349069673,
                    0.265625
                  ],
                  [
                    0.265625,
                    0.25234620380074557
                  ],
                  [
                    0.296875,
                    0.2355886798843
                  ],
                  [
                    0.30109893528896303,
                    0.234375
                  ],
                  [
                    0.328125,
                    0.22721117476212765
                  ],
                  [
                    0.359375,
                    0.22564275110412335
                  ],
                  [
                    0.390625,
                    0.23102128712876094
                  ],
                  [
                    0.399302543618256,
                    0.234375
                  ],
                  [
                    0.421875,
                    0.24417273458354066
                  ],
                  [
                    0.45159161228352684,
                    0.265625
                  ],
                  [
                    0.453125,
                    0.267051889934235
                  ],
                  [
                    0.477149104580133,
                    0.296875
                  ],
                  [
                    0.484375,
                    0.3110371385483246
                  ],
                  [
                    0.4919652606362961,
                    0.328125
                  ],
                  [
                    0.49891057770020253,
                    0.359375
                  ],
                  [
                    0.49903104227154815,
                    0.390625
                  ],
                  [
                    0.49212367461984763,
                    0.421875
                  ],
                  [
                    0.484375,
                    0.43928292685679704
                  ],
                  [
                    0.47728876876096843,
                    0.453125
                  ],
                  [
                    0.453125,
                    0.48306018810948065
                  ],
                  [
                    0.4517079240081868,
                    0.484375
                  ],
                  [
                    0.421875,
                    0.5058824822551723
                  ],
                  [
                    0.39941391011663596,
                    0.515625
                  ],
                  [
                    0.390625,
                    0.5190205151789775
                  ],
                  [
                    0.359375,
                    0.5244092294013738
                  ],
                  [
                    0.328125,
                    0.5228413136915719
                  ],
                  [
                    0.3009173694830337,
                    0.515625
                  ],
                  [
                    0.296875,
                    0.5144625262152995
                  ],
                  [
                    0.265625,
                    0.49771531763365284
                  ],
                  [
                    0.24916359934946516,
                    0.484375
                  ],
                  [
                    0.234375,
                    0.4686987050401876
                  ],
                  [
                    0.2228815662208211,
                    0.453125
                  ],
                  [
                    0.20791925613160897,
                    0.421875
                  ],
                  [
                    0.203125,
                    0.4007158477990579
                  ],
                  [
                    0.20097819448249588,
                    0.390625
                  ]
                ],
                [
                  [
                    0.2508719145893756,
                    0.390625
                  ],
                  [
                    0.25663422953191134,
                    0.359375
                  ],
                  [
                    0.265625,
                    0.33742974127384945
                  ],
                  [
                    0.26998637918833013,
                    0.328125
                  ],
                  [
                    0.2935453152085923,
                    0.296875
                  ],
                  [
                    0.296875,
                    0.293567149599487
                  ],
                  [
                    0.328125,
                    0.2704156358666627
                  ],
                  [
                    0.3385259348509831,
                    0.265625
                  ],
                  [
                    0.359375,
                    0.25717056363972635
                  ],
                  [
                    0.390625,
                    0.25135823992832007
                  ],
                  [
                    0.421875,
                    0.2524086976267869
                  ],
                  [
                    0.453125,
                    0.26079293819315175
                  ],
                  [
                    0.46302292535845146,
                    0.265625
                  ],
                  [
                    0.484375,
                    0.2777634851977269
                  ],
                  [
                    0.5067035386646085,
                    0.296875
                  ],
                  [
                    0.515625,
                    0.3071265047505418
                  ],
                  [
                    0.5301319086539881,
                    0.328125
                  ],
                  [
                    0.5434914958899234,
                    0.359375
                  ],
                  [
                    0.546875,
                    0.3774411061621701
                  ],
                  [
                    0.5492059646432583,
                    0.390625
                  ],
                  [
                    0.5480007342621595,
                    0.421875
                  ],
                  [
                    0.546875,
                    0.4262694986044491
                  ],
                  [
                    0.5394286933468314,
                    0.453125
                  ],
                  [
                    0.5226042898223264,
                    0.484375
                  ],
                  [
                    0.515625,
                    0.49330364986125114
                  ],
                  [
                    0.49322494748299933,
                    0.515625
                  ],
                  [
                    0.484375,
                    0.5225139203352978
                  ],
                  [
                    0.453125,
                    0.5392481763571951
                  ],
                  [
                    0.4252677821406767,
                    0.546875
                  ],
                  [
                    0.421875,
                    0.5477347636089848
                  ],
                  [
                    0.390625,
                    0.5487821235764531
                  ],
                  [
                    0.3799919018222423,
                    0.546875
                  ],
                  [
                    0.359375,
                    0.542954275782959
                  ],
                  [
                    0.328125,
                    0.5296042486049922
                  ],
                  [
                    0.30772518541786953,
                    0.515625
                  ],
                  [
                    0.296875,
                    0.5063259745859786
                  ],
                  [
                    0.27788865823117503,
                    0.484375
                  ],
                  [
                    0.265625,
                    0.4631728255747074
                  ],
                  [
                    0.26066414418867584,
                    0.453125
                  ],
                  [
                    0.2520986745083928,
                    0.421875
                  ]
                ],
                [
                  [
                    0.30091914155659855,
                    0.421875
                  ],
                  [
                    0.30546145915571704,
                    0.390625
                  ],
                  [
                    0.3174595467775434,
                    0.359375
                  ],
                  [
                    0.328125,
                    0.34237362706720914
                  ],
                  [
                    0.33914631264028544,
                    0.328125
                  ],
                  [
                    0.359375,
                    0.3091135079160788
                  ],
                  [
                    0.37812355200657355,
                    0.296875
                  ],
                  [
                    0.390625,
                    0.2900027838594032
                  ],
                  [
                    0.421875,
                    0.27974796882998637
                  ],
                  [
                    0.453125,
                    0.2765174069384927
                  ],
                  [
                    0.484375,
                    0.28044100517288595
                  ],
                  [
                    0.515625,
                    0.292021528225567
                  ],
                  [
                    0.5237887387383655,
                    0.296875
                  ],
                  [
                    0.546875,
                    0.31342187077392486
                  ],
                  [
                    0.561570714661966,
                    0.328125
                  ],
                  [
                    0.578125,
                    0.3512274880095828
                  ],
                  [
                    0.5829688167042344,
                    0.359375
                  ],
                  [
                    0.5946748034769646,
                    0.390625
                  ],
                  [
                    0.5991439655617513,
                    0.421875
                  ],
                  [
                    0.5964848068275601,
                    0.453125
                  ],
                  [
                    0.5863383483204192,
                    0.484375
                  ],
                  [
                    0.578125,
                    0.4991609598925779
                  ],
                  [
                    0.5671789934627641,
                    0.515625
                  ],
                  [
                    0.546875,
                    0.5369272987204898
                  ],
                  [
                    0.5337153117162717,
                    0.546875
                  ],
                  [
                    0.515625,
                    0.558063727486051
                  ],
                  [
                    0.484375,
                    0.5697191328392504
                  ],
                  [
                    0.453125,
                    0.573659348381775
                  ],
                  [
                    0.421875,
                    0.5704228086367611
                  ],
                  [
                    0.390625,
                    0.5601009021744603
                  ],
                  [
                    0.3675077177332964,
                    0.546875
                  ],
                  [
                    0.359375,
                    0.5412747427773942
                  ],
                  [
                    0.33334125540762927,
                    0.515625
                  ],
                  [
                    0.328125,
                    0.5083688425926498
                  ],
                  [
                    0.31403504997282616,
                    0.484375
                  ],
                  [
                    0.3036288212923812,
                    0.453125
                  ]
                ],
                [
                  [
                    0.35450829036934245,
                    0.421875
                  ],
                  [
                    0.359375,
                    0.40667483593941856
                  ],
                  [
                    0.3651241948811119,
                    0.390625
                  ],
                  [
                    0.3846933363962063,
                    0.359375
                  ],
                  [
                    0.390625,
                    0.35258435498060114
                  ],
                  [
                    0.41883845088517807,
                    0.328125
                  ],
                  [
                    0.421875,
                    0.3259980979850827
                  ],
                  [
                    0.453125,
                    0.3108687859497919
                  ],
                  [
                    0.484375,
                    0.30329710410049326
                  ],
                  [
                    0.515625,
                    0.30275511158987606
                  ],
                  [
                    0.546875,
                    0.3097664545144333
                  ],
                  [
                    0.578125,
                    0.32482035957752065
                  ],
                  [
                    0.5828010398691343,
                    0.328125
                  ],
                  [
                    0.609375,
                    0.3515290852184462
                  ],
                  [
                    0.6161459477349235,
                    0.359375
                  ],
                  [
                    0.63531941622223,
                    0.390625
                  ],
                  [
                    0.640625,
                    0.4057512920907804
                  ],
                  [
                    0.6457096823478996,
                    0.421875
                  ],
                  [
                    0.6488304563484926,
                    0.453125
                  ],
                  [
                    0.6447283798905376,
                    0.484375
                  ],
                  [
                    0.640625,
                    0.49593657656409645
                  ],
                  [
                    0.6327684361517507,
                    0.515625
                  ],
                  [
                    0.6116178070876981,
                    0.546875
                  ],
                  [
                    0.609375,
                    0.5493333238104285
                  ],
                  [
                    0.578125,
                    0.575481331956639
                  ],
                  [
                    0.5732884621021366,
                    0.578125
                  ],
                  [
                    0.546875,
                    0.5904712443338563
                  ],
                  [
                    0.515625,
                    0.5974220815094142
                  ],
                  [
                    0.484375,
                    0.5968828349546881
                  ],
                  [
                    0.453125,
                    0.5893799956969377
                  ],
                  [
                    0.4290765215385541,
                    0.578125
                  ],
                  [
                    0.421875,
                    0.5741991033442837
                  ],
                  [
                    0.390625,
                    0.5482372332865512
                  ],
                  [
                    0.38936852129273897,
                    0.546875
                  ],
                  [
                    0.3677883446332469,
                    0.515625
                  ],
                  [
                    0.359375,
                    0.4950275540966553
                  ],
                  [
                    0.3555310993460552,
                    0.484375
                  ],
                  [
                    0.3513353922894593,
                    0.453125
                  ]
                ]
              ],
              "maximum_courant": 0.35000000000000003,
              "maximum_interface_error": 0.003573524662656563,
              "maximum_reinitialization_area_jump": 0.0,
              "maximum_relative_area_error": 0.03736989583913164,
              "mode": "advection-only",
              "n": 32,
              "pseudo_steps": 0,
              "redistance_calls": 0,
              "redistance_log": [],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07016091289417026,
                  "band_distance_gradient_rms": 0.00791882005209398,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 38,
                  "interface_max_radial_error": 0.0005406340344395744,
                  "interface_rms_radial_error": 0.00021471059113306964,
                  "relative_area_bias": -0.00742612453803615,
                  "time": 0.0
                },
                {
                  "area": 0.06969548657232627,
                  "band_distance_gradient_rms": 0.018258427497623797,
                  "band_phi_rms_error": 0.0006313398466017732,
                  "crossing_count": 40,
                  "interface_max_radial_error": 0.001297759629331069,
                  "interface_rms_radial_error": 0.0008026450404347205,
                  "relative_area_bias": -0.014010560072840628,
                  "time": 0.25
                },
                {
                  "area": 0.06918994894213641,
                  "band_distance_gradient_rms": 0.029395768572695456,
                  "band_phi_rms_error": 0.0012829343026969724,
                  "crossing_count": 40,
                  "interface_max_radial_error": 0.0022309189615582203,
                  "interface_rms_radial_error": 0.0013665523802422225,
                  "relative_area_bias": -0.021162454540723186,
                  "time": 0.5
                },
                {
                  "area": 0.06862307974093677,
                  "band_distance_gradient_rms": 0.04523486607674298,
                  "band_phi_rms_error": 0.002080277039129347,
                  "crossing_count": 36,
                  "interface_max_radial_error": 0.0030910506430879836,
                  "interface_rms_radial_error": 0.002008353526696238,
                  "relative_area_bias": -0.02918201324805436,
                  "time": 0.75
                },
                {
                  "area": 0.06804431242551363,
                  "band_distance_gradient_rms": 0.0507773319763295,
                  "band_phi_rms_error": 0.002622004879735118,
                  "crossing_count": 38,
                  "interface_max_radial_error": 0.003573524662656563,
                  "interface_rms_radial_error": 0.0025207486168358053,
                  "relative_area_bias": -0.03736989583913164,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 32,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.1506615831522099,
                    0.3359375
                  ],
                  [
                    0.15297418945017616,
                    0.3203125
                  ],
                  [
                    0.15702691837072774,
                    0.3046875
                  ],
                  [
                    0.16294473475411866,
                    0.2890625
                  ],
                  [
                    0.1640625,
                    0.28678027017825586
                  ],
                  [
                    0.17107265189306897,
                    0.2734375
                  ],
                  [
                    0.1796875,
                    0.26055041155766046
                  ],
                  [
                    0.18171918610802362,
                    0.2578125
                  ],
                  [
                    0.1953125,
                    0.2425880149601461
                  ],
                  [
                    0.19572643360506994,
                    0.2421875
                  ],
                  [
                    0.2109375,
                    0.22935800168703355
                  ],
                  [
                    0.21496733239413515,
                    0.2265625
                  ],
                  [
                    0.2265625,
                    0.21926204059252177
                  ],
                  [
                    0.2421875,
                    0.21159438893105495
                  ],
                  [
                    0.24396601879124488,
                    0.2109375
                  ],
                  [
                    0.2578125,
                    0.20606871844206492
                  ],
                  [
                    0.2734375,
                    0.20237712523136617
                  ],
                  [
                    0.2890625,
                    0.20040028541586882
                  ],
                  [
                    0.3046875,
                    0.20007343609214898
                  ],
                  [
                    0.3203125,
                    0.20138536176305658
                  ],
                  [
                    0.3359375,
                    0.20438019049101688
                  ],
                  [
                    0.3515625,
                    0.20915047327786104
                  ],
                  [
                    0.3558607704679898,
                    0.2109375
                  ],
                  [
                    0.3671875,
                    0.21592989329854123
                  ],
                  [
                    0.3828125,
                    0.22495732623332648
                  ],
                  [
                    0.385107506031641,
                    0.2265625
                  ],
                  [
                    0.3984375,
                    0.23691995422758513
                  ],
                  [
                    0.4041522751253415,
                    0.2421875
                  ],
                  [
                    0.4140625,
                    0.2527403109926549
                  ],
                  [
                    0.41825394337875405,
                    0.2578125
                  ],
                  [
                    0.4289774417000181,
                    0.2734375
                  ],
                  [
                    0.4296875,
                    0.27472209427892524
                  ],
                  [
                    0.437027790000686,
                    0.2890625
                  ],
                  [
                    0.44298158545564814,
                    0.3046875
                  ],
                  [
                    0.4453125,
                    0.313557014426293
                  ],
                  [
                    0.4470298778573287,
                    0.3203125
                  ],
                  [
                    0.4493380546512472,
                    0.3359375
                  ],
                  [
                    0.44999184393610814,
                    0.3515625
                  ],
                  [
                    0.44901019999789177,
                    0.3671875
                  ],
                  [
                    0.4463648351885162,
                    0.3828125
                  ],
                  [
                    0.4453125,
                    0.3866387371481788
                  ],
                  [
                    0.4419480294466158,
                    0.3984375
                  ],
                  [
                    0.4355940106325287,
                    0.4140625
                  ],
                  [
                    0.4296875,
                    0.42511638859894435
                  ],
                  [
                    0.42704171484464026,
                    0.4296875
                  ],
                  [
                    0.4157860957563415,
                    0.4453125
                  ],
                  [
                    0.4140625,
                    0.4473374313662848
                  ],
                  [
                    0.40087653841914306,
                    0.4609375
                  ],
                  [
                    0.3984375,
                    0.4631284776370714
                  ],
                  [
                    0.3828125,
                    0.4750401998980335
                  ],
                  [
                    0.3803618137235376,
                    0.4765625
                  ],
                  [
                    0.3671875,
                    0.4840657507726015
                  ],
                  [
                    0.3515625,
                    0.4908504541762452
                  ],
                  [
                    0.3473132831718913,
                    0.4921875
                  ],
                  [
                    0.3359375,
                    0.49562354563383687
                  ],
                  [
                    0.3203125,
                    0.49861472006562835
                  ],
                  [
                    0.3046875,
                    0.499926540815436
                  ],
                  [
                    0.2890625,
                    0.4995996265943478
                  ],
                  [
                    0.2734375,
                    0.49762366073336933
                  ],
                  [
                    0.2578125,
                    0.4939389783175837
                  ],
                  [
                    0.2527243435559746,
                    0.4921875
                  ],
                  [
                    0.2421875,
                    0.488385973389918
                  ],
                  [
                    0.2265625,
                    0.4807512691036186
                  ],
                  [
                    0.2197541761196452,
                    0.4765625
                  ],
                  [
                    0.2109375,
                    0.4706113966137767
                  ],
                  [
                    0.19916798864211382,
                    0.4609375
                  ],
                  [
                    0.1953125,
                    0.4573241312139759
                  ],
                  [
                    0.18426599814605282,
                    0.4453125
                  ],
                  [
                    0.1796875,
                    0.4393713411834645
                  ],
                  [
                    0.1729835112591864,
                    0.4296875
                  ],
                  [
                    0.16437165919437338,
                    0.4140625
                  ],
                  [
                    0.1640625,
                    0.41333863593576636
                  ],
                  [
                    0.15805668725839003,
                    0.3984375
                  ],
                  [
                    0.1536420591412594,
                    0.3828125
                  ],
                  [
                    0.1509895363922296,
                    0.3671875
                  ],
                  [
                    0.15000814696025155,
                    0.3515625
                  ]
                ],
                [
                  [
                    0.2002450574058852,
                    0.3671875
                  ],
                  [
                    0.2019204258331906,
                    0.3515625
                  ],
                  [
                    0.20529958853995875,
                    0.3359375
                  ],
                  [
                    0.21048099343566234,
                    0.3203125
                  ],
                  [
                    0.2109375,
                    0.3192730608318892
                  ],
                  [
                    0.21775619892058942,
                    0.3046875
                  ],
                  [
                    0.2265625,
                    0.2902164877380694
                  ],
                  [
                    0.22733457369963758,
                    0.2890625
                  ],
                  [
                    0.23999770959073843,
                    0.2734375
                  ],
                  [
                    0.2421875,
                    0.27113046366547655
                  ],
                  [
                    0.25681500538689006,
                    0.2578125
                  ],
                  [
                    0.2578125,
                    0.2570083558393731
                  ],
                  [
                    0.2734375,
                    0.2463454003358697
                  ],
                  [
                    0.28113146821034946,
                    0.2421875
                  ],
                  [
                    0.2890625,
                    0.2382063847728777
                  ],
                  [
                    0.3046875,
                    0.23222646800445862
                  ],
                  [
                    0.3203125,
                    0.22812154842056892
                  ],
                  [
                    0.33057149430256894,
                    0.2265625
                  ],
                  [
                    0.3359375,
                    0.22576263409859246
                  ],
                  [
                    0.3515625,
                    0.2250679830878346
                  ],
                  [
                    0.3671875,
                    0.22604015706699726
                  ],
                  [
                    0.3702927651781519,
                    0.2265625
                  ],
                  [
                    0.3828125,
                    0.22871400355690977
                  ],
                  [
                    0.3984375,
                    0.23316775423591402
                  ],
                  [
                    0.4140625,
                    0.23953452935372166
                  ],
                  [
                    0.41912525417095825,
                    0.2421875
                  ],
                  [
                    0.4296875,
                    0.24816506417878753
                  ],
                  [
                    0.4432713979142808,
                    0.2578125
                  ],
                  [
                    0.4453125,
                    0.2594341739277337
                  ],
                  [
                    0.4601275261592391,
                    0.2734375
                  ],
                  [
                    0.4609375,
                    0.2743311808708665
                  ],
                  [
                    0.4726814981821477,
                    0.2890625
                  ],
                  [
                    0.4765625,
                    0.29503642859562046
                  ],
                  [
                    0.4822920614620608,
                    0.3046875
                  ],
                  [
                    0.4895318155670824,
                    0.3203125
                  ],
                  [
                    0.4921875,
                    0.32812820776330187
                  ],
                  [
                    0.49472451508851173,
                    0.3359375
                  ],
                  [
                    0.4980914749936585,
                    0.3515625
                  ],
                  [
                    0.49976296779516516,
                    0.3671875
                  ],
                  [
                    0.4997798788439447,
                    0.3828125
                  ],
                  [
                    0.4981238199583815,
                    0.3984375
                  ],
                  [
                    0.4947631324117008,
                    0.4140625
                  ],
                  [
                    0.4921875,
                    0.4219934481894855
                  ],
                  [
                    0.4895741369795925,
                    0.4296875
                  ],
                  [
                    0.48233548723139386,
                    0.4453125
                  ],
                  [
                    0.4765625,
                    0.4550339101089911
                  ],
                  [
                    0.472725514385279,
                    0.4609375
                  ],
                  [
                    0.4609375,
                    0.47571776082037426
                  ],
                  [
                    0.4601714158777942,
                    0.4765625
                  ],
                  [
                    0.4453125,
                    0.49060077860729046
                  ],
                  [
                    0.4433141607099091,
                    0.4921875
                  ],
                  [
                    0.4296875,
                    0.5018609592810173
                  ],
                  [
                    0.4191656900723181,
                    0.5078125
                  ],
                  [
                    0.4140625,
                    0.5104855892853527
                  ],
                  [
                    0.3984375,
                    0.516848999007669
                  ],
                  [
                    0.3828125,
                    0.5213006528460294
                  ],
                  [
                    0.3703757280706182,
                    0.5234375
                  ],
                  [
                    0.3671875,
                    0.523973722595728
                  ],
                  [
                    0.3515625,
                    0.5249464559260315
                  ],
                  [
                    0.3359375,
                    0.5242522724299064
                  ],
                  [
                    0.3304699362213928,
                    0.5234375
                  ],
                  [
                    0.3203125,
                    0.5218944138762217
                  ],
                  [
                    0.3046875,
                    0.5177913311833606
                  ],
                  [
                    0.2890625,
                    0.5118141358020757
                  ],
                  [
                    0.2810879393204691,
                    0.5078125
                  ],
                  [
                    0.2734375,
                    0.5036799044015304
                  ],
                  [
                    0.2578125,
                    0.4930228530658801
                  ],
                  [
                    0.25677592900738916,
                    0.4921875
                  ],
                  [
                    0.2421875,
                    0.4789114195441768
                  ],
                  [
                    0.23995714840993435,
                    0.4765625
                  ],
                  [
                    0.2272911037657021,
                    0.4609375
                  ],
                  [
                    0.2265625,
                    0.4598490538304691
                  ],
                  [
                    0.21771317742982532,
                    0.4453125
                  ],
                  [
                    0.2109375,
                    0.430821595250577
                  ],
                  [
                    0.21043937229902043,
                    0.4296875
                  ],
                  [
                    0.20526042958444024,
                    0.4140625
                  ],
                  [
                    0.20188740854343482,
                    0.3984375
                  ],
                  [
                    0.20022785376974703,
                    0.3828125
                  ]
                ],
                [
                  [
                    0.2500803573867059,
                    0.3984375
                  ],
                  [
                    0.25111532455053703,
                    0.3828125
                  ],
                  [
                    0.2538354737631221,
                    0.3671875
                  ],
                  [
                    0.2578125,
                    0.35325404795769966
                  ],
                  [
                    0.2583152404498919,
                    0.3515625
                  ],
                  [
                    0.2647829303804663,
                    0.3359375
                  ],
                  [
                    0.27339360201916235,
                    0.3203125
                  ],
                  [
                    0.2734375,
                    0.3202464436637027
                  ],
                  [
                    0.2848545011361448,
                    0.3046875
                  ],
                  [
                    0.2890625,
                    0.2998834046720939
                  ],
                  [
                    0.2999165278079605,
                    0.2890625
                  ],
                  [
                    0.3046875,
                    0.2849026342355358
                  ],
                  [
                    0.3203125,
                    0.27349575004850535
                  ],
                  [
                    0.32041004359773995,
                    0.2734375
                  ],
                  [
                    0.3359375,
                    0.26491247226467945
                  ],
                  [
                    0.3515625,
                    0.25845461198214903
                  ],
                  [
                    0.3537218293756605,
                    0.2578125
                  ],
                  [
                    0.3671875,
                    0.2539663476270533
                  ],
                  [
                    0.3828125,
                    0.25122621690070623
                  ],
                  [
                    0.3984375,
                    0.2501639724569346
                  ],
                  [
                    0.4140625,
                    0.25078309593821113
                  ],
                  [
                    0.4296875,
                    0.2531258286949763
                  ],
                  [
                    0.4453125,
                    0.25721862204315626
                  ],
                  [
                    0.44692459968737464,
                    0.2578125
                  ],
                  [
                    0.4609375,
                    0.2632482212794735
                  ],
                  [
                    0.4765625,
                    0.27138449963949457
                  ],
                  [
                    0.47976914066686144,
                    0.2734375
                  ],
                  [
                    0.4921875,
                    0.282187707411129
                  ],
                  [
                    0.5002897263811369,
                    0.2890625
                  ],
                  [
                    0.5078125,
                    0.29635206597645714
                  ],
                  [
                    0.5152840782828575,
                    0.3046875
                  ],
                  [
                    0.5234375,
                    0.31553781877527964
                  ],
                  [
                    0.5266753688240771,
                    0.3203125
                  ],
                  [
                    0.5353045432195279,
                    0.3359375
                  ],
                  [
                    0.5390625,
                    0.3448662617979002
                  ],
                  [
                    0.541724746817731,
                    0.3515625
                  ],
                  [
                    0.5461933828898516,
                    0.3671875
                  ],
                  [
                    0.5489057692559854,
                    0.3828125
                  ],
                  [
                    0.549936294686551,
                    0.3984375
                  ],
                  [
                    0.549291606090844,
                    0.4140625
                  ],
                  [
                    0.5469425462984472,
                    0.4296875
                  ],
                  [
                    0.5428436613758154,
                    0.4453125
                  ],
                  [
                    0.5390625,
                    0.4553627695973623
                  ],
                  [
                    0.5368486500052428,
                    0.4609375
                  ],
                  [
                    0.5286710255049375,
                    0.4765625
                  ],
                  [
                    0.5234375,
                    0.4845472382788311
                  ],
                  [
                    0.5179012388072937,
                    0.4921875
                  ],
                  [
                    0.5078125,
                    0.5037682662402877
                  ],
                  [
                    0.503764008510507,
                    0.5078125
                  ],
                  [
                    0.4921875,
                    0.517881690730938
                  ],
                  [
                    0.4845062492608468,
                    0.5234375
                  ],
                  [
                    0.4765625,
                    0.5286374205900227
                  ],
                  [
                    0.4609375,
                    0.5368077519363309
                  ],
                  [
                    0.4552562359159045,
                    0.5390625
                  ],
                  [
                    0.4453125,
                    0.5428020917633041
                  ],
                  [
                    0.4296875,
                    0.5469017691366213
                  ],
                  [
                    0.4140625,
                    0.5492458361765411
                  ],
                  [
                    0.3984375,
                    0.5498659504124331
                  ],
                  [
                    0.3828125,
                    0.5488044970097592
                  ],
                  [
                    0.3671875,
                    0.5460629705902468
                  ],
                  [
                    0.3515625,
                    0.5415737116325674
                  ],
                  [
                    0.34525048599457414,
                    0.5390625
                  ],
                  [
                    0.3359375,
                    0.5351408755156293
                  ],
                  [
                    0.3203125,
                    0.5265160295487996
                  ],
                  [
                    0.31576341364263405,
                    0.5234375
                  ],
                  [
                    0.3046875,
                    0.5151401508529206
                  ],
                  [
                    0.29648873116790686,
                    0.5078125
                  ],
                  [
                    0.2890625,
                    0.5001805737382272
                  ],
                  [
                    0.2822577781168098,
                    0.4921875
                  ],
                  [
                    0.2734375,
                    0.47972372434789595
                  ],
                  [
                    0.27140690171070136,
                    0.4765625
                  ],
                  [
                    0.26323946057363695,
                    0.4609375
                  ],
                  [
                    0.2578125,
                    0.44699905748047636
                  ],
                  [
                    0.25718933465519184,
                    0.4453125
                  ],
                  [
                    0.2530836110346681,
                    0.4296875
                  ],
                  [
                    0.25072687246254516,
                    0.4140625
                  ]
                ],
                [
                  [
                    0.3005623143816856,
                    0.4140625
                  ],
                  [
                    0.30262959686080204,
                    0.3984375
                  ],
                  [
                    0.3046875,
                    0.3898555952015333
                  ],
                  [
                    0.30643477901758825,
                    0.3828125
                  ],
                  [
                    0.3121306448262031,
                    0.3671875
                  ],
                  [
                    0.3198649491175447,
                    0.3515625
                  ],
                  [
                    0.3203125,
                    0.3508255224488992
                  ],
                  [
                    0.3302101589748695,
                    0.3359375
                  ],
                  [
                    0.3359375,
                    0.32883647925550685
                  ],
                  [
                    0.3437315012691517,
                    0.3203125
                  ],
                  [
                    0.3515625,
                    0.3129207808764595
                  ],
                  [
                    0.3618636452069256,
                    0.3046875
                  ],
                  [
                    0.3671875,
                    0.30087004467971407
                  ],
                  [
                    0.3828125,
                    0.2916887240773295
                  ],
                  [
                    0.3885487192401983,
                    0.2890625
                  ],
                  [
                    0.3984375,
                    0.2848119643719983
                  ],
                  [
                    0.4140625,
                    0.2799044352283937
                  ],
                  [
                    0.4296875,
                    0.27677671991211406
                  ],
                  [
                    0.4453125,
                    0.2753484397821042
                  ],
                  [
                    0.4609375,
                    0.2756068425122269
                  ],
                  [
                    0.4765625,
                    0.2776076305076314
                  ],
                  [
                    0.4921875,
                    0.2813784455617484
                  ],
                  [
                    0.5078125,
                    0.2870010863221849
                  ],
                  [
                    0.5121762965803079,
                    0.2890625
                  ],
                  [
                    0.5234375,
                    0.29476257606102874
                  ],
                  [
                    0.5387503885764499,
                    0.3046875
                  ],
                  [
                    0.5390625,
                    0.3049115080863995
                  ],
                  [
                    0.5546875,
                    0.31834146578305045
                  ],
                  [
                    0.5566584482939981,
                    0.3203125
                  ],
                  [
                    0.5700862810336351,
                    0.3359375
                  ],
                  [
                    0.5703125,
                    0.3362527757714693
                  ],
                  [
                    0.5802334028822858,
                    0.3515625
                  ],
                  [
                    0.5859375,
                    0.3628334429542114
                  ],
                  [
                    0.5879940533372398,
                    0.3671875
                  ],
                  [
                    0.593620543143878,
                    0.3828125
                  ],
                  [
                    0.5974099011852785,
                    0.3984375
                  ],
                  [
                    0.5994687136918753,
                    0.4140625
                  ],
                  [
                    0.5998478300846877,
                    0.4296875
                  ],
                  [
                    0.5985205656820204,
                    0.4453125
                  ],
                  [
                    0.5954595996178041,
                    0.4609375
                  ],
                  [
                    0.5905951187406134,
                    0.4765625
                  ],
                  [
                    0.5859375,
                    0.4874092118955494
                  ],
                  [
                    0.5837512103485594,
                    0.4921875
                  ],
                  [
                    0.5745733154956874,
                    0.5078125
                  ],
                  [
                    0.5703125,
                    0.5137361170244719
                  ],
                  [
                    0.5625220861552538,
                    0.5234375
                  ],
                  [
                    0.5546875,
                    0.5317015237304173
                  ],
                  [
                    0.5465869798954258,
                    0.5390625
                  ],
                  [
                    0.5390625,
                    0.5451013167822866
                  ],
                  [
                    0.5245480926254752,
                    0.5546875
                  ],
                  [
                    0.5234375,
                    0.5553584967513697
                  ],
                  [
                    0.5078125,
                    0.5630362225859901
                  ],
                  [
                    0.4921875,
                    0.5686836353953773
                  ],
                  [
                    0.48553992070451757,
                    0.5703125
                  ],
                  [
                    0.4765625,
                    0.5724414811169818
                  ],
                  [
                    0.4609375,
                    0.5744370524674883
                  ],
                  [
                    0.4453125,
                    0.5746960079786253
                  ],
                  [
                    0.4296875,
                    0.57327215749925
                  ],
                  [
                    0.4147892115563768,
                    0.5703125
                  ],
                  [
                    0.4140625,
                    0.5701639995573953
                  ],
                  [
                    0.3984375,
                    0.5652420820198043
                  ],
                  [
                    0.3828125,
                    0.5583759136034668
                  ],
                  [
                    0.3762191580872522,
                    0.5546875
                  ],
                  [
                    0.3671875,
                    0.549197709591316
                  ],
                  [
                    0.35369966897616106,
                    0.5390625
                  ],
                  [
                    0.3515625,
                    0.5372555632145553
                  ],
                  [
                    0.33767751233599463,
                    0.5234375
                  ],
                  [
                    0.3359375,
                    0.5214047255992081
                  ],
                  [
                    0.32563081240899283,
                    0.5078125
                  ],
                  [
                    0.3203125,
                    0.49914819812703926
                  ],
                  [
                    0.3163905865559594,
                    0.4921875
                  ],
                  [
                    0.3094947012506775,
                    0.4765625
                  ],
                  [
                    0.3046875,
                    0.46129254392841473
                  ],
                  [
                    0.3045803837356755,
                    0.4609375
                  ],
                  [
                    0.3015137022459174,
                    0.4453125
                  ],
                  [
                    0.30017982750880895,
                    0.4296875
                  ]
                ],
                [
                  [
                    0.3502675986176051,
                    0.4453125
                  ],
                  [
                    0.3515625,
                    0.4309841339933645
                  ],
                  [
                    0.3516813428131327,
                    0.4296875
                  ],
                  [
                    0.3548232950747402,
                    0.4140625
                  ],
                  [
                    0.35978163413303205,
                    0.3984375
                  ],
                  [
                    0.3666895570143748,
                    0.3828125
                  ],
                  [
                    0.3671875,
                    0.3819110182987803
                  ],
                  [
                    0.37601750943413226,
                    0.3671875
                  ],
                  [
                    0.3828125,
                    0.3580133760515259
                  ],
                  [
                    0.3881766539296704,
                    0.3515625
                  ],
                  [
                    0.3984375,
                    0.34106374061486794
                  ],
                  [
                    0.4042882714529676,
                    0.3359375
                  ],
                  [
                    0.4140625,
                    0.32834408969354345
                  ],
                  [
                    0.426705897911774,
                    0.3203125
                  ],
                  [
                    0.4296875,
                    0.3185746248759923
                  ],
                  [
                    0.4453125,
                    0.3112568579519074
                  ],
                  [
                    0.4609375,
                    0.30591375469655957
                  ],
                  [
                    0.46629810222495455,
                    0.3046875
                  ],
                  [
                    0.4765625,
                    0.3024140186377992
                  ],
                  [
                    0.4921875,
                    0.3006240012911859
                  ],
                  [
                    0.5078125,
                    0.3005202414660391
                  ],
                  [
                    0.5234375,
                    0.30216130671258595
                  ],
                  [
                    0.5350907411243375,
                    0.3046875
                  ],
                  [
                    0.5390625,
                    0.3055753628777508
                  ],
                  [
                    0.5546875,
                    0.3108689415198622
                  ],
                  [
                    0.5703125,
                    0.31816519277344013
                  ],
                  [
                    0.5739909598239226,
                    0.3203125
                  ],
                  [
                    0.5859375,
                    0.32792068124356943
                  ],
                  [
                    0.5962210629931869,
                    0.3359375
                  ],
                  [
                    0.6015625,
                    0.34064181724800036
                  ],
                  [
                    0.6121862017458001,
                    0.3515625
                  ],
                  [
                    0.6171875,
                    0.3576170714113682
                  ],
                  [
                    0.6242383710811025,
                    0.3671875
                  ],
                  [
                    0.6328125,
                    0.3815857615813046
                  ],
                  [
                    0.6334863077148334,
                    0.3828125
                  ],
                  [
                    0.6403411638298454,
                    0.3984375
                  ],
                  [
                    0.6452582281975285,
                    0.4140625
                  ],
                  [
                    0.6483725689411871,
                    0.4296875
                  ],
                  [
                    0.6484375,
                    0.4304025956717402
                  ],
                  [
                    0.6497732952589126,
                    0.4453125
                  ],
                  [
                    0.6494854502006558,
                    0.4609375
                  ],
                  [
                    0.6484375,
                    0.46909754248591007
                  ],
                  [
                    0.6474617137985106,
                    0.4765625
                  ],
                  [
                    0.6436668729204871,
                    0.4921875
                  ],
                  [
                    0.6380044667549398,
                    0.5078125
                  ],
                  [
                    0.6328125,
                    0.5185327167679552
                  ],
                  [
                    0.6302572030461183,
                    0.5234375
                  ],
                  [
                    0.6200102339010433,
                    0.5390625
                  ],
                  [
                    0.6171875,
                    0.5426555574456058
                  ],
                  [
                    0.6065340810989511,
                    0.5546875
                  ],
                  [
                    0.6015625,
                    0.5595210818731008
                  ],
                  [
                    0.588550923441808,
                    0.5703125
                  ],
                  [
                    0.5859375,
                    0.5722511269807767
                  ],
                  [
                    0.5703125,
                    0.5819093899054244
                  ],
                  [
                    0.5619611880257988,
                    0.5859375
                  ],
                  [
                    0.5546875,
                    0.5892207804895014
                  ],
                  [
                    0.5390625,
                    0.594476081255278
                  ],
                  [
                    0.5234375,
                    0.597897397081338
                  ],
                  [
                    0.5078125,
                    0.5995421699860799
                  ],
                  [
                    0.4921875,
                    0.5994396490522916
                  ],
                  [
                    0.4765625,
                    0.5976475281251145
                  ],
                  [
                    0.4609375,
                    0.5941432612327183
                  ],
                  [
                    0.4453125,
                    0.5888411384142989
                  ],
                  [
                    0.438887543119324,
                    0.5859375
                  ],
                  [
                    0.4296875,
                    0.58149602755252
                  ],
                  [
                    0.4140625,
                    0.5718350883821671
                  ],
                  [
                    0.41200431262981674,
                    0.5703125
                  ],
                  [
                    0.3984375,
                    0.5591072965230954
                  ],
                  [
                    0.3938733075752049,
                    0.5546875
                  ],
                  [
                    0.3828125,
                    0.5422681432151607
                  ],
                  [
                    0.3802819476075927,
                    0.5390625
                  ],
                  [
                    0.36995532681643534,
                    0.5234375
                  ],
                  [
                    0.3671875,
                    0.5181678971011062
                  ],
                  [
                    0.36213944715586527,
                    0.5078125
                  ],
                  [
                    0.356428215658988,
                    0.4921875
                  ],
                  [
                    0.3525984187469931,
                    0.4765625
                  ],
                  [
                    0.3515625,
                    0.4687076861488217
                  ],
                  [
                    0.3505565396395209,
                    0.4609375
                  ]
                ]
              ],
              "maximum_courant": 0.35000000000000003,
              "maximum_interface_error": 0.0011007424877114702,
              "maximum_reinitialization_area_jump": 0.0,
              "maximum_relative_area_error": 0.008887225219687211,
              "mode": "advection-only",
              "n": 64,
              "observed_order": 1.698870746777498,
              "pseudo_steps": 0,
              "redistance_calls": 0,
              "redistance_log": [],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07055908119609566,
                  "band_distance_gradient_rms": 0.0017294152643798548,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 76,
                  "interface_max_radial_error": 0.00018740422188989747,
                  "interface_rms_radial_error": 6.280245312480657e-05,
                  "relative_area_bias": -0.001793195343908649,
                  "time": 0.0
                },
                {
                  "area": 0.0704347747458515,
                  "band_distance_gradient_rms": 0.0036361180464516353,
                  "band_phi_rms_error": 0.0001465916657514215,
                  "crossing_count": 78,
                  "interface_max_radial_error": 0.00039373399782979823,
                  "interface_rms_radial_error": 0.0001951654000097175,
                  "relative_area_bias": -0.0035517718785367247,
                  "time": 0.25
                },
                {
                  "area": 0.07031531321024687,
                  "band_distance_gradient_rms": 0.005777141514242335,
                  "band_phi_rms_error": 0.0002976932333590455,
                  "crossing_count": 76,
                  "interface_max_radial_error": 0.0005883862871940704,
                  "interface_rms_radial_error": 0.0003515364830633426,
                  "relative_area_bias": -0.0052418068919434235,
                  "time": 0.5
                },
                {
                  "area": 0.07018442906388715,
                  "band_distance_gradient_rms": 0.008017630237999413,
                  "band_phi_rms_error": 0.0004531236311162176,
                  "crossing_count": 76,
                  "interface_max_radial_error": 0.0008587424873295335,
                  "interface_rms_radial_error": 0.000496462201398352,
                  "relative_area_bias": -0.007093438791100026,
                  "time": 0.75
                },
                {
                  "area": 0.07005763377289859,
                  "band_distance_gradient_rms": 0.010239581770957684,
                  "band_phi_rms_error": 0.0006051817964097678,
                  "crossing_count": 78,
                  "interface_max_radial_error": 0.0011007424877114702,
                  "interface_rms_radial_error": 0.0006448460661723968,
                  "relative_area_bias": -0.008887225219687211,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 60,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.1500183218411118,
                    0.34765625
                  ],
                  [
                    0.15034440005312524,
                    0.33984375
                  ],
                  [
                    0.15108052754705253,
                    0.33203125
                  ],
                  [
                    0.15223226674906853,
                    0.32421875
                  ],
                  [
                    0.15234375,
                    0.3236610052111604
                  ],
                  [
                    0.1538118428140025,
                    0.31640625
                  ],
                  [
                    0.15583215998833583,
                    0.30859375
                  ],
                  [
                    0.15830893580160915,
                    0.30078125
                  ],
                  [
                    0.16015625,
                    0.29585858424894684
                  ],
                  [
                    0.1612688926918616,
                    0.29296875
                  ],
                  [
                    0.16475006172456158,
                    0.28515625
                  ],
                  [
                    0.16796875,
                    0.2788647793190595
                  ],
                  [
                    0.1687761746563688,
                    0.27734375
                  ],
                  [
                    0.1734253493150116,
                    0.26953125
                  ],
                  [
                    0.17578125,
                    0.2659800927088958
                  ],
                  [
                    0.1787507298410722,
                    0.26171875
                  ],
                  [
                    0.18359375,
                    0.25542887507127776
                  ],
                  [
                    0.18483687697389922,
                    0.25390625
                  ],
                  [
                    0.19140625,
                    0.24653189627855754
                  ],
                  [
                    0.1918244195412549,
                    0.24609375
                  ],
                  [
                    0.19921875,
                    0.238909797155133
                  ],
                  [
                    0.19991965807402215,
                    0.23828125
                  ],
                  [
                    0.20703125,
                    0.2323033412260143
                  ],
                  [
                    0.20942440315534436,
                    0.23046875
                  ],
                  [
                    0.21484375,
                    0.2265354677405413
                  ],
                  [
                    0.22078096784371776,
                    0.22265625
                  ],
                  [
                    0.22265625,
                    0.22148564542681773
                  ],
                  [
                    0.23046875,
                    0.21709906999659437
                  ],
                  [
                    0.23503240383630986,
                    0.21484375
                  ],
                  [
                    0.23828125,
                    0.2132915659323104
                  ],
                  [
                    0.24609375,
                    0.21002775321546552
                  ],
                  [
                    0.25390625,
                    0.20725829053985717
                  ],
                  [
                    0.25466793728869613,
                    0.20703125
                  ],
                  [
                    0.26171875,
                    0.20496968846813085
                  ],
                  [
                    0.26953125,
                    0.20312922241774306
                  ],
                  [
                    0.27734375,
                    0.2017219327039537
                  ],
                  [
                    0.28515625,
                    0.20073658713793935
                  ],
                  [
                    0.29296875,
                    0.20016493515238032
                  ],
                  [
                    0.30078125,
                    0.20000203503863154
                  ],
                  [
                    0.30859375,
                    0.20024645695548698
                  ],
                  [
                    0.31640625,
                    0.20090034265385534
                  ],
                  [
                    0.32421875,
                    0.20196931618080943
                  ],
                  [
                    0.33203125,
                    0.20346225411807464
                  ],
                  [
                    0.33984375,
                    0.20539093675599127
                  ],
                  [
                    0.3452554515375487,
                    0.20703125
                  ],
                  [
                    0.34765625,
                    0.2077736668815698
                  ],
                  [
                    0.35546875,
                    0.21064027051359357
                  ],
                  [
                    0.36328125,
                    0.21400558824836513
                  ],
                  [
                    0.36499542126358536,
                    0.21484375
                  ],
                  [
                    0.37109375,
                    0.2179304428159884
                  ],
                  [
                    0.37890625,
                    0.2224329447386106
                  ],
                  [
                    0.3792573521176325,
                    0.22265625
                  ],
                  [
                    0.38671875,
                    0.22762684805755803
                  ],
                  [
                    0.39056815505831244,
                    0.23046875
                  ],
                  [
                    0.39453125,
                    0.23356120673477024
                  ],
                  [
                    0.40005902794935505,
                    0.23828125
                  ],
                  [
                    0.40234375,
                    0.24036378947804313
                  ],
                  [
                    0.40815639885017563,
                    0.24609375
                  ],
                  [
                    0.41015625,
                    0.24822098213315252
                  ],
                  [
                    0.41515271623905964,
                    0.25390625
                  ],
                  [
                    0.41796875,
                    0.2574040949925493
                  ],
                  [
                    0.42124892780916934,
                    0.26171875
                  ],
                  [
                    0.42578125,
                    0.26830839355294595
                  ],
                  [
                    0.4265828476685683,
                    0.26953125
                  ],
                  [
                    0.4312173068699127,
                    0.27734375
                  ],
                  [
                    0.43359375,
                    0.28187545441062845
                  ],
                  [
                    0.43525320473098494,
                    0.28515625
                  ],
                  [
                    0.43872785186391067,
                    0.29296875
                  ],
                  [
                    0.44140625,
                    0.30000513547856716
                  ],
                  [
                    0.4416943591330085,
                    0.30078125
                  ],
                  [
                    0.4441682151378906,
                    0.30859375
                  ],
                  [
                    0.44618729140174684,
                    0.31640625
                  ],
                  [
                    0.4477668607474703,
                    0.32421875
                  ],
                  [
                    0.44891974404052587,
                    0.33203125
                  ],
                  [
                    0.44921875,
                    0.3351950523946647
                  ],
                  [
                    0.4496557264543648,
                    0.33984375
                  ],
                  [
                    0.4499816841330496,
                    0.34765625
                  ],
                  [
                    0.44990025543198253,
                    0.35546875
                  ],
                  [
                    0.44941083448629326,
                    0.36328125
                  ],
                  [
                    0.44921875,
                    0.36495419376438826
                  ],
                  [
                    0.44850908933832745,
                    0.37109375
                  ],
                  [
                    0.4471868925009138,
                    0.37890625
                  ],
                  [
                    0.44543320759321814,
                    0.38671875
                  ],
                  [
                    0.44323417211515603,
                    0.39453125
                  ],
                  [
                    0.44140625,
                    0.3999259248058062
                  ],
                  [
                    0.44056810263573704,
                    0.40234375
                  ],
                  [
                    0.43740005234801516,
                    0.41015625
                  ],
                  [
                    0.43371635571742734,
                    0.41796875
                  ],
                  [
                    0.43359375,
                    0.4182007751101141
                  ],
                  [
                    0.4294346650881809,
                    0.42578125
                  ],
                  [
                    0.42578125,
                    0.43167624758965467
                  ],
                  [
                    0.4245370187467599,
                    0.43359375
                  ],
                  [
                    0.4189224187895124,
                    0.44140625
                  ],
                  [
                    0.41796875,
                    0.4426203312128366
                  ],
                  [
                    0.41247290081667576,
                    0.44921875
                  ],
                  [
                    0.41015625,
                    0.45177640056326723
                  ],
                  [
                    0.40505873911762236,
                    0.45703125
                  ],
                  [
                    0.40234375,
                    0.45963357481393063
                  ],
                  [
                    0.3964591684793712,
                    0.46484375
                  ],
                  [
                    0.39453125,
                    0.4664473235755465
                  ],
                  [
                    0.38671875,
                    0.47238936911460694
                  ],
                  [
                    0.3863335313265439,
                    0.47265625
                  ],
                  [
                    0.37890625,
                    0.4775531476400159
                  ],
                  [
                    0.3739410406627596,
                    0.48046875
                  ],
                  [
                    0.37109375,
                    0.4820738376886177
                  ],
                  [
                    0.36328125,
                    0.4859896524658937
                  ],
                  [
                    0.35802541724982057,
                    0.48828125
                  ],
                  [
                    0.35546875,
                    0.48936375052841585
                  ],
                  [
                    0.34765625,
                    0.49222285339182664
                  ],
                  [
                    0.33984375,
                    0.49460909775409134
                  ],
                  [
                    0.3338571775556005,
                    0.49609375
                  ],
                  [
                    0.33203125,
                    0.49653960452755636
                  ],
                  [
                    0.32421875,
                    0.4980309521508482
                  ],
                  [
                    0.31640625,
                    0.49909951057003693
                  ],
                  [
                    0.30859375,
                    0.49975345640643193
                  ],
                  [
                    0.30078125,
                    0.49999796410033975
                  ],
                  [
                    0.29296875,
                    0.4998350029414242
                  ],
                  [
                    0.28515625,
                    0.4992632583001159
                  ],
                  [
                    0.27734375,
                    0.4982781843041775
                  ],
                  [
                    0.26953125,
                    0.4968721831040781
                  ],
                  [
                    0.26619955362591774,
                    0.49609375
                  ],
                  [
                    0.26171875,
                    0.4950312409685754
                  ],
                  [
                    0.25390625,
                    0.49273732176649093
                  ],
                  [
                    0.24609375,
                    0.48997433134568963
                  ],
                  [
                    0.24198845121892726,
                    0.48828125
                  ],
                  [
                    0.23828125,
                    0.48670802802865404
                  ],
                  [
                    0.23046875,
                    0.4829008658201521
                  ],
                  [
                    0.2260641870306665,
                    0.48046875
                  ],
                  [
                    0.22265625,
                    0.47851001926374837
                  ],
                  [
                    0.21484375,
                    0.4734772187873313
                  ],
                  [
                    0.21368434393309896,
                    0.47265625
                  ],
                  [
                    0.20703125,
                    0.4676921241756845
                  ],
                  [
                    0.20355259321313307,
                    0.46484375
                  ],
                  [
                    0.19921875,
                    0.4610686533522232
                  ],
                  [
                    0.19494487289329762,
                    0.45703125
                  ],
                  [
                    0.19140625,
                    0.4534380159206451
                  ],
                  [
                    0.18753239751805056,
                    0.44921875
                  ],
                  [
                    0.18359375,
                    0.4445557544942313
                  ],
                  [
                    0.18108814550035182,
                    0.44140625
                  ],
                  [
                    0.17578125,
                    0.43406769306946286
                  ],
                  [
                    0.17545540458375117,
                    0.43359375
                  ],
                  [
                    0.17056394909036846,
                    0.42578125
                  ],
                  [
                    0.16796875,
                    0.4211085775690051
                  ],
                  [
                    0.16629065435978468,
                    0.41796875
                  ],
                  [
                    0.16259884876894515,
                    0.41015625
                  ],
                  [
                    0.16015625,
                    0.40416933770537156
                  ],
                  [
                    0.15943140445212067,
                    0.40234375
                  ],
                  [
                    0.1567671326565153,
                    0.39453125
                  ],
                  [
                    0.15456626272543483,
                    0.38671875
                  ],
                  [
                    0.15281204208302068,
                    0.37890625
                  ],
                  [
                    0.15234375,
                    0.3761552165622338
                  ],
                  [
                    0.15149094014779163,
                    0.37109375
                  ],
                  [
                    0.15058940012180028,
                    0.36328125
                  ],
                  [
                    0.15009977813488964,
                    0.35546875
                  ]
                ],
                [
                  [
                    0.20005658091499234,
                    0.37109375
                  ],
                  [
                    0.20046800734607545,
                    0.36328125
                  ],
                  [
                    0.201291490022942,
                    0.35546875
                  ],
                  [
                    0.20253376604597534,
                    0.34765625
                  ],
                  [
                    0.20420485072368813,
                    0.33984375
                  ],
                  [
                    0.20631748981070067,
                    0.33203125
                  ],
                  [
                    0.20703125,
                    0.329836485458489
                  ],
                  [
                    0.20889833239273103,
                    0.32421875
                  ],
                  [
                    0.21196851372382874,
                    0.31640625
                  ],
                  [
                    0.21484375,
                    0.31010210049945025
                  ],
                  [
                    0.21555438007747535,
                    0.30859375
                  ],
                  [
                    0.21971975528369803,
                    0.30078125
                  ],
                  [
                    0.22265625,
                    0.2958980156308
                  ],
                  [
                    0.2244975568980977,
                    0.29296875
                  ],
                  [
                    0.22996307735742863,
                    0.28515625
                  ],
                  [
                    0.23046875,
                    0.28449420549817134
                  ],
                  [
                    0.23624907990560912,
                    0.27734375
                  ],
                  [
                    0.23828125,
                    0.27503690972958605
                  ],
                  [
                    0.2434647446217175,
                    0.26953125
                  ],
                  [
                    0.24609375,
                    0.2669399442928941
                  ],
                  [
                    0.2518149808587454,
                    0.26171875
                  ],
                  [
                    0.25390625,
                    0.25992919412078946
                  ],
                  [
                    0.26159474357622353,
                    0.25390625
                  ],
                  [
                    0.26171875,
                    0.25381428328948563
                  ],
                  [
                    0.26953125,
                    0.24850394405921028
                  ],
                  [
                    0.27349757585219253,
                    0.24609375
                  ],
                  [
                    0.27734375,
                    0.24385384378436212
                  ],
                  [
                    0.28515625,
                    0.23981244036814062
                  ],
                  [
                    0.28853177715943074,
                    0.23828125
                  ],
                  [
                    0.29296875,
                    0.23632983465037105
                  ],
                  [
                    0.30078125,
                    0.2333627437599314
                  ],
                  [
                    0.30859375,
                    0.23087433215365435
                  ],
                  [
                    0.3101382163161872,
                    0.23046875
                  ],
                  [
                    0.31640625,
                    0.2288501966270403
                  ],
                  [
                    0.32421875,
                    0.2272648588013507
                  ],
                  [
                    0.33203125,
                    0.226104928155876
                  ],
                  [
                    0.33984375,
                    0.22536158185614516
                  ],
                  [
                    0.34765625,
                    0.22502949070707456
                  ],
                  [
                    0.35546875,
                    0.22510771045707026
                  ],
                  [
                    0.36328125,
                    0.22559869673989777
                  ],
                  [
                    0.37109375,
                    0.22650402717068702
                  ],
                  [
                    0.37890625,
                    0.22782974511710022
                  ],
                  [
                    0.38671875,
                    0.22958563880583296
                  ],
                  [
                    0.3898819770294285,
                    0.23046875
                  ],
                  [
                    0.39453125,
                    0.2317906224091688
                  ],
                  [
                    0.40234375,
                    0.23446593539932054
                  ],
                  [
                    0.41015625,
                    0.2376284357536476
                  ],
                  [
                    0.4115697512812917,
                    0.23828125
                  ],
                  [
                    0.41796875,
                    0.24133392777509594
                  ],
                  [
                    0.42578125,
                    0.24559832290668518
                  ],
                  [
                    0.42659924077788997,
                    0.24609375
                  ],
                  [
                    0.43359375,
                    0.25052052494455396
                  ],
                  [
                    0.4383976026085093,
                    0.25390625
                  ],
                  [
                    0.44140625,
                    0.2561417626381897
                  ],
                  [
                    0.4482354591751823,
                    0.26171875
                  ],
                  [
                    0.44921875,
                    0.2625735992980704
                  ],
                  [
                    0.45658953262490104,
                    0.26953125
                  ],
                  [
                    0.45703125,
                    0.2699798728729793
                  ],
                  [
                    0.46378479297135056,
                    0.27734375
                  ],
                  [
                    0.46484375,
                    0.2786004141129275
                  ],
                  [
                    0.4700435252977091,
                    0.28515625
                  ],
                  [
                    0.47265625,
                    0.2887859093365439
                  ],
                  [
                    0.47551749069638793,
                    0.29296875
                  ],
                  [
                    0.48030761984298853,
                    0.30078125
                  ],
                  [
                    0.48046875,
                    0.30107400941215545
                  ],
                  [
                    0.48445061924521754,
                    0.30859375
                  ],
                  [
                    0.4880483039568881,
                    0.31640625
                  ],
                  [
                    0.48828125,
                    0.31698618497123093
                  ],
                  [
                    0.49110856296714017,
                    0.32421875
                  ],
                  [
                    0.4936862400294131,
                    0.33203125
                  ],
                  [
                    0.4958021535652645,
                    0.33984375
                  ],
                  [
                    0.49609375,
                    0.34119402944357025
                  ],
                  [
                    0.4974706121678046,
                    0.34765625
                  ],
                  [
                    0.49871121104180066,
                    0.35546875
                  ],
                  [
                    0.499534048948266,
                    0.36328125
                  ],
                  [
                    0.4999452989378517,
                    0.37109375
                  ],
                  [
                    0.4999472604075585,
                    0.37890625
                  ],
                  [
                    0.4995383950008019,
                    0.38671875
                  ],
                  [
                    0.49871704791298577,
                    0.39453125
                  ],
                  [
                    0.4974776268515407,
                    0.40234375
                  ],
                  [
                    0.49609375,
                    0.408842532429517
                  ],
                  [
                    0.4958102169644569,
                    0.41015625
                  ],
                  [
                    0.49369525068165415,
                    0.41796875
                  ],
                  [
                    0.49111838858233964,
                    0.42578125
                  ],
                  [
                    0.48828125,
                    0.4330400914948013
                  ],
                  [
                    0.4880588960236615,
                    0.43359375
                  ],
                  [
                    0.4844618087439506,
                    0.44140625
                  ],
                  [
                    0.48046875,
                    0.4489473971099652
                  ],
                  [
                    0.4803194064153307,
                    0.44921875
                  ],
                  [
                    0.47552959256047433,
                    0.45703125
                  ],
                  [
                    0.47265625,
                    0.46123164286613494
                  ],
                  [
                    0.4700560302286162,
                    0.46484375
                  ],
                  [
                    0.46484375,
                    0.4714149198907404
                  ],
                  [
                    0.4637976216236219,
                    0.47265625
                  ],
                  [
                    0.45703125,
                    0.4800334411900775
                  ],
                  [
                    0.45660259097229894,
                    0.48046875
                  ],
                  [
                    0.44921875,
                    0.4874379575137714
                  ],
                  [
                    0.4482486177371577,
                    0.48828125
                  ],
                  [
                    0.44140625,
                    0.493868292663385
                  ],
                  [
                    0.43841068427848856,
                    0.49609375
                  ],
                  [
                    0.43359375,
                    0.4994882484759848
                  ],
                  [
                    0.426612019899958,
                    0.50390625
                  ],
                  [
                    0.42578125,
                    0.504409349013755
                  ],
                  [
                    0.41796875,
                    0.5086729202577132
                  ],
                  [
                    0.4115830398185491,
                    0.51171875
                  ],
                  [
                    0.41015625,
                    0.5123776048673043
                  ],
                  [
                    0.40234375,
                    0.5155394927695464
                  ],
                  [
                    0.39453125,
                    0.5182142731222501
                  ],
                  [
                    0.38989839733370224,
                    0.51953125
                  ],
                  [
                    0.38671875,
                    0.5204188067982715
                  ],
                  [
                    0.37890625,
                    0.5221743715543593
                  ],
                  [
                    0.37109375,
                    0.5234998484894744
                  ],
                  [
                    0.36328125,
                    0.5244050338849304
                  ],
                  [
                    0.35546875,
                    0.5248959845692169
                  ],
                  [
                    0.34765625,
                    0.5249742336215987
                  ],
                  [
                    0.33984375,
                    0.5246422250572343
                  ],
                  [
                    0.33203125,
                    0.523899036700582
                  ],
                  [
                    0.32421875,
                    0.5227393415780637
                  ],
                  [
                    0.31640625,
                    0.5211543149434543
                  ],
                  [
                    0.31011974258152,
                    0.51953125
                  ],
                  [
                    0.30859375,
                    0.5191305893612825
                  ],
                  [
                    0.30078125,
                    0.5166426729187791
                  ],
                  [
                    0.29296875,
                    0.5136761512068441
                  ],
                  [
                    0.28851752421337,
                    0.51171875
                  ],
                  [
                    0.28515625,
                    0.5101942749188526
                  ],
                  [
                    0.27734375,
                    0.5061536439498708
                  ],
                  [
                    0.2734842052149076,
                    0.50390625
                  ],
                  [
                    0.26953125,
                    0.5015045475434918
                  ],
                  [
                    0.26171875,
                    0.4961951690791573
                  ],
                  [
                    0.26158198244816705,
                    0.49609375
                  ],
                  [
                    0.25390625,
                    0.4900815858635015
                  ],
                  [
                    0.25180215961233576,
                    0.48828125
                  ],
                  [
                    0.24609375,
                    0.48307236956229227
                  ],
                  [
                    0.24345200485652319,
                    0.48046875
                  ],
                  [
                    0.23828125,
                    0.47497715938911966
                  ],
                  [
                    0.23623653206039277,
                    0.47265625
                  ],
                  [
                    0.23046875,
                    0.4655218163694433
                  ],
                  [
                    0.2299508132080985,
                    0.46484375
                  ],
                  [
                    0.22448543591402456,
                    0.45703125
                  ],
                  [
                    0.22265625,
                    0.45412130485782665
                  ],
                  [
                    0.2197081305180012,
                    0.44921875
                  ],
                  [
                    0.21554319877757744,
                    0.44140625
                  ],
                  [
                    0.21484375,
                    0.4399215002678715
                  ],
                  [
                    0.21195799861225098,
                    0.43359375
                  ],
                  [
                    0.20888850164744857,
                    0.42578125
                  ],
                  [
                    0.20703125,
                    0.42019164820341504
                  ],
                  [
                    0.20630851457907645,
                    0.41796875
                  ],
                  [
                    0.20419676576242127,
                    0.41015625
                  ],
                  [
                    0.20252670337468293,
                    0.40234375
                  ],
                  [
                    0.201285610015011,
                    0.39453125
                  ],
                  [
                    0.2004636266605215,
                    0.38671875
                  ],
                  [
                    0.20005460708032016,
                    0.37890625
                  ]
                ],
                [
                  [
                    0.2501133858065756,
                    0.39453125
                  ],
                  [
                    0.25061049171212896,
                    0.38671875
                  ],
                  [
                    0.25152133947082395,
                    0.37890625
                  ],
                  [
                    0.2528524251504484,
                    0.37109375
                  ],
                  [
                    0.25390625,
                    0.36639766277646174
                  ],
                  [
                    0.25461574224555855,
                    0.36328125
                  ],
                  [
                    0.2568301433709633,
                    0.35546875
                  ],
                  [
                    0.25951050203372633,
                    0.34765625
                  ],
                  [
                    0.26171875,
                    0.34217481391722954
                  ],
                  [
                    0.26268468478177925,
                    0.33984375
                  ],
                  [
                    0.2663985228522012,
                    0.33203125
                  ],
                  [
                    0.26953125,
                    0.32625193836872163
                  ],
                  [
                    0.2706778986691372,
                    0.32421875
                  ],
                  [
                    0.2756014623772275,
                    0.31640625
                  ],
                  [
                    0.27734375,
                    0.3139071035016405
                  ],
                  [
                    0.28124491521710576,
                    0.30859375
                  ],
                  [
                    0.28515625,
                    0.3037468540891526
                  ],
                  [
                    0.2877006165223339,
                    0.30078125
                  ],
                  [
                    0.29296875,
                    0.295126962909255
                  ],
                  [
                    0.2951286996051627,
                    0.29296875
                  ],
                  [
                    0.30078125,
                    0.2877095134922112
                  ],
                  [
                    0.3037618669148712,
                    0.28515625
                  ],
                  [
                    0.30859375,
                    0.2812621616160888
                  ],
                  [
                    0.3139381404628955,
                    0.27734375
                  ],
                  [
                    0.31640625,
                    0.27562513932424537
                  ],
                  [
                    0.32421875,
                    0.2707066918819691
                  ],
                  [
                    0.3263053283766347,
                    0.26953125
                  ],
                  [
                    0.33203125,
                    0.26643037403198094
                  ],
                  [
                    0.33984375,
                    0.2627185536581033
                  ],
                  [
                    0.34225767633499093,
                    0.26171875
                  ],
                  [
                    0.34765625,
                    0.2595447166898095
                  ],
                  [
                    0.35546875,
                    0.25686370133332914
                  ],
                  [
                    0.36328125,
                    0.2546473706195004
                  ],
                  [
                    0.3665316336180157,
                    0.25390625
                  ],
                  [
                    0.37109375,
                    0.2528809962324843
                  ],
                  [
                    0.37890625,
                    0.2515460568572732
                  ],
                  [
                    0.38671875,
                    0.2506307213858195
                  ],
                  [
                    0.39453125,
                    0.2501290068264027
                  ],
                  [
                    0.40234375,
                    0.2500390070116818
                  ],
                  [
                    0.41015625,
                    0.2503635404812395
                  ],
                  [
                    0.41796875,
                    0.2511041933357666
                  ],
                  [
                    0.42578125,
                    0.2522634796984532
                  ],
                  [
                    0.43359375,
                    0.25384866948032936
                  ],
                  [
                    0.4338189384341151,
                    0.25390625
                  ],
                  [
                    0.44140625,
                    0.2558786084269578
                  ],
                  [
                    0.44921875,
                    0.25836706249950087
                  ],
                  [
                    0.45703125,
                    0.26133213549241335
                  ],
                  [
                    0.4579194004958342,
                    0.26171875
                  ],
                  [
                    0.46484375,
                    0.26482572062533993
                  ],
                  [
                    0.47265625,
                    0.2688601772837394
                  ],
                  [
                    0.47382125462775637,
                    0.26953125
                  ],
                  [
                    0.48046875,
                    0.2735232791186332
                  ],
                  [
                    0.48615255924626527,
                    0.27734375
                  ],
                  [
                    0.48828125,
                    0.2788484150872288
                  ],
                  [
                    0.49609375,
                    0.2849386922163347
                  ],
                  [
                    0.49635120866462074,
                    0.28515625
                  ],
                  [
                    0.50390625,
                    0.2919554508814432
                  ],
                  [
                    0.5049483403458613,
                    0.29296875
                  ],
                  [
                    0.51171875,
                    0.300051500443485
                  ],
                  [
                    0.5123711446346695,
                    0.30078125
                  ],
                  [
                    0.5188165407303295,
                    0.30859375
                  ],
                  [
                    0.51953125,
                    0.3095421920840174
                  ],
                  [
                    0.5244316559390428,
                    0.31640625
                  ],
                  [
                    0.52734375,
                    0.32094628452202234
                  ],
                  [
                    0.5293503975362278,
                    0.32421875
                  ],
                  [
                    0.5336313139509471,
                    0.33203125
                  ],
                  [
                    0.53515625,
                    0.3351865621248199
                  ],
                  [
                    0.5373334174108197,
                    0.33984375
                  ],
                  [
                    0.5405058689301447,
                    0.34765625
                  ],
                  [
                    0.54296875,
                    0.35481863451889406
                  ],
                  [
                    0.5431873154284211,
                    0.35546875
                  ],
                  [
                    0.545392905424998,
                    0.36328125
                  ],
                  [
                    0.5471543024794024,
                    0.37109375
                  ],
                  [
                    0.5484846523127291,
                    0.37890625
                  ],
                  [
                    0.549394402833793,
                    0.38671875
                  ],
                  [
                    0.5498906786210307,
                    0.39453125
                  ],
                  [
                    0.5499764364123528,
                    0.40234375
                  ],
                  [
                    0.54964988110259,
                    0.41015625
                  ],
                  [
                    0.5489095721265012,
                    0.41796875
                  ],
                  [
                    0.5477511292962032,
                    0.42578125
                  ],
                  [
                    0.5461657507156272,
                    0.43359375
                  ],
                  [
                    0.5441414232862721,
                    0.44140625
                  ],
                  [
                    0.54296875,
                    0.4451331104883465
                  ],
                  [
                    0.5416558785536645,
                    0.44921875
                  ],
                  [
                    0.5386833802112899,
                    0.45703125
                  ],
                  [
                    0.5352077517492422,
                    0.46484375
                  ],
                  [
                    0.53515625,
                    0.46494655711472366
                  ],
                  [
                    0.5311545248190367,
                    0.47265625
                  ],
                  [
                    0.52734375,
                    0.47911902894156455
                  ],
                  [
                    0.5265124273562907,
                    0.48046875
                  ],
                  [
                    0.5211769000217351,
                    0.48828125
                  ],
                  [
                    0.51953125,
                    0.4904714732604336
                  ],
                  [
                    0.515063277130351,
                    0.49609375
                  ],
                  [
                    0.51171875,
                    0.4999485664654766
                  ],
                  [
                    0.5080512571112472,
                    0.50390625
                  ],
                  [
                    0.50390625,
                    0.508050332254005
                  ],
                  [
                    0.49994554805791674,
                    0.51171875
                  ],
                  [
                    0.49609375,
                    0.5150592097624676
                  ],
                  [
                    0.49046369187685035,
                    0.51953125
                  ],
                  [
                    0.48828125,
                    0.5211704048777878
                  ],
                  [
                    0.48046875,
                    0.5265040162322379
                  ],
                  [
                    0.47910485004041825,
                    0.52734375
                  ],
                  [
                    0.47265625,
                    0.5311449666728499
                  ],
                  [
                    0.464926225728402,
                    0.53515625
                  ],
                  [
                    0.46484375,
                    0.5351975583232743
                  ],
                  [
                    0.45703125,
                    0.5386729683231531
                  ],
                  [
                    0.44921875,
                    0.5416457483063593
                  ],
                  [
                    0.4451025247805913,
                    0.54296875
                  ],
                  [
                    0.44140625,
                    0.5441320615918309
                  ],
                  [
                    0.43359375,
                    0.5461574483687769
                  ],
                  [
                    0.42578125,
                    0.547744087451825
                  ],
                  [
                    0.41796875,
                    0.548903620323518
                  ],
                  [
                    0.41015625,
                    0.5496440908419111
                  ],
                  [
                    0.40234375,
                    0.5499685311968582
                  ],
                  [
                    0.39453125,
                    0.5498786683355589
                  ],
                  [
                    0.38671875,
                    0.5493772722918873
                  ],
                  [
                    0.37890625,
                    0.5484620875220118
                  ],
                  [
                    0.37109375,
                    0.5471265112376377
                  ],
                  [
                    0.36328125,
                    0.5453604329779832
                  ],
                  [
                    0.35546875,
                    0.5431509099339906
                  ],
                  [
                    0.35492743467481097,
                    0.54296875
                  ],
                  [
                    0.34765625,
                    0.5404659535246855
                  ],
                  [
                    0.33984375,
                    0.5372911544465263
                  ],
                  [
                    0.33527755742508786,
                    0.53515625
                  ],
                  [
                    0.33203125,
                    0.5335871869741757
                  ],
                  [
                    0.32421875,
                    0.529305929246874
                  ],
                  [
                    0.3210176539248913,
                    0.52734375
                  ],
                  [
                    0.31640625,
                    0.524387277157181
                  ],
                  [
                    0.30960032851847685,
                    0.51953125
                  ],
                  [
                    0.30859375,
                    0.5187733022951414
                  ],
                  [
                    0.30078125,
                    0.5123315994944126
                  ],
                  [
                    0.3000952044601512,
                    0.51171875
                  ],
                  [
                    0.29296875,
                    0.5049130394684732
                  ],
                  [
                    0.29198891951930217,
                    0.50390625
                  ],
                  [
                    0.28515625,
                    0.49632201352889016
                  ],
                  [
                    0.28496318214668864,
                    0.49609375
                  ],
                  [
                    0.2788657066277249,
                    0.48828125
                  ],
                  [
                    0.27734375,
                    0.48613070753245974
                  ],
                  [
                    0.27353396793439305,
                    0.48046875
                  ],
                  [
                    0.26953125,
                    0.4738111271186368
                  ],
                  [
                    0.26886534633694176,
                    0.47265625
                  ],
                  [
                    0.26482656579500297,
                    0.46484375
                  ],
                  [
                    0.26171875,
                    0.4579246548579453
                  ],
                  [
                    0.2613294951483039,
                    0.45703125
                  ],
                  [
                    0.2583618969917234,
                    0.44921875
                  ],
                  [
                    0.25587172557885923,
                    0.44140625
                  ],
                  [
                    0.25390625,
                    0.43384935065895547
                  ],
                  [
                    0.25384086201202627,
                    0.43359375
                  ],
                  [
                    0.2522552986267641,
                    0.42578125
                  ],
                  [
                    0.25109585234338616,
                    0.41796875
                  ],
                  [
                    0.25035450695044437,
                    0.41015625
                  ],
                  [
                    0.2500274315842341,
                    0.40234375
                  ]
                ],
                [
                  [
                    0.30018835067138366,
                    0.41796875
                  ],
                  [
                    0.30077098904126864,
                    0.41015625
                  ],
                  [
                    0.30078125,
                    0.4100753812174463
                  ],
                  [
                    0.30176992102337935,
                    0.40234375
                  ],
                  [
                    0.3031929677761441,
                    0.39453125
                  ],
                  [
                    0.3050514405967608,
                    0.38671875
                  ],
                  [
                    0.30735935550915405,
                    0.37890625
                  ],
                  [
                    0.30859375,
                    0.3753968657162428
                  ],
                  [
                    0.3101443089156541,
                    0.37109375
                  ],
                  [
                    0.31343414739205333,
                    0.36328125
                  ],
                  [
                    0.31640625,
                    0.35715746784514363
                  ],
                  [
                    0.31725511558900604,
                    0.35546875
                  ],
                  [
                    0.3216764571381207,
                    0.34765625
                  ],
                  [
                    0.32421875,
                    0.3436441766746416
                  ],
                  [
                    0.3267427512366959,
                    0.33984375
                  ],
                  [
                    0.33203125,
                    0.3326663482061438
                  ],
                  [
                    0.3325262140766351,
                    0.33203125
                  ],
                  [
                    0.3391720774412859,
                    0.32421875
                  ],
                  [
                    0.33984375,
                    0.32348904850414417
                  ],
                  [
                    0.3468287982663425,
                    0.31640625
                  ],
                  [
                    0.34765625,
                    0.3156244956217372
                  ],
                  [
                    0.35546875,
                    0.3088000071768663
                  ],
                  [
                    0.3557257694380466,
                    0.30859375
                  ],
                  [
                    0.36328125,
                    0.3028703122439313
                  ],
                  [
                    0.3663329182593818,
                    0.30078125
                  ],
                  [
                    0.37109375,
                    0.2976761526229433
                  ],
                  [
                    0.37890625,
                    0.2931301194600232
                  ],
                  [
                    0.37921638510381067,
                    0.29296875
                  ],
                  [
                    0.38671875,
                    0.2892047261235083
                  ],
                  [
                    0.39453125,
                    0.2858083285054219
                  ],
                  [
                    0.39626629783695577,
                    0.28515625
                  ],
                  [
                    0.40234375,
                    0.2829294075075
                  ],
                  [
                    0.41015625,
                    0.2805251378837826
                  ],
                  [
                    0.41796875,
                    0.2785733012474402
                  ],
                  [
                    0.42429992837042424,
                    0.27734375
                  ],
                  [
                    0.42578125,
                    0.277059572452797
                  ],
                  [
                    0.43359375,
                    0.2759717493292607
                  ],
                  [
                    0.44140625,
                    0.27529978480468226
                  ],
                  [
                    0.44921875,
                    0.2750407658259908
                  ],
                  [
                    0.45703125,
                    0.2751963809330383
                  ],
                  [
                    0.46484375,
                    0.27577068003601996
                  ],
                  [
                    0.47265625,
                    0.2767635742468855
                  ],
                  [
                    0.47587434197015493,
                    0.27734375
                  ],
                  [
                    0.48046875,
                    0.2781814647296899
                  ],
                  [
                    0.48828125,
                    0.28003648150554994
                  ],
                  [
                    0.49609375,
                    0.28234194383217925
                  ],
                  [
                    0.50390625,
                    0.28511444388031
                  ],
                  [
                    0.504008386448121,
                    0.28515625
                  ],
                  [
                    0.51171875,
                    0.2884027568982691
                  ],
                  [
                    0.51953125,
                    0.2922148235435095
                  ],
                  [
                    0.5209093719639845,
                    0.29296875
                  ],
                  [
                    0.52734375,
                    0.29663022702808434
                  ],
                  [
                    0.5338261534695521,
                    0.30078125
                  ],
                  [
                    0.53515625,
                    0.30167471029587883
                  ],
                  [
                    0.54296875,
                    0.30746215623605344
                  ],
                  [
                    0.544367655312793,
                    0.30859375
                  ],
                  [
                    0.55078125,
                    0.3141048815741391
                  ],
                  [
                    0.5532506003298776,
                    0.31640625
                  ],
                  [
                    0.55859375,
                    0.3217491553711109
                  ],
                  [
                    0.5608955380006466,
                    0.32421875
                  ],
                  [
                    0.56640625,
                    0.3306312904708746
                  ],
                  [
                    0.5675387856739834,
                    0.33203125
                  ],
                  [
                    0.5733266478924696,
                    0.33984375
                  ],
                  [
                    0.57421875,
                    0.34117172728718564
                  ],
                  [
                    0.5783713967252145,
                    0.34765625
                  ],
                  [
                    0.58203125,
                    0.3540874217674197
                  ],
                  [
                    0.5827869667581225,
                    0.35546875
                  ],
                  [
                    0.5865991258627545,
                    0.36328125
                  ],
                  [
                    0.58984375,
                    0.3709869806133699
                  ],
                  [
                    0.5898874532312847,
                    0.37109375
                  ],
                  [
                    0.5926599607722404,
                    0.37890625
                  ],
                  [
                    0.5949655231422926,
                    0.38671875
                  ],
                  [
                    0.5968209708789182,
                    0.39453125
                  ],
                  [
                    0.59765625,
                    0.39910803054299543
                  ],
                  [
                    0.5982401337860392,
                    0.40234375
                  ],
                  [
                    0.599236243756371,
                    0.41015625
                  ],
                  [
                    0.5998178724855338,
                    0.41796875
                  ],
                  [
                    0.5999878677074607,
                    0.42578125
                  ],
                  [
                    0.599744413453274,
                    0.43359375
                  ],
                  [
                    0.5990858606607186,
                    0.44140625
                  ],
                  [
                    0.5980102730239921,
                    0.44921875
                  ],
                  [
                    0.59765625,
                    0.45107693773720126
                  ],
                  [
                    0.5965082247381799,
                    0.45703125
                  ],
                  [
                    0.5945669468038752,
                    0.46484375
                  ],
                  [
                    0.5921719085416726,
                    0.47265625
                  ],
                  [
                    0.58984375,
                    0.4790232364199375
                  ],
                  [
                    0.5893016736513939,
                    0.48046875
                  ],
                  [
                    0.5859120777402782,
                    0.48828125
                  ],
                  [
                    0.58203125,
                    0.49602063102577554
                  ],
                  [
                    0.5819932242251097,
                    0.49609375
                  ],
                  [
                    0.5774507204959245,
                    0.50390625
                  ],
                  [
                    0.57421875,
                    0.5088597939354044
                  ],
                  [
                    0.5722605379551253,
                    0.51171875
                  ],
                  [
                    0.56640625,
                    0.5194408081642052
                  ],
                  [
                    0.5663335932286577,
                    0.51953125
                  ],
                  [
                    0.5595057449422007,
                    0.52734375
                  ],
                  [
                    0.55859375,
                    0.5283079193604754
                  ],
                  [
                    0.5516392049072589,
                    0.53515625
                  ],
                  [
                    0.55078125,
                    0.5359448725059882
                  ],
                  [
                    0.54296875,
                    0.5425758272067123
                  ],
                  [
                    0.5424635606155072,
                    0.54296875
                  ],
                  [
                    0.53515625,
                    0.5483432925600833
                  ],
                  [
                    0.5314775053495371,
                    0.55078125
                  ],
                  [
                    0.52734375,
                    0.553395712060859
                  ],
                  [
                    0.51953125,
                    0.5578058668814709
                  ],
                  [
                    0.517960095860395,
                    0.55859375
                  ],
                  [
                    0.51171875,
                    0.5616165144264873
                  ],
                  [
                    0.50390625,
                    0.5648978357906964
                  ],
                  [
                    0.4997096831197492,
                    0.56640625
                  ],
                  [
                    0.49609375,
                    0.5676752701442325
                  ],
                  [
                    0.48828125,
                    0.5699770820028474
                  ],
                  [
                    0.48046875,
                    0.5718301808584314
                  ],
                  [
                    0.47265625,
                    0.5732481292554189
                  ],
                  [
                    0.46502161742982917,
                    0.57421875
                  ],
                  [
                    0.46484375,
                    0.5742411917608656
                  ],
                  [
                    0.45703125,
                    0.574815074291269
                  ],
                  [
                    0.44921875,
                    0.5749706891582443
                  ],
                  [
                    0.44140625,
                    0.5747119999754277
                  ],
                  [
                    0.43565805916017036,
                    0.57421875
                  ],
                  [
                    0.43359375,
                    0.5740406713577534
                  ],
                  [
                    0.42578125,
                    0.572952395608612
                  ],
                  [
                    0.41796875,
                    0.5714392635997124
                  ],
                  [
                    0.41015625,
                    0.5694897652125024
                  ],
                  [
                    0.40234375,
                    0.5670896564077004
                  ],
                  [
                    0.40045734832528435,
                    0.56640625
                  ],
                  [
                    0.39453125,
                    0.5642055305669003
                  ],
                  [
                    0.38671875,
                    0.5608172596833266
                  ],
                  [
                    0.3822343636791509,
                    0.55859375
                  ],
                  [
                    0.37890625,
                    0.5568838373173034
                  ],
                  [
                    0.37109375,
                    0.5523542794493348
                  ],
                  [
                    0.3686520467733789,
                    0.55078125
                  ],
                  [
                    0.36328125,
                    0.5471536148519806
                  ],
                  [
                    0.35768450434335985,
                    0.54296875
                  ],
                  [
                    0.35546875,
                    0.5412158916731323
                  ],
                  [
                    0.3484622168408302,
                    0.53515625
                  ],
                  [
                    0.34765625,
                    0.5344114075538448
                  ],
                  [
                    0.34057923208770946,
                    0.52734375
                  ],
                  [
                    0.33984375,
                    0.5265503238714088
                  ],
                  [
                    0.3337575626886036,
                    0.51953125
                  ],
                  [
                    0.33203125,
                    0.5173552532651037
                  ],
                  [
                    0.3278065665241996,
                    0.51171875
                  ],
                  [
                    0.32421875,
                    0.5064200548689862
                  ],
                  [
                    0.32259590647354636,
                    0.50390625
                  ],
                  [
                    0.31805869068692993,
                    0.49609375
                  ],
                  [
                    0.31640625,
                    0.49288306977522744
                  ],
                  [
                    0.31412121318536174,
                    0.48828125
                  ],
                  [
                    0.3107308779286265,
                    0.48046875
                  ],
                  [
                    0.30859375,
                    0.47471526294251276
                  ],
                  [
                    0.3078477043009571,
                    0.47265625
                  ],
                  [
                    0.30545041470126266,
                    0.46484375
                  ],
                  [
                    0.30350609501818365,
                    0.45703125
                  ],
                  [
                    0.3020003474203736,
                    0.44921875
                  ],
                  [
                    0.30092152494624164,
                    0.44140625
                  ],
                  [
                    0.30078125,
                    0.4397515970772109
                  ],
                  [
                    0.30026180787093487,
                    0.43359375
                  ],
                  [
                    0.30001799515013505,
                    0.42578125
                  ]
                ],
                [
                  [
                    0.3500265451094365,
                    0.44921875
                  ],
                  [
                    0.3502820043570662,
                    0.44140625
                  ],
                  [
                    0.35095164088150965,
                    0.43359375
                  ],
                  [
                    0.352039199796046,
                    0.42578125
                  ],
                  [
                    0.3535523207824607,
                    0.41796875
                  ],
                  [
                    0.35546875,
                    0.41028690128184947
                  ],
                  [
                    0.35550189045688435,
                    0.41015625
                  ],
                  [
                    0.35791483784842587,
                    0.40234375
                  ],
                  [
                    0.36080387099504796,
                    0.39453125
                  ],
                  [
                    0.36328125,
                    0.3887829154667753
                  ],
                  [
                    0.364198618613388,
                    0.38671875
                  ],
                  [
                    0.36815229430271657,
                    0.37890625
                  ],
                  [
                    0.37109375,
                    0.37377334765044
                  ],
                  [
                    0.37269560902260296,
                    0.37109375
                  ],
                  [
                    0.37790283104089806,
                    0.36328125
                  ],
                  [
                    0.37890625,
                    0.36190949352032303
                  ],
                  [
                    0.38388077322294917,
                    0.35546875
                  ],
                  [
                    0.38671875,
                    0.3521088836388454
                  ],
                  [
                    0.39072760548818297,
                    0.34765625
                  ],
                  [
                    0.39453125,
                    0.3437486257393257
                  ],
                  [
                    0.3986243874722692,
                    0.33984375
                  ],
                  [
                    0.40234375,
                    0.3365267388154455
                  ],
                  [
                    0.40783221349932053,
                    0.33203125
                  ],
                  [
                    0.41015625,
                    0.3302342635499849
                  ],
                  [
                    0.41796875,
                    0.32473623372315036
                  ],
                  [
                    0.41878055274855225,
                    0.32421875
                  ],
                  [
                    0.42578125,
                    0.3199536186265815
                  ],
                  [
                    0.4323673791769589,
                    0.31640625
                  ],
                  [
                    0.43359375,
                    0.31576978922224896
                  ],
                  [
                    0.44140625,
                    0.31216753243463863
                  ],
                  [
                    0.44921875,
                    0.3090738254620805
                  ],
                  [
                    0.450637058960453,
                    0.30859375
                  ],
                  [
                    0.45703125,
                    0.30647808338868565
                  ],
                  [
                    0.46484375,
                    0.30434256023636486
                  ],
                  [
                    0.47265625,
                    0.30264901770331415
                  ],
                  [
                    0.48046875,
                    0.3013850480584428
                  ],
                  [
                    0.48605054446583806,
                    0.30078125
                  ],
                  [
                    0.48828125,
                    0.3005415864098296
                  ],
                  [
                    0.49609375,
                    0.3001130731823135
                  ],
                  [
                    0.50390625,
                    0.3000990816560866
                  ],
                  [
                    0.51171875,
                    0.30050448056850415
                  ],
                  [
                    0.514346138621703,
                    0.30078125
                  ],
                  [
                    0.51953125,
                    0.3013309411790076
                  ],
                  [
                    0.52734375,
                    0.30258128398550044
                  ],
                  [
                    0.53515625,
                    0.3042633736123519
                  ],
                  [
                    0.54296875,
                    0.3063891443139688
                  ],
                  [
                    0.5496489854657789,
                    0.30859375
                  ],
                  [
                    0.55078125,
                    0.30897594725366984
                  ],
                  [
                    0.55859375,
                    0.31206229249421236
                  ],
                  [
                    0.56640625,
                    0.3156589125923102
                  ],
                  [
                    0.5678468740830931,
                    0.31640625
                  ],
                  [
                    0.57421875,
                    0.3198369045186136
                  ],
                  [
                    0.5814102175692077,
                    0.32421875
                  ],
                  [
                    0.58203125,
                    0.3246147253512286
                  ],
                  [
                    0.58984375,
                    0.33011196283958477
                  ],
                  [
                    0.5923241870430994,
                    0.33203125
                  ],
                  [
                    0.59765625,
                    0.33640282192963
                  ],
                  [
                    0.6015105846964836,
                    0.33984375
                  ],
                  [
                    0.60546875,
                    0.3436249124803541
                  ],
                  [
                    0.6093877451556926,
                    0.34765625
                  ],
                  [
                    0.61328125,
                    0.3519878427151626
                  ],
                  [
                    0.6162170559186374,
                    0.35546875
                  ],
                  [
                    0.62109375,
                    0.36179453598208405
                  ],
                  [
                    0.6221794579831882,
                    0.36328125
                  ],
                  [
                    0.6273743927736053,
                    0.37109375
                  ],
                  [
                    0.62890625,
                    0.37366204310533896
                  ],
                  [
                    0.6319055011064688,
                    0.37890625
                  ],
                  [
                    0.6358490057042887,
                    0.38671875
                  ],
                  [
                    0.63671875,
                    0.3886806922264684
                  ],
                  [
                    0.63923451548337,
                    0.39453125
                  ],
                  [
                    0.642115832362704,
                    0.40234375
                  ],
                  [
                    0.6445220816565624,
                    0.41015625
                  ],
                  [
                    0.64453125,
                    0.4101924960040926
                  ],
                  [
                    0.6464661998730722,
                    0.41796875
                  ],
                  [
                    0.6479750253791113,
                    0.42578125
                  ],
                  [
                    0.649059394942765,
                    0.43359375
                  ],
                  [
                    0.6497269868381892,
                    0.44140625
                  ],
                  [
                    0.6499815801103943,
                    0.44921875
                  ],
                  [
                    0.6498220392746421,
                    0.45703125
                  ],
                  [
                    0.6492453990358803,
                    0.46484375
                  ],
                  [
                    0.6482507948794658,
                    0.47265625
                  ],
                  [
                    0.6468323286584783,
                    0.48046875
                  ],
                  [
                    0.6449802020421831,
                    0.48828125
                  ],
                  [
                    0.64453125,
                    0.4898245225974757
                  ],
                  [
                    0.642671950947485,
                    0.49609375
                  ],
                  [
                    0.6398901770693445,
                    0.50390625
                  ],
                  [
                    0.63671875,
                    0.5114800578907119
                  ],
                  [
                    0.6366157898131949,
                    0.51171875
                  ],
                  [
                    0.6327836845304944,
                    0.51953125
                  ],
                  [
                    0.62890625,
                    0.5264520736032395
                  ],
                  [
                    0.6283856185985882,
                    0.52734375
                  ],
                  [
                    0.6233179298167407,
                    0.53515625
                  ],
                  [
                    0.62109375,
                    0.5382534925657321
                  ],
                  [
                    0.6175212407765156,
                    0.54296875
                  ],
                  [
                    0.61328125,
                    0.5480736227015665
                  ],
                  [
                    0.6108857086732342,
                    0.55078125
                  ],
                  [
                    0.60546875,
                    0.5564326223112892
                  ],
                  [
                    0.6032391080093418,
                    0.55859375
                  ],
                  [
                    0.59765625,
                    0.5636433926412227
                  ],
                  [
                    0.5943313026931256,
                    0.56640625
                  ],
                  [
                    0.58984375,
                    0.5699212230509674
                  ],
                  [
                    0.5837987163327648,
                    0.57421875
                  ],
                  [
                    0.58203125,
                    0.5754141726815079
                  ],
                  [
                    0.57421875,
                    0.580197418276446
                  ],
                  [
                    0.5708519083119006,
                    0.58203125
                  ],
                  [
                    0.56640625,
                    0.5843625638484679
                  ],
                  [
                    0.55859375,
                    0.5879640413557459
                  ],
                  [
                    0.5538752662834613,
                    0.58984375
                  ],
                  [
                    0.55078125,
                    0.5910436936814647
                  ],
                  [
                    0.54296875,
                    0.5936295156963153
                  ],
                  [
                    0.53515625,
                    0.5957553340737372
                  ],
                  [
                    0.52734375,
                    0.5974365992317999
                  ],
                  [
                    0.5259800758672802,
                    0.59765625
                  ],
                  [
                    0.51953125,
                    0.5986846967377036
                  ],
                  [
                    0.51171875,
                    0.59951060738316
                  ],
                  [
                    0.50390625,
                    0.5999161067496892
                  ],
                  [
                    0.49609375,
                    0.5999022249434561
                  ],
                  [
                    0.48828125,
                    0.5994738814926309
                  ],
                  [
                    0.48046875,
                    0.5986313312110829
                  ],
                  [
                    0.4744158935280699,
                    0.59765625
                  ],
                  [
                    0.47265625,
                    0.5973698413641038
                  ],
                  [
                    0.46484375,
                    0.5956771081919501
                  ],
                  [
                    0.45703125,
                    0.5935414316708385
                  ],
                  [
                    0.44921875,
                    0.5909472546109054
                  ],
                  [
                    0.4463781761561563,
                    0.58984375
                  ],
                  [
                    0.44140625,
                    0.5878595299651053
                  ],
                  [
                    0.43359375,
                    0.5842521271465678
                  ],
                  [
                    0.4293604849702763,
                    0.58203125
                  ],
                  [
                    0.42578125,
                    0.5800809858394107
                  ],
                  [
                    0.41796875,
                    0.575294933263709
                  ],
                  [
                    0.41637702785990544,
                    0.57421875
                  ],
                  [
                    0.41015625,
                    0.5697985909709825
                  ],
                  [
                    0.40582210022882326,
                    0.56640625
                  ],
                  [
                    0.40234375,
                    0.5635187634952149
                  ],
                  [
                    0.39689293441803886,
                    0.55859375
                  ],
                  [
                    0.39453125,
                    0.5563077774059928
                  ],
                  [
                    0.38922693246874496,
                    0.55078125
                  ],
                  [
                    0.38671875,
                    0.547951072413343
                  ],
                  [
                    0.3825741603673147,
                    0.54296875
                  ],
                  [
                    0.37890625,
                    0.5381368070480048
                  ],
                  [
                    0.37676220845196834,
                    0.53515625
                  ],
                  [
                    0.37168217809442355,
                    0.52734375
                  ],
                  [
                    0.37109375,
                    0.526338311735722
                  ],
                  [
                    0.36727217158907033,
                    0.51953125
                  ],
                  [
                    0.36342990823129157,
                    0.51171875
                  ],
                  [
                    0.36328125,
                    0.5113750156225273
                  ],
                  [
                    0.3601464891427296,
                    0.50390625
                  ],
                  [
                    0.35735706076973606,
                    0.49609375
                  ],
                  [
                    0.35546875,
                    0.4897439416937605
                  ],
                  [
                    0.35504217723727055,
                    0.48828125
                  ],
                  [
                    0.353184824491561,
                    0.48046875
                  ],
                  [
                    0.3517622471914302,
                    0.47265625
                  ],
                  [
                    0.3507647235918047,
                    0.46484375
                  ],
                  [
                    0.3501864316793888,
                    0.45703125
                  ]
                ]
              ],
              "maximum_courant": 0.35000000000000003,
              "maximum_interface_error": 0.00029557712133185254,
              "maximum_reinitialization_area_jump": 0.0,
              "maximum_relative_area_error": 0.002182466628085633,
              "mode": "advection-only",
              "n": 128,
              "observed_order": 1.8968704888340944,
              "pseudo_steps": 0,
              "redistance_calls": 0,
              "redistance_log": [],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07065434247091813,
                  "band_distance_gradient_rms": 0.0004211618743000623,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 154,
                  "interface_max_radial_error": 4.860178991583641e-05,
                  "interface_rms_radial_error": 1.76284099333389e-05,
                  "relative_area_bias": -0.00044552398628805445,
                  "time": 0.0
                },
                {
                  "area": 0.07062344976502315,
                  "band_distance_gradient_rms": 0.000900348572489398,
                  "band_phi_rms_error": 3.728503152002219e-05,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.00010189397609611239,
                  "interface_rms_radial_error": 5.0884599525603224e-05,
                  "relative_area_bias": -0.0008825663728366795,
                  "time": 0.25
                },
                {
                  "area": 0.07059236481618143,
                  "band_distance_gradient_rms": 0.0013933447428570317,
                  "band_phi_rms_error": 7.452389775968227e-05,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.00016387226782235698,
                  "interface_rms_radial_error": 8.914827083700893e-05,
                  "relative_area_bias": -0.0013223284407404279,
                  "time": 0.5
                },
                {
                  "area": 0.07056213024912793,
                  "band_distance_gradient_rms": 0.00187293220658454,
                  "band_phi_rms_error": 0.00011089648935685029,
                  "crossing_count": 156,
                  "interface_max_radial_error": 0.00023191789118154338,
                  "interface_rms_radial_error": 0.000124880451744881,
                  "relative_area_bias": -0.0017500600673011624,
                  "time": 0.75
                },
                {
                  "area": 0.07053156523044662,
                  "band_distance_gradient_rms": 0.002393752726146281,
                  "band_phi_rms_error": 0.00014943901111053406,
                  "crossing_count": 154,
                  "interface_max_radial_error": 0.00029557712133185254,
                  "interface_rms_radial_error": 0.0001661723358183963,
                  "relative_area_bias": -0.002182466628085633,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 112,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.15162080241047812,
                    0.328125
                  ],
                  [
                    0.15982270364691473,
                    0.296875
                  ],
                  [
                    0.171875,
                    0.27287308051154985
                  ],
                  [
                    0.17614919316454372,
                    0.265625
                  ],
                  [
                    0.203125,
                    0.23555366639825495
                  ],
                  [
                    0.2045989485778986,
                    0.234375
                  ],
                  [
                    0.234375,
                    0.2152910542926504
                  ],
                  [
                    0.265625,
                    0.20399782174904785
                  ],
                  [
                    0.2723262498055048,
                    0.203125
                  ],
                  [
                    0.296875,
                    0.2000326639391004
                  ],
                  [
                    0.328125,
                    0.2026617296473161
                  ],
                  [
                    0.32973143349821576,
                    0.203125
                  ],
                  [
                    0.359375,
                    0.2123784518779003
                  ],
                  [
                    0.390625,
                    0.23061198166370275
                  ],
                  [
                    0.39520668493444566,
                    0.234375
                  ],
                  [
                    0.421875,
                    0.26282917548737156
                  ],
                  [
                    0.4239522852866616,
                    0.265625
                  ],
                  [
                    0.4401664850499301,
                    0.296875
                  ],
                  [
                    0.44838579572872844,
                    0.328125
                  ],
                  [
                    0.4497052546896086,
                    0.359375
                  ],
                  [
                    0.44433845013432915,
                    0.390625
                  ],
                  [
                    0.431487607041829,
                    0.421875
                  ],
                  [
                    0.421875,
                    0.4365183753740085
                  ],
                  [
                    0.4083898601141615,
                    0.453125
                  ],
                  [
                    0.390625,
                    0.469149859425246
                  ],
                  [
                    0.36574375620557603,
                    0.484375
                  ],
                  [
                    0.359375,
                    0.4877022928344742
                  ],
                  [
                    0.328125,
                    0.4973121036977166
                  ],
                  [
                    0.296875,
                    0.4999670873784263
                  ],
                  [
                    0.265625,
                    0.49596874996447615
                  ],
                  [
                    0.234375,
                    0.4848735605789785
                  ],
                  [
                    0.23348968416587904,
                    0.484375
                  ],
                  [
                    0.203125,
                    0.4641299777401687
                  ],
                  [
                    0.1915533861184244,
                    0.453125
                  ],
                  [
                    0.171875,
                    0.4273762015247824
                  ],
                  [
                    0.1684150177891789,
                    0.421875
                  ],
                  [
                    0.15566915393246736,
                    0.390625
                  ],
                  [
                    0.15029624246412998,
                    0.359375
                  ]
                ],
                [
                  [
                    0.201579382823851,
                    0.359375
                  ],
                  [
                    0.203125,
                    0.35283131945290896
                  ],
                  [
                    0.2094471202091263,
                    0.328125
                  ],
                  [
                    0.22516409783892763,
                    0.296875
                  ],
                  [
                    0.234375,
                    0.2842128702034114
                  ],
                  [
                    0.25172187942654634,
                    0.265625
                  ],
                  [
                    0.265625,
                    0.25446769482067905
                  ],
                  [
                    0.296875,
                    0.23698017831321921
                  ],
                  [
                    0.3052365808186964,
                    0.234375
                  ],
                  [
                    0.328125,
                    0.22792665010065488
                  ],
                  [
                    0.359375,
                    0.2263148960763945
                  ],
                  [
                    0.390625,
                    0.23192324937670317
                  ],
                  [
                    0.3965779014445705,
                    0.234375
                  ],
                  [
                    0.421875,
                    0.24636401351582385
                  ],
                  [
                    0.4483410812456083,
                    0.265625
                  ],
                  [
                    0.453125,
                    0.2700626605508084
                  ],
                  [
                    0.4747135857095025,
                    0.296875
                  ],
                  [
                    0.484375,
                    0.3144518471180005
                  ],
                  [
                    0.49085678907179037,
                    0.328125
                  ],
                  [
                    0.4984636474426608,
                    0.359375
                  ],
                  [
                    0.4984177452568255,
                    0.390625
                  ],
                  [
                    0.4910346810819519,
                    0.421875
                  ],
                  [
                    0.484375,
                    0.4358999037362513
                  ],
                  [
                    0.47492097052983917,
                    0.453125
                  ],
                  [
                    0.453125,
                    0.4799472629210249
                  ],
                  [
                    0.44839900447592523,
                    0.484375
                  ],
                  [
                    0.421875,
                    0.5037784636263833
                  ],
                  [
                    0.39651156136963167,
                    0.515625
                  ],
                  [
                    0.390625,
                    0.5180620054635328
                  ],
                  [
                    0.359375,
                    0.523993426196191
                  ],
                  [
                    0.328125,
                    0.5222819024488846
                  ],
                  [
                    0.3048414498654249,
                    0.515625
                  ],
                  [
                    0.296875,
                    0.5130992118383638
                  ],
                  [
                    0.265625,
                    0.4954617135569187
                  ],
                  [
                    0.2519165602922889,
                    0.484375
                  ],
                  [
                    0.234375,
                    0.4656463286897578
                  ],
                  [
                    0.2250880323808279,
                    0.453125
                  ],
                  [
                    0.20921162283370323,
                    0.421875
                  ],
                  [
                    0.203125,
                    0.3976124921675851
                  ],
                  [
                    0.20151014527713035,
                    0.390625
                  ]
                ],
                [
                  [
                    0.25243558110855047,
                    0.390625
                  ],
                  [
                    0.2597209474808386,
                    0.359375
                  ],
                  [
                    0.265625,
                    0.34635679720078316
                  ],
                  [
                    0.2752334565762159,
                    0.328125
                  ],
                  [
                    0.296875,
                    0.2991470291910065
                  ],
                  [
                    0.29914937788611806,
                    0.296875
                  ],
                  [
                    0.328125,
                    0.275309150309055
                  ],
                  [
                    0.3468264738588715,
                    0.265625
                  ],
                  [
                    0.359375,
                    0.2600390843189639
                  ],
                  [
                    0.390625,
                    0.253049463476625
                  ],
                  [
                    0.421875,
                    0.2548316943865073
                  ],
                  [
                    0.453125,
                    0.26376056551028126
                  ],
                  [
                    0.45657601840605905,
                    0.265625
                  ],
                  [
                    0.484375,
                    0.2834827307347884
                  ],
                  [
                    0.4997332185676173,
                    0.296875
                  ],
                  [
                    0.515625,
                    0.31474198565422157
                  ],
                  [
                    0.5251852072794547,
                    0.328125
                  ],
                  [
                    0.5404387127523764,
                    0.359375
                  ],
                  [
                    0.546875,
                    0.38593635114671293
                  ],
                  [
                    0.5479197687190578,
                    0.390625
                  ],
                  [
                    0.546875,
                    0.4089287870214062
                  ],
                  [
                    0.5460975414418697,
                    0.421875
                  ],
                  [
                    0.5354880997410773,
                    0.453125
                  ],
                  [
                    0.5177511129307558,
                    0.484375
                  ],
                  [
                    0.515625,
                    0.48701649205757935
                  ],
                  [
                    0.4871712946319966,
                    0.515625
                  ],
                  [
                    0.484375,
                    0.5178841113891893
                  ],
                  [
                    0.453125,
                    0.5355237759912517
                  ],
                  [
                    0.421875,
                    0.5458796761292366
                  ],
                  [
                    0.4009327161860134,
                    0.546875
                  ],
                  [
                    0.390625,
                    0.5473409346902166
                  ],
                  [
                    0.3885023997032302,
                    0.546875
                  ],
                  [
                    0.359375,
                    0.5399354096449086
                  ],
                  [
                    0.328125,
                    0.524814780617609
                  ],
                  [
                    0.3151668686719499,
                    0.515625
                  ],
                  [
                    0.296875,
                    0.499412283870253
                  ],
                  [
                    0.2837666593842644,
                    0.484375
                  ],
                  [
                    0.265625,
                    0.45590881812580664
                  ],
                  [
                    0.2641227260773289,
                    0.453125
                  ],
                  [
                    0.2543760104479921,
                    0.421875
                  ]
                ],
                [
                  [
                    0.3035557682785775,
                    0.421875
                  ],
                  [
                    0.30972753103544615,
                    0.390625
                  ],
                  [
                    0.324192933731375,
                    0.359375
                  ],
                  [
                    0.328125,
                    0.35333649552331226
                  ],
                  [
                    0.34799189895508176,
                    0.328125
                  ],
                  [
                    0.359375,
                    0.31734372361870145
                  ],
                  [
                    0.38864389979531266,
                    0.296875
                  ],
                  [
                    0.390625,
                    0.2957064797640393
                  ],
                  [
                    0.421875,
                    0.28357784081563187
                  ],
                  [
                    0.453125,
                    0.27932914308546203
                  ],
                  [
                    0.484375,
                    0.28482234027498465
                  ],
                  [
                    0.5138775411644628,
                    0.296875
                  ],
                  [
                    0.515625,
                    0.29771308927781626
                  ],
                  [
                    0.546875,
                    0.32161943958285
                  ],
                  [
                    0.5533183886919169,
                    0.328125
                  ],
                  [
                    0.5765170328626071,
                    0.359375
                  ],
                  [
                    0.578125,
                    0.36249512081212537
                  ],
                  [
                    0.5906289687389085,
                    0.390625
                  ],
                  [
                    0.5966729848979753,
                    0.421875
                  ],
                  [
                    0.5926806188561633,
                    0.453125
                  ],
                  [
                    0.5806371012670687,
                    0.484375
                  ],
                  [
                    0.578125,
                    0.48865330694800135
                  ],
                  [
                    0.55973161702061,
                    0.515625
                  ],
                  [
                    0.546875,
                    0.5290959871865989
                  ],
                  [
                    0.5241594114210417,
                    0.546875
                  ],
                  [
                    0.515625,
                    0.5524438259280159
                  ],
                  [
                    0.484375,
                    0.5655321808602763
                  ],
                  [
                    0.453125,
                    0.5708025816855966
                  ],
                  [
                    0.421875,
                    0.5666507622133756
                  ],
                  [
                    0.390625,
                    0.5543405513307418
                  ],
                  [
                    0.37849484214756807,
                    0.546875
                  ],
                  [
                    0.359375,
                    0.5327354491380187
                  ],
                  [
                    0.3419253086768656,
                    0.515625
                  ],
                  [
                    0.328125,
                    0.49712232177351234
                  ],
                  [
                    0.32024317790014106,
                    0.484375
                  ],
                  [
                    0.3075766506661871,
                    0.453125
                  ]
                ],
                [
                  [
                    0.359375,
                    0.42566432387051106
                  ],
                  [
                    0.35994039120060445,
                    0.421875
                  ],
                  [
                    0.37454747229947905,
                    0.390625
                  ],
                  [
                    0.390625,
                    0.3665572792314193
                  ],
                  [
                    0.39664845382426894,
                    0.359375
                  ],
                  [
                    0.421875,
                    0.336792294628354
                  ],
                  [
                    0.43518566378029794,
                    0.328125
                  ],
                  [
                    0.453125,
                    0.3184142280234322
                  ],
                  [
                    0.484375,
                    0.308485184781717
                  ],
                  [
                    0.515625,
                    0.3075790352357628
                  ],
                  [
                    0.546875,
                    0.31717374169689894
                  ],
                  [
                    0.567264031481433,
                    0.328125
                  ],
                  [
                    0.578125,
                    0.3352077046859577
                  ],
                  [
                    0.6047190268423681,
                    0.359375
                  ],
                  [
                    0.609375,
                    0.3649895822642467
                  ],
                  [
                    0.6263394645844527,
                    0.390625
                  ],
                  [
                    0.640625,
                    0.4217401454503985
                  ],
                  [
                    0.6406795370972994,
                    0.421875
                  ],
                  [
                    0.6447879627634698,
                    0.453125
                  ],
                  [
                    0.640625,
                    0.4749535308966307
                  ],
                  [
                    0.6386580575311925,
                    0.484375
                  ],
                  [
                    0.6235089784214667,
                    0.515625
                  ],
                  [
                    0.609375,
                    0.5359490447195785
                  ],
                  [
                    0.5997593454036596,
                    0.546875
                  ],
                  [
                    0.578125,
                    0.5653854302973893
                  ],
                  [
                    0.5573806974197558,
                    0.578125
                  ],
                  [
                    0.546875,
                    0.5835596980237806
                  ],
                  [
                    0.515625,
                    0.592517490090637
                  ],
                  [
                    0.484375,
                    0.5918406727555626
                  ],
                  [
                    0.453125,
                    0.5823806568759682
                  ],
                  [
                    0.44516914715372824,
                    0.578125
                  ],
                  [
                    0.421875,
                    0.5634430242555326
                  ],
                  [
                    0.40232521564387874,
                    0.546875
                  ],
                  [
                    0.390625,
                    0.5339591552870292
                  ],
                  [
                    0.37744303245091115,
                    0.515625
                  ],
                  [
                    0.36185377643736977,
                    0.484375
                  ],
                  [
                    0.359375,
                    0.47265538150304026
                  ],
                  [
                    0.355623642508725,
                    0.453125
                  ]
                ]
              ],
              "maximum_courant": 0.35000000000000003,
              "maximum_interface_error": 0.012542978637269081,
              "maximum_reinitialization_area_jump": 0.0005264752370461312,
              "maximum_relative_area_error": 0.1273366070259403,
              "mode": "redistance",
              "n": 32,
              "pseudo_steps": 50,
              "redistance_calls": 10,
              "redistance_log": [
                {
                  "area_after": 0.06945840341047073,
                  "area_before": 0.06997361543862167,
                  "area_change": -0.0005152120281509409,
                  "interface_error_after": 0.0017395195469590563,
                  "interface_error_before": 0.0009155721035916664,
                  "time": 0.1
                },
                {
                  "area_after": 0.06861910099037474,
                  "area_before": 0.06914557622742087,
                  "area_change": -0.0005264752370461312,
                  "interface_error_after": 0.0029143450159049566,
                  "interface_error_before": 0.0020534033892575243,
                  "time": 0.2
                },
                {
                  "area_after": 0.06781804301329847,
                  "area_before": 0.06826851886567532,
                  "area_change": -0.0004504758523768554,
                  "interface_error_after": 0.0040388210325825735,
                  "interface_error_before": 0.0031627033787359204,
                  "time": 0.3
                },
                {
                  "area_after": 0.06697099249033263,
                  "area_before": 0.06744518920687374,
                  "area_change": -0.0004741967165411143,
                  "interface_error_after": 0.004981365144645755,
                  "interface_error_before": 0.0043035272206392305,
                  "time": 0.4
                },
                {
                  "area_after": 0.06609967299498933,
                  "area_before": 0.06660296736685559,
                  "area_change": -0.0005032943718662614,
                  "interface_error_after": 0.006760453053984511,
                  "interface_error_before": 0.005758365943323823,
                  "time": 0.5
                },
                {
                  "area_after": 0.0652534342738969,
                  "area_before": 0.0657275499409403,
                  "area_change": -0.0004741156670433899,
                  "interface_error_after": 0.007336725516417036,
                  "interface_error_before": 0.006864645160151311,
                  "time": 0.6
                },
                {
                  "area_after": 0.0643947115907313,
                  "area_before": 0.06486262967650856,
                  "area_change": -0.000467918085777258,
                  "interface_error_after": 0.00878251620100437,
                  "interface_error_before": 0.008055933372379614,
                  "time": 0.7
                },
                {
                  "area_after": 0.06347922337553459,
                  "area_before": 0.06398463923711022,
                  "area_change": -0.0005054158615756255,
                  "interface_error_after": 0.01027920529887158,
                  "interface_error_before": 0.009403255467301724,
                  "time": 0.8
                },
                {
                  "area_after": 0.06260009215057644,
                  "area_before": 0.06310029561086934,
                  "area_change": -0.0005002034602929056,
                  "interface_error_after": 0.011251442232573322,
                  "interface_error_before": 0.010635975319322505,
                  "time": 0.9
                },
                {
                  "area_after": 0.0616849403495411,
                  "area_before": 0.06220751344382516,
                  "area_change": -0.0005225730942840651,
                  "interface_error_after": 0.012542978637269081,
                  "interface_error_before": 0.01191512683426027,
                  "time": 1
                }
              ],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07016091289417026,
                  "band_distance_gradient_rms": 0.00791882005209398,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 38,
                  "interface_max_radial_error": 0.0005406340344395744,
                  "interface_rms_radial_error": 0.00021471059113306964,
                  "relative_area_bias": -0.00742612453803615,
                  "time": 0.0
                },
                {
                  "area": 0.06844994425963863,
                  "band_distance_gradient_rms": 0.031187187621503073,
                  "band_phi_rms_error": 0.0025660775283483754,
                  "crossing_count": 40,
                  "interface_max_radial_error": 0.0030876051182331665,
                  "interface_rms_radial_error": 0.0022008805476377733,
                  "relative_area_bias": -0.03163137926344939,
                  "time": 0.25
                },
                {
                  "area": 0.06609967299498933,
                  "band_distance_gradient_rms": 0.031225176367281043,
                  "band_phi_rms_error": 0.005262071461384255,
                  "crossing_count": 40,
                  "interface_max_radial_error": 0.006760453053984511,
                  "interface_rms_radial_error": 0.0046859441798761834,
                  "relative_area_bias": -0.06488091609685187,
                  "time": 0.5
                },
                {
                  "area": 0.06416633314086433,
                  "band_distance_gradient_rms": 0.0356037491576891,
                  "band_phi_rms_error": 0.0073733697190519025,
                  "crossing_count": 36,
                  "interface_max_radial_error": 0.009321578400274005,
                  "interface_rms_radial_error": 0.00706714626466114,
                  "relative_area_bias": -0.09223208004890138,
                  "time": 0.75
                },
                {
                  "area": 0.0616849403495411,
                  "band_distance_gradient_rms": 0.029277590624428425,
                  "band_phi_rms_error": 0.010088701481603372,
                  "crossing_count": 38,
                  "interface_max_radial_error": 0.012542978637269081,
                  "interface_rms_radial_error": 0.009734393606861761,
                  "relative_area_bias": -0.1273366070259403,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 32,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.1506615831522099,
                    0.3359375
                  ],
                  [
                    0.15297418945017616,
                    0.3203125
                  ],
                  [
                    0.15702691837072774,
                    0.3046875
                  ],
                  [
                    0.16294473475411866,
                    0.2890625
                  ],
                  [
                    0.1640625,
                    0.28678027017825586
                  ],
                  [
                    0.17107265189306897,
                    0.2734375
                  ],
                  [
                    0.1796875,
                    0.26055041155766046
                  ],
                  [
                    0.18171918610802362,
                    0.2578125
                  ],
                  [
                    0.1953125,
                    0.2425880149601461
                  ],
                  [
                    0.19572643360506994,
                    0.2421875
                  ],
                  [
                    0.2109375,
                    0.22935800168703355
                  ],
                  [
                    0.21496733239413515,
                    0.2265625
                  ],
                  [
                    0.2265625,
                    0.21926204059252177
                  ],
                  [
                    0.2421875,
                    0.21159438893105495
                  ],
                  [
                    0.24396601879124488,
                    0.2109375
                  ],
                  [
                    0.2578125,
                    0.20606871844206492
                  ],
                  [
                    0.2734375,
                    0.20237712523136617
                  ],
                  [
                    0.2890625,
                    0.20040028541586882
                  ],
                  [
                    0.3046875,
                    0.20007343609214898
                  ],
                  [
                    0.3203125,
                    0.20138536176305658
                  ],
                  [
                    0.3359375,
                    0.20438019049101688
                  ],
                  [
                    0.3515625,
                    0.20915047327786104
                  ],
                  [
                    0.3558607704679898,
                    0.2109375
                  ],
                  [
                    0.3671875,
                    0.21592989329854123
                  ],
                  [
                    0.3828125,
                    0.22495732623332648
                  ],
                  [
                    0.385107506031641,
                    0.2265625
                  ],
                  [
                    0.3984375,
                    0.23691995422758513
                  ],
                  [
                    0.4041522751253415,
                    0.2421875
                  ],
                  [
                    0.4140625,
                    0.2527403109926549
                  ],
                  [
                    0.41825394337875405,
                    0.2578125
                  ],
                  [
                    0.4289774417000181,
                    0.2734375
                  ],
                  [
                    0.4296875,
                    0.27472209427892524
                  ],
                  [
                    0.437027790000686,
                    0.2890625
                  ],
                  [
                    0.44298158545564814,
                    0.3046875
                  ],
                  [
                    0.4453125,
                    0.313557014426293
                  ],
                  [
                    0.4470298778573287,
                    0.3203125
                  ],
                  [
                    0.4493380546512472,
                    0.3359375
                  ],
                  [
                    0.44999184393610814,
                    0.3515625
                  ],
                  [
                    0.44901019999789177,
                    0.3671875
                  ],
                  [
                    0.4463648351885162,
                    0.3828125
                  ],
                  [
                    0.4453125,
                    0.3866387371481788
                  ],
                  [
                    0.4419480294466158,
                    0.3984375
                  ],
                  [
                    0.4355940106325287,
                    0.4140625
                  ],
                  [
                    0.4296875,
                    0.42511638859894435
                  ],
                  [
                    0.42704171484464026,
                    0.4296875
                  ],
                  [
                    0.4157860957563415,
                    0.4453125
                  ],
                  [
                    0.4140625,
                    0.4473374313662848
                  ],
                  [
                    0.40087653841914306,
                    0.4609375
                  ],
                  [
                    0.3984375,
                    0.4631284776370714
                  ],
                  [
                    0.3828125,
                    0.4750401998980335
                  ],
                  [
                    0.3803618137235376,
                    0.4765625
                  ],
                  [
                    0.3671875,
                    0.4840657507726015
                  ],
                  [
                    0.3515625,
                    0.4908504541762452
                  ],
                  [
                    0.3473132831718913,
                    0.4921875
                  ],
                  [
                    0.3359375,
                    0.49562354563383687
                  ],
                  [
                    0.3203125,
                    0.49861472006562835
                  ],
                  [
                    0.3046875,
                    0.499926540815436
                  ],
                  [
                    0.2890625,
                    0.4995996265943478
                  ],
                  [
                    0.2734375,
                    0.49762366073336933
                  ],
                  [
                    0.2578125,
                    0.4939389783175837
                  ],
                  [
                    0.2527243435559746,
                    0.4921875
                  ],
                  [
                    0.2421875,
                    0.488385973389918
                  ],
                  [
                    0.2265625,
                    0.4807512691036186
                  ],
                  [
                    0.2197541761196452,
                    0.4765625
                  ],
                  [
                    0.2109375,
                    0.4706113966137767
                  ],
                  [
                    0.19916798864211382,
                    0.4609375
                  ],
                  [
                    0.1953125,
                    0.4573241312139759
                  ],
                  [
                    0.18426599814605282,
                    0.4453125
                  ],
                  [
                    0.1796875,
                    0.4393713411834645
                  ],
                  [
                    0.1729835112591864,
                    0.4296875
                  ],
                  [
                    0.16437165919437338,
                    0.4140625
                  ],
                  [
                    0.1640625,
                    0.41333863593576636
                  ],
                  [
                    0.15805668725839003,
                    0.3984375
                  ],
                  [
                    0.1536420591412594,
                    0.3828125
                  ],
                  [
                    0.1509895363922296,
                    0.3671875
                  ],
                  [
                    0.15000814696025155,
                    0.3515625
                  ]
                ],
                [
                  [
                    0.20033628588493868,
                    0.3671875
                  ],
                  [
                    0.2021118835332404,
                    0.3515625
                  ],
                  [
                    0.20560772680447115,
                    0.3359375
                  ],
                  [
                    0.2109320726337817,
                    0.3203125
                  ],
                  [
                    0.2109375,
                    0.32030033091052584
                  ],
                  [
                    0.2183653885598606,
                    0.3046875
                  ],
                  [
                    0.2265625,
                    0.2912161131383354
                  ],
                  [
                    0.22800702909217357,
                    0.2890625
                  ],
                  [
                    0.24065755904508368,
                    0.2734375
                  ],
                  [
                    0.2421875,
                    0.2718256485326009
                  ],
                  [
                    0.2575712905489774,
                    0.2578125
                  ],
                  [
                    0.2578125,
                    0.25761802651516214
                  ],
                  [
                    0.2734375,
                    0.2469386071635573
                  ],
                  [
                    0.282130379153517,
                    0.2421875
                  ],
                  [
                    0.2890625,
                    0.2386812546776677
                  ],
                  [
                    0.3046875,
                    0.23256742965361582
                  ],
                  [
                    0.3203125,
                    0.2283167110580355
                  ],
                  [
                    0.33137143913900474,
                    0.2265625
                  ],
                  [
                    0.3359375,
                    0.22585713624617162
                  ],
                  [
                    0.3515625,
                    0.22512865501348936
                  ],
                  [
                    0.3671875,
                    0.226189931082619
                  ],
                  [
                    0.36937330037412225,
                    0.2265625
                  ],
                  [
                    0.3828125,
                    0.22891797722880672
                  ],
                  [
                    0.3984375,
                    0.23355792487085467
                  ],
                  [
                    0.4140625,
                    0.24000211723385184
                  ],
                  [
                    0.41819948669142265,
                    0.2421875
                  ],
                  [
                    0.4296875,
                    0.2487817822915506
                  ],
                  [
                    0.4424041410143325,
                    0.2578125
                  ],
                  [
                    0.4453125,
                    0.26012943518575815
                  ],
                  [
                    0.4593662703807014,
                    0.2734375
                  ],
                  [
                    0.4609375,
                    0.27516839722498354
                  ],
                  [
                    0.4719871850513029,
                    0.2890625
                  ],
                  [
                    0.4765625,
                    0.29602462554806674
                  ],
                  [
                    0.48174961772353714,
                    0.3046875
                  ],
                  [
                    0.48908764776612906,
                    0.3203125
                  ],
                  [
                    0.4921875,
                    0.32923754126616933
                  ],
                  [
                    0.4944018408170141,
                    0.3359375
                  ],
                  [
                    0.49789076256735915,
                    0.3515625
                  ],
                  [
                    0.4996767507012525,
                    0.3671875
                  ],
                  [
                    0.4996884247590602,
                    0.3828125
                  ],
                  [
                    0.49790770863656447,
                    0.3984375
                  ],
                  [
                    0.49443436206004354,
                    0.4140625
                  ],
                  [
                    0.4921875,
                    0.42091438698743167
                  ],
                  [
                    0.48916351335374364,
                    0.4296875
                  ],
                  [
                    0.481770763485346,
                    0.4453125
                  ],
                  [
                    0.4765625,
                    0.45409142700330996
                  ],
                  [
                    0.47210177857235186,
                    0.4609375
                  ],
                  [
                    0.4609375,
                    0.47504478905103315
                  ],
                  [
                    0.45956507661438656,
                    0.4765625
                  ],
                  [
                    0.4453125,
                    0.4900249663176919
                  ],
                  [
                    0.4425895531292586,
                    0.4921875
                  ],
                  [
                    0.4296875,
                    0.5012928105587509
                  ],
                  [
                    0.418268411130165,
                    0.5078125
                  ],
                  [
                    0.4140625,
                    0.5100268208076592
                  ],
                  [
                    0.3984375,
                    0.5165011747131324
                  ],
                  [
                    0.3828125,
                    0.5210171382345261
                  ],
                  [
                    0.36952724522905,
                    0.5234375
                  ],
                  [
                    0.3671875,
                    0.5238525284731573
                  ],
                  [
                    0.3515625,
                    0.5248915668597011
                  ],
                  [
                    0.3359375,
                    0.5241477388461789
                  ],
                  [
                    0.3313798680929784,
                    0.5234375
                  ],
                  [
                    0.3203125,
                    0.5216715932301491
                  ],
                  [
                    0.3046875,
                    0.517440978824485
                  ],
                  [
                    0.2890625,
                    0.5113766721032249
                  ],
                  [
                    0.2820234620628668,
                    0.5078125
                  ],
                  [
                    0.2734375,
                    0.5031018578989187
                  ],
                  [
                    0.2578125,
                    0.4923954028874244
                  ],
                  [
                    0.2575555034464841,
                    0.4921875
                  ],
                  [
                    0.2421875,
                    0.4781195136386576
                  ],
                  [
                    0.24070733357829677,
                    0.4765625
                  ],
                  [
                    0.227955927515092,
                    0.4609375
                  ],
                  [
                    0.2265625,
                    0.4588772398538198
                  ],
                  [
                    0.21824863706750217,
                    0.4453125
                  ],
                  [
                    0.2109375,
                    0.42972244994750264
                  ],
                  [
                    0.21092213729550127,
                    0.4296875
                  ],
                  [
                    0.20555229588890378,
                    0.4140625
                  ],
                  [
                    0.20210811986051044,
                    0.3984375
                  ],
                  [
                    0.2003301676276458,
                    0.3828125
                  ]
                ],
                [
                  [
                    0.2503083208743162,
                    0.3984375
                  ],
                  [
                    0.25153743183767246,
                    0.3828125
                  ],
                  [
                    0.2545275295584459,
                    0.3671875
                  ],
                  [
                    0.2578125,
                    0.3561417698321696
                  ],
                  [
                    0.25925780567315243,
                    0.3515625
                  ],
                  [
                    0.2661573655501982,
                    0.3359375
                  ],
                  [
                    0.2734375,
                    0.32261570896834646
                  ],
                  [
                    0.27483190392727536,
                    0.3203125
                  ],
                  [
                    0.2865163591887354,
                    0.3046875
                  ],
                  [
                    0.2890625,
                    0.3017907343872432
                  ],
                  [
                    0.3018021393054876,
                    0.2890625
                  ],
                  [
                    0.3046875,
                    0.28652940883709527
                  ],
                  [
                    0.3203125,
                    0.2748361180955013
                  ],
                  [
                    0.3226242802914001,
                    0.2734375
                  ],
                  [
                    0.3359375,
                    0.26617280255236714
                  ],
                  [
                    0.3515625,
                    0.2592931532946459
                  ],
                  [
                    0.35626838747254064,
                    0.2578125
                  ],
                  [
                    0.3671875,
                    0.25457502148113603
                  ],
                  [
                    0.3828125,
                    0.251615444569287
                  ],
                  [
                    0.3984375,
                    0.250398647261246
                  ],
                  [
                    0.4140625,
                    0.2511235966153309
                  ],
                  [
                    0.4296875,
                    0.2537334538483928
                  ],
                  [
                    0.44486329405219555,
                    0.2578125
                  ],
                  [
                    0.4453125,
                    0.25794043028368013
                  ],
                  [
                    0.4609375,
                    0.26445195861336795
                  ],
                  [
                    0.4765625,
                    0.2725858390324025
                  ],
                  [
                    0.47786306586713534,
                    0.2734375
                  ],
                  [
                    0.4921875,
                    0.28388354268625693
                  ],
                  [
                    0.4982497308255376,
                    0.2890625
                  ],
                  [
                    0.5078125,
                    0.2983795730284198
                  ],
                  [
                    0.5134634979727765,
                    0.3046875
                  ],
                  [
                    0.5234375,
                    0.3176691187399734
                  ],
                  [
                    0.5252564706140035,
                    0.3203125
                  ],
                  [
                    0.5339891910508208,
                    0.3359375
                  ],
                  [
                    0.5390625,
                    0.3473002938202908
                  ],
                  [
                    0.5408324774407922,
                    0.3515625
                  ],
                  [
                    0.5454973317771924,
                    0.3671875
                  ],
                  [
                    0.548500591203,
                    0.3828125
                  ],
                  [
                    0.5497180322167178,
                    0.3984375
                  ],
                  [
                    0.548905388621335,
                    0.4140625
                  ],
                  [
                    0.5463006094300473,
                    0.4296875
                  ],
                  [
                    0.541965401829658,
                    0.4453125
                  ],
                  [
                    0.5390625,
                    0.45276159259971505
                  ],
                  [
                    0.535641004503647,
                    0.4609375
                  ],
                  [
                    0.5272158225808766,
                    0.4765625
                  ],
                  [
                    0.5234375,
                    0.4822912843007176
                  ],
                  [
                    0.5161663303587324,
                    0.4921875
                  ],
                  [
                    0.5078125,
                    0.5018394482161629
                  ],
                  [
                    0.501855923277381,
                    0.5078125
                  ],
                  [
                    0.4921875,
                    0.516217981351754
                  ],
                  [
                    0.4823972019248003,
                    0.5234375
                  ],
                  [
                    0.4765625,
                    0.5272921652530492
                  ],
                  [
                    0.4609375,
                    0.5356981641111804
                  ],
                  [
                    0.45285218835285235,
                    0.5390625
                  ],
                  [
                    0.4453125,
                    0.5419821130751403
                  ],
                  [
                    0.4296875,
                    0.5462639569872729
                  ],
                  [
                    0.4140625,
                    0.5489037879890748
                  ],
                  [
                    0.3984375,
                    0.5496381163193075
                  ],
                  [
                    0.3828125,
                    0.548414425807203
                  ],
                  [
                    0.3671875,
                    0.5454169713831555
                  ],
                  [
                    0.3515625,
                    0.5407546705335625
                  ],
                  [
                    0.34748566040089807,
                    0.5390625
                  ],
                  [
                    0.3359375,
                    0.5339100229040408
                  ],
                  [
                    0.3203125,
                    0.5251916142309354
                  ],
                  [
                    0.3177656821840005,
                    0.5234375
                  ],
                  [
                    0.3046875,
                    0.5133688468089633
                  ],
                  [
                    0.29849871068832207,
                    0.5078125
                  ],
                  [
                    0.2890625,
                    0.4980945196576007
                  ],
                  [
                    0.28402605905476846,
                    0.4921875
                  ],
                  [
                    0.2734375,
                    0.4776569212606446
                  ],
                  [
                    0.2727205662325633,
                    0.4765625
                  ],
                  [
                    0.2645723531630301,
                    0.4609375
                  ],
                  [
                    0.25800028242640366,
                    0.4453125
                  ],
                  [
                    0.2578125,
                    0.4446553236088207
                  ],
                  [
                    0.2537773412602299,
                    0.4296875
                  ],
                  [
                    0.25109312931595873,
                    0.4140625
                  ]
                ],
                [
                  [
                    0.3010717700710545,
                    0.4140625
                  ],
                  [
                    0.3035086688169771,
                    0.3984375
                  ],
                  [
                    0.3046875,
                    0.3939980992997226
                  ],
                  [
                    0.3077748924254009,
                    0.3828125
                  ],
                  [
                    0.31388121886150033,
                    0.3671875
                  ],
                  [
                    0.3203125,
                    0.3546238460504305
                  ],
                  [
                    0.3220069674593326,
                    0.3515625
                  ],
                  [
                    0.33265038564480404,
                    0.3359375
                  ],
                  [
                    0.3359375,
                    0.3319019953300991
                  ],
                  [
                    0.34656255986469864,
                    0.3203125
                  ],
                  [
                    0.3515625,
                    0.31555945308108146
                  ],
                  [
                    0.3649171754604884,
                    0.3046875
                  ],
                  [
                    0.3671875,
                    0.3030279512232326
                  ],
                  [
                    0.3828125,
                    0.29349499829633885
                  ],
                  [
                    0.392065487612735,
                    0.2890625
                  ],
                  [
                    0.3984375,
                    0.2862113707182747
                  ],
                  [
                    0.4140625,
                    0.28091914066696405
                  ],
                  [
                    0.4296875,
                    0.27743477162183866
                  ],
                  [
                    0.4453125,
                    0.2758054170866198
                  ],
                  [
                    0.4609375,
                    0.27615274379998744
                  ],
                  [
                    0.4765625,
                    0.2784128486149186
                  ],
                  [
                    0.4921875,
                    0.28261232984472484
                  ],
                  [
                    0.5078125,
                    0.28850945648231774
                  ],
                  [
                    0.5089417248985953,
                    0.2890625
                  ],
                  [
                    0.5234375,
                    0.2967174343766292
                  ],
                  [
                    0.5355215709025296,
                    0.3046875
                  ],
                  [
                    0.5390625,
                    0.3072802730703049
                  ],
                  [
                    0.5539713843393486,
                    0.3203125
                  ],
                  [
                    0.5546875,
                    0.32103035606213526
                  ],
                  [
                    0.5676026992123672,
                    0.3359375
                  ],
                  [
                    0.5703125,
                    0.3396406355109896
                  ],
                  [
                    0.5781828659836039,
                    0.3515625
                  ],
                  [
                    0.5859375,
                    0.3663556628425074
                  ],
                  [
                    0.5863444097745915,
                    0.3671875
                  ],
                  [
                    0.5923606340905891,
                    0.3828125
                  ],
                  [
                    0.5965743273775762,
                    0.3984375
                  ],
                  [
                    0.5989764048417426,
                    0.4140625
                  ],
                  [
                    0.5994221814770546,
                    0.4296875
                  ],
                  [
                    0.597826257863947,
                    0.4453125
                  ],
                  [
                    0.594345727089653,
                    0.4609375
                  ],
                  [
                    0.589065284315519,
                    0.4765625
                  ],
                  [
                    0.5859375,
                    0.4836072343474645
                  ],
                  [
                    0.5818658040855517,
                    0.4921875
                  ],
                  [
                    0.5723663045889498,
                    0.5078125
                  ],
                  [
                    0.5703125,
                    0.5106331714070208
                  ],
                  [
                    0.5599461365565634,
                    0.5234375
                  ],
                  [
                    0.5546875,
                    0.5289969918065898
                  ],
                  [
                    0.5437295346793029,
                    0.5390625
                  ],
                  [
                    0.5390625,
                    0.5428560362165452
                  ],
                  [
                    0.5234375,
                    0.5534979987540365
                  ],
                  [
                    0.5212859842679922,
                    0.5546875
                  ],
                  [
                    0.5078125,
                    0.5615301248587735
                  ],
                  [
                    0.4921875,
                    0.5674865429962807
                  ],
                  [
                    0.48165198795563485,
                    0.5703125
                  ],
                  [
                    0.4765625,
                    0.571625915835736
                  ],
                  [
                    0.4609375,
                    0.573936889411674
                  ],
                  [
                    0.4453125,
                    0.5742390649534748
                  ],
                  [
                    0.4296875,
                    0.5726224095318604
                  ],
                  [
                    0.4191190818414956,
                    0.5703125
                  ],
                  [
                    0.4140625,
                    0.5691677031477848
                  ],
                  [
                    0.3984375,
                    0.5638486510917514
                  ],
                  [
                    0.3828125,
                    0.5566388948161438
                  ],
                  [
                    0.37942493782843134,
                    0.5546875
                  ],
                  [
                    0.3671875,
                    0.5470113231663941
                  ],
                  [
                    0.356698455139924,
                    0.5390625
                  ],
                  [
                    0.3515625,
                    0.534658300863231
                  ],
                  [
                    0.34034957282620293,
                    0.5234375
                  ],
                  [
                    0.3359375,
                    0.5182800829719311
                  ],
                  [
                    0.32797271546298346,
                    0.5078125
                  ],
                  [
                    0.3203125,
                    0.4955196784273025
                  ],
                  [
                    0.31840293964850797,
                    0.4921875
                  ],
                  [
                    0.31109087026428756,
                    0.4765625
                  ],
                  [
                    0.3058004580030385,
                    0.4609375
                  ],
                  [
                    0.3046875,
                    0.4561612945265945
                  ],
                  [
                    0.302244475269278,
                    0.4453125
                  ],
                  [
                    0.30064681183103786,
                    0.4296875
                  ]
                ],
                [
                  [
                    0.3509620807871348,
                    0.4453125
                  ],
                  [
                    0.3515625,
                    0.43990180552279223
                  ],
                  [
                    0.35272525057325615,
                    0.4296875
                  ],
                  [
                    0.35649611157851563,
                    0.4140625
                  ],
                  [
                    0.36203108199021033,
                    0.3984375
                  ],
                  [
                    0.3671875,
                    0.3872449130258348
                  ],
                  [
                    0.3694106288730686,
                    0.3828125
                  ],
                  [
                    0.3792954085628568,
                    0.3671875
                  ],
                  [
                    0.3828125,
                    0.3625352216872006
                  ],
                  [
                    0.3921156487157235,
                    0.3515625
                  ],
                  [
                    0.3984375,
                    0.3450783699692209
                  ],
                  [
                    0.4086481863108253,
                    0.3359375
                  ],
                  [
                    0.4140625,
                    0.33163176222835716
                  ],
                  [
                    0.4296875,
                    0.321059173512419
                  ],
                  [
                    0.43108805446551524,
                    0.3203125
                  ],
                  [
                    0.4453125,
                    0.31341727047530976
                  ],
                  [
                    0.4609375,
                    0.3074796454336264
                  ],
                  [
                    0.4716507807871072,
                    0.3046875
                  ],
                  [
                    0.4765625,
                    0.3034681218196315
                  ],
                  [
                    0.4921875,
                    0.3014111261511365
                  ],
                  [
                    0.5078125,
                    0.30129791206213635
                  ],
                  [
                    0.5234375,
                    0.3032927142591031
                  ],
                  [
                    0.529245963284505,
                    0.3046875
                  ],
                  [
                    0.5390625,
                    0.30716082193069
                  ],
                  [
                    0.5546875,
                    0.3130344288841426
                  ],
                  [
                    0.5698802204660135,
                    0.3203125
                  ],
                  [
                    0.5703125,
                    0.32054066904028844
                  ],
                  [
                    0.5859375,
                    0.3310977710961474
                  ],
                  [
                    0.5920358984627556,
                    0.3359375
                  ],
                  [
                    0.6015625,
                    0.3444700117547973
                  ],
                  [
                    0.608439494029683,
                    0.3515625
                  ],
                  [
                    0.6171875,
                    0.361998425178058
                  ],
                  [
                    0.6210673779804297,
                    0.3671875
                  ],
                  [
                    0.6308936812704998,
                    0.3828125
                  ],
                  [
                    0.6328125,
                    0.38666866940062067
                  ],
                  [
                    0.6381903821431925,
                    0.3984375
                  ],
                  [
                    0.6436581283850851,
                    0.4140625
                  ],
                  [
                    0.6473765111084303,
                    0.4296875
                  ],
                  [
                    0.6484375,
                    0.4391055699642655
                  ],
                  [
                    0.6491196455109279,
                    0.4453125
                  ],
                  [
                    0.6487212905014507,
                    0.4609375
                  ],
                  [
                    0.6484375,
                    0.462747498199116
                  ],
                  [
                    0.6462011306907797,
                    0.4765625
                  ],
                  [
                    0.6418078025986372,
                    0.4921875
                  ],
                  [
                    0.6357006879272108,
                    0.5078125
                  ],
                  [
                    0.6328125,
                    0.5135398040758605
                  ],
                  [
                    0.6273826544083663,
                    0.5234375
                  ],
                  [
                    0.6171875,
                    0.5388699754443177
                  ],
                  [
                    0.6170436873460463,
                    0.5390625
                  ],
                  [
                    0.6030180054414194,
                    0.5546875
                  ],
                  [
                    0.6015625,
                    0.5561102272248044
                  ],
                  [
                    0.5859375,
                    0.5694031821165673
                  ],
                  [
                    0.5846472242067405,
                    0.5703125
                  ],
                  [
                    0.5703125,
                    0.5793032452684357
                  ],
                  [
                    0.557513397743391,
                    0.5859375
                  ],
                  [
                    0.5546875,
                    0.5872878498603802
                  ],
                  [
                    0.5390625,
                    0.5928444256698805
                  ],
                  [
                    0.5234375,
                    0.5967619369417455
                  ],
                  [
                    0.5078125,
                    0.5987808232929347
                  ],
                  [
                    0.4921875,
                    0.5986620517070992
                  ],
                  [
                    0.4765625,
                    0.5965317521008294
                  ],
                  [
                    0.4609375,
                    0.592552173692838
                  ],
                  [
                    0.4453125,
                    0.5869143339211649
                  ],
                  [
                    0.4432921378894301,
                    0.5859375
                  ],
                  [
                    0.4296875,
                    0.5788045922058561
                  ],
                  [
                    0.4162197122592928,
                    0.5703125
                  ],
                  [
                    0.4140625,
                    0.5687897528807302
                  ],
                  [
                    0.3984375,
                    0.5555929379727155
                  ],
                  [
                    0.3975092508290918,
                    0.5546875
                  ],
                  [
                    0.3835395414428648,
                    0.5390625
                  ],
                  [
                    0.3828125,
                    0.5380930857185353
                  ],
                  [
                    0.373053807232349,
                    0.5234375
                  ],
                  [
                    0.3671875,
                    0.5129157052034993
                  ],
                  [
                    0.3645737831476518,
                    0.5078125
                  ],
                  [
                    0.35841712850533664,
                    0.4921875
                  ],
                  [
                    0.3538911647288039,
                    0.4765625
                  ],
                  [
                    0.3515625,
                    0.4619214964555587
                  ],
                  [
                    0.3514111406840679,
                    0.4609375
                  ]
                ]
              ],
              "maximum_courant": 0.35000000000000003,
              "maximum_interface_error": 0.0039743520659275555,
              "maximum_reinitialization_area_jump": 0.00013333181876688804,
              "maximum_relative_area_error": 0.03405135963186767,
              "mode": "redistance",
              "n": 64,
              "observed_order": 1.6580884083167453,
              "pseudo_steps": 50,
              "redistance_calls": 10,
              "redistance_log": [
                {
                  "area_after": 0.07039025623446539,
                  "area_before": 0.07050673075235697,
                  "area_change": -0.00011647451789158214,
                  "interface_error_after": 0.0004184405598733898,
                  "interface_error_before": 0.0002451206101276304,
                  "time": 0.1
                },
                {
                  "area_after": 0.07015476075502525,
                  "area_before": 0.07028466411227371,
                  "area_change": -0.00012990335724846758,
                  "interface_error_after": 0.0008173574733209288,
                  "interface_error_before": 0.000581445186367463,
                  "time": 0.2
                },
                {
                  "area_after": 0.06992604092551921,
                  "area_before": 0.07005017921632581,
                  "area_change": -0.00012413829080659688,
                  "interface_error_after": 0.0011623504691483377,
                  "interface_error_before": 0.0009293132028801443,
                  "time": 0.3
                },
                {
                  "area_after": 0.0696967658405435,
                  "area_before": 0.06981866279299256,
                  "area_change": -0.0001218969524490604,
                  "interface_error_after": 0.0014419817908209454,
                  "interface_error_before": 0.0012842307035725031,
                  "time": 0.4
                },
                {
                  "area_after": 0.06945661449664928,
                  "area_before": 0.06958994631541617,
                  "area_change": -0.00013333181876688804,
                  "interface_error_after": 0.0019255360023783252,
                  "interface_error_before": 0.0016790920768153805,
                  "time": 0.5
                },
                {
                  "area_after": 0.06922327644089725,
                  "area_before": 0.06934972032373485,
                  "area_change": -0.00012644388283759855,
                  "interface_error_after": 0.0023008205875509613,
                  "interface_error_before": 0.002092060111830024,
                  "time": 0.6
                },
                {
                  "area_after": 0.06898709423925903,
                  "area_before": 0.06911369462918295,
                  "area_change": -0.0001266003899239171,
                  "interface_error_after": 0.0027249770044762145,
                  "interface_error_before": 0.0024970791148822002,
                  "time": 0.7
                },
                {
                  "area_after": 0.06875685511726581,
                  "area_before": 0.06887693916066549,
                  "area_change": -0.00012008404339967915,
                  "interface_error_after": 0.0031307587641606904,
                  "interface_error_before": 0.002899579944973696,
                  "time": 0.8
                },
                {
                  "area_after": 0.06851251997968322,
                  "area_before": 0.06864169209247165,
                  "area_change": -0.00012917211278842822,
                  "interface_error_after": 0.0035653899006039824,
                  "interface_error_before": 0.0033157680523433763,
                  "time": 0.9
                },
                {
                  "area_after": 0.06827888592732541,
                  "area_before": 0.06839972447692201,
                  "area_change": -0.00012083854959660245,
                  "interface_error_after": 0.0039743520659275555,
                  "interface_error_before": 0.003714239409366299,
                  "time": 1
                }
              ],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07055908119609566,
                  "band_distance_gradient_rms": 0.0017294152643798548,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 76,
                  "interface_max_radial_error": 0.00018740422188989747,
                  "interface_rms_radial_error": 6.280245312480657e-05,
                  "relative_area_bias": -0.001793195343908649,
                  "time": 0.0
                },
                {
                  "area": 0.07009102813375384,
                  "band_distance_gradient_rms": 0.011756001915321173,
                  "band_phi_rms_error": 0.0006551952672207413,
                  "crossing_count": 78,
                  "interface_max_radial_error": 0.0008509282962332609,
                  "interface_rms_radial_error": 0.000584218032076686,
                  "relative_area_bias": -0.008414791655108611,
                  "time": 0.25
                },
                {
                  "area": 0.06945661449664928,
                  "band_distance_gradient_rms": 0.013367458416366535,
                  "band_phi_rms_error": 0.0014409241722582449,
                  "crossing_count": 76,
                  "interface_max_radial_error": 0.0019255360023783252,
                  "interface_rms_radial_error": 0.0013396676241836103,
                  "relative_area_bias": -0.01738990866045087,
                  "time": 0.5
                },
                {
                  "area": 0.06892259770784494,
                  "band_distance_gradient_rms": 0.012743269144382306,
                  "band_phi_rms_error": 0.0020112934379492866,
                  "crossing_count": 76,
                  "interface_max_radial_error": 0.0028307889604824443,
                  "interface_rms_radial_error": 0.001966642661452519,
                  "relative_area_bias": -0.024944700805541564,
                  "time": 0.75
                },
                {
                  "area": 0.06827888592732541,
                  "band_distance_gradient_rms": 0.01339958487894178,
                  "band_phi_rms_error": 0.0027657245290776586,
                  "crossing_count": 78,
                  "interface_max_radial_error": 0.0039743520659275555,
                  "interface_rms_radial_error": 0.0026433727733164397,
                  "relative_area_bias": -0.03405135963186767,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 60,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.1500183218411118,
                    0.34765625
                  ],
                  [
                    0.15034440005312524,
                    0.33984375
                  ],
                  [
                    0.15108052754705253,
                    0.33203125
                  ],
                  [
                    0.15223226674906853,
                    0.32421875
                  ],
                  [
                    0.15234375,
                    0.3236610052111604
                  ],
                  [
                    0.1538118428140025,
                    0.31640625
                  ],
                  [
                    0.15583215998833583,
                    0.30859375
                  ],
                  [
                    0.15830893580160915,
                    0.30078125
                  ],
                  [
                    0.16015625,
                    0.29585858424894684
                  ],
                  [
                    0.1612688926918616,
                    0.29296875
                  ],
                  [
                    0.16475006172456158,
                    0.28515625
                  ],
                  [
                    0.16796875,
                    0.2788647793190595
                  ],
                  [
                    0.1687761746563688,
                    0.27734375
                  ],
                  [
                    0.1734253493150116,
                    0.26953125
                  ],
                  [
                    0.17578125,
                    0.2659800927088958
                  ],
                  [
                    0.1787507298410722,
                    0.26171875
                  ],
                  [
                    0.18359375,
                    0.25542887507127776
                  ],
                  [
                    0.18483687697389922,
                    0.25390625
                  ],
                  [
                    0.19140625,
                    0.24653189627855754
                  ],
                  [
                    0.1918244195412549,
                    0.24609375
                  ],
                  [
                    0.19921875,
                    0.238909797155133
                  ],
                  [
                    0.19991965807402215,
                    0.23828125
                  ],
                  [
                    0.20703125,
                    0.2323033412260143
                  ],
                  [
                    0.20942440315534436,
                    0.23046875
                  ],
                  [
                    0.21484375,
                    0.2265354677405413
                  ],
                  [
                    0.22078096784371776,
                    0.22265625
                  ],
                  [
                    0.22265625,
                    0.22148564542681773
                  ],
                  [
                    0.23046875,
                    0.21709906999659437
                  ],
                  [
                    0.23503240383630986,
                    0.21484375
                  ],
                  [
                    0.23828125,
                    0.2132915659323104
                  ],
                  [
                    0.24609375,
                    0.21002775321546552
                  ],
                  [
                    0.25390625,
                    0.20725829053985717
                  ],
                  [
                    0.25466793728869613,
                    0.20703125
                  ],
                  [
                    0.26171875,
                    0.20496968846813085
                  ],
                  [
                    0.26953125,
                    0.20312922241774306
                  ],
                  [
                    0.27734375,
                    0.2017219327039537
                  ],
                  [
                    0.28515625,
                    0.20073658713793935
                  ],
                  [
                    0.29296875,
                    0.20016493515238032
                  ],
                  [
                    0.30078125,
                    0.20000203503863154
                  ],
                  [
                    0.30859375,
                    0.20024645695548698
                  ],
                  [
                    0.31640625,
                    0.20090034265385534
                  ],
                  [
                    0.32421875,
                    0.20196931618080943
                  ],
                  [
                    0.33203125,
                    0.20346225411807464
                  ],
                  [
                    0.33984375,
                    0.20539093675599127
                  ],
                  [
                    0.3452554515375487,
                    0.20703125
                  ],
                  [
                    0.34765625,
                    0.2077736668815698
                  ],
                  [
                    0.35546875,
                    0.21064027051359357
                  ],
                  [
                    0.36328125,
                    0.21400558824836513
                  ],
                  [
                    0.36499542126358536,
                    0.21484375
                  ],
                  [
                    0.37109375,
                    0.2179304428159884
                  ],
                  [
                    0.37890625,
                    0.2224329447386106
                  ],
                  [
                    0.3792573521176325,
                    0.22265625
                  ],
                  [
                    0.38671875,
                    0.22762684805755803
                  ],
                  [
                    0.39056815505831244,
                    0.23046875
                  ],
                  [
                    0.39453125,
                    0.23356120673477024
                  ],
                  [
                    0.40005902794935505,
                    0.23828125
                  ],
                  [
                    0.40234375,
                    0.24036378947804313
                  ],
                  [
                    0.40815639885017563,
                    0.24609375
                  ],
                  [
                    0.41015625,
                    0.24822098213315252
                  ],
                  [
                    0.41515271623905964,
                    0.25390625
                  ],
                  [
                    0.41796875,
                    0.2574040949925493
                  ],
                  [
                    0.42124892780916934,
                    0.26171875
                  ],
                  [
                    0.42578125,
                    0.26830839355294595
                  ],
                  [
                    0.4265828476685683,
                    0.26953125
                  ],
                  [
                    0.4312173068699127,
                    0.27734375
                  ],
                  [
                    0.43359375,
                    0.28187545441062845
                  ],
                  [
                    0.43525320473098494,
                    0.28515625
                  ],
                  [
                    0.43872785186391067,
                    0.29296875
                  ],
                  [
                    0.44140625,
                    0.30000513547856716
                  ],
                  [
                    0.4416943591330085,
                    0.30078125
                  ],
                  [
                    0.4441682151378906,
                    0.30859375
                  ],
                  [
                    0.44618729140174684,
                    0.31640625
                  ],
                  [
                    0.4477668607474703,
                    0.32421875
                  ],
                  [
                    0.44891974404052587,
                    0.33203125
                  ],
                  [
                    0.44921875,
                    0.3351950523946647
                  ],
                  [
                    0.4496557264543648,
                    0.33984375
                  ],
                  [
                    0.4499816841330496,
                    0.34765625
                  ],
                  [
                    0.44990025543198253,
                    0.35546875
                  ],
                  [
                    0.44941083448629326,
                    0.36328125
                  ],
                  [
                    0.44921875,
                    0.36495419376438826
                  ],
                  [
                    0.44850908933832745,
                    0.37109375
                  ],
                  [
                    0.4471868925009138,
                    0.37890625
                  ],
                  [
                    0.44543320759321814,
                    0.38671875
                  ],
                  [
                    0.44323417211515603,
                    0.39453125
                  ],
                  [
                    0.44140625,
                    0.3999259248058062
                  ],
                  [
                    0.44056810263573704,
                    0.40234375
                  ],
                  [
                    0.43740005234801516,
                    0.41015625
                  ],
                  [
                    0.43371635571742734,
                    0.41796875
                  ],
                  [
                    0.43359375,
                    0.4182007751101141
                  ],
                  [
                    0.4294346650881809,
                    0.42578125
                  ],
                  [
                    0.42578125,
                    0.43167624758965467
                  ],
                  [
                    0.4245370187467599,
                    0.43359375
                  ],
                  [
                    0.4189224187895124,
                    0.44140625
                  ],
                  [
                    0.41796875,
                    0.4426203312128366
                  ],
                  [
                    0.41247290081667576,
                    0.44921875
                  ],
                  [
                    0.41015625,
                    0.45177640056326723
                  ],
                  [
                    0.40505873911762236,
                    0.45703125
                  ],
                  [
                    0.40234375,
                    0.45963357481393063
                  ],
                  [
                    0.3964591684793712,
                    0.46484375
                  ],
                  [
                    0.39453125,
                    0.4664473235755465
                  ],
                  [
                    0.38671875,
                    0.47238936911460694
                  ],
                  [
                    0.3863335313265439,
                    0.47265625
                  ],
                  [
                    0.37890625,
                    0.4775531476400159
                  ],
                  [
                    0.3739410406627596,
                    0.48046875
                  ],
                  [
                    0.37109375,
                    0.4820738376886177
                  ],
                  [
                    0.36328125,
                    0.4859896524658937
                  ],
                  [
                    0.35802541724982057,
                    0.48828125
                  ],
                  [
                    0.35546875,
                    0.48936375052841585
                  ],
                  [
                    0.34765625,
                    0.49222285339182664
                  ],
                  [
                    0.33984375,
                    0.49460909775409134
                  ],
                  [
                    0.3338571775556005,
                    0.49609375
                  ],
                  [
                    0.33203125,
                    0.49653960452755636
                  ],
                  [
                    0.32421875,
                    0.4980309521508482
                  ],
                  [
                    0.31640625,
                    0.49909951057003693
                  ],
                  [
                    0.30859375,
                    0.49975345640643193
                  ],
                  [
                    0.30078125,
                    0.49999796410033975
                  ],
                  [
                    0.29296875,
                    0.4998350029414242
                  ],
                  [
                    0.28515625,
                    0.4992632583001159
                  ],
                  [
                    0.27734375,
                    0.4982781843041775
                  ],
                  [
                    0.26953125,
                    0.4968721831040781
                  ],
                  [
                    0.26619955362591774,
                    0.49609375
                  ],
                  [
                    0.26171875,
                    0.4950312409685754
                  ],
                  [
                    0.25390625,
                    0.49273732176649093
                  ],
                  [
                    0.24609375,
                    0.48997433134568963
                  ],
                  [
                    0.24198845121892726,
                    0.48828125
                  ],
                  [
                    0.23828125,
                    0.48670802802865404
                  ],
                  [
                    0.23046875,
                    0.4829008658201521
                  ],
                  [
                    0.2260641870306665,
                    0.48046875
                  ],
                  [
                    0.22265625,
                    0.47851001926374837
                  ],
                  [
                    0.21484375,
                    0.4734772187873313
                  ],
                  [
                    0.21368434393309896,
                    0.47265625
                  ],
                  [
                    0.20703125,
                    0.4676921241756845
                  ],
                  [
                    0.20355259321313307,
                    0.46484375
                  ],
                  [
                    0.19921875,
                    0.4610686533522232
                  ],
                  [
                    0.19494487289329762,
                    0.45703125
                  ],
                  [
                    0.19140625,
                    0.4534380159206451
                  ],
                  [
                    0.18753239751805056,
                    0.44921875
                  ],
                  [
                    0.18359375,
                    0.4445557544942313
                  ],
                  [
                    0.18108814550035182,
                    0.44140625
                  ],
                  [
                    0.17578125,
                    0.43406769306946286
                  ],
                  [
                    0.17545540458375117,
                    0.43359375
                  ],
                  [
                    0.17056394909036846,
                    0.42578125
                  ],
                  [
                    0.16796875,
                    0.4211085775690051
                  ],
                  [
                    0.16629065435978468,
                    0.41796875
                  ],
                  [
                    0.16259884876894515,
                    0.41015625
                  ],
                  [
                    0.16015625,
                    0.40416933770537156
                  ],
                  [
                    0.15943140445212067,
                    0.40234375
                  ],
                  [
                    0.1567671326565153,
                    0.39453125
                  ],
                  [
                    0.15456626272543483,
                    0.38671875
                  ],
                  [
                    0.15281204208302068,
                    0.37890625
                  ],
                  [
                    0.15234375,
                    0.3761552165622338
                  ],
                  [
                    0.15149094014779163,
                    0.37109375
                  ],
                  [
                    0.15058940012180028,
                    0.36328125
                  ],
                  [
                    0.15009977813488964,
                    0.35546875
                  ]
                ],
                [
                  [
                    0.20006959630654308,
                    0.37109375
                  ],
                  [
                    0.20049349719958587,
                    0.36328125
                  ],
                  [
                    0.2013343681466872,
                    0.35546875
                  ],
                  [
                    0.20259770009595193,
                    0.34765625
                  ],
                  [
                    0.20429053452405277,
                    0.33984375
                  ],
                  [
                    0.20641956458811664,
                    0.33203125
                  ],
                  [
                    0.20703125,
                    0.3301597824909744
                  ],
                  [
                    0.209020639508328,
                    0.32421875
                  ],
                  [
                    0.2121116624434823,
                    0.31640625
                  ],
                  [
                    0.21484375,
                    0.3104308644253166
                  ],
                  [
                    0.2157135679326414,
                    0.30859375
                  ],
                  [
                    0.21989864878606805,
                    0.30078125
                  ],
                  [
                    0.22265625,
                    0.29620545148762106
                  ],
                  [
                    0.2246972885997709,
                    0.29296875
                  ],
                  [
                    0.23016025833093423,
                    0.28515625
                  ],
                  [
                    0.23046875,
                    0.2847523660266828
                  ],
                  [
                    0.2364618778809382,
                    0.27734375
                  ],
                  [
                    0.23828125,
                    0.27528019407575044
                  ],
                  [
                    0.2436965427363018,
                    0.26953125
                  ],
                  [
                    0.24609375,
                    0.26716705961309983
                  ],
                  [
                    0.2520546720890464,
                    0.26171875
                  ],
                  [
                    0.25390625,
                    0.26013260364701796
                  ],
                  [
                    0.26171875,
                    0.2540003676069397
                  ],
                  [
                    0.2618500057163639,
                    0.25390625
                  ],
                  [
                    0.26953125,
                    0.24868356613133702
                  ],
                  [
                    0.2737763225395977,
                    0.24609375
                  ],
                  [
                    0.27734375,
                    0.2440126052934663
                  ],
                  [
                    0.28515625,
                    0.2399524042933781
                  ],
                  [
                    0.2888157860377413,
                    0.23828125
                  ],
                  [
                    0.29296875,
                    0.23644823475008583
                  ],
                  [
                    0.30078125,
                    0.23346655452184437
                  ],
                  [
                    0.30859375,
                    0.23095972047068694
                  ],
                  [
                    0.3104447807531662,
                    0.23046875
                  ],
                  [
                    0.31640625,
                    0.22891810982271432
                  ],
                  [
                    0.32421875,
                    0.2273146591735154
                  ],
                  [
                    0.33203125,
                    0.22613934632095542
                  ],
                  [
                    0.33984375,
                    0.22538403801166892
                  ],
                  [
                    0.34765625,
                    0.2250450494399255
                  ],
                  [
                    0.35546875,
                    0.22512932094748486
                  ],
                  [
                    0.36328125,
                    0.22563068209969814
                  ],
                  [
                    0.37109375,
                    0.22654409218080318
                  ],
                  [
                    0.37890625,
                    0.22788460314317194
                  ],
                  [
                    0.38671875,
                    0.22966886110818022
                  ],
                  [
                    0.38957023545803837,
                    0.23046875
                  ],
                  [
                    0.39453125,
                    0.23188913110778125
                  ],
                  [
                    0.40234375,
                    0.23458105903385784
                  ],
                  [
                    0.41015625,
                    0.2377527016210377
                  ],
                  [
                    0.41129689169584216,
                    0.23828125
                  ],
                  [
                    0.41796875,
                    0.2414855051532849
                  ],
                  [
                    0.42578125,
                    0.24575691578419231
                  ],
                  [
                    0.42633709839242884,
                    0.24609375
                  ],
                  [
                    0.43359375,
                    0.2506965367328182
                  ],
                  [
                    0.43814897148162457,
                    0.25390625
                  ],
                  [
                    0.44140625,
                    0.25632960836699586
                  ],
                  [
                    0.4480032446332191,
                    0.26171875
                  ],
                  [
                    0.44921875,
                    0.26277706658026834
                  ],
                  [
                    0.4563702763601897,
                    0.26953125
                  ],
                  [
                    0.45703125,
                    0.2702026383643595
                  ],
                  [
                    0.4635792804159041,
                    0.27734375
                  ],
                  [
                    0.46484375,
                    0.27884294089422423
                  ],
                  [
                    0.469847241380936,
                    0.28515625
                  ],
                  [
                    0.47265625,
                    0.28905498643457905
                  ],
                  [
                    0.47533125537711246,
                    0.29296875
                  ],
                  [
                    0.48014182443919745,
                    0.30078125
                  ],
                  [
                    0.48046875,
                    0.30137248299761926
                  ],
                  [
                    0.4842954944483354,
                    0.30859375
                  ],
                  [
                    0.48791633752508184,
                    0.31640625
                  ],
                  [
                    0.48828125,
                    0.3173085039081989
                  ],
                  [
                    0.4909909760848972,
                    0.32421875
                  ],
                  [
                    0.49358357667286024,
                    0.33203125
                  ],
                  [
                    0.4957215157686891,
                    0.33984375
                  ],
                  [
                    0.49609375,
                    0.3415436368318509
                  ],
                  [
                    0.4974110391135382,
                    0.34765625
                  ],
                  [
                    0.4986697440843423,
                    0.35546875
                  ],
                  [
                    0.4995079604255121,
                    0.36328125
                  ],
                  [
                    0.49993136453126386,
                    0.37109375
                  ],
                  [
                    0.4999329826699652,
                    0.37890625
                  ],
                  [
                    0.49951022208974794,
                    0.38671875
                  ],
                  [
                    0.4986739915252529,
                    0.39453125
                  ],
                  [
                    0.49741941724371364,
                    0.40234375
                  ],
                  [
                    0.49609375,
                    0.40848766663620256
                  ],
                  [
                    0.4957278289538962,
                    0.41015625
                  ],
                  [
                    0.4935905417694609,
                    0.41796875
                  ],
                  [
                    0.4910009442734438,
                    0.42578125
                  ],
                  [
                    0.48828125,
                    0.43270184642757914
                  ],
                  [
                    0.4879197638209938,
                    0.43359375
                  ],
                  [
                    0.4843056662743362,
                    0.44140625
                  ],
                  [
                    0.48046875,
                    0.4486415746984745
                  ],
                  [
                    0.480149539561865,
                    0.44921875
                  ],
                  [
                    0.47534046737344215,
                    0.45703125
                  ],
                  [
                    0.47265625,
                    0.46096098679130526
                  ],
                  [
                    0.46986009405882684,
                    0.46484375
                  ],
                  [
                    0.46484375,
                    0.471185385428675
                  ],
                  [
                    0.4636052245466344,
                    0.47265625
                  ],
                  [
                    0.45703125,
                    0.47983560572163036
                  ],
                  [
                    0.45640808371359454,
                    0.48046875
                  ],
                  [
                    0.44921875,
                    0.4872517953159403
                  ],
                  [
                    0.44803444410362686,
                    0.48828125
                  ],
                  [
                    0.44140625,
                    0.49368370566105196
                  ],
                  [
                    0.43816619384247246,
                    0.49609375
                  ],
                  [
                    0.43359375,
                    0.4993115085050392
                  ],
                  [
                    0.42635404038032687,
                    0.50390625
                  ],
                  [
                    0.42578125,
                    0.5042534782863876
                  ],
                  [
                    0.41796875,
                    0.5085258813198905
                  ],
                  [
                    0.41131328914498866,
                    0.51171875
                  ],
                  [
                    0.41015625,
                    0.5122545228658237
                  ],
                  [
                    0.40234375,
                    0.5154240919079025
                  ],
                  [
                    0.39453125,
                    0.5181236915212407
                  ],
                  [
                    0.3896121464604629,
                    0.51953125
                  ],
                  [
                    0.38671875,
                    0.5203414981276862
                  ],
                  [
                    0.37890625,
                    0.5221085833437695
                  ],
                  [
                    0.37109375,
                    0.523456063701916
                  ],
                  [
                    0.36328125,
                    0.5243763702589921
                  ],
                  [
                    0.35546875,
                    0.5248819735003639
                  ],
                  [
                    0.34765625,
                    0.5249625563433612
                  ],
                  [
                    0.33984375,
                    0.5246213099884705
                  ],
                  [
                    0.33203125,
                    0.5238623919139563
                  ],
                  [
                    0.32421875,
                    0.5226852914543216
                  ],
                  [
                    0.31640625,
                    0.5210856878690849
                  ],
                  [
                    0.3104169526812614,
                    0.51953125
                  ],
                  [
                    0.30859375,
                    0.5190484820959298
                  ],
                  [
                    0.30078125,
                    0.5165395790780951
                  ],
                  [
                    0.29296875,
                    0.5135570344671238
                  ],
                  [
                    0.28880141564230427,
                    0.51171875
                  ],
                  [
                    0.28515625,
                    0.5100546890763773
                  ],
                  [
                    0.27734375,
                    0.5059996566708782
                  ],
                  [
                    0.2737531142255784,
                    0.50390625
                  ],
                  [
                    0.26953125,
                    0.501330228357095
                  ],
                  [
                    0.2618282179007576,
                    0.49609375
                  ],
                  [
                    0.26171875,
                    0.4960152062810592
                  ],
                  [
                    0.25390625,
                    0.4898871615130629
                  ],
                  [
                    0.2520283521032393,
                    0.48828125
                  ],
                  [
                    0.24609375,
                    0.4828625045048693
                  ],
                  [
                    0.2436649519776434,
                    0.48046875
                  ],
                  [
                    0.23828125,
                    0.4747462909730762
                  ],
                  [
                    0.2364411566610468,
                    0.47265625
                  ],
                  [
                    0.23046875,
                    0.46526443939735995
                  ],
                  [
                    0.2301476451747656,
                    0.46484375
                  ],
                  [
                    0.22468384389571025,
                    0.45703125
                  ],
                  [
                    0.22265625,
                    0.45381644963236334
                  ],
                  [
                    0.2198879704209365,
                    0.44921875
                  ],
                  [
                    0.2157030856789313,
                    0.44140625
                  ],
                  [
                    0.21484375,
                    0.4395895469222187
                  ],
                  [
                    0.21210554367286114,
                    0.43359375
                  ],
                  [
                    0.20900919138112614,
                    0.42578125
                  ],
                  [
                    0.20703125,
                    0.41986739211482055
                  ],
                  [
                    0.2064115439855697,
                    0.41796875
                  ],
                  [
                    0.20428401326310586,
                    0.41015625
                  ],
                  [
                    0.2025906470655465,
                    0.40234375
                  ],
                  [
                    0.2013304248080107,
                    0.39453125
                  ],
                  [
                    0.20048924415568548,
                    0.38671875
                  ],
                  [
                    0.20006829486427424,
                    0.37890625
                  ]
                ],
                [
                  [
                    0.2501593570007064,
                    0.39453125
                  ],
                  [
                    0.25069129334409435,
                    0.38671875
                  ],
                  [
                    0.25164410792991854,
                    0.37890625
                  ],
                  [
                    0.253009582697922,
                    0.37109375
                  ],
                  [
                    0.25390625,
                    0.36717835714825303
                  ],
                  [
                    0.25481870856846744,
                    0.36328125
                  ],
                  [
                    0.2571033579900866,
                    0.35546875
                  ],
                  [
                    0.2598192213077722,
                    0.34765625
                  ],
                  [
                    0.26171875,
                    0.34296523916476074
                  ],
                  [
                    0.2630315560528419,
                    0.33984375
                  ],
                  [
                    0.2668096426914241,
                    0.33203125
                  ],
                  [
                    0.26953125,
                    0.3270035116768856
                  ],
                  [
                    0.2711127583451439,
                    0.32421875
                  ],
                  [
                    0.27606114720317754,
                    0.31640625
                  ],
                  [
                    0.27734375,
                    0.3145754987951538
                  ],
                  [
                    0.2817845169728278,
                    0.30859375
                  ],
                  [
                    0.28515625,
                    0.30441576375996476
                  ],
                  [
                    0.288283938831374,
                    0.30078125
                  ],
                  [
                    0.29296875,
                    0.29574647974823776
                  ],
                  [
                    0.29574601727029937,
                    0.29296875
                  ],
                  [
                    0.30078125,
                    0.28828210094056483
                  ],
                  [
                    0.30441286490734304,
                    0.28515625
                  ],
                  [
                    0.30859375,
                    0.28178172075571406
                  ],
                  [
                    0.3145697202707123,
                    0.27734375
                  ],
                  [
                    0.31640625,
                    0.2760566349272031
                  ],
                  [
                    0.32421875,
                    0.2711044618471429
                  ],
                  [
                    0.32698750023061546,
                    0.26953125
                  ],
                  [
                    0.33203125,
                    0.26680031650197733
                  ],
                  [
                    0.33984375,
                    0.26302276472990577
                  ],
                  [
                    0.34294813030963306,
                    0.26171875
                  ],
                  [
                    0.34765625,
                    0.25981509937897684
                  ],
                  [
                    0.35546875,
                    0.25710337149047446
                  ],
                  [
                    0.36328125,
                    0.25482121457090995
                  ],
                  [
                    0.36719749653168526,
                    0.25390625
                  ],
                  [
                    0.37109375,
                    0.25301609455166607
                  ],
                  [
                    0.37890625,
                    0.25165649441350146
                  ],
                  [
                    0.38671875,
                    0.25070844453361757
                  ],
                  [
                    0.39453125,
                    0.25017779480061386
                  ],
                  [
                    0.40234375,
                    0.25007725738578096
                  ],
                  [
                    0.41015625,
                    0.2504263089920137
                  ],
                  [
                    0.41796875,
                    0.25120873511776703
                  ],
                  [
                    0.42578125,
                    0.252399105731917
                  ],
                  [
                    0.43313686196291246,
                    0.25390625
                  ],
                  [
                    0.43359375,
                    0.25400185113292884
                  ],
                  [
                    0.44140625,
                    0.2561038863661101
                  ],
                  [
                    0.44921875,
                    0.25864200591990716
                  ],
                  [
                    0.45703125,
                    0.26159225991307944
                  ],
                  [
                    0.457317301002214,
                    0.26171875
                  ],
                  [
                    0.46484375,
                    0.26518090601782673
                  ],
                  [
                    0.47265625,
                    0.2691883232517532
                  ],
                  [
                    0.4732452158307442,
                    0.26953125
                  ],
                  [
                    0.48046875,
                    0.27395723686004014
                  ],
                  [
                    0.48551559244524206,
                    0.27734375
                  ],
                  [
                    0.48828125,
                    0.27930644701712337
                  ],
                  [
                    0.49583686150038203,
                    0.28515625
                  ],
                  [
                    0.49609375,
                    0.2853689976344991
                  ],
                  [
                    0.50390625,
                    0.29243400050892016
                  ],
                  [
                    0.5044554946032278,
                    0.29296875
                  ],
                  [
                    0.51171875,
                    0.3005555849876184
                  ],
                  [
                    0.5119206029311354,
                    0.30078125
                  ],
                  [
                    0.5183432195682084,
                    0.30859375
                  ],
                  [
                    0.51953125,
                    0.31017044801252797
                  ],
                  [
                    0.5239555968321292,
                    0.31640625
                  ],
                  [
                    0.52734375,
                    0.3216284037159461
                  ],
                  [
                    0.5289391921190023,
                    0.32421875
                  ],
                  [
                    0.5332500422759522,
                    0.33203125
                  ],
                  [
                    0.53515625,
                    0.3359239676959515
                  ],
                  [
                    0.536996039323597,
                    0.33984375
                  ],
                  [
                    0.5401994221106924,
                    0.34765625
                  ],
                  [
                    0.54296875,
                    0.3554576272536951
                  ],
                  [
                    0.5429725757901687,
                    0.35546875
                  ],
                  [
                    0.5451838703804653,
                    0.36328125
                  ],
                  [
                    0.546984785197961,
                    0.37109375
                  ],
                  [
                    0.5483644940612398,
                    0.37890625
                  ],
                  [
                    0.5493193508834122,
                    0.38671875
                  ],
                  [
                    0.5498470715084371,
                    0.39453125
                  ],
                  [
                    0.5499395100587108,
                    0.40234375
                  ],
                  [
                    0.5495876443533989,
                    0.41015625
                  ],
                  [
                    0.5488062470954895,
                    0.41796875
                  ],
                  [
                    0.5476015754577512,
                    0.42578125
                  ],
                  [
                    0.5459659198747239,
                    0.43359375
                  ],
                  [
                    0.5439177332224716,
                    0.44140625
                  ],
                  [
                    0.54296875,
                    0.4443786756019501
                  ],
                  [
                    0.5413761969951356,
                    0.44921875
                  ],
                  [
                    0.5383442034569749,
                    0.45703125
                  ],
                  [
                    0.53515625,
                    0.46424859124957746
                  ],
                  [
                    0.5348817937934177,
                    0.46484375
                  ],
                  [
                    0.5307344584827297,
                    0.47265625
                  ],
                  [
                    0.52734375,
                    0.47843487623454495
                  ],
                  [
                    0.5260868725364279,
                    0.48046875
                  ],
                  [
                    0.5207283044232951,
                    0.48828125
                  ],
                  [
                    0.51953125,
                    0.48987078440894993
                  ],
                  [
                    0.5145522436509565,
                    0.49609375
                  ],
                  [
                    0.51171875,
                    0.49936373948803214
                  ],
                  [
                    0.5075079158613489,
                    0.50390625
                  ],
                  [
                    0.50390625,
                    0.5075110541626712
                  ],
                  [
                    0.49937541200463315,
                    0.51171875
                  ],
                  [
                    0.49609375,
                    0.5145666963653729
                  ],
                  [
                    0.48989695814363965,
                    0.51953125
                  ],
                  [
                    0.48828125,
                    0.5207491158707163
                  ],
                  [
                    0.48046875,
                    0.5261103554476453
                  ],
                  [
                    0.4784729695678726,
                    0.52734375
                  ],
                  [
                    0.47265625,
                    0.5307562863187186
                  ],
                  [
                    0.46484375,
                    0.5349063120137999
                  ],
                  [
                    0.46430119004868625,
                    0.53515625
                  ],
                  [
                    0.45703125,
                    0.5383627799759145
                  ],
                  [
                    0.44921875,
                    0.5413914537134084
                  ],
                  [
                    0.44442208616928097,
                    0.54296875
                  ],
                  [
                    0.44140625,
                    0.5439308566958
                  ],
                  [
                    0.43359375,
                    0.5459755578864258
                  ],
                  [
                    0.42578125,
                    0.5476056257903864
                  ],
                  [
                    0.41796875,
                    0.5488047141699115
                  ],
                  [
                    0.41015625,
                    0.5495821679395532
                  ],
                  [
                    0.40234375,
                    0.5499286372459238
                  ],
                  [
                    0.39453125,
                    0.5498321336503134
                  ],
                  [
                    0.38671875,
                    0.5493056234701065
                  ],
                  [
                    0.37890625,
                    0.5483525430046846
                  ],
                  [
                    0.37109375,
                    0.5469744584540784
                  ],
                  [
                    0.36328125,
                    0.5451749961313463
                  ],
                  [
                    0.3554852627266623,
                    0.54296875
                  ],
                  [
                    0.35546875,
                    0.5429639390900219
                  ],
                  [
                    0.34765625,
                    0.5401870540247531
                  ],
                  [
                    0.33984375,
                    0.5369825325902606
                  ],
                  [
                    0.3359546299687061,
                    0.53515625
                  ],
                  [
                    0.33203125,
                    0.5332339715962804
                  ],
                  [
                    0.32421875,
                    0.5289237606377607
                  ],
                  [
                    0.32165326300530517,
                    0.52734375
                  ],
                  [
                    0.31640625,
                    0.5239392308165444
                  ],
                  [
                    0.3101964102504304,
                    0.51953125
                  ],
                  [
                    0.30859375,
                    0.5183221350993319
                  ],
                  [
                    0.30078125,
                    0.5118875381760969
                  ],
                  [
                    0.3005929082634434,
                    0.51171875
                  ],
                  [
                    0.29296875,
                    0.5044042366273099
                  ],
                  [
                    0.2924846094769895,
                    0.50390625
                  ],
                  [
                    0.28542929103793746,
                    0.49609375
                  ],
                  [
                    0.28515625,
                    0.4957639368507594
                  ],
                  [
                    0.2793623201325942,
                    0.48828125
                  ],
                  [
                    0.27734375,
                    0.4854363955889665
                  ],
                  [
                    0.2740105511497114,
                    0.48046875
                  ],
                  [
                    0.26953125,
                    0.47315497302521176
                  ],
                  [
                    0.269240805428772,
                    0.47265625
                  ],
                  [
                    0.2652248696891355,
                    0.46484375
                  ],
                  [
                    0.26171875,
                    0.4572452307703264
                  ],
                  [
                    0.2616238480460461,
                    0.45703125
                  ],
                  [
                    0.2586684390208017,
                    0.44921875
                  ],
                  [
                    0.2561202362509501,
                    0.44140625
                  ],
                  [
                    0.2540154039587088,
                    0.43359375
                  ],
                  [
                    0.25390625,
                    0.43307570846311416
                  ],
                  [
                    0.25240075626740516,
                    0.42578125
                  ],
                  [
                    0.2512047630659067,
                    0.41796875
                  ],
                  [
                    0.2504216262778975,
                    0.41015625
                  ],
                  [
                    0.25006401797436023,
                    0.40234375
                  ]
                ],
                [
                  [
                    0.3002738979860331,
                    0.41796875
                  ],
                  [
                    0.30078125,
                    0.41167849129166423
                  ],
                  [
                    0.30090474040419585,
                    0.41015625
                  ],
                  [
                    0.30196472817420406,
                    0.40234375
                  ],
                  [
                    0.3034567268305919,
                    0.39453125
                  ],
                  [
                    0.3053879709806199,
                    0.38671875
                  ],
                  [
                    0.3077631899909876,
                    0.37890625
                  ],
                  [
                    0.30859375,
                    0.37659091674700884
                  ],
                  [
                    0.31061868227437156,
                    0.37109375
                  ],
                  [
                    0.313974721725165,
                    0.36328125
                  ],
                  [
                    0.31640625,
                    0.35832656042778815
                  ],
                  [
                    0.3178614223810877,
                    0.35546875
                  ],
                  [
                    0.32234027677061083,
                    0.34765625
                  ],
                  [
                    0.32421875,
                    0.34471429249736313
                  ],
                  [
                    0.32748082306953397,
                    0.33984375
                  ],
                  [
                    0.33203125,
                    0.33368497932603725
                  ],
                  [
                    0.33332387635889693,
                    0.33203125
                  ],
                  [
                    0.33984375,
                    0.3243866817550412
                  ],
                  [
                    0.33999676004971724,
                    0.32421875
                  ],
                  [
                    0.34765625,
                    0.31644394492235167
                  ],
                  [
                    0.3476963171381656,
                    0.31640625
                  ],
                  [
                    0.35546875,
                    0.3095767839006668
                  ],
                  [
                    0.3566871834774127,
                    0.30859375
                  ],
                  [
                    0.36328125,
                    0.3035753323286352
                  ],
                  [
                    0.36732332155943986,
                    0.30078125
                  ],
                  [
                    0.37109375,
                    0.2983021761288401
                  ],
                  [
                    0.37890625,
                    0.29368701354868065
                  ],
                  [
                    0.3802670791075217,
                    0.29296875
                  ],
                  [
                    0.38671875,
                    0.28969546249240397
                  ],
                  [
                    0.39453125,
                    0.28623260097388054
                  ],
                  [
                    0.39733400222746695,
                    0.28515625
                  ],
                  [
                    0.40234375,
                    0.28328667227656684
                  ],
                  [
                    0.41015625,
                    0.2808232094122853
                  ],
                  [
                    0.41796875,
                    0.27881400887787144
                  ],
                  [
                    0.4252764492066605,
                    0.27734375
                  ],
                  [
                    0.42578125,
                    0.2772436332329334
                  ],
                  [
                    0.43359375,
                    0.2761048873978195
                  ],
                  [
                    0.44140625,
                    0.2753924951899238
                  ],
                  [
                    0.44921875,
                    0.2751155016758624
                  ],
                  [
                    0.45703125,
                    0.27528020591092345
                  ],
                  [
                    0.46484375,
                    0.27589367144517213
                  ],
                  [
                    0.47265625,
                    0.27694701243230685
                  ],
                  [
                    0.47476791619367453,
                    0.27734375
                  ],
                  [
                    0.48046875,
                    0.27842919133107047
                  ],
                  [
                    0.48828125,
                    0.28033883289581196
                  ],
                  [
                    0.49609375,
                    0.282708108099546
                  ],
                  [
                    0.5028875713743428,
                    0.28515625
                  ],
                  [
                    0.50390625,
                    0.28553356561180737
                  ],
                  [
                    0.51171875,
                    0.28888444954110476
                  ],
                  [
                    0.51953125,
                    0.292738874487046
                  ],
                  [
                    0.5199484740305007,
                    0.29296875
                  ],
                  [
                    0.52734375,
                    0.2972145754524719
                  ],
                  [
                    0.5328837491904882,
                    0.30078125
                  ],
                  [
                    0.53515625,
                    0.30231996103925385
                  ],
                  [
                    0.54296875,
                    0.3081531471917999
                  ],
                  [
                    0.5435115192164968,
                    0.30859375
                  ],
                  [
                    0.55078125,
                    0.31486350003214464
                  ],
                  [
                    0.5524331980562226,
                    0.31640625
                  ],
                  [
                    0.55859375,
                    0.3225759985493724
                  ],
                  [
                    0.5601237282104331,
                    0.32421875
                  ],
                  [
                    0.56640625,
                    0.3315201516849159
                  ],
                  [
                    0.5668203198199594,
                    0.33203125
                  ],
                  [
                    0.5726480245478727,
                    0.33984375
                  ],
                  [
                    0.57421875,
                    0.34216827366398406
                  ],
                  [
                    0.5777447969643278,
                    0.34765625
                  ],
                  [
                    0.58203125,
                    0.3551201305601637
                  ],
                  [
                    0.5822235172834946,
                    0.35546875
                  ],
                  [
                    0.5860832704529199,
                    0.36328125
                  ],
                  [
                    0.5894394733335897,
                    0.37109375
                  ],
                  [
                    0.58984375,
                    0.3721804787856824
                  ],
                  [
                    0.5922763623306451,
                    0.37890625
                  ],
                  [
                    0.5946438665220939,
                    0.38671875
                  ],
                  [
                    0.5965654178543532,
                    0.39453125
                  ],
                  [
                    0.59765625,
                    0.4002452406427296
                  ],
                  [
                    0.5980515317327968,
                    0.40234375
                  ],
                  [
                    0.5991071871188592,
                    0.41015625
                  ],
                  [
                    0.5997354422659475,
                    0.41796875
                  ],
                  [
                    0.5999234823442217,
                    0.42578125
                  ],
                  [
                    0.5996535542396275,
                    0.43359375
                  ],
                  [
                    0.5989427282654947,
                    0.44140625
                  ],
                  [
                    0.5978096569439478,
                    0.44921875
                  ],
                  [
                    0.59765625,
                    0.44998806154846593
                  ],
                  [
                    0.5962315697382338,
                    0.45703125
                  ],
                  [
                    0.594226574624127,
                    0.46484375
                  ],
                  [
                    0.5917681476399655,
                    0.47265625
                  ],
                  [
                    0.58984375,
                    0.4778191690779679
                  ],
                  [
                    0.588827854204903,
                    0.48046875
                  ],
                  [
                    0.5853820777297046,
                    0.48828125
                  ],
                  [
                    0.58203125,
                    0.4949045054545387
                  ],
                  [
                    0.5814053937060766,
                    0.49609375
                  ],
                  [
                    0.5768123725242688,
                    0.50390625
                  ],
                  [
                    0.57421875,
                    0.5078759022794883
                  ],
                  [
                    0.5715786769829535,
                    0.51171875
                  ],
                  [
                    0.56640625,
                    0.5185461296660914
                  ],
                  [
                    0.5656140610019275,
                    0.51953125
                  ],
                  [
                    0.5587654260766965,
                    0.52734375
                  ],
                  [
                    0.55859375,
                    0.5275254198541852
                  ],
                  [
                    0.5508629666621576,
                    0.53515625
                  ],
                  [
                    0.55078125,
                    0.5352315579875357
                  ],
                  [
                    0.54296875,
                    0.5419015441088374
                  ],
                  [
                    0.5416017021268082,
                    0.54296875
                  ],
                  [
                    0.53515625,
                    0.5477160619180792
                  ],
                  [
                    0.5305607103393354,
                    0.55078125
                  ],
                  [
                    0.52734375,
                    0.5528238993952269
                  ],
                  [
                    0.51953125,
                    0.5572847176407802
                  ],
                  [
                    0.5169537360850666,
                    0.55859375
                  ],
                  [
                    0.51171875,
                    0.5611514704068368
                  ],
                  [
                    0.50390625,
                    0.5644830118923527
                  ],
                  [
                    0.4986601354158829,
                    0.56640625
                  ],
                  [
                    0.49609375,
                    0.5673216152280826
                  ],
                  [
                    0.48828125,
                    0.5696748681350795
                  ],
                  [
                    0.48046875,
                    0.5715986843904821
                  ],
                  [
                    0.47265625,
                    0.5730740886936054
                  ],
                  [
                    0.46484375,
                    0.5741144447208465
                  ],
                  [
                    0.46352812073629607,
                    0.57421875
                  ],
                  [
                    0.45703125,
                    0.574730808888071
                  ],
                  [
                    0.44921875,
                    0.574895939608916
                  ],
                  [
                    0.44140625,
                    0.5746193405697254
                  ],
                  [
                    0.43697338629512633,
                    0.57421875
                  ],
                  [
                    0.43359375,
                    0.5739112772624769
                  ],
                  [
                    0.42578125,
                    0.5727743119153687
                  ],
                  [
                    0.41796875,
                    0.5712041473219964
                  ],
                  [
                    0.41015625,
                    0.5691951679331755
                  ],
                  [
                    0.40234375,
                    0.5667393744855318
                  ],
                  [
                    0.40144012419457925,
                    0.56640625
                  ],
                  [
                    0.39453125,
                    0.5637879476622703
                  ],
                  [
                    0.38671875,
                    0.560344166142547
                  ],
                  [
                    0.3832244796245496,
                    0.55859375
                  ],
                  [
                    0.37890625,
                    0.5563458106661148
                  ],
                  [
                    0.37109375,
                    0.5517721442978912
                  ],
                  [
                    0.3695642728208235,
                    0.55078125
                  ],
                  [
                    0.36328125,
                    0.5465037200744924
                  ],
                  [
                    0.3585757881958386,
                    0.54296875
                  ],
                  [
                    0.35546875,
                    0.5404927075015797
                  ],
                  [
                    0.3493249179278062,
                    0.53515625
                  ],
                  [
                    0.34765625,
                    0.5336077337455967
                  ],
                  [
                    0.3413990152167805,
                    0.52734375
                  ],
                  [
                    0.33984375,
                    0.5256633801994997
                  ],
                  [
                    0.3345308676923066,
                    0.51953125
                  ],
                  [
                    0.33203125,
                    0.5163888194090589
                  ],
                  [
                    0.3285225298103607,
                    0.51171875
                  ],
                  [
                    0.32421875,
                    0.5053943915497767
                  ],
                  [
                    0.323253784954363,
                    0.50390625
                  ],
                  [
                    0.318681918469048,
                    0.49609375
                  ],
                  [
                    0.31640625,
                    0.4917289750537796
                  ],
                  [
                    0.31467571530099475,
                    0.48828125
                  ],
                  [
                    0.31122704551043584,
                    0.48046875
                  ],
                  [
                    0.30859375,
                    0.4735348345049686
                  ],
                  [
                    0.30826907419516253,
                    0.47265625
                  ],
                  [
                    0.30581148149141374,
                    0.46484375
                  ],
                  [
                    0.30378571588250314,
                    0.45703125
                  ],
                  [
                    0.3022084135484345,
                    0.44921875
                  ],
                  [
                    0.3010685090966369,
                    0.44140625
                  ],
                  [
                    0.30078125,
                    0.4382500171707274
                  ],
                  [
                    0.3003601563905199,
                    0.43359375
                  ],
                  [
                    0.30008551684170853,
                    0.42578125
                  ]
                ],
                [
                  [
                    0.3501335079675857,
                    0.44921875
                  ],
                  [
                    0.35042654123233646,
                    0.44140625
                  ],
                  [
                    0.35116909823266385,
                    0.43359375
                  ],
                  [
                    0.3523443720559242,
                    0.42578125
                  ],
                  [
                    0.3539414642651201,
                    0.41796875
                  ],
                  [
                    0.35546875,
                    0.41205279993895233
                  ],
                  [
                    0.3559709639408927,
                    0.41015625
                  ],
                  [
                    0.3585114559250553,
                    0.40234375
                  ],
                  [
                    0.3614798708279535,
                    0.39453125
                  ],
                  [
                    0.36328125,
                    0.3904195484943541
                  ],
                  [
                    0.3649685889223873,
                    0.38671875
                  ],
                  [
                    0.3690144476571112,
                    0.37890625
                  ],
                  [
                    0.37109375,
                    0.3753118661555915
                  ],
                  [
                    0.37365483120429893,
                    0.37109375
                  ],
                  [
                    0.3788518953298236,
                    0.36328125
                  ],
                  [
                    0.37890625,
                    0.3632075132698448
                  ],
                  [
                    0.3849640442827966,
                    0.35546875
                  ],
                  [
                    0.38671875,
                    0.3533968754302489
                  ],
                  [
                    0.39190366664000087,
                    0.34765625
                  ],
                  [
                    0.39453125,
                    0.3449533529099185
                  ],
                  [
                    0.39986418224523285,
                    0.33984375
                  ],
                  [
                    0.40234375,
                    0.3376225175606342
                  ],
                  [
                    0.4090834348398156,
                    0.33203125
                  ],
                  [
                    0.41015625,
                    0.33119465578663715
                  ],
                  [
                    0.41796875,
                    0.32563990342554117
                  ],
                  [
                    0.42017321394103013,
                    0.32421875
                  ],
                  [
                    0.42578125,
                    0.3207873278457581
                  ],
                  [
                    0.43359375,
                    0.31643559375127916
                  ],
                  [
                    0.43365424461555707,
                    0.31640625
                  ],
                  [
                    0.44140625,
                    0.3128130091369796
                  ],
                  [
                    0.44921875,
                    0.30960201872987475
                  ],
                  [
                    0.45210787393075125,
                    0.30859375
                  ],
                  [
                    0.45703125,
                    0.3069306090609979
                  ],
                  [
                    0.46484375,
                    0.3047268256513891
                  ],
                  [
                    0.47265625,
                    0.302946276088792
                  ],
                  [
                    0.48046875,
                    0.30159905292332145
                  ],
                  [
                    0.487519665704641,
                    0.30078125
                  ],
                  [
                    0.48828125,
                    0.30069392734186706
                  ],
                  [
                    0.49609375,
                    0.30023537419579527
                  ],
                  [
                    0.50390625,
                    0.300224033962192
                  ],
                  [
                    0.51171875,
                    0.30066327492681
                  ],
                  [
                    0.5127700954517154,
                    0.30078125
                  ],
                  [
                    0.51953125,
                    0.3015487264661416
                  ],
                  [
                    0.52734375,
                    0.3028941548371536
                  ],
                  [
                    0.53515625,
                    0.304670237598222
                  ],
                  [
                    0.54296875,
                    0.30686689211224777
                  ],
                  [
                    0.5481100921832531,
                    0.30859375
                  ],
                  [
                    0.55078125,
                    0.30952027811600474
                  ],
                  [
                    0.55859375,
                    0.3127114307737914
                  ],
                  [
                    0.56640625,
                    0.3163144930227448
                  ],
                  [
                    0.5665795416085606,
                    0.31640625
                  ],
                  [
                    0.57421875,
                    0.32064466289510096
                  ],
                  [
                    0.5800827177542719,
                    0.32421875
                  ],
                  [
                    0.58203125,
                    0.3254709001158268
                  ],
                  [
                    0.58984375,
                    0.331021895207024
                  ],
                  [
                    0.5911392330537899,
                    0.33203125
                  ],
                  [
                    0.59765625,
                    0.3374342792664474
                  ],
                  [
                    0.6003457915865444,
                    0.33984375
                  ],
                  [
                    0.60546875,
                    0.34475532874222076
                  ],
                  [
                    0.6082851436983882,
                    0.34765625
                  ],
                  [
                    0.61328125,
                    0.3531989320780421
                  ],
                  [
                    0.615199225638323,
                    0.35546875
                  ],
                  [
                    0.62109375,
                    0.36301782830727863
                  ],
                  [
                    0.6212874637709381,
                    0.36328125
                  ],
                  [
                    0.6264748725623142,
                    0.37109375
                  ],
                  [
                    0.62890625,
                    0.375114210179969
                  ],
                  [
                    0.631090720008393,
                    0.37890625
                  ],
                  [
                    0.6351210884155716,
                    0.38671875
                  ],
                  [
                    0.63671875,
                    0.3902400240787444
                  ],
                  [
                    0.6385898793679112,
                    0.39453125
                  ],
                  [
                    0.6415461433547058,
                    0.40234375
                  ],
                  [
                    0.6440758130127737,
                    0.41015625
                  ],
                  [
                    0.64453125,
                    0.4118857285587134
                  ],
                  [
                    0.6460930616683653,
                    0.41796875
                  ],
                  [
                    0.6476810652612651,
                    0.42578125
                  ],
                  [
                    0.6488494392969748,
                    0.43359375
                  ],
                  [
                    0.6495876453577073,
                    0.44140625
                  ],
                  [
                    0.6498803513293836,
                    0.44921875
                  ],
                  [
                    0.6496947348920755,
                    0.45703125
                  ],
                  [
                    0.6490490726175869,
                    0.46484375
                  ],
                  [
                    0.6479735415907303,
                    0.47265625
                  ],
                  [
                    0.6464655781062472,
                    0.48046875
                  ],
                  [
                    0.6445551064791729,
                    0.48828125
                  ],
                  [
                    0.64453125,
                    0.4883597807132331
                  ],
                  [
                    0.6421150251019405,
                    0.49609375
                  ],
                  [
                    0.6392451293870299,
                    0.50390625
                  ],
                  [
                    0.63671875,
                    0.5098884472964728
                  ],
                  [
                    0.6359143868074905,
                    0.51171875
                  ],
                  [
                    0.6319715250790918,
                    0.51953125
                  ],
                  [
                    0.62890625,
                    0.5249937873117819
                  ],
                  [
                    0.6275209195535791,
                    0.52734375
                  ],
                  [
                    0.622399785928788,
                    0.53515625
                  ],
                  [
                    0.62109375,
                    0.5369670711564026
                  ],
                  [
                    0.6165062360572166,
                    0.54296875
                  ],
                  [
                    0.61328125,
                    0.5468588515853697
                  ],
                  [
                    0.6098101910935592,
                    0.55078125
                  ],
                  [
                    0.60546875,
                    0.5553229538118397
                  ],
                  [
                    0.6021040431278963,
                    0.55859375
                  ],
                  [
                    0.59765625,
                    0.5626221048198962
                  ],
                  [
                    0.5931339431998361,
                    0.56640625
                  ],
                  [
                    0.58984375,
                    0.5689931316999348
                  ],
                  [
                    0.5826234138400107,
                    0.57421875
                  ],
                  [
                    0.58203125,
                    0.5746234508326913
                  ],
                  [
                    0.57421875,
                    0.5794128956321826
                  ],
                  [
                    0.5695002092118329,
                    0.58203125
                  ],
                  [
                    0.56640625,
                    0.583670986620085
                  ],
                  [
                    0.55859375,
                    0.5873294425443595
                  ],
                  [
                    0.5524902842858453,
                    0.58984375
                  ],
                  [
                    0.55078125,
                    0.5905228411341146
                  ],
                  [
                    0.54296875,
                    0.5931530606996847
                  ],
                  [
                    0.53515625,
                    0.5953649009116467
                  ],
                  [
                    0.52734375,
                    0.5971456870413601
                  ],
                  [
                    0.5243506795276904,
                    0.59765625
                  ],
                  [
                    0.51953125,
                    0.5984647171783773
                  ],
                  [
                    0.51171875,
                    0.5993543250628496
                  ],
                  [
                    0.50390625,
                    0.5997985414147796
                  ],
                  [
                    0.49609375,
                    0.5997821722885504
                  ],
                  [
                    0.48828125,
                    0.5993149310659902
                  ],
                  [
                    0.48046875,
                    0.5984201359265432
                  ],
                  [
                    0.47594243334007225,
                    0.59765625
                  ],
                  [
                    0.47265625,
                    0.5970922257864247
                  ],
                  [
                    0.46484375,
                    0.5953028720772129
                  ],
                  [
                    0.45703125,
                    0.5930819141096276
                  ],
                  [
                    0.44921875,
                    0.5904431270395596
                  ],
                  [
                    0.4477167100958544,
                    0.58984375
                  ],
                  [
                    0.44140625,
                    0.5872328463495153
                  ],
                  [
                    0.43359375,
                    0.5835627044491376
                  ],
                  [
                    0.4307125092849533,
                    0.58203125
                  ],
                  [
                    0.42578125,
                    0.5792874303773876
                  ],
                  [
                    0.41796875,
                    0.5744928481288402
                  ],
                  [
                    0.4175684049351893,
                    0.57421875
                  ],
                  [
                    0.41015625,
                    0.5688436386091392
                  ],
                  [
                    0.40706084860492364,
                    0.56640625
                  ],
                  [
                    0.40234375,
                    0.5624545312449252
                  ],
                  [
                    0.3980826446215521,
                    0.55859375
                  ],
                  [
                    0.39453125,
                    0.5551423965373627
                  ],
                  [
                    0.39035798282700784,
                    0.55078125
                  ],
                  [
                    0.38671875,
                    0.5466756142654173
                  ],
                  [
                    0.3836393757535044,
                    0.54296875
                  ],
                  [
                    0.37890625,
                    0.5367903480122924
                  ],
                  [
                    0.37772515241572313,
                    0.53515625
                  ],
                  [
                    0.37259706470045806,
                    0.52734375
                  ],
                  [
                    0.37109375,
                    0.5248019200800367
                  ],
                  [
                    0.3681256152044443,
                    0.51953125
                  ],
                  [
                    0.3641703348648495,
                    0.51171875
                  ],
                  [
                    0.36328125,
                    0.5097037238312097
                  ],
                  [
                    0.36082266567894605,
                    0.50390625
                  ],
                  [
                    0.3579374790623358,
                    0.49609375
                  ],
                  [
                    0.3554887655589969,
                    0.48828125
                  ],
                  [
                    0.35546875,
                    0.4882019396301192
                  ],
                  [
                    0.35356482662366423,
                    0.48046875
                  ],
                  [
                    0.35205081868778704,
                    0.47265625
                  ],
                  [
                    0.35096628657954454,
                    0.46484375
                  ],
                  [
                    0.3503182389768686,
                    0.45703125
                  ]
                ]
              ],
              "maximum_courant": 0.35000000000000003,
              "maximum_interface_error": 0.0011428359418646783,
              "maximum_reinitialization_area_jump": 3.4143726913987704e-05,
              "maximum_relative_area_error": 0.00931654728247977,
              "mode": "redistance",
              "n": 128,
              "observed_order": 1.7981013641961558,
              "pseudo_steps": 50,
              "redistance_calls": 10,
              "redistance_log": [
                {
                  "area_after": 0.07060962684290059,
                  "area_before": 0.07064130948443081,
                  "area_change": -3.168264153022293e-05,
                  "interface_error_after": 0.00011088088070257407,
                  "interface_error_before": 6.143715446674247e-05,
                  "time": 0.1
                },
                {
                  "area_after": 0.07054578422282998,
                  "area_before": 0.07057631156137263,
                  "area_change": -3.052733854265466e-05,
                  "interface_error_after": 0.0002122721232483138,
                  "interface_error_before": 0.00016369862194254292,
                  "time": 0.2
                },
                {
                  "area_after": 0.07047858423107384,
                  "area_before": 0.07051272795798783,
                  "area_change": -3.4143726913987704e-05,
                  "interface_error_after": 0.0003475887946590983,
                  "interface_error_before": 0.00028077417429384077,
                  "time": 0.3
                },
                {
                  "area_after": 0.07041389068275378,
                  "area_before": 0.07044763171807417,
                  "area_change": -3.37410353203893e-05,
                  "interface_error_after": 0.00047412746367272995,
                  "interface_error_before": 0.0004029906627377733,
                  "time": 0.4
                },
                {
                  "area_after": 0.07035089806219953,
                  "area_before": 0.07038212131116922,
                  "area_change": -3.122324896968898e-05,
                  "interface_error_after": 0.0005861955459031121,
                  "interface_error_before": 0.0005218101826283128,
                  "time": 0.5
                },
                {
                  "area_after": 0.07028592695744995,
                  "area_before": 0.0703186499226015,
                  "area_change": -3.272296515155482e-05,
                  "interface_error_after": 0.0006868061482356858,
                  "interface_error_before": 0.0006334395393329251,
                  "time": 0.6
                },
                {
                  "area_after": 0.07022174408194365,
                  "area_before": 0.070254146135119,
                  "area_change": -3.240205317535383e-05,
                  "interface_error_after": 0.0007811130817403644,
                  "interface_error_before": 0.0007364554855032457,
                  "time": 0.7
                },
                {
                  "area_after": 0.07015805365695037,
                  "area_before": 0.07018907340580291,
                  "area_change": -3.101974885254266e-05,
                  "interface_error_after": 0.0008741468266093011,
                  "interface_error_before": 0.0008426161220497219,
                  "time": 0.8
                },
                {
                  "area_after": 0.07009393168028133,
                  "area_before": 0.07012482504646021,
                  "area_change": -3.089336617888294e-05,
                  "interface_error_after": 0.0010031567524230733,
                  "interface_error_before": 0.0009589131080510738,
                  "time": 0.9
                },
                {
                  "area_after": 0.07002728678453249,
                  "area_before": 0.07006089629985851,
                  "area_change": -3.3609515326021855e-05,
                  "interface_error_after": 0.0011428359418646783,
                  "interface_error_before": 0.0010787414569310705,
                  "time": 1
                }
              ],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07065434247091813,
                  "band_distance_gradient_rms": 0.0004211618743000623,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 154,
                  "interface_max_radial_error": 4.860178991583641e-05,
                  "interface_rms_radial_error": 1.76284099333389e-05,
                  "relative_area_bias": -0.00044552398628805445,
                  "time": 0.0
                },
                {
                  "area": 0.07052400232055815,
                  "band_distance_gradient_rms": 0.0049837495684424025,
                  "band_phi_rms_error": 0.00018127265078803382,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.00025327298141905596,
                  "interface_rms_radial_error": 0.00016818861422476547,
                  "relative_area_bias": -0.0022894599163442164,
                  "time": 0.25
                },
                {
                  "area": 0.07035089806219953,
                  "band_distance_gradient_rms": 0.006189023652734114,
                  "band_phi_rms_error": 0.00039461147120863413,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.0005861955459031121,
                  "interface_rms_radial_error": 0.00037397205346837765,
                  "relative_area_bias": -0.0047383842175025,
                  "time": 0.5
                },
                {
                  "area": 0.07020086412705576,
                  "band_distance_gradient_rms": 0.005237962775107218,
                  "band_phi_rms_error": 0.0005521266391146839,
                  "crossing_count": 156,
                  "interface_max_radial_error": 0.0008187043317804399,
                  "interface_rms_radial_error": 0.0005505309235269183,
                  "relative_area_bias": -0.006860930209472427,
                  "time": 0.75
                },
                {
                  "area": 0.07002728678453249,
                  "band_distance_gradient_rms": 0.006086769079765468,
                  "band_phi_rms_error": 0.0007726487835128499,
                  "crossing_count": 154,
                  "interface_max_radial_error": 0.0011428359418646783,
                  "interface_rms_radial_error": 0.0007585220221385069,
                  "relative_area_bias": -0.00931654728247977,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 112,
              "volume_correction_count": 0
            }
          ],
          "reference_scope": "Analytic center motion and signed distance for a prescribed rigid circle motion; no separate PDE engine or VOF implementation."
        },
        "method_ids": [
          "level-set"
        ],
        "navigation_source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-execution-discovery.json": "59d15442970b7141e411d7d9095476afcb49f7407489f8d1fc727cd965f37f2f",
          "catalog/atlas-methods.json": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
          "catalog/atlas-problem-links.json": "aa740ae9edb3fa0f5038cfb8be9acc0c7c1b57f8b8f0b5ff11592b993ed02d7c",
          "catalog/atlas-reference-metadata.json": "67e404b2c1aef9aa5f1cccb16a3ce5c7a35335fc7a5195a63c03e77e2bf3064c",
          "catalog/atlas-reference-supplements.json": "4cf39043693c70e4134cea6de19b89b5c371c910ea5d85a90dcd3e1b2fbb4fef",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "catalog/atlas-test-problems.json": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-nonlinear.png": "9b11bf9725aa4256a36bbfd29ba37c346ea7757456d09aec20505727a1286ff5",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-pattern.png": "5b4e51780084bfed99e5c8ff2d3a35900014c52745f62577f09cba1ef59a1f59",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/amg-conditioning.png": "5f49ba07a6c8041814cb9232a60c60cabd0c606f4045916cad93caf7667716b8",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png": "bd2eb0349f22e5aeea427cc95010c0f7db2dc806553d8724bdf1883b512f2745",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/qr-svd-conditioning.png": "ebc0a58aaaa831fdce8faa446b1ae8b42823fd5d817a7dd9330058ccf2fd65df",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png": "5da9a7a93338c2c9e9349bf22425df1e87a271f5f984a071c6cd1e618613e0f3",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png": "f6b7f8fcb9d96ededd4e215b89d6efca3ac27e62f2ad336984f257c9ed035d84",
          "code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png": "bed0399fc9eb30e8264bace36e5d2faf0ac0bbf6ab822bf60b80cc35dddb6f9d",
          "code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png": "ef3466a17be7d5b7bc2ce99de9d09988c1f2a4cef16bfa10d480fd51eaaa6dd4",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/results/sa-amg.png": "5c45adc8d863129f320884c1ed61a5c1eb5413cfde3c07a8859e99baef58705e",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-diagnostic-reference.png": "92a97dcbf430c557cd8622762c1e8bb291bd98224e37d629f2665ce71f1e0a67",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png": "6448fed83f9d66d852a572ab2f30d2795ef9e54d4cde342152209aaa4dc59037",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-constraint-control.png": "a16bf22ab58330a8a6612a9da16780d4e53999f4fa2606350dbad19b65c33824",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png": "d8b498925ef3fd099b3ec8e5b51fc35ec6033d94a5cc21e2d664e99bdd42dfe2",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png": "ba2ace7b67cc93b4990069a43250de481d998b7e18742e0911748c605fce721b",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/brio-independent.png": "e0c1f27e6b01d82084e20bc37398423411849374aa103133ca4df8db8e9b5c62",
          "code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png": "498cd2842f093fe173c7cc19764d36cac1e12ce019f5b7f0eb9bfa74bbb191c1",
          "code/validated-examples/2026-11-22/mhd/results/glm-fourier-mode.png": "d1e2a41d58baa80ea3910c7bab4d7efa0e6fcaa46a694eb102e2cc172d60795f",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/results/shu-independent.png": "0e5cc09c13e29f99160d4a22b489f98c9f24f4416515f01d1531d8112680a4e1",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
          "code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png": "a84e814bcce77c66f1886d01931a061b2317984e35e6e5fbf71dfa33a85e1c44",
          "code/validated-examples/2026-11-22/models/results/langevin-harmonic.png": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
          "code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png": "ec48f7b2c2f4989b4bf98a5c5895062ea8bc1cfe95cfb40e2d077561758fd801",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png": "d960e2701881dcd027d21d7d17f2a43c9e14157f1ab8a401e4cb69d95be88893",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png": "4e384a77f7d4288841ef1b99fabe92b1021805bcd8958d8f0ca8da9b869b4303",
          "code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png": "377a985727d54477ba021b571b137562f65979026dc848808d4ad50b81b84492",
          "code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png": "9358e2e4e7c7d8cb9f5e0bcb4d6cb7c2cf52f0beb7cc14fe64313261aec5363d",
          "code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png": "3263e20e5502a7ba8cf358ab8f9034acda4ec192a1916bae8316f08217b7e412",
          "code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png": "894bbfc64f1a76efb5ed9f5dc370d916cb8e5dc2d758fddd12f8aed34657f20f",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png": "4207da16dbd3e326736684e40899ced22cd23c00071f5623a1e61d838db52d9e",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/dsmc.png": "a3d1aa68c3e5119d35f9bc51eafe1893d12cb5b763dca4fc552c39eca9e9ffe9",
          "code/validated-examples/2026-11-22/particles/results/ewald.png": "4b92c0acc84d0926cf9a1b0b2f2f7a671831fc8863f66fb7c6fb4fb382501619",
          "code/validated-examples/2026-11-22/particles/results/fmm.png": "4a1ce7d65733be37983a4707a8e29beb6765063d9628027c3f1b202c65b7e967",
          "code/validated-examples/2026-11-22/particles/results/pic.png": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
          "code/validated-examples/2026-11-22/particles/results/radiation-transport.png": "bbf48afe15f5b4ac0cd2a25b0fec0dd8b4a9c0948aad929feaf34f01d938d6ae",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/results/spme.png": "4d8b32bf087ffffd40b23a37c8b93d914eae4155b07be837da752bea4a4f0fea",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/reaction-diffusion-splitting.png": "ac165c53c4832328365e2a2c4bc507a6ab73e053ac712d5f402f2b22137bee1d",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-kinetic-kernel.png": "c4ea7f308b8cd14669bbe11b9d62edf964f2c21db828bcdf2a5aae2ffdc62a43",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-harmonic.png": "f49ebc2c68942b7a946e9954b6cd0bc09e412a377ded606a59615c2ef447a7c4",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png": "6e1ace5cfef29d49e7e500f46acfb64d481d57faf2869598effb70947719952a",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/euler-double-rarefaction-positivity.png": "f1d024c853686c5733c1139f5836392352cfa2cf1390f1f2a69e3215872b0877",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/kh-initial-growth.png": "a3684897868cbe355eac802f7d232dca8b5cc69b8ac55fd7a1ef90faad37fb73",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/rt-initial-growth.png": "349f1c7cb35695180088bb3b66c4b0c8a26407ee0a4c9bccf4de48b37f160bbf",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d.png": "cca6fdfc8f524ee05f729437b38ce064f276aaebe1485ed6e26045c279ac1ae4",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast.png": "40a5d1f86e9aecab42be47d61c7c3b1b2e6e04a0cad8938caaa6d7c3ab5f2146",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png": "264ec174a0aaeb374d6506ba91503f44e6518ebb9f91a7a309ff8a890f372906",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png": "8e85ee6e755ba71c723b19b5222e85e450f88c4383bbce7526b23a6d6f04cdb8",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png": "af3c5bc89657b250436a73571bfb793345c17dc283c08d8f9b278060138918f9",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/noh-shock.png": "11d0f030985cf900b04ce6f8b903be486684c43129f2e3f4226ed81b70041f4f",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion.png": "d64eec93ced27bb3f052e58368a528812aa073d093008d7424cedb8491e34bb0",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion.png": "4ed33ed27a1e4f31f1c7dd980ca117f62b8327acb8c227e848b5f8b08755724a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection.png": "564ab5c372e1c4ce5e468876142858830f6425eca79a7dc34a18568ecc89edff",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette.png": "d122d7866e7a6d2b6d61e11c1d6401d2d9cea4a16a183d65b1e98d3fcf36bcd9",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier.png": "1c8a01a81e2bb848e188aae3d6bb27183ea779f03ca53cd8a355a01dc72aa980",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/fmm3d-inverse-r.png": "0ee54214dba1b696efca45dcbf0749c4ddc7c1c031d473632cb8083c2e9f0eaa",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/forward-step-m3.png": "8f4ad22c5af00347914f9dfee7a84f9a07fdf9da5394674937013fad5f94bf16",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler.png": "9f19e5bd2d2cc822fb0933f883f39255d3cbd4b7c60de2e57e65c51e1f25b026",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short.png": "0c66cdfc63ca13037d6c9f1938c3acd7be577a824c13229d46b88fe020b89821",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/level-set-rotation.png": "54c6d02fd40c0bf702f413f8ce12aaefc43a5f911d681b42ad7634d6a26ebdde",
          "code/validated-examples/2026-11-23/level-set/results/level-set-translation.png": "4e99dec1449e65944b246b2280dd5439a5dbc59a99633b201f57e5cd0453507e",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex.png": "38635f161af26efd48e0c0a2bc463974e3e81e6b506770a4c6f6c19b24be1970",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms.png": "97721e553477917db10427c66a808671bab2ceeff3453f611bd9c01fdd1745bb",
          "code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem.png": "4ba5c9954fea288c712fcf996e80b0d1a71ed89b627389487540bfedeaeee89a",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann.png": "ab54df460dfcd7f3d4490154ed981f95e6c534405a8fbeaf79bc7030875c7412",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin.png": "74ff75f2f29fa9ebb1fdac5f682d9ec25abb45d1599edb0ae7e917d0f2b3b63b",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport.png": "890de149235b3b4eb59127eb2fa19821f8edf2aada5ee42c35ca901db4719d8d",
          "code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave.png": "6cbefd032d2e6324686e5ad43cb9d12687a6b65fe45f0f1b729c879e80ed9f6c",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial.png": "de8677583f27524c02fa336f64f31346092274ef880931f5b84f96f0ec2862f6",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/results/srhd-collision.png": "7d8f6efe75187a64c54f399009f1b26ef8c6ffb9305ff5a33fd1573b9426f7e2",
          "code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven.png": "30955aa6ac1cf89f451811a1050fb3f696fec928512e77b355fd2af340fe9f8a",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/fr-periodic-advection.png": "d4afeebdf38e32dcaf3a2c58288ef4ed2f1f79c7c32e89c80f40d71199a11c37",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d.png": "fdad68cc85073ba5d51bc9b48b34c116896d2c99cf497bdda32faa2d27481ef7",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png": "462d58375af1a86ce16672c5ac827012a17f13902f40b622736382b1ace5fd6a",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png": "3b91bc40a354bebf41dfae5658f077c4a2eb8ffcbfd537a6211c9c96a52dce2c",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb.png": "3eba6d26a3bf4cdde1ed6586f9a740199e73afbaf708e5d706fa3e48aa1e5f2e",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-landau-damping.png": "a6f87bd3c015fffe2ae1c1496e5648aa67bc3fb81d14c0dac3c41f19f84acc01",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-two-stream.png": "e732225e4276913e1764258dda3fa43b7be3e0fc7dbe47bace295c5a007f1736",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/results/weno-critical-epsilon.png": "b2fae938bbb2e2f8b179f079baf86c85ec6ead23cc99ecbf019e4a2c80ec6167",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/results/zalesak-rotation.png": "1d7ed7b6669b25cbe45951d26ffc82974790c5234237eff32e7456064822ed27",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-fold-continuation.png": "bbe9b09cfbefe52de3bd35c667fb86452e425d3fc1baf539329fb8198d344295",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-matrix-free-jfnk.png": "c7818b4919abe37736a8bb683df9624c2ab5f4eacfce91a77503461acec35998",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d.png": "b98bc1a387377a1428efcc57e5e5b987788598f99d9368b924c862118b71121e",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml.png": "55fef04a1f81b1527ecd40df74c6093dc48aa744bb7dadf286c217d69b414218",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp.png": "dd090402eec36d647d7fc8b598bd79502853a28e7ca0fbdaed13fe707c91f489",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png": "6c0034b85c730a1ebc76032ddbc7b5369b2e0cc1dc8eaa80cdb0ac9a8b73898a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png": "0928ef92d1b9c4ec2b502f7f56193f52849bb3e656076ad78dae15b34cdf1670",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png": "08b59e9171944215a9a4329f4f2836ddb9bc16008f81bf4264df0ac4923bb14b",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png": "9b15a3f5b80d23ad8b618411116389eb2057f7ad24a927abb6327e1a444b0f10",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996.png": "964157f16d93c4ac4c67a3301874b08ca2a7ee4f351a59746f5402a57c7bf0bb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997.png": "2a240064c614ffa562b0e0c48a0cfa3f19a748d9286bed484eccc95e03a1fb75",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen.png": "e11b96d613e8926ff6634cec704cc939a47f027573456eceb6db29c5735aac5b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement.png": "8665d2dfac7df143f2866b6631b13473a4a31006ab9a2f1fbae92d47072b147d",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert.png": "8f8a5b33041f5c106a34725d399120fe4e26887129fca43c3d147867f474d84b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres.png": "284a97ea6a236090515681f1691d867300e9a10da2bd0388f647ff6ad4239b46",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png": "0ac69bd544a89a7f831f8b4f1a5a5beccd853d70523b5d99c96aab49f70acef3",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png": "3737963ef529d6e392bbbcd7b3a9cb4e0e50c85ee51bc996cab879d7a2d06678",
          "code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png": "acea428c2a5451bf7f9af8238c0fe3a41efa89178960bd8b97efee04f72d1f20",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png": "2c9ab9c83084ab5d2edae4672b52a53a8a36c027b4977e33815b8ce335e7825d",
          "code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png": "85ceac38e47526e37f66ad9295168ab2d4a5e518c9bbbfea90d0456c5cc38495",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png": "79352aac7310de162443e3692f9fc32898ce8c3f73bb0d6088ae40aead2e1236",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/dsmc-planar-shock.png": "7e0e1af4543efca816a5b900b2f4c9d4fc3fccacbf1eb3e367e6e4775c2cd92c",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png": "43b8dbc48c05c258930ab6466734c3460613fe1372eb66d6c7c826c077b64b21",
          "code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png": "d43c92c73eeae7dbbd83d9d13abdef46d1ed9a408ce3fb5bf958ef7be9172e2a",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png": "1f59c992e01e6258c987ec518a675379cb426e43e1f8b2ad4f60085bcbba9794",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png": "47b63b55ad7ff1fe1fc698e63b13c7b464a915a2f51a353f9ad3abfa63438feb",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png": "59f4889b7cf7902b90266e488c6fddb2efcc9b7e84826120d9989d2b403f69c6",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png": "04478d0ed7086362be1708314eb1d8bf5648f7017bb9efcb729bdec42f67fbe1",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png": "507419bc07f14a0101bc449dddfcd1b89de53895ced77d238b4532681872fede",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/lbm-annular-couette-control.png": "c86a5efb70642d1e1ddc4333aef5900cd6fdf74610f9d4456ba4e49008afcc77",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100.png": "76ebf22ef9d76d6d302a4976a01d0a02d866314f10c37b9aa4af61a214a2abf1",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/lbm-cylinder-re20.png": "b43d756e18fa6d84f5219fc00386da735086c577fe7baab622df97d46530ff3e",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green.png": "6dfa4f79ffabe83e6292ffab222102f557e5b2e6a8a6ea56ce36d308d6e38871",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/circular-alfven-refinement.png": "912e84a14005ad39654a6af4f60d6ad1332cea79aac1d3db62acdf42a2d9a77e",
          "code/validated-examples/2026-11-24/mhd-transport/results/magnetic-loop-independent.png": "0dbe625cefb48f305a884209bc7c1a1083d7473ff25ce29dd51990409505d2fb",
          "code/validated-examples/2026-11-24/mhd-transport/results/postshock-orszag-tang.png": "8bd8a6fc206ce3031c036a00cb9a1af12277e2fa0c934aa2c478de2429c33412",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/opposing-beams2d.png": "27bcf9ed63f5773c8719b6cd70441069b90a0066f30d1a7be6f79b92a53329ca",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/results/shadow-absorber2d.png": "31ed880840e9fb99de2f85001a1584449d0f2afd77402d48c06dbe948bffba6f",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab.png": "3cec1688a221f639f9323e5db61e258798ce6c5761d8e1897ba19d4b8dd13077",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png": "b8a41fc333194a9cc5b39df62c894f9ffaaef5827b9375a1ee88e7839d3d6c61",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png": "7fe40a7026b4a60350785f57d21a937604a2a163a5e10da0a23a641de5f173f5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png": "e75030219736de92e19b2f2ded569a0d19de5fbf3916c1db2ce3d55e9ea0f433",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png": "29bbdcd63dc7154cb330aca395650a32045cb43159dd07b05b47ddc53774f1c7",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong.png": "c685eb0739e84174bb27422cd121b765cd3b9c7997b9a6d7a244bfb2bd3061f1",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments.png": "42bb47be2ff7b39fe649775364a1319e035c89c81fc9d9d08701e442ffbf09ea",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments.png": "bc9f1e1e4b9a8eec3a6a6acb8891876ea642627046bd2395f07d63453762569a",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc.png": "a2ce774443577b3da74150837a0c44d6bbb6e5898a996c840d4fdff9f52419a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance.png": "4e91eb3f42e994cdf26844cbd3fd7188f3397fe0d889a8477786a49440b5fac8",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png": "8515541cb6ae0fb774e093238e0b21983b29749053db2776e45f17dbc7108f51",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png": "8cf8b9c5946bbec3a3c4cef110ff3bed1c5ddc9edf77c94b6a454129e2c536fb",
          "code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png": "c0ebf146b8708eccd7174ee553417c6224f36c03a97ed6e8a09efe7a894e6a52",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png": "103d53258302f2855b7c7c9cca7840245a257909ca12163e8cd7a4d972a5871a",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png": "1f78a6525f5f45a54a61f6a8d1e6a3f95e34d85a3d9211ef386d42fd8c8378a3",
          "code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png": "cf69138e069f3f733193297d9d526814e6d491655054f660a679c3ec530956f1",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png": "f989caee1655dd22ab0a8aa99d3e8b9b4d0805d72bb7e425fffa99ec22e35a33",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png": "54eff6035d84c6fa0bed04722537c85d31653911b6b1196391ea6d538f00cb7e",
          "code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png": "9b45e3cc69ef7af27848683d0e7955c215c90da800cd6313d092f0afba36bd5f",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png": "3f503ee0571df93719f30817552dc5f8152a5042975319acd9a450599f2ecbdc",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png": "c3174a47c54a214446573187e936170f1bb4f1500e2d6beeb8e1e0332718d577",
          "code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png": "39903417b2c3c3c1e763fa687cb35c08f53f781951ec34e29ad25ecb32baee77",
          "code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png": "36b5f3ecf0079052f304681465ca846fef3dba571cecd86311fa4042cff130d5",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png": "15482a6b83ba4d281aa350cc39ad621273694fe0126489b1992f606caa1e51c6",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png": "0209e46d2c2a5690ad05796c1d2077f0f5f34b38aba51cbcfed8deb40d4764f5",
          "code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png": "a14a5ca14665349629e371d2c96992f3f015a7dcab40b745a0c5f9f6c5a34325",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png": "cdd2033e650a54ceb9fb961b3717f7405b12d7fc6983891d03658f1e10a5df2b",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png": "9f8ee2648321815e570a9415a71d42e1b7f8228ece70e9ff797860f23f7eea8c",
          "code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png": "ea28a5f74ffda13ea9bc3261d83e8085994e36345dfab622690ac706ca2c3312",
          "code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png": "2b0fbc061793a1f77310488f6351e2b8315fc2bc4da8c2f5946024d5f4e8d029",
          "code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png": "bd65a9cb67aa5e92d5c81903ad94d2e6afae9eb3c9df85b7930c3e1b9231dad3",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/results/seir-linearization.png": "3ee8e7e8fdab4934bfc1ef679ccc39722c2412e95331bfb26800ae1c4fe80e04",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png": "aecc1b9245f2bf9003cf77c627149b9255606cb728c08b5f00fef00a8fedff2a",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png": "1af28c5089da8b6a578920dbc16ea129fe71fa461d1114951d639038065181ab",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vef-fourier-scattering1d.png": "bf8f354b57aad3bdd6ef72d861b12f04b5369c173b26995502a32d96a7e0d103",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vet-fourier-source2d.png": "eb3792a2826a804fc272a86872f6ea33a45e455a4eff95ba0161bc526ac5a81a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/gsph-sod.png": "a241f52ad25a0448e579a4a93409cb3b985b51bd66786e7f3803dd6b31ae0074",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/saltzman-ale-piston.png": "0556a8dc0d7e640f72a09084e59006581c97b2b25cf8e34eb722d8c54967c67b",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sph-pressure-acoustics.png": "9e9fc0015e4620abdb5f61ab0cd0ba30dd0883e78742b3b95dcacb77f5a7b37a",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sphere-zonal-balance.png": "ba2f7b0ecc5739b3461700026043806349712d6a354962b3933158a2988c9525",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/williamson-sphere-transport.png": "4cae679d964da945d9df03a57c269b8318ada9df361d0c9a502ce53486e202c8",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "numerical-methods-atlas/assets/reference-solutions.json": "c33118198faa7b35b4f66d7aad6353206f6d90c848f12e0a059874b91f897edc",
          "numerical-methods-atlas/code-and-data/examples.json": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
          "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b",
          "numerical-methods-atlas/gallery/preview-manifest.json": "16c2cfdb46833d74cc2ede80e6f73ba5a54206616d12ddfe2ab1261a8ab3b6ba",
          "numerical-methods-atlas/locales/messages.json": "5afdb797b5d4cd4464220baa7112e0c0a68fbb1e344c35182c58bd9111b91253",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "problem_id": "level-set-circle",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-level-set/#level-set-translation",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-level-set/#level-set-translation"
        },
        "references": [
          {
            "author": "S. Osher and J. A. Sethian",
            "doi": "10.1016/0021-9991(88)90002-2",
            "id": "osher-sethian1988",
            "journal": "Journal of Computational Physics",
            "pages": "12–49",
            "review": {
              "en": "Selected author-hosted original passages: abstract, implicit front representation and Hamilton–Jacobi transport/normal-motion formulation. No full-paper audit or reproduction of its full experiment suite.",
              "ja": "著者公開の原著から抄録・陰的な界面表現・Hamilton–Jacobi型の移流と法線運動の該当箇所を参照。論文全体の監査や原著の全計算の再現ではありません。"
            },
            "review_level": "full-text",
            "source": "https://math.berkeley.edu/~sethian/Papers/sethian.osher.88.pdf",
            "source_review": {
              "level": "full-text",
              "scope": "Selected author-hosted original passages: abstract, implicit front representation and Hamilton–Jacobi transport/normal-motion formulation. No full-paper audit or reproduction of its full experiment suite.",
              "scope_ja": "著者公開の原著から抄録・陰的な界面表現・Hamilton–Jacobi型の移流と法線運動の該当箇所を参照。論文全体の監査や原著の全計算の再現ではありません。",
              "url": "https://math.berkeley.edu/~sethian/Papers/sethian.osher.88.pdf"
            },
            "title": "Fronts propagating with curvature-dependent speed: Algorithms based on Hamilton-Jacobi formulations",
            "type": "article",
            "url": "https://math.berkeley.edu/~sethian/Papers/sethian.osher.88.pdf",
            "volume": "79",
            "year": 1988
          },
          {
            "author": "C. W. Hirt and B. D. Nichols",
            "doi": "10.1016/0021-9991(81)90145-5",
            "id": "hirt-nichols1981",
            "journal": "Journal of Computational Physics",
            "pages": "201–225",
            "review": {
              "en": "Publisher bibliography and abstract for the original volume-fraction formulation. No full-text algorithm audit or implementation of its donor–acceptor scheme.",
              "ja": "出版社の書誌・抄録を確認し、体積率による表現の原著として引用。原著全体やdonor–acceptor法の実装を監査・再現したとは主張しません。"
            },
            "review_level": "abstract-and-metadata",
            "source": "https://www.sciencedirect.com/science/article/pii/0021999181901455",
            "source_review": {
              "level": "abstract-and-metadata",
              "scope": "Publisher bibliography and abstract for the original volume-fraction formulation. No full-text algorithm audit or implementation of its donor–acceptor scheme.",
              "scope_ja": "出版社の書誌・抄録を確認し、体積率による表現の原著として引用。原著全体やdonor–acceptor法の実装を監査・再現したとは主張しません。",
              "url": "https://www.sciencedirect.com/science/article/pii/0021999181901455"
            },
            "title": "Volume of fluid (VOF) method for the dynamics of free boundaries",
            "type": "article",
            "url": "https://www.sciencedirect.com/science/article/pii/0021999181901455",
            "volume": "39",
            "year": 1981
          },
          {
            "author": "M. Sussman and E. Fatemi",
            "doi": "10.1137/S1064827596298245",
            "id": "sussman-fatemi1999",
            "journal": "SIAM Journal on Scientific Computing",
            "pages": "1165–1191",
            "review": {
              "en": "Official abstract and bibliography: redistancing quality includes retaining the zero interface; its constrained higher-order algorithm is not the simple Godunov auxiliary iteration implemented here.",
              "ja": "公式の抄録・書誌を確認。距離関数の再構成とゼロ界面の保持を区別する資料であり、原著の制約付き高次法を今回の単純なGodunov反復と同一視しません。"
            },
            "review_level": "abstract-and-metadata",
            "source": "https://epubs.siam.org/doi/10.1137/S1064827596298245",
            "source_review": {
              "level": "abstract-and-metadata",
              "scope": "Official abstract and bibliography: redistancing quality includes retaining the zero interface; its constrained higher-order algorithm is not the simple Godunov auxiliary iteration implemented here.",
              "scope_ja": "公式の抄録・書誌を確認。距離関数の再構成とゼロ界面の保持を区別する資料であり、原著の制約付き高次法を今回の単純なGodunov反復と同一視しません。",
              "url": "https://epubs.siam.org/doi/10.1137/S1064827596298245"
            },
            "title": "An Efficient, Interface-Preserving Level Set Redistancing Algorithm and Its Application to Interfacial Incompressible Fluid Flow",
            "type": "article",
            "url": "https://epubs.siam.org/doi/10.1137/S1064827596298245",
            "volume": "20",
            "year": 1999
          },
          {
            "author": "M. Sussman and E. G. Puckett",
            "doi": "10.1006/jcph.2000.6537",
            "id": "sussman-puckett2000",
            "journal": "Journal of Computational Physics",
            "pages": "301–337",
            "review": {
              "en": "Author-hosted pp.302–305, equations(1)–(6),(9),(12),(15): signed-distance geometry, enclosed-mass issue and volume-fraction conservation. Sign is reversed here to make phi negative inside. No CLSVOF or two-phase fluid experiment executed.",
              "ja": "著者公開PDFの302–305頁、式(1)–(6),(9),(12),(15)の界面幾何・囲まれた質量の誤差・体積率の保存を参照。本教材は内部を負とするため符号規約を反転。CLSVOFや二相流の原著実験は実行していません。"
            },
            "review_level": "full-text",
            "source": "https://www.math.ucdavis.edu/~egp/PUBLICATIONS/JOURNAL_ARTICLES/APPEARED/2000/MSS-EGP_2000.pdf",
            "source_review": {
              "level": "full-text",
              "scope": "Author-hosted pp.302–305, equations(1)–(6),(9),(12),(15): signed-distance geometry, enclosed-mass issue and volume-fraction conservation. Sign is reversed here to make phi negative inside. No CLSVOF or two-phase fluid experiment executed.",
              "scope_ja": "著者公開PDFの302–305頁、式(1)–(6),(9),(12),(15)の界面幾何・囲まれた質量の誤差・体積率の保存を参照。本教材は内部を負とするため符号規約を反転。CLSVOFや二相流の原著実験は実行していません。",
              "url": "https://www.math.ucdavis.edu/~egp/PUBLICATIONS/JOURNAL_ARTICLES/APPEARED/2000/MSS-EGP_2000.pdf"
            },
            "title": "A Coupled Level Set and Volume-of-Fluid Method for Computing 3D and Axisymmetric Incompressible Two-Phase Flows",
            "type": "article",
            "url": "https://www.math.ucdavis.edu/~egp/PUBLICATIONS/JOURNAL_ARTICLES/APPEARED/2000/MSS-EGP_2000.pdf",
            "volume": "162",
            "year": 2000
          }
        ],
        "release": {
          "archive": {
            "archive_directory": "atlas-level-set-2026-11-23",
            "bytes": 1505018,
            "file": "atlas-level-set-2026-11-23.zip",
            "sha256": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b"
          },
          "base": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/",
          "code_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/run.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/level_set.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/geometry.py"
          ],
          "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip",
          "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/inputs.json",
          "manifest": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/source-manifest.json",
          "passed_tests": 22,
          "results": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/result.json",
          "test_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/test_level_set.py"
          ],
          "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/verification.json"
        },
        "scope": {
          "en": "These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems.",
          "ja": "共通22実行例の台帳とは別に管理する追加検証集です。配布ZIPを独立展開し、各グループの全固定入力と検査を実行した記録を示します。設定・手法・刻み幅の違いを独立した物理問題の数には加算しません。"
        },
        "source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/ale_piston.py": "a0afb8cfc9372a8865ec1d73fef62cb5516eedc5bb5396f4f281ff5f671d2cae",
          "code/validated-examples/2026-11-25/continuum-particle-controls/gsph.py": "aa9d35837e97a772a46e9aa358f56f1ca9bc7b69e98e34d8626fc3e742bbf5e2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
          "code/validated-examples/2026-11-25/continuum-particle-controls/sphere.py": "b352773dd6418e04e3f44892cb3e89873f9d650153a0da0f7a04ada90d39b56b",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "summary": {
          "en": "Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
          "ja": "中心(.3,.35)の半径.15の円を速度(.2,.1)でT=1まで平行移動します。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
        },
        "title": {
          "en": "2D level-set circle translation: interface, area and redistancing",
          "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/",
        "validation": {
          "en": "Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity.",
          "ja": "解析的な円の中心運動と符号付き距離を参照し、4つの正の共通時刻の最悪値を測定します。界面位置は格子辺上で線形補間したφ=0点の半径誤差、面積は格子中心間を三角形に分けた区分線形φの負領域から計算。初期の幾何学的な面積偏りも残します。|φ厳密|≤2Δx帯のφ誤差と距離勾配、各再初期化による面積変化、N64でのCourant半減も別記録。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000083",
      "NMA-S-000045",
      "nma-method-level-set"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/cases/54",
        "record_sha256": "b459eeb80665e0477cea61374525bbb6d4a4ec9635150742bb27b0b59da52c6d",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-level-set/#level-set-translation",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-level-set/#level-set-translation"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "2D level-set circle translation: interface, area and redistancing",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000093"
    },
    "coverage": "Resource metadata for case level-set-translation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000093.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000093-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
        "keywords": [
          "case",
          "level-set-translation",
          "レベルセット円の2D平行移動：界面・面積・再初期化",
          "2D level-set circle translation: interface, area and redistancing",
          "level-set",
          "NMA-C-000093"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "2D level-set circle translation: interface, area and redistancing",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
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
  "id": "NMA-C-000093",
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
    "case",
    "level-set-translation",
    "レベルセット円の2D平行移動：界面・面積・再初期化",
    "2D level-set circle translation: interface, area and redistancing",
    "level-set",
    "NMA-C-000093"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "2D level-set circle translation: interface, area and redistancing",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000093",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000083",
      "target_label": "Advection of a level-set circle",
      "type": "references"
    },
    {
      "target": "NMA-S-000045",
      "target_label": "Level sets: 2D circle translation and rigid rotation",
      "type": "references"
    },
    {
      "target": "nma-method-level-set",
      "target_label": "Level-set method",
      "type": "references"
    }
  ],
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

# 2D level-set circle translation: interface, area and redistancing

Metadata record describing an atlas case resource. Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.

## Identity and scope

- Card ID: NMA-C-000093
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/54
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

レベルセット円の2D平行移動：界面・面積・再初期化

中心(.3,.35)の半径.15の円を速度(.2,.1)でT=1まで平行移動します。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000083 — Advection of a level-set circle
- NMA-S-000045 — Level sets: 2D circle translation and rigid rotation
- nma-method-level-set — Level-set method
