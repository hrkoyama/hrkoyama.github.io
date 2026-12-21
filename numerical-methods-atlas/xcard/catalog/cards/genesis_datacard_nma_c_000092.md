---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
      "ja": "中心(.68,.5)の半径.15の円を(.5,.5)周りに角速度2πで1周回転させます。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000092",
      "kind": "case",
      "legacy_ids": [
        "level-set-rotation"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-23/level-set/cases.json",
              "pointer": "/1",
              "role": "case-definition",
              "sha256": "1e48503ec751760a9e3d3a0a4638fa786d20b69b431fb61538e3697123bc4ce8"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/inputs.json",
              "role": "input",
              "sha256": "48b36acc98390bc01af40c9a19d3ae348b6d737df30449bbcbd5850511df7ac2"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/inputs.json",
              "pointer": "/cases/level-set-rotation",
              "role": "input",
              "sha256": "973f0dd9bf6c5f6a4be88f2e79ffb1668496abe3817dcfea001ff2db4781a538"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/inputs.json",
              "role": "acceptance",
              "sha256": "48b36acc98390bc01af40c9a19d3ae348b6d737df30449bbcbd5850511df7ac2"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/cases.json",
              "pointer": "/1/formulas",
              "role": "reference",
              "sha256": "7070798c6efd031e9691f4d7f94441e4637578eb4f2005249f9e1ceaf2cdbf24"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/cases.json",
              "pointer": "/1/validation",
              "role": "reference",
              "sha256": "58059cf78c498df8811c6e12f6e6f5d8172e76e868f68ba74b6bab5278692466"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/results/result.json",
              "pointer": "/cases/1",
              "role": "saved-result",
              "sha256": "aa05cb7dd356c5aa86aacbda589aaa475df5ba67652b94506397bfffdfaaf7d4"
            },
            {
              "path": "code/validated-examples/2026-11-23/level-set/verification.json",
              "role": "saved-verification",
              "sha256": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042"
            }
          ],
          "label": {
            "en": "2D rigid rotation of an off-center level-set circle",
            "ja": "偏心したレベルセット円の2D剛体回転"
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
    "legacy_id": "level-set-rotation",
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
      "en": "2D rigid rotation of an off-center level-set circle",
      "ja": "偏心したレベルセット円の2D剛体回転"
    },
    "original_metadata_description": {
      "en": "Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
      "ja": "中心(.68,.5)の半径.15の円を(.5,.5)周りに角速度2πで1周回転させます。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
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
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=ja"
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
              "en": "2D rigid rotation of an off-center level-set circle: saved validation figure for this execution.",
              "ja": "偏心したレベルセット円の2D剛体回転：この実行例の保存済み検証図。"
            },
            "height": 1203,
            "kind": "case-validation",
            "sha256": "54c6d02fd40c0bf702f413f8ce12aaefc43a5f911d681b42ad7634d6a26ebdde",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/level-set-rotation.png",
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
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=en#level-set-rotation-en-algorithm",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=ja#level-set-rotation-ja-algorithm"
            }
          },
          "id": "level-set-rotation",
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
            "en": "2D rigid rotation of an off-center level-set circle",
            "ja": "偏心したレベルセット円の2D剛体回転"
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
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=en#level-set-rotation-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=ja#level-set-rotation-ja-validation"
            }
          }
        },
        "formulas": [
          "\\Gamma(t)=\\{\\mathbf{x}:\\phi(\\mathbf{x},t)=0\\},\\quad \\phi_t+\\mathbf{u}\\cdot\\nabla\\phi=0,\\quad\\phi_{\\rm ref}(\\mathbf{x},t)=\\|\\mathbf{x}-\\mathbf{c}(t)\\|-0.15",
          "\\psi_\\tau+S_\\epsilon(\\phi_0)(\\|\\nabla\\psi\\|-1)=0,\\quad S_\\epsilon(z)=z/\\sqrt{z^2+\\Delta x^2}",
          "E_\\Gamma=\\max_{t\\in\\{.25,.5,.75,1\\}}\\max_{\\mathbf{z}\\in Z_h(t)}\\left|\\|\\mathbf{z}-\\mathbf{c}(t)\\|-r\\right|,\\quad E_A=\\max_t\\left|A_h(t)/(\\pi r^2)-1\\right|"
        ],
        "group": "level-set",
        "id": "level-set-rotation",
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
          "id": "level-set-rotation",
          "input_sha256": "fd8d031b9168150b8aea0da879f94fb2485e3a04e1521af1f3e03457a36ff2c6",
          "metrics": {
            "advection_finest_interface_error": 0.0013945082921070773,
            "advection_finest_relative_area_error": 0.010638924591504395,
            "advection_observed_order": 2.0215147988362197,
            "cfl_halving_band_phi_difference_n64": 7.785529870305357e-06,
            "final_time": 1.0,
            "finest_grid": 128,
            "redistance_finest_interface_error": 0.0021776855808661455,
            "redistance_finest_relative_area_error": 0.020243352863389963,
            "redistance_maximum_area_jump": 0.0005648260383181863
          },
          "passed": true,
          "records": [
            {
              "contours": [
                [
                  [
                    0.5308250426840467,
                    0.484375
                  ],
                  [
                    0.5375776444591043,
                    0.453125
                  ],
                  [
                    0.546875,
                    0.4321723756777204
                  ],
                  [
                    0.5521159122090571,
                    0.421875
                  ],
                  [
                    0.5773998931060071,
                    0.390625
                  ],
                  [
                    0.578125,
                    0.3899405292060205
                  ],
                  [
                    0.609375,
                    0.3678447908726709
                  ],
                  [
                    0.6296847613866671,
                    0.359375
                  ],
                  [
                    0.640625,
                    0.35528332908431504
                  ],
                  [
                    0.671875,
                    0.3502220527643591
                  ],
                  [
                    0.703125,
                    0.35180635840030294
                  ],
                  [
                    0.7314555687688469,
                    0.359375
                  ],
                  [
                    0.734375,
                    0.36021717127401426
                  ],
                  [
                    0.765625,
                    0.37715329294449956
                  ],
                  [
                    0.7820062670016366,
                    0.390625
                  ],
                  [
                    0.796875,
                    0.4067733145057135
                  ],
                  [
                    0.8078229447046384,
                    0.421875
                  ],
                  [
                    0.8224302171937452,
                    0.453125
                  ],
                  [
                    0.828125,
                    0.4792470954418935
                  ],
                  [
                    0.8291830035814671,
                    0.484375
                  ],
                  [
                    0.8291830035814671,
                    0.515625
                  ],
                  [
                    0.828125,
                    0.5207529045581065
                  ],
                  [
                    0.8224302171937452,
                    0.546875
                  ],
                  [
                    0.8078229447046384,
                    0.578125
                  ],
                  [
                    0.796875,
                    0.5932266854942865
                  ],
                  [
                    0.7820062670016366,
                    0.609375
                  ],
                  [
                    0.765625,
                    0.6228467070555005
                  ],
                  [
                    0.734375,
                    0.6397828287259858
                  ],
                  [
                    0.7314555687688469,
                    0.640625
                  ],
                  [
                    0.703125,
                    0.6481936415996971
                  ],
                  [
                    0.671875,
                    0.6497779472356409
                  ],
                  [
                    0.640625,
                    0.644716670915685
                  ],
                  [
                    0.6296847613866671,
                    0.640625
                  ],
                  [
                    0.609375,
                    0.632155209127329
                  ],
                  [
                    0.578125,
                    0.6100594707939795
                  ],
                  [
                    0.5773998931060071,
                    0.609375
                  ],
                  [
                    0.5521159122090571,
                    0.578125
                  ],
                  [
                    0.546875,
                    0.5678276243222796
                  ],
                  [
                    0.5375776444591043,
                    0.546875
                  ],
                  [
                    0.5308250426840467,
                    0.515625
                  ]
                ],
                [
                  [
                    0.35305966683143786,
                    0.671875
                  ],
                  [
                    0.3575694665779004,
                    0.640625
                  ],
                  [
                    0.359375,
                    0.6356107532686787
                  ],
                  [
                    0.36993845829671157,
                    0.609375
                  ],
                  [
                    0.390625,
                    0.5795487409829178
                  ],
                  [
                    0.39188936629898996,
                    0.578125
                  ],
                  [
                    0.421875,
                    0.5533936374905291
                  ],
                  [
                    0.4342786153733132,
                    0.546875
                  ],
                  [
                    0.453125,
                    0.5383556322734818
                  ],
                  [
                    0.484375,
                    0.5313736370076767
                  ],
                  [
                    0.515625,
                    0.5315067987542627
                  ],
                  [
                    0.546875,
                    0.5386412184802581
                  ],
                  [
                    0.5649800116493776,
                    0.546875
                  ],
                  [
                    0.578125,
                    0.5538706290113007
                  ],
                  [
                    0.6072773043850993,
                    0.578125
                  ],
                  [
                    0.609375,
                    0.5805230859213846
                  ],
                  [
                    0.6291591729857429,
                    0.609375
                  ],
                  [
                    0.640625,
                    0.6380994745584392
                  ],
                  [
                    0.6415276206046151,
                    0.640625
                  ],
                  [
                    0.646248935008975,
                    0.671875
                  ],
                  [
                    0.6444292111893144,
                    0.703125
                  ],
                  [
                    0.640625,
                    0.7168466266454844
                  ],
                  [
                    0.6352260600900226,
                    0.734375
                  ],
                  [
                    0.6171978260592187,
                    0.765625
                  ],
                  [
                    0.609375,
                    0.7749300149263515
                  ],
                  [
                    0.5847000705412356,
                    0.796875
                  ],
                  [
                    0.578125,
                    0.8015445498006486
                  ],
                  [
                    0.546875,
                    0.8163445236641307
                  ],
                  [
                    0.515625,
                    0.8234709967809123
                  ],
                  [
                    0.484375,
                    0.823838328101007
                  ],
                  [
                    0.453125,
                    0.8172148544192623
                  ],
                  [
                    0.421875,
                    0.8025139766356751
                  ],
                  [
                    0.4139780592212478,
                    0.796875
                  ],
                  [
                    0.390625,
                    0.7757723125758311
                  ],
                  [
                    0.3821750950160631,
                    0.765625
                  ],
                  [
                    0.36433045206686204,
                    0.734375
                  ],
                  [
                    0.359375,
                    0.7182512308928894
                  ],
                  [
                    0.355175524998111,
                    0.703125
                  ]
                ],
                [
                  [
                    0.18157560820035928,
                    0.484375
                  ],
                  [
                    0.18815217124243774,
                    0.453125
                  ],
                  [
                    0.2028367193093409,
                    0.421875
                  ],
                  [
                    0.203125,
                    0.4214640873557567
                  ],
                  [
                    0.23047688704493055,
                    0.390625
                  ],
                  [
                    0.234375,
                    0.38733207141193826
                  ],
                  [
                    0.265625,
                    0.36866323508661425
                  ],
                  [
                    0.29441613477986966,
                    0.359375
                  ],
                  [
                    0.296875,
                    0.35867098586678275
                  ],
                  [
                    0.328125,
                    0.35616585134282625
                  ],
                  [
                    0.3525393133360898,
                    0.359375
                  ],
                  [
                    0.359375,
                    0.360334132350441
                  ],
                  [
                    0.390625,
                    0.3725064223032863
                  ],
                  [
                    0.41746200257630467,
                    0.390625
                  ],
                  [
                    0.421875,
                    0.3944151291968618
                  ],
                  [
                    0.4449944583421554,
                    0.421875
                  ],
                  [
                    0.453125,
                    0.4367772407081375
                  ],
                  [
                    0.4606667263768303,
                    0.453125
                  ],
                  [
                    0.4679195915463521,
                    0.484375
                  ],
                  [
                    0.46763316080361905,
                    0.515625
                  ],
                  [
                    0.4599839427597825,
                    0.546875
                  ],
                  [
                    0.453125,
                    0.5614498698576862
                  ],
                  [
                    0.4436869481113579,
                    0.578125
                  ],
                  [
                    0.421875,
                    0.6035065171460362
                  ],
                  [
                    0.41483060625528945,
                    0.609375
                  ],
                  [
                    0.390625,
                    0.6254018253664557
                  ],
                  [
                    0.359375,
                    0.6375771396809408
                  ],
                  [
                    0.3389190978461648,
                    0.640625
                  ],
                  [
                    0.328125,
                    0.6421170956275877
                  ],
                  [
                    0.30684197142898406,
                    0.640625
                  ],
                  [
                    0.296875,
                    0.6398717512842231
                  ],
                  [
                    0.265625,
                    0.6297617069730589
                  ],
                  [
                    0.234375,
                    0.6108998468275114
                  ],
                  [
                    0.23257499823717304,
                    0.609375
                  ],
                  [
                    0.20477672518890794,
                    0.578125
                  ],
                  [
                    0.203125,
                    0.5752652443124875
                  ],
                  [
                    0.18950094678505847,
                    0.546875
                  ],
                  [
                    0.18208637232486843,
                    0.515625
                  ]
                ],
                [
                  [
                    0.36515418361445223,
                    0.296875
                  ],
                  [
                    0.3758588126464862,
                    0.265625
                  ],
                  [
                    0.390625,
                    0.24160059862119987
                  ],
                  [
                    0.3963627981312935,
                    0.234375
                  ],
                  [
                    0.421875,
                    0.21169336718217288
                  ],
                  [
                    0.43672329773534063,
                    0.203125
                  ],
                  [
                    0.453125,
                    0.1953364191986433
                  ],
                  [
                    0.484375,
                    0.18773831543726208
                  ],
                  [
                    0.515625,
                    0.18712589377202812
                  ],
                  [
                    0.546875,
                    0.19367311842322293
                  ],
                  [
                    0.5674964242759921,
                    0.203125
                  ],
                  [
                    0.578125,
                    0.2090082602131192
                  ],
                  [
                    0.6069591507832621,
                    0.234375
                  ],
                  [
                    0.609375,
                    0.23738204772844715
                  ],
                  [
                    0.6268736642607804,
                    0.265625
                  ],
                  [
                    0.6376036438207172,
                    0.296875
                  ],
                  [
                    0.640625,
                    0.32744888221387336
                  ],
                  [
                    0.6406860911014194,
                    0.328125
                  ],
                  [
                    0.640625,
                    0.3286313985776055
                  ],
                  [
                    0.6366398845574064,
                    0.359375
                  ],
                  [
                    0.6247342766976585,
                    0.390625
                  ],
                  [
                    0.609375,
                    0.41400093147842104
                  ],
                  [
                    0.6028313434654873,
                    0.421875
                  ],
                  [
                    0.578125,
                    0.4431240242840963
                  ],
                  [
                    0.5604757644336109,
                    0.453125
                  ],
                  [
                    0.546875,
                    0.4595351706287361
                  ],
                  [
                    0.515625,
                    0.4670461436386355
                  ],
                  [
                    0.484375,
                    0.46655998955668315
                  ],
                  [
                    0.453125,
                    0.45831877106141766
                  ],
                  [
                    0.4424899014670635,
                    0.453125
                  ],
                  [
                    0.421875,
                    0.44075481069349504
                  ],
                  [
                    0.4005940691575335,
                    0.421875
                  ],
                  [
                    0.390625,
                    0.40937523814516186
                  ],
                  [
                    0.37861074697032354,
                    0.390625
                  ],
                  [
                    0.3667242462284492,
                    0.359375
                  ],
                  [
                    0.3623851454991513,
                    0.328125
                  ]
                ],
                [
                  [
                    0.5347084583005424,
                    0.484375
                  ],
                  [
                    0.5435633809814794,
                    0.453125
                  ],
                  [
                    0.546875,
                    0.4465802476399626
                  ],
                  [
                    0.5624904204736885,
                    0.421875
                  ],
                  [
                    0.578125,
                    0.4047719292535602
                  ],
                  [
                    0.5965713270131114,
                    0.390625
                  ],
                  [
                    0.609375,
                    0.38266480247842144
                  ],
                  [
                    0.640625,
                    0.37107316532984225
                  ],
                  [
                    0.671875,
                    0.36702724899714695
                  ],
                  [
                    0.703125,
                    0.37021551782072415
                  ],
                  [
                    0.734375,
                    0.3814732389921647
                  ],
                  [
                    0.7490090621465675,
                    0.390625
                  ],
                  [
                    0.765625,
                    0.404061865717608
                  ],
                  [
                    0.7812892768393725,
                    0.421875
                  ],
                  [
                    0.796875,
                    0.4490713182782936
                  ],
                  [
                    0.7987841107630562,
                    0.453125
                  ],
                  [
                    0.8065585489411611,
                    0.484375
                  ],
                  [
                    0.8072763018352372,
                    0.515625
                  ],
                  [
                    0.8007868746044375,
                    0.546875
                  ],
                  [
                    0.796875,
                    0.5555855160284833
                  ],
                  [
                    0.7846959238230692,
                    0.578125
                  ],
                  [
                    0.765625,
                    0.6002787261718096
                  ],
                  [
                    0.7546654823416803,
                    0.609375
                  ],
                  [
                    0.734375,
                    0.6222538128522697
                  ],
                  [
                    0.703125,
                    0.6337095141232614
                  ],
                  [
                    0.671875,
                    0.6373041617101862
                  ],
                  [
                    0.640625,
                    0.6335546734818736
                  ],
                  [
                    0.609375,
                    0.6219128616848774
                  ],
                  [
                    0.5898255774132264,
                    0.609375
                  ],
                  [
                    0.578125,
                    0.5999501295869739
                  ],
                  [
                    0.5589405240473216,
                    0.578125
                  ],
                  [
                    0.546875,
                    0.5575313592244902
                  ],
                  [
                    0.5417507421012913,
                    0.546875
                  ],
                  [
                    0.5340008830371811,
                    0.515625
                  ]
                ]
              ],
              "maximum_courant": 0.35,
              "maximum_interface_error": 0.022510799489090627,
              "maximum_reinitialization_area_jump": 0.0,
              "maximum_relative_area_error": 0.1847207537176072,
              "mode": "advection-only",
              "n": 32,
              "pseudo_steps": 0,
              "redistance_calls": 0,
              "redistance_log": [],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07017403015359418,
                  "band_distance_gradient_rms": 0.0077689978665361255,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 40,
                  "interface_max_radial_error": 0.0006446724695880479,
                  "interface_rms_radial_error": 0.00028404094866945945,
                  "relative_area_bias": -0.00724055327784634,
                  "time": 0.0
                },
                {
                  "area": 0.06722964677461074,
                  "band_distance_gradient_rms": 0.052580454243104646,
                  "band_phi_rms_error": 0.003597029320518944,
                  "crossing_count": 38,
                  "interface_max_radial_error": 0.005822696799396732,
                  "interface_rms_radial_error": 0.003647487410260424,
                  "relative_area_bias": -0.04889505719987575,
                  "time": 0.25
                },
                {
                  "area": 0.06407331803900329,
                  "band_distance_gradient_rms": 0.08700918494275817,
                  "band_phi_rms_error": 0.007041730722798716,
                  "crossing_count": 38,
                  "interface_max_radial_error": 0.011337573528384659,
                  "interface_rms_radial_error": 0.007347618300899577,
                  "relative_area_bias": -0.09354797455942399,
                  "time": 0.5
                },
                {
                  "area": 0.06086201169638128,
                  "band_distance_gradient_rms": 0.11279037317107006,
                  "band_phi_rms_error": 0.01030632034879379,
                  "crossing_count": 36,
                  "interface_max_radial_error": 0.017095121705445554,
                  "interface_rms_radial_error": 0.011239174209455775,
                  "relative_area_bias": -0.13897866595592612,
                  "time": 0.75
                },
                {
                  "area": 0.057628694041762255,
                  "band_distance_gradient_rms": 0.13365760382645783,
                  "band_phi_rms_error": 0.013431147854689634,
                  "crossing_count": 34,
                  "interface_max_radial_error": 0.022510799489090627,
                  "interface_rms_radial_error": 0.015407634659583115,
                  "relative_area_bias": -0.1847207537176072,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 560,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.5302041405797364,
                    0.4921875
                  ],
                  [
                    0.5318473428906232,
                    0.4765625
                  ],
                  [
                    0.535185719819055,
                    0.4609375
                  ],
                  [
                    0.5390625,
                    0.4490425624781656
                  ],
                  [
                    0.5403338415271212,
                    0.4453125
                  ],
                  [
                    0.5475503446481205,
                    0.4296875
                  ],
                  [
                    0.5546875,
                    0.4177500555461592
                  ],
                  [
                    0.557103277663228,
                    0.4140625
                  ],
                  [
                    0.5696337281164108,
                    0.3984375
                  ],
                  [
                    0.5703125,
                    0.3977101562377832
                  ],
                  [
                    0.5859375,
                    0.38316704051285827
                  ],
                  [
                    0.5863911258018205,
                    0.3828125
                  ],
                  [
                    0.6015625,
                    0.3722013387563806
                  ],
                  [
                    0.6106139188536087,
                    0.3671875
                  ],
                  [
                    0.6171875,
                    0.36381007782349223
                  ],
                  [
                    0.6328125,
                    0.3576361905165788
                  ],
                  [
                    0.6484375,
                    0.35336231082240227
                  ],
                  [
                    0.6595667037629878,
                    0.3515625
                  ],
                  [
                    0.6640625,
                    0.35084945075924234
                  ],
                  [
                    0.6796875,
                    0.3500003258148346
                  ],
                  [
                    0.6953125,
                    0.350783991726029
                  ],
                  [
                    0.7003524287275253,
                    0.3515625
                  ],
                  [
                    0.7109375,
                    0.353228768809313
                  ],
                  [
                    0.7265625,
                    0.3574297968979452
                  ],
                  [
                    0.7421875,
                    0.3635246092631649
                  ],
                  [
                    0.7493782983349669,
                    0.3671875
                  ],
                  [
                    0.7578125,
                    0.3718166544634888
                  ],
                  [
                    0.7734375,
                    0.382660371305907
                  ],
                  [
                    0.7736239289314583,
                    0.3828125
                  ],
                  [
                    0.7890625,
                    0.39706503973399754
                  ],
                  [
                    0.7903499226420657,
                    0.3984375
                  ],
                  [
                    0.8029067879037967,
                    0.4140625
                  ],
                  [
                    0.8046875,
                    0.41676585242294883
                  ],
                  [
                    0.8124489090271503,
                    0.4296875
                  ],
                  [
                    0.8196705905415412,
                    0.4453125
                  ],
                  [
                    0.8203125,
                    0.4471870478682759
                  ],
                  [
                    0.8248131819642647,
                    0.4609375
                  ],
                  [
                    0.828152586540477,
                    0.4765625
                  ],
                  [
                    0.8297958705192394,
                    0.4921875
                  ],
                  [
                    0.8297958705192394,
                    0.5078125
                  ],
                  [
                    0.828152586540477,
                    0.5234375
                  ],
                  [
                    0.8248131819642647,
                    0.5390625
                  ],
                  [
                    0.8203125,
                    0.5528129521317241
                  ],
                  [
                    0.8196705905415412,
                    0.5546875
                  ],
                  [
                    0.8124489090271503,
                    0.5703125
                  ],
                  [
                    0.8046875,
                    0.5832341475770512
                  ],
                  [
                    0.8029067879037967,
                    0.5859375
                  ],
                  [
                    0.7903499226420657,
                    0.6015625
                  ],
                  [
                    0.7890625,
                    0.6029349602660025
                  ],
                  [
                    0.7736239289314583,
                    0.6171875
                  ],
                  [
                    0.7734375,
                    0.617339628694093
                  ],
                  [
                    0.7578125,
                    0.6281833455365111
                  ],
                  [
                    0.7493782983349669,
                    0.6328125
                  ],
                  [
                    0.7421875,
                    0.6364753907368351
                  ],
                  [
                    0.7265625,
                    0.6425702031020548
                  ],
                  [
                    0.7109375,
                    0.646771231190687
                  ],
                  [
                    0.7003524287275253,
                    0.6484375
                  ],
                  [
                    0.6953125,
                    0.649216008273971
                  ],
                  [
                    0.6796875,
                    0.6499996741851655
                  ],
                  [
                    0.6640625,
                    0.6491505492407577
                  ],
                  [
                    0.6595667037629878,
                    0.6484375
                  ],
                  [
                    0.6484375,
                    0.6466376891775977
                  ],
                  [
                    0.6328125,
                    0.6423638094834212
                  ],
                  [
                    0.6171875,
                    0.6361899221765078
                  ],
                  [
                    0.6106139188536087,
                    0.6328125
                  ],
                  [
                    0.6015625,
                    0.6277986612436194
                  ],
                  [
                    0.5863911258018205,
                    0.6171875
                  ],
                  [
                    0.5859375,
                    0.6168329594871417
                  ],
                  [
                    0.5703125,
                    0.6022898437622167
                  ],
                  [
                    0.5696337281164108,
                    0.6015625
                  ],
                  [
                    0.557103277663228,
                    0.5859375
                  ],
                  [
                    0.5546875,
                    0.5822499444538408
                  ],
                  [
                    0.5475503446481205,
                    0.5703125
                  ],
                  [
                    0.5403338415271212,
                    0.5546875
                  ],
                  [
                    0.5390625,
                    0.5509574375218345
                  ],
                  [
                    0.535185719819055,
                    0.5390625
                  ],
                  [
                    0.5318473428906232,
                    0.5234375
                  ],
                  [
                    0.5302041405797364,
                    0.5078125
                  ]
                ],
                [
                  [
                    0.3506193590144206,
                    0.6796875
                  ],
                  [
                    0.3514029585042512,
                    0.6640625
                  ],
                  [
                    0.3515625,
                    0.6630341772696213
                  ],
                  [
                    0.3538728625964342,
                    0.6484375
                  ],
                  [
                    0.35811289120604173,
                    0.6328125
                  ],
                  [
                    0.3642560231438342,
                    0.6171875
                  ],
                  [
                    0.3671875,
                    0.6114488687255014
                  ],
                  [
                    0.37263234014735824,
                    0.6015625
                  ],
                  [
                    0.3828125,
                    0.58693647204306
                  ],
                  [
                    0.3835891309039826,
                    0.5859375
                  ],
                  [
                    0.39809482346332586,
                    0.5703125
                  ],
                  [
                    0.3984375,
                    0.5699915364329502
                  ],
                  [
                    0.4140625,
                    0.5573874436139811
                  ],
                  [
                    0.4181617416548146,
                    0.5546875
                  ],
                  [
                    0.4296875,
                    0.5477681409180502
                  ],
                  [
                    0.4453125,
                    0.5405034162774537
                  ],
                  [
                    0.44951294536918435,
                    0.5390625
                  ],
                  [
                    0.4609375,
                    0.5353213195487754
                  ],
                  [
                    0.4765625,
                    0.5319628371010648
                  ],
                  [
                    0.4921875,
                    0.5303143639548531
                  ],
                  [
                    0.5078125,
                    0.5303352338306565
                  ],
                  [
                    0.5234375,
                    0.5320156682260089
                  ],
                  [
                    0.5390625,
                    0.5354039553209912
                  ],
                  [
                    0.5501709371572819,
                    0.5390625
                  ],
                  [
                    0.5546875,
                    0.5406217581578338
                  ],
                  [
                    0.5703125,
                    0.5479252147296213
                  ],
                  [
                    0.581540294975429,
                    0.5546875
                  ],
                  [
                    0.5859375,
                    0.5575955863171402
                  ],
                  [
                    0.6015625,
                    0.570252806351364
                  ],
                  [
                    0.6016260811072802,
                    0.5703125
                  ],
                  [
                    0.6161111014341705,
                    0.5859375
                  ],
                  [
                    0.6171875,
                    0.5873270696751509
                  ],
                  [
                    0.6270669361709218,
                    0.6015625
                  ],
                  [
                    0.6328125,
                    0.6120307554913045
                  ],
                  [
                    0.6354388964225121,
                    0.6171875
                  ],
                  [
                    0.6415722132719216,
                    0.6328125
                  ],
                  [
                    0.6458101435555375,
                    0.6484375
                  ],
                  [
                    0.6482893695398714,
                    0.6640625
                  ],
                  [
                    0.6484375,
                    0.6668982315637917
                  ],
                  [
                    0.6490999163556007,
                    0.6796875
                  ],
                  [
                    0.6484375,
                    0.6923476918212248
                  ],
                  [
                    0.6482809525142147,
                    0.6953125
                  ],
                  [
                    0.6457665821565247,
                    0.7109375
                  ],
                  [
                    0.6414859743423278,
                    0.7265625
                  ],
                  [
                    0.6352899130410784,
                    0.7421875
                  ],
                  [
                    0.6328125,
                    0.7470243350871291
                  ],
                  [
                    0.6268424934101483,
                    0.7578125
                  ],
                  [
                    0.6171875,
                    0.771627400983686
                  ],
                  [
                    0.6157708993820419,
                    0.7734375
                  ],
                  [
                    0.6015625,
                    0.7886619333249734
                  ],
                  [
                    0.6011255530616894,
                    0.7890625
                  ],
                  [
                    0.5859375,
                    0.8012717469733129
                  ],
                  [
                    0.5807187768525817,
                    0.8046875
                  ],
                  [
                    0.5703125,
                    0.8109057551388126
                  ],
                  [
                    0.5546875,
                    0.8181653939239463
                  ],
                  [
                    0.5484031078733177,
                    0.8203125
                  ],
                  [
                    0.5390625,
                    0.8233556005805404
                  ],
                  [
                    0.5234375,
                    0.8267227072166574
                  ],
                  [
                    0.5078125,
                    0.828404037372707
                  ],
                  [
                    0.4921875,
                    0.8284526892290048
                  ],
                  [
                    0.4765625,
                    0.8268504419201974
                  ],
                  [
                    0.4609375,
                    0.8235304025123041
                  ],
                  [
                    0.4510195192265111,
                    0.8203125
                  ],
                  [
                    0.4453125,
                    0.8183731668239277
                  ],
                  [
                    0.4296875,
                    0.8111376370421736
                  ],
                  [
                    0.4188846194548023,
                    0.8046875
                  ],
                  [
                    0.4140625,
                    0.8015315671579116
                  ],
                  [
                    0.3985550920251146,
                    0.7890625
                  ],
                  [
                    0.3984375,
                    0.7889547451140785
                  ],
                  [
                    0.3839431069583463,
                    0.7734375
                  ],
                  [
                    0.3828125,
                    0.7719924196154523
                  ],
                  [
                    0.37289999781008,
                    0.7578125
                  ],
                  [
                    0.3671875,
                    0.7475044329050851
                  ],
                  [
                    0.36445970222480745,
                    0.7421875
                  ],
                  [
                    0.3582713159291359,
                    0.7265625
                  ],
                  [
                    0.35398604351226914,
                    0.7109375
                  ],
                  [
                    0.3515625,
                    0.6959198056693108
                  ],
                  [
                    0.3514666233597001,
                    0.6953125
                  ]
                ],
                [
                  [
                    0.17289785472948066,
                    0.4921875
                  ],
                  [
                    0.17447895368917873,
                    0.4765625
                  ],
                  [
                    0.17778495125868768,
                    0.4609375
                  ],
                  [
                    0.1796875,
                    0.4550237961233112
                  ],
                  [
                    0.18296166211445208,
                    0.4453125
                  ],
                  [
                    0.19020515255625162,
                    0.4296875
                  ],
                  [
                    0.1953125,
                    0.42108210860648787
                  ],
                  [
                    0.19987713987179195,
                    0.4140625
                  ],
                  [
                    0.2109375,
                    0.4002250291467167
                  ],
                  [
                    0.21256380728043353,
                    0.3984375
                  ],
                  [
                    0.2265625,
                    0.3852845888264659
                  ],
                  [
                    0.22969687111797707,
                    0.3828125
                  ],
                  [
                    0.2421875,
                    0.37402733191214704
                  ],
                  [
                    0.2544170296662197,
                    0.3671875
                  ],
                  [
                    0.2578125,
                    0.3654334735669916
                  ],
                  [
                    0.2734375,
                    0.3591516500899334
                  ],
                  [
                    0.2890625,
                    0.35477999631191454
                  ],
                  [
                    0.3046875,
                    0.35218460776252314
                  ],
                  [
                    0.31531850309227416,
                    0.3515625
                  ],
                  [
                    0.3203125,
                    0.35127397576116964
                  ],
                  [
                    0.32650557376409983,
                    0.3515625
                  ],
                  [
                    0.3359375,
                    0.35200583218923576
                  ],
                  [
                    0.3515625,
                    0.35443240303464063
                  ],
                  [
                    0.3671875,
                    0.3586343461252342
                  ],
                  [
                    0.3828125,
                    0.36474005918530117
                  ],
                  [
                    0.38763482341559874,
                    0.3671875
                  ],
                  [
                    0.3984375,
                    0.373098200602528
                  ],
                  [
                    0.41246964510979434,
                    0.3828125
                  ],
                  [
                    0.4140625,
                    0.3840435791158178
                  ],
                  [
                    0.4296138403503289,
                    0.3984375
                  ],
                  [
                    0.4296875,
                    0.3985169244099501
                  ],
                  [
                    0.44230011878536557,
                    0.4140625
                  ],
                  [
                    0.4453125,
                    0.41861001902480904
                  ],
                  [
                    0.45199077058442455,
                    0.4296875
                  ],
                  [
                    0.45930600250881143,
                    0.4453125
                  ],
                  [
                    0.4609375,
                    0.4500343807821266
                  ],
                  [
                    0.46452815198779845,
                    0.4609375
                  ],
                  [
                    0.46791225447084916,
                    0.4765625
                  ],
                  [
                    0.4695726759395182,
                    0.4921875
                  ],
                  [
                    0.46953306539495954,
                    0.5078125
                  ],
                  [
                    0.46780439096482374,
                    0.5234375
                  ],
                  [
                    0.46435813707838625,
                    0.5390625
                  ],
                  [
                    0.4609375,
                    0.5493351193465336
                  ],
                  [
                    0.45906361610774554,
                    0.5546875
                  ],
                  [
                    0.45166564667304315,
                    0.5703125
                  ],
                  [
                    0.4453125,
                    0.5807785210727571
                  ],
                  [
                    0.4418633897545286,
                    0.5859375
                  ],
                  [
                    0.4296875,
                    0.6008475647198793
                  ],
                  [
                    0.42901871642557077,
                    0.6015625
                  ],
                  [
                    0.4140625,
                    0.6153201072388255
                  ],
                  [
                    0.4116278065087905,
                    0.6171875
                  ],
                  [
                    0.3984375,
                    0.6262633930100299
                  ],
                  [
                    0.3863927948488022,
                    0.6328125
                  ],
                  [
                    0.3828125,
                    0.634619286820708
                  ],
                  [
                    0.3671875,
                    0.6407124826853411
                  ],
                  [
                    0.3515625,
                    0.6449178108931115
                  ],
                  [
                    0.3359375,
                    0.6473642202294517
                  ],
                  [
                    0.3203125,
                    0.6481361152339218
                  ],
                  [
                    0.3046875,
                    0.6472621362002091
                  ],
                  [
                    0.2890625,
                    0.6446795158721539
                  ],
                  [
                    0.2734375,
                    0.640314911068432
                  ],
                  [
                    0.2578125,
                    0.63402854132556
                  ],
                  [
                    0.2554521939349083,
                    0.6328125
                  ],
                  [
                    0.2421875,
                    0.6254098248840022
                  ],
                  [
                    0.23048811195247443,
                    0.6171875
                  ],
                  [
                    0.2265625,
                    0.6140926520035798
                  ],
                  [
                    0.21319208545225118,
                    0.6015625
                  ],
                  [
                    0.2109375,
                    0.5990919030193829
                  ],
                  [
                    0.20039587125070388,
                    0.5859375
                  ],
                  [
                    0.1953125,
                    0.5781539551173633
                  ],
                  [
                    0.1906422151934012,
                    0.5703125
                  ],
                  [
                    0.1833337524864469,
                    0.5546875
                  ],
                  [
                    0.1796875,
                    0.544016737878171
                  ],
                  [
                    0.17807696570633536,
                    0.5390625
                  ],
                  [
                    0.17467998212471586,
                    0.5234375
                  ],
                  [
                    0.17297023926932475,
                    0.5078125
                  ]
                ],
                [
                  [
                    0.35383815392411677,
                    0.3046875
                  ],
                  [
                    0.3564869621442571,
                    0.2890625
                  ],
                  [
                    0.3609363433216737,
                    0.2734375
                  ],
                  [
                    0.3671875,
                    0.2581004111474134
                  ],
                  [
                    0.36731316722946666,
                    0.2578125
                  ],
                  [
                    0.37608929729914703,
                    0.2421875
                  ],
                  [
                    0.3828125,
                    0.23265241826029592
                  ],
                  [
                    0.38763565331749084,
                    0.2265625
                  ],
                  [
                    0.3984375,
                    0.21508025104599598
                  ],
                  [
                    0.40299585856397113,
                    0.2109375
                  ],
                  [
                    0.4140625,
                    0.20208840464030456
                  ],
                  [
                    0.4244471680530167,
                    0.1953125
                  ],
                  [
                    0.4296875,
                    0.1921955933929833
                  ],
                  [
                    0.4453125,
                    0.18482474316818528
                  ],
                  [
                    0.460302470234631,
                    0.1796875
                  ],
                  [
                    0.4609375,
                    0.1794809607224336
                  ],
                  [
                    0.4765625,
                    0.17604872613171624
                  ],
                  [
                    0.4921875,
                    0.17431024805033277
                  ],
                  [
                    0.5078125,
                    0.17421714220270462
                  ],
                  [
                    0.5234375,
                    0.17578272747474408
                  ],
                  [
                    0.5390625,
                    0.1790773694864215
                  ],
                  [
                    0.5409734644286001,
                    0.1796875
                  ],
                  [
                    0.5546875,
                    0.18428464362154298
                  ],
                  [
                    0.5703125,
                    0.19154062576782852
                  ],
                  [
                    0.5767000408913928,
                    0.1953125
                  ],
                  [
                    0.5859375,
                    0.20128861460280983
                  ],
                  [
                    0.5980659156814816,
                    0.2109375
                  ],
                  [
                    0.6015625,
                    0.21409956870961616
                  ],
                  [
                    0.6133285569453983,
                    0.2265625
                  ],
                  [
                    0.6171875,
                    0.23141991126889644
                  ],
                  [
                    0.6247994321168426,
                    0.2421875
                  ],
                  [
                    0.6328125,
                    0.2563943237737212
                  ],
                  [
                    0.6335495493425043,
                    0.2578125
                  ],
                  [
                    0.6399240499485442,
                    0.2734375
                  ],
                  [
                    0.6443828193065195,
                    0.2890625
                  ],
                  [
                    0.6470554176167012,
                    0.3046875
                  ],
                  [
                    0.6480319481040218,
                    0.3203125
                  ],
                  [
                    0.6473500001372949,
                    0.3359375
                  ],
                  [
                    0.6449664868345015,
                    0.3515625
                  ],
                  [
                    0.6408029152050942,
                    0.3671875
                  ],
                  [
                    0.634735918813184,
                    0.3828125
                  ],
                  [
                    0.6328125,
                    0.38662849911979846
                  ],
                  [
                    0.6263959255546694,
                    0.3984375
                  ],
                  [
                    0.6171875,
                    0.411816822200515
                  ],
                  [
                    0.6154627656101699,
                    0.4140625
                  ],
                  [
                    0.6015625,
                    0.4291550799453047
                  ],
                  [
                    0.6009919475095262,
                    0.4296875
                  ],
                  [
                    0.5859375,
                    0.4419583775572021
                  ],
                  [
                    0.5809059547039283,
                    0.4453125
                  ],
                  [
                    0.5703125,
                    0.4517283118324906
                  ],
                  [
                    0.5546875,
                    0.4591002370848692
                  ],
                  [
                    0.5494139877223927,
                    0.4609375
                  ],
                  [
                    0.5390625,
                    0.4643675792610583
                  ],
                  [
                    0.5234375,
                    0.4677809720237797
                  ],
                  [
                    0.5078125,
                    0.4694546664841403
                  ],
                  [
                    0.4921875,
                    0.4693924456234753
                  ],
                  [
                    0.4765625,
                    0.4676116707293708
                  ],
                  [
                    0.4609375,
                    0.4641007014176634
                  ],
                  [
                    0.45155248257782327,
                    0.4609375
                  ],
                  [
                    0.4453125,
                    0.45871798453367324
                  ],
                  [
                    0.4296875,
                    0.4512136859390838
                  ],
                  [
                    0.42005043952546695,
                    0.4453125
                  ],
                  [
                    0.4140625,
                    0.44126021496896783
                  ],
                  [
                    0.4000121135682522,
                    0.4296875
                  ],
                  [
                    0.3984375,
                    0.42819758345607517
                  ],
                  [
                    0.3855479889808607,
                    0.4140625
                  ],
                  [
                    0.3828125,
                    0.4104585457039788
                  ],
                  [
                    0.37461537561373526,
                    0.3984375
                  ],
                  [
                    0.3671875,
                    0.3846441713510979
                  ],
                  [
                    0.36627186951708596,
                    0.3828125
                  ],
                  [
                    0.3602211597235811,
                    0.3671875
                  ],
                  [
                    0.3560509748221956,
                    0.3515625
                  ],
                  [
                    0.35363939539906136,
                    0.3359375
                  ],
                  [
                    0.3529094232019898,
                    0.3203125
                  ]
                ],
                [
                  [
                    0.5307590983815966,
                    0.4921875
                  ],
                  [
                    0.5325963174352542,
                    0.4765625
                  ],
                  [
                    0.5361783030347753,
                    0.4609375
                  ],
                  [
                    0.5390625,
                    0.45249192865614635
                  ],
                  [
                    0.5416603945683549,
                    0.4453125
                  ],
                  [
                    0.549280306845027,
                    0.4296875
                  ],
                  [
                    0.5546875,
                    0.42093914511075375
                  ],
                  [
                    0.5594007652271372,
                    0.4140625
                  ],
                  [
                    0.5703125,
                    0.400933348087459
                  ],
                  [
                    0.5727018015818068,
                    0.3984375
                  ],
                  [
                    0.5859375,
                    0.3864757612402997
                  ],
                  [
                    0.5908149076928311,
                    0.3828125
                  ],
                  [
                    0.6015625,
                    0.37555031182161736
                  ],
                  [
                    0.6171875,
                    0.36721652844484715
                  ],
                  [
                    0.6172584991019424,
                    0.3671875
                  ],
                  [
                    0.6328125,
                    0.3612079677880996
                  ],
                  [
                    0.6484375,
                    0.3570741424412364
                  ],
                  [
                    0.6640625,
                    0.35469963052828735
                  ],
                  [
                    0.6796875,
                    0.3540140026103371
                  ],
                  [
                    0.6953125,
                    0.35500371345172593
                  ],
                  [
                    0.7109375,
                    0.3577164747803283
                  ],
                  [
                    0.7265625,
                    0.3622370502575795
                  ],
                  [
                    0.7386557826287957,
                    0.3671875
                  ],
                  [
                    0.7421875,
                    0.3687395797149323
                  ],
                  [
                    0.7578125,
                    0.3776295486321114
                  ],
                  [
                    0.7651495860038751,
                    0.3828125
                  ],
                  [
                    0.7734375,
                    0.3893929667675595
                  ],
                  [
                    0.7830345185949799,
                    0.3984375
                  ],
                  [
                    0.7890625,
                    0.4050789623818438
                  ],
                  [
                    0.7962389631236881,
                    0.4140625
                  ],
                  [
                    0.8046875,
                    0.4270055450879077
                  ],
                  [
                    0.8062807609757436,
                    0.4296875
                  ],
                  [
                    0.813707607341109,
                    0.4453125
                  ],
                  [
                    0.8191139907871496,
                    0.4609375
                  ],
                  [
                    0.8203125,
                    0.46614876072932626
                  ],
                  [
                    0.8226050104506115,
                    0.4765625
                  ],
                  [
                    0.8243692700521943,
                    0.4921875
                  ],
                  [
                    0.824482734710606,
                    0.5078125
                  ],
                  [
                    0.822934293366665,
                    0.5234375
                  ],
                  [
                    0.8203125,
                    0.5359675755837066
                  ],
                  [
                    0.8196393468867738,
                    0.5390625
                  ],
                  [
                    0.8144108655451113,
                    0.5546875
                  ],
                  [
                    0.8071482795527892,
                    0.5703125
                  ],
                  [
                    0.8046875,
                    0.5745027008640402
                  ],
                  [
                    0.7973233093692756,
                    0.5859375
                  ],
                  [
                    0.7890625,
                    0.5963690293262427
                  ],
                  [
                    0.7843891644769272,
                    0.6015625
                  ],
                  [
                    0.7734375,
                    0.6119439787721747
                  ],
                  [
                    0.7668747188155719,
                    0.6171875
                  ],
                  [
                    0.7578125,
                    0.623620769592551
                  ],
                  [
                    0.7421875,
                    0.632508666397561
                  ],
                  [
                    0.7415013497871186,
                    0.6328125
                  ],
                  [
                    0.7265625,
                    0.6389747969994672
                  ],
                  [
                    0.7109375,
                    0.6435126099759113
                  ],
                  [
                    0.6953125,
                    0.6462578109520667
                  ],
                  [
                    0.6796875,
                    0.6472976279654775
                  ],
                  [
                    0.6640625,
                    0.6466686329933135
                  ],
                  [
                    0.6484375,
                    0.6443310203997621
                  ],
                  [
                    0.6328125,
                    0.6402073206001012
                  ],
                  [
                    0.6171875,
                    0.6341798923356281
                  ],
                  [
                    0.6144552810699071,
                    0.6328125
                  ],
                  [
                    0.6015625,
                    0.6258560691222812
                  ],
                  [
                    0.5888924109565319,
                    0.6171875
                  ],
                  [
                    0.5859375,
                    0.6149330120865475
                  ],
                  [
                    0.5713411029708494,
                    0.6015625
                  ],
                  [
                    0.5703125,
                    0.6004674687334829
                  ],
                  [
                    0.5584111742498975,
                    0.5859375
                  ],
                  [
                    0.5546875,
                    0.5803894475864501
                  ],
                  [
                    0.5485539245029734,
                    0.5703125
                  ],
                  [
                    0.5411211007257062,
                    0.5546875
                  ],
                  [
                    0.5390625,
                    0.5488314037014681
                  ],
                  [
                    0.5358039840941039,
                    0.5390625
                  ],
                  [
                    0.5323590445089112,
                    0.5234375
                  ],
                  [
                    0.530672594340976,
                    0.5078125
                  ]
                ]
              ],
              "maximum_courant": 0.35,
              "maximum_interface_error": 0.005661841301718179,
              "maximum_reinitialization_area_jump": 0.0,
              "maximum_relative_area_error": 0.044056801252692734,
              "mode": "advection-only",
              "n": 64,
              "observed_order": 1.9912740791944155,
              "pseudo_steps": 0,
              "redistance_calls": 0,
              "redistance_log": [],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.070554024078708,
                  "band_distance_gradient_rms": 0.0017211580684210444,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 78,
                  "interface_max_radial_error": 0.00017372472974241937,
                  "interface_rms_radial_error": 6.473670971569131e-05,
                  "relative_area_bias": -0.0018647389199123454,
                  "time": 0.0
                },
                {
                  "area": 0.06984382916523649,
                  "band_distance_gradient_rms": 0.011219850537269227,
                  "band_phi_rms_error": 0.0008762864315792825,
                  "crossing_count": 78,
                  "interface_max_radial_error": 0.001573390161851318,
                  "interface_rms_radial_error": 0.0008997667132271121,
                  "relative_area_bias": -0.011911941678820148,
                  "time": 0.25
                },
                {
                  "area": 0.06910637763903668,
                  "band_distance_gradient_rms": 0.02157483751242333,
                  "band_phi_rms_error": 0.0017645803499346127,
                  "crossing_count": 76,
                  "interface_max_radial_error": 0.0029453473375099237,
                  "interface_rms_radial_error": 0.0017959745564860813,
                  "relative_area_bias": -0.022344746628630063,
                  "time": 0.5
                },
                {
                  "area": 0.06834621163788215,
                  "band_distance_gradient_rms": 0.032029458342610104,
                  "band_phi_rms_error": 0.0026539401170221576,
                  "crossing_count": 74,
                  "interface_max_radial_error": 0.00420835733328509,
                  "interface_rms_radial_error": 0.0027218837151674973,
                  "relative_area_bias": -0.03309889566455393,
                  "time": 0.75
                },
                {
                  "area": 0.06757164293475754,
                  "band_distance_gradient_rms": 0.04188394283272583,
                  "band_phi_rms_error": 0.003535527961300363,
                  "crossing_count": 74,
                  "interface_max_radial_error": 0.005661841301718179,
                  "interface_rms_radial_error": 0.003660279908697174,
                  "relative_area_bias": -0.044056801252692734,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 1140,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.5300509030376759,
                    0.49609375
                  ],
                  [
                    0.5304587662929479,
                    0.48828125
                  ],
                  [
                    0.5312778714993706,
                    0.48046875
                  ],
                  [
                    0.5325148394491381,
                    0.47265625
                  ],
                  [
                    0.5341792724989858,
                    0.46484375
                  ],
                  [
                    0.53515625,
                    0.4611911969991665
                  ],
                  [
                    0.5362883340592055,
                    0.45703125
                  ],
                  [
                    0.5388634887111767,
                    0.44921875
                  ],
                  [
                    0.5419212992406178,
                    0.44140625
                  ],
                  [
                    0.54296875,
                    0.4390749842171776
                  ],
                  [
                    0.5455100769866921,
                    0.43359375
                  ],
                  [
                    0.5496551082602302,
                    0.42578125
                  ],
                  [
                    0.55078125,
                    0.4238798165087803
                  ],
                  [
                    0.554436017980711,
                    0.41796875
                  ],
                  [
                    0.55859375,
                    0.41194696494867566
                  ],
                  [
                    0.5598959980618814,
                    0.41015625
                  ],
                  [
                    0.5661472128155888,
                    0.40234375
                  ],
                  [
                    0.56640625,
                    0.40204484956975467
                  ],
                  [
                    0.5733536013436307,
                    0.39453125
                  ],
                  [
                    0.57421875,
                    0.39366367438751887
                  ],
                  [
                    0.5816845538055454,
                    0.38671875
                  ],
                  [
                    0.58203125,
                    0.3864165940125818
                  ],
                  [
                    0.58984375,
                    0.38012985498006485
                  ],
                  [
                    0.591515587812092,
                    0.37890625
                  ],
                  [
                    0.59765625,
                    0.37464081209414374
                  ],
                  [
                    0.6033554475915118,
                    0.37109375
                  ],
                  [
                    0.60546875,
                    0.36983427820120135
                  ],
                  [
                    0.61328125,
                    0.36566460052559735
                  ],
                  [
                    0.6183837338618546,
                    0.36328125
                  ],
                  [
                    0.62109375,
                    0.3620549117791711
                  ],
                  [
                    0.62890625,
                    0.3589763610020208
                  ],
                  [
                    0.63671875,
                    0.3563817979974162
                  ],
                  [
                    0.640039624954555,
                    0.35546875
                  ],
                  [
                    0.64453125,
                    0.35425524029810196
                  ],
                  [
                    0.65234375,
                    0.35257322535364555
                  ],
                  [
                    0.66015625,
                    0.35131927314844913
                  ],
                  [
                    0.66796875,
                    0.35048358963296317
                  ],
                  [
                    0.67578125,
                    0.3500593729194504
                  ],
                  [
                    0.68359375,
                    0.35004308162207387
                  ],
                  [
                    0.69140625,
                    0.35043457851897825
                  ],
                  [
                    0.69921875,
                    0.3512371361736305
                  ],
                  [
                    0.70703125,
                    0.3524573039854573
                  ],
                  [
                    0.71484375,
                    0.35410464906084593
                  ],
                  [
                    0.7199734682825375,
                    0.35546875
                  ],
                  [
                    0.72265625,
                    0.3561945387823839
                  ],
                  [
                    0.73046875,
                    0.3587512564911068
                  ],
                  [
                    0.73828125,
                    0.3617903275760697
                  ],
                  [
                    0.7416085761160602,
                    0.36328125
                  ],
                  [
                    0.74609375,
                    0.36535508698673913
                  ],
                  [
                    0.75390625,
                    0.36947988774182816
                  ],
                  [
                    0.7566355559661804,
                    0.37109375
                  ],
                  [
                    0.76171875,
                    0.37423175392008484
                  ],
                  [
                    0.7684964801100058,
                    0.37890625
                  ],
                  [
                    0.76953125,
                    0.37965799527651173
                  ],
                  [
                    0.77734375,
                    0.38588680048512564
                  ],
                  [
                    0.7783041156646613,
                    0.38671875
                  ],
                  [
                    0.78515625,
                    0.39305298617679085
                  ],
                  [
                    0.7866386723773244,
                    0.39453125
                  ],
                  [
                    0.79296875,
                    0.4013375798285563
                  ],
                  [
                    0.7938453173575318,
                    0.40234375
                  ],
                  [
                    0.800109609793604,
                    0.41015625
                  ],
                  [
                    0.80078125,
                    0.4110748381364321
                  ],
                  [
                    0.8055647045429205,
                    0.41796875
                  ],
                  [
                    0.80859375,
                    0.4228431144773486
                  ],
                  [
                    0.810342026467768,
                    0.42578125
                  ],
                  [
                    0.8144914181950959,
                    0.43359375
                  ],
                  [
                    0.81640625,
                    0.43770427977271487
                  ],
                  [
                    0.8180769637428731,
                    0.44140625
                  ],
                  [
                    0.8211367249616306,
                    0.44921875
                  ],
                  [
                    0.8237128016579838,
                    0.45703125
                  ],
                  [
                    0.82421875,
                    0.4588822273436191
                  ],
                  [
                    0.8258201198276843,
                    0.46484375
                  ],
                  [
                    0.8274850150978003,
                    0.47265625
                  ],
                  [
                    0.828722141720131,
                    0.48046875
                  ],
                  [
                    0.8295412598818822,
                    0.48828125
                  ],
                  [
                    0.8299491010752237,
                    0.49609375
                  ],
                  [
                    0.8299491010752237,
                    0.50390625
                  ],
                  [
                    0.8295412598818822,
                    0.51171875
                  ],
                  [
                    0.828722141720131,
                    0.51953125
                  ],
                  [
                    0.8274850150978003,
                    0.52734375
                  ],
                  [
                    0.8258201198276843,
                    0.53515625
                  ],
                  [
                    0.82421875,
                    0.541117772656381
                  ],
                  [
                    0.8237128016579838,
                    0.54296875
                  ],
                  [
                    0.8211367249616306,
                    0.55078125
                  ],
                  [
                    0.8180769637428731,
                    0.55859375
                  ],
                  [
                    0.81640625,
                    0.5622957202272851
                  ],
                  [
                    0.8144914181950959,
                    0.56640625
                  ],
                  [
                    0.810342026467768,
                    0.57421875
                  ],
                  [
                    0.80859375,
                    0.5771568855226514
                  ],
                  [
                    0.8055647045429205,
                    0.58203125
                  ],
                  [
                    0.80078125,
                    0.5889251618635679
                  ],
                  [
                    0.800109609793604,
                    0.58984375
                  ],
                  [
                    0.7938453173575318,
                    0.59765625
                  ],
                  [
                    0.79296875,
                    0.5986624201714437
                  ],
                  [
                    0.7866386723773244,
                    0.60546875
                  ],
                  [
                    0.78515625,
                    0.6069470138232091
                  ],
                  [
                    0.7783041156646613,
                    0.61328125
                  ],
                  [
                    0.77734375,
                    0.6141131995148744
                  ],
                  [
                    0.76953125,
                    0.6203420047234882
                  ],
                  [
                    0.7684964801100058,
                    0.62109375
                  ],
                  [
                    0.76171875,
                    0.6257682460799151
                  ],
                  [
                    0.7566355559661804,
                    0.62890625
                  ],
                  [
                    0.75390625,
                    0.6305201122581718
                  ],
                  [
                    0.74609375,
                    0.6346449130132609
                  ],
                  [
                    0.7416085761160602,
                    0.63671875
                  ],
                  [
                    0.73828125,
                    0.6382096724239302
                  ],
                  [
                    0.73046875,
                    0.6412487435088932
                  ],
                  [
                    0.72265625,
                    0.6438054612176161
                  ],
                  [
                    0.7199734682825375,
                    0.64453125
                  ],
                  [
                    0.71484375,
                    0.6458953509391541
                  ],
                  [
                    0.70703125,
                    0.6475426960145427
                  ],
                  [
                    0.69921875,
                    0.6487628638263695
                  ],
                  [
                    0.69140625,
                    0.6495654214810217
                  ],
                  [
                    0.68359375,
                    0.6499569183779261
                  ],
                  [
                    0.67578125,
                    0.6499406270805497
                  ],
                  [
                    0.66796875,
                    0.6495164103670368
                  ],
                  [
                    0.66015625,
                    0.6486807268515509
                  ],
                  [
                    0.65234375,
                    0.6474267746463545
                  ],
                  [
                    0.64453125,
                    0.645744759701898
                  ],
                  [
                    0.640039624954555,
                    0.64453125
                  ],
                  [
                    0.63671875,
                    0.6436182020025838
                  ],
                  [
                    0.62890625,
                    0.6410236389979792
                  ],
                  [
                    0.62109375,
                    0.6379450882208288
                  ],
                  [
                    0.6183837338618546,
                    0.63671875
                  ],
                  [
                    0.61328125,
                    0.6343353994744027
                  ],
                  [
                    0.60546875,
                    0.6301657217987987
                  ],
                  [
                    0.6033554475915118,
                    0.62890625
                  ],
                  [
                    0.59765625,
                    0.6253591879058562
                  ],
                  [
                    0.591515587812092,
                    0.62109375
                  ],
                  [
                    0.58984375,
                    0.6198701450199352
                  ],
                  [
                    0.58203125,
                    0.6135834059874182
                  ],
                  [
                    0.5816845538055454,
                    0.61328125
                  ],
                  [
                    0.57421875,
                    0.6063363256124812
                  ],
                  [
                    0.5733536013436307,
                    0.60546875
                  ],
                  [
                    0.56640625,
                    0.5979551504302454
                  ],
                  [
                    0.5661472128155888,
                    0.59765625
                  ],
                  [
                    0.5598959980618814,
                    0.58984375
                  ],
                  [
                    0.55859375,
                    0.5880530350513243
                  ],
                  [
                    0.554436017980711,
                    0.58203125
                  ],
                  [
                    0.55078125,
                    0.5761201834912197
                  ],
                  [
                    0.5496551082602302,
                    0.57421875
                  ],
                  [
                    0.5455100769866921,
                    0.56640625
                  ],
                  [
                    0.54296875,
                    0.5609250157828224
                  ],
                  [
                    0.5419212992406178,
                    0.55859375
                  ],
                  [
                    0.5388634887111767,
                    0.55078125
                  ],
                  [
                    0.5362883340592055,
                    0.54296875
                  ],
                  [
                    0.53515625,
                    0.5388088030008336
                  ],
                  [
                    0.5341792724989858,
                    0.53515625
                  ],
                  [
                    0.5325148394491381,
                    0.52734375
                  ],
                  [
                    0.5312778714993706,
                    0.51953125
                  ],
                  [
                    0.5304587662929479,
                    0.51171875
                  ],
                  [
                    0.5300509030376759,
                    0.50390625
                  ]
                ],
                [
                  [
                    0.35020051708984745,
                    0.67578125
                  ],
                  [
                    0.3506182222930247,
                    0.66796875
                  ],
                  [
                    0.35144829967794855,
                    0.66015625
                  ],
                  [
                    0.3526973077362294,
                    0.65234375
                  ],
                  [
                    0.35437483251834373,
                    0.64453125
                  ],
                  [
                    0.35546875,
                    0.640471498566451
                  ],
                  [
                    0.35649784841781823,
                    0.63671875
                  ],
                  [
                    0.3590888389950942,
                    0.62890625
                  ],
                  [
                    0.36216386567782916,
                    0.62109375
                  ],
                  [
                    0.36328125,
                    0.6186206492827447
                  ],
                  [
                    0.3657713978642858,
                    0.61328125
                  ],
                  [
                    0.3699378184676934,
                    0.60546875
                  ],
                  [
                    0.37109375,
                    0.6035267653396519
                  ],
                  [
                    0.37474282768528877,
                    0.59765625
                  ],
                  [
                    0.37890625,
                    0.5916555644971283
                  ],
                  [
                    0.38023071863457053,
                    0.58984375
                  ],
                  [
                    0.38651376785602115,
                    0.58203125
                  ],
                  [
                    0.38671875,
                    0.5817958197164416
                  ],
                  [
                    0.3937596658797619,
                    0.57421875
                  ],
                  [
                    0.39453125,
                    0.5734485797363208
                  ],
                  [
                    0.4021393708684896,
                    0.56640625
                  ],
                  [
                    0.40234375,
                    0.5662289575135153
                  ],
                  [
                    0.41015625,
                    0.5599686591270653
                  ],
                  [
                    0.4120446289385392,
                    0.55859375
                  ],
                  [
                    0.41796875,
                    0.5544990978278698
                  ],
                  [
                    0.42397438512834473,
                    0.55078125
                  ],
                  [
                    0.42578125,
                    0.5497099500018486
                  ],
                  [
                    0.43359375,
                    0.5455585977913943
                  ],
                  [
                    0.4391718312952803,
                    0.54296875
                  ],
                  [
                    0.44140625,
                    0.5419635443514977
                  ],
                  [
                    0.44921875,
                    0.538900740407113
                  ],
                  [
                    0.45703125,
                    0.5363210957437887
                  ],
                  [
                    0.46130502428266557,
                    0.53515625
                  ],
                  [
                    0.46484375,
                    0.5342084137141143
                  ],
                  [
                    0.47265625,
                    0.5325417251509308
                  ],
                  [
                    0.48046875,
                    0.5313037814331947
                  ],
                  [
                    0.48828125,
                    0.530485346856221
                  ],
                  [
                    0.49609375,
                    0.5300798010720335
                  ],
                  [
                    0.50390625,
                    0.5300826673093625
                  ],
                  [
                    0.51171875,
                    0.5304928504374926
                  ],
                  [
                    0.51953125,
                    0.5313157634635739
                  ],
                  [
                    0.52734375,
                    0.5325582561268327
                  ],
                  [
                    0.53515625,
                    0.5342294438639421
                  ],
                  [
                    0.5386094275499838,
                    0.53515625
                  ],
                  [
                    0.54296875,
                    0.5363469697978724
                  ],
                  [
                    0.55078125,
                    0.5389316309876186
                  ],
                  [
                    0.55859375,
                    0.5419996048746331
                  ],
                  [
                    0.5607453177424793,
                    0.54296875
                  ],
                  [
                    0.56640625,
                    0.5456007627800973
                  ],
                  [
                    0.57421875,
                    0.5497581059529646
                  ],
                  [
                    0.575942685302063,
                    0.55078125
                  ],
                  [
                    0.58203125,
                    0.5545546478559373
                  ],
                  [
                    0.5878697008806337,
                    0.55859375
                  ],
                  [
                    0.58984375,
                    0.560032546531824
                  ],
                  [
                    0.59765625,
                    0.566300483181571
                  ],
                  [
                    0.5977780855107018,
                    0.56640625
                  ],
                  [
                    0.60546875,
                    0.5735309573167854
                  ],
                  [
                    0.6061573204670561,
                    0.57421875
                  ],
                  [
                    0.61328125,
                    0.5818912319293279
                  ],
                  [
                    0.6134030768276635,
                    0.58203125
                  ],
                  [
                    0.6196842064685554,
                    0.58984375
                  ],
                  [
                    0.62109375,
                    0.5917734538095067
                  ],
                  [
                    0.6251725127308545,
                    0.59765625
                  ],
                  [
                    0.62890625,
                    0.6036673373484563
                  ],
                  [
                    0.6299777885219678,
                    0.60546875
                  ],
                  [
                    0.6341432343382487,
                    0.61328125
                  ],
                  [
                    0.63671875,
                    0.6188077004713217
                  ],
                  [
                    0.6377508838757698,
                    0.62109375
                  ],
                  [
                    0.6408251732633031,
                    0.62890625
                  ],
                  [
                    0.6434157167860944,
                    0.63671875
                  ],
                  [
                    0.64453125,
                    0.6407896105685728
                  ],
                  [
                    0.6455386739485064,
                    0.64453125
                  ],
                  [
                    0.6472158568082872,
                    0.65234375
                  ],
                  [
                    0.648464860155687,
                    0.66015625
                  ],
                  [
                    0.6492954388995462,
                    0.66796875
                  ],
                  [
                    0.6497144200291272,
                    0.67578125
                  ],
                  [
                    0.6497254501025277,
                    0.68359375
                  ],
                  [
                    0.6493282364468006,
                    0.69140625
                  ],
                  [
                    0.6485178405772758,
                    0.69921875
                  ],
                  [
                    0.647289609702388,
                    0.70703125
                  ],
                  [
                    0.6456325348544693,
                    0.71484375
                  ],
                  [
                    0.64453125,
                    0.7189736433205698
                  ],
                  [
                    0.6435318006248286,
                    0.72265625
                  ],
                  [
                    0.640962831466949,
                    0.73046875
                  ],
                  [
                    0.6379121868144227,
                    0.73828125
                  ],
                  [
                    0.63671875,
                    0.7409393337709722
                  ],
                  [
                    0.6343298646240118,
                    0.74609375
                  ],
                  [
                    0.630190623134256,
                    0.75390625
                  ],
                  [
                    0.62890625,
                    0.7560748358084123
                  ],
                  [
                    0.6254154685556627,
                    0.76171875
                  ],
                  [
                    0.62109375,
                    0.7679770821298115
                  ],
                  [
                    0.6199629412280305,
                    0.76953125
                  ],
                  [
                    0.6137123859451689,
                    0.77734375
                  ],
                  [
                    0.61328125,
                    0.7778409055967538
                  ],
                  [
                    0.6065104823311833,
                    0.78515625
                  ],
                  [
                    0.60546875,
                    0.7861996785518343
                  ],
                  [
                    0.5981810303443799,
                    0.79296875
                  ],
                  [
                    0.59765625,
                    0.7934255005886004
                  ],
                  [
                    0.58984375,
                    0.7996969168523026
                  ],
                  [
                    0.5883591944527292,
                    0.80078125
                  ],
                  [
                    0.58203125,
                    0.8051671803271206
                  ],
                  [
                    0.5765116284225983,
                    0.80859375
                  ],
                  [
                    0.57421875,
                    0.8099569037780663
                  ],
                  [
                    0.56640625,
                    0.8141121547080872
                  ],
                  [
                    0.5614783547389687,
                    0.81640625
                  ],
                  [
                    0.55859375,
                    0.8177068893163755
                  ],
                  [
                    0.55078125,
                    0.8207710584903875
                  ],
                  [
                    0.54296875,
                    0.8233519120240026
                  ],
                  [
                    0.539796814328231,
                    0.82421875
                  ],
                  [
                    0.53515625,
                    0.8254647887900056
                  ],
                  [
                    0.52734375,
                    0.8271334649972597
                  ],
                  [
                    0.51953125,
                    0.8283744823728134
                  ],
                  [
                    0.51171875,
                    0.8291976853529465
                  ],
                  [
                    0.50390625,
                    0.8296100005079837
                  ],
                  [
                    0.49609375,
                    0.8296150049941822
                  ],
                  [
                    0.48828125,
                    0.8292114028424029
                  ],
                  [
                    0.48046875,
                    0.8283948123517751
                  ],
                  [
                    0.47265625,
                    0.8271591958012482
                  ],
                  [
                    0.46484375,
                    0.8254953040067273
                  ],
                  [
                    0.46008039984365046,
                    0.82421875
                  ],
                  [
                    0.45703125,
                    0.8233870988888792
                  ],
                  [
                    0.44921875,
                    0.8208106771010205
                  ],
                  [
                    0.44140625,
                    0.81775083743395
                  ],
                  [
                    0.43842139557535525,
                    0.81640625
                  ],
                  [
                    0.43359375,
                    0.8141614966299473
                  ],
                  [
                    0.42578125,
                    0.8100116211044215
                  ],
                  [
                    0.4233943094222209,
                    0.80859375
                  ],
                  [
                    0.41796875,
                    0.8052282662201671
                  ],
                  [
                    0.4115485567245725,
                    0.80078125
                  ],
                  [
                    0.41015625,
                    0.7997651776093321
                  ],
                  [
                    0.40234375,
                    0.7935007923020869
                  ],
                  [
                    0.40173205527251554,
                    0.79296875
                  ],
                  [
                    0.39453125,
                    0.7862841732658061
                  ],
                  [
                    0.39340463352310656,
                    0.78515625
                  ],
                  [
                    0.38671875,
                    0.7779376457904562
                  ],
                  [
                    0.38620339931045883,
                    0.77734375
                  ],
                  [
                    0.37995263451435163,
                    0.76953125
                  ],
                  [
                    0.37890625,
                    0.7680941388036303
                  ],
                  [
                    0.3745007694362665,
                    0.76171875
                  ],
                  [
                    0.37109375,
                    0.7562125152773824
                  ],
                  [
                    0.36972732517116846,
                    0.75390625
                  ],
                  [
                    0.3655871636856229,
                    0.74609375
                  ],
                  [
                    0.36328125,
                    0.7411202359982137
                  ],
                  [
                    0.3620061125521757,
                    0.73828125
                  ],
                  [
                    0.3589545884065173,
                    0.73046875
                  ],
                  [
                    0.3563861596339274,
                    0.72265625
                  ],
                  [
                    0.35546875,
                    0.7192783835554883
                  ],
                  [
                    0.3542852955048773,
                    0.71484375
                  ],
                  [
                    0.3526288801154303,
                    0.70703125
                  ],
                  [
                    0.35140041657265564,
                    0.69921875
                  ],
                  [
                    0.35059019563491606,
                    0.69140625
                  ],
                  [
                    0.35019142259672736,
                    0.68359375
                  ]
                ],
                [
                  [
                    0.17071970282507262,
                    0.49609375
                  ],
                  [
                    0.17112025015217724,
                    0.48828125
                  ],
                  [
                    0.1719343553572435,
                    0.48046875
                  ],
                  [
                    0.17316810567109123,
                    0.47265625
                  ],
                  [
                    0.17483054704631318,
                    0.46484375
                  ],
                  [
                    0.17578125,
                    0.46128762151916486
                  ],
                  [
                    0.17693956091961588,
                    0.45703125
                  ],
                  [
                    0.17951613793044155,
                    0.44921875
                  ],
                  [
                    0.18257592503972764,
                    0.44140625
                  ],
                  [
                    0.18359375,
                    0.4391426417186684
                  ],
                  [
                    0.18616922067510502,
                    0.43359375
                  ],
                  [
                    0.19031957229917884,
                    0.42578125
                  ],
                  [
                    0.19140625,
                    0.42394879589742074
                  ],
                  [
                    0.19510918507457387,
                    0.41796875
                  ],
                  [
                    0.19921875,
                    0.4120256148164629
                  ],
                  [
                    0.2005804432630884,
                    0.41015625
                  ],
                  [
                    0.20684502227538953,
                    0.40234375
                  ],
                  [
                    0.20703125,
                    0.40212930106657796
                  ],
                  [
                    0.2140718722477083,
                    0.39453125
                  ],
                  [
                    0.21484375,
                    0.3937590192763501
                  ],
                  [
                    0.222430713432311,
                    0.38671875
                  ],
                  [
                    0.22265625,
                    0.3865227188428989
                  ],
                  [
                    0.23046875,
                    0.3802502437433365
                  ],
                  [
                    0.23231053469580362,
                    0.37890625
                  ],
                  [
                    0.23828125,
                    0.3747725806735448
                  ],
                  [
                    0.24421317831284975,
                    0.37109375
                  ],
                  [
                    0.24609375,
                    0.3699773481361761
                  ],
                  [
                    0.25390625,
                    0.36582184081082914
                  ],
                  [
                    0.259371198476271,
                    0.36328125
                  ],
                  [
                    0.26171875,
                    0.3622243699394405
                  ],
                  [
                    0.26953125,
                    0.3591605295047759
                  ],
                  [
                    0.27734375,
                    0.3565804993959868
                  ],
                  [
                    0.28142137712725923,
                    0.35546875
                  ],
                  [
                    0.28515625,
                    0.3544685405840577
                  ],
                  [
                    0.29296875,
                    0.3528028907143837
                  ],
                  [
                    0.30078125,
                    0.3515657980369367
                  ],
                  [
                    0.30859375,
                    0.3507475545894891
                  ],
                  [
                    0.31640625,
                    0.35034137166252965
                  ],
                  [
                    0.32421875,
                    0.35034367305095376
                  ],
                  [
                    0.33203125,
                    0.35075511759398764
                  ],
                  [
                    0.33984375,
                    0.35157955405415087
                  ],
                  [
                    0.34765625,
                    0.35282346765453537
                  ],
                  [
                    0.35546875,
                    0.35449632109973717
                  ],
                  [
                    0.3590875364734292,
                    0.35546875
                  ],
                  [
                    0.36328125,
                    0.35661568697647106
                  ],
                  [
                    0.37109375,
                    0.35920295496236976
                  ],
                  [
                    0.37890625,
                    0.3622742956982826
                  ],
                  [
                    0.38113850059759447,
                    0.36328125
                  ],
                  [
                    0.38671875,
                    0.36587959160633093
                  ],
                  [
                    0.39453125,
                    0.3700426747577684
                  ],
                  [
                    0.3962992777622635,
                    0.37109375
                  ],
                  [
                    0.40234375,
                    0.3748461999474443
                  ],
                  [
                    0.40820225664676296,
                    0.37890625
                  ],
                  [
                    0.41015625,
                    0.38033293244217137
                  ],
                  [
                    0.41796875,
                    0.3866121616202251
                  ],
                  [
                    0.4180912978215742,
                    0.38671875
                  ],
                  [
                    0.42578125,
                    0.39385662945946887
                  ],
                  [
                    0.42645530673357457,
                    0.39453125
                  ],
                  [
                    0.43359375,
                    0.40223464591010855
                  ],
                  [
                    0.4336884881052389,
                    0.40234375
                  ],
                  [
                    0.4399580010059335,
                    0.41015625
                  ],
                  [
                    0.44140625,
                    0.41214295148201147
                  ],
                  [
                    0.445437177005755,
                    0.41796875
                  ],
                  [
                    0.44921875,
                    0.4240698341563679
                  ],
                  [
                    0.4502345369471361,
                    0.42578125
                  ],
                  [
                    0.4543920699169913,
                    0.43359375
                  ],
                  [
                    0.45703125,
                    0.43927039138476537
                  ],
                  [
                    0.45799325818142084,
                    0.44140625
                  ],
                  [
                    0.46106081454116676,
                    0.44921875
                  ],
                  [
                    0.463644814069628,
                    0.45703125
                  ],
                  [
                    0.46484375,
                    0.4614232623623189
                  ],
                  [
                    0.4657611719006765,
                    0.46484375
                  ],
                  [
                    0.467430287551162,
                    0.47265625
                  ],
                  [
                    0.4686697398340807,
                    0.48046875
                  ],
                  [
                    0.4694884267386783,
                    0.48828125
                  ],
                  [
                    0.46989272886344696,
                    0.49609375
                  ],
                  [
                    0.4698870524106578,
                    0.50390625
                  ],
                  [
                    0.4694729565573732,
                    0.51171875
                  ],
                  [
                    0.46864541125198894,
                    0.51953125
                  ],
                  [
                    0.4673969630779242,
                    0.52734375
                  ],
                  [
                    0.46571862008494946,
                    0.53515625
                  ],
                  [
                    0.46484375,
                    0.5384047072245736
                  ],
                  [
                    0.46359243404481415,
                    0.54296875
                  ],
                  [
                    0.46099825471280426,
                    0.55078125
                  ],
                  [
                    0.4579202078742071,
                    0.55859375
                  ],
                  [
                    0.45703125,
                    0.5605624363482303
                  ],
                  [
                    0.4543066675572186,
                    0.56640625
                  ],
                  [
                    0.45013705891226724,
                    0.57421875
                  ],
                  [
                    0.44921875,
                    0.5757628322348703
                  ],
                  [
                    0.4453246938063684,
                    0.58203125
                  ],
                  [
                    0.44140625,
                    0.5876840221556775
                  ],
                  [
                    0.43982854027074464,
                    0.58984375
                  ],
                  [
                    0.43359375,
                    0.5975958029955696
                  ],
                  [
                    0.4335420133103668,
                    0.59765625
                  ],
                  [
                    0.42628827280726406,
                    0.60546875
                  ],
                  [
                    0.42578125,
                    0.6059754692360078
                  ],
                  [
                    0.41796875,
                    0.6132177400152876
                  ],
                  [
                    0.41789439031780096,
                    0.61328125
                  ],
                  [
                    0.41015625,
                    0.6194947536115131
                  ],
                  [
                    0.4079627024447949,
                    0.62109375
                  ],
                  [
                    0.40234375,
                    0.624982154556501
                  ],
                  [
                    0.396013270885496,
                    0.62890625
                  ],
                  [
                    0.39453125,
                    0.6297860730425306
                  ],
                  [
                    0.38671875,
                    0.6339470986580399
                  ],
                  [
                    0.38075767510849917,
                    0.63671875
                  ],
                  [
                    0.37890625,
                    0.6375527207822913
                  ],
                  [
                    0.37109375,
                    0.640622636740692
                  ],
                  [
                    0.36328125,
                    0.64320911494971
                  ],
                  [
                    0.358440455187097,
                    0.64453125
                  ],
                  [
                    0.35546875,
                    0.6453286271430848
                  ],
                  [
                    0.34765625,
                    0.6470010614694638
                  ],
                  [
                    0.33984375,
                    0.6482452576194717
                  ],
                  [
                    0.33203125,
                    0.6490708170879244
                  ],
                  [
                    0.32421875,
                    0.6494844049193281
                  ],
                  [
                    0.31640625,
                    0.6494895184299992
                  ],
                  [
                    0.30859375,
                    0.6490856988592211
                  ],
                  [
                    0.30078125,
                    0.6482680962873022
                  ],
                  [
                    0.29296875,
                    0.6470316372238639
                  ],
                  [
                    0.28515625,
                    0.6453654665534745
                  ],
                  [
                    0.282036740998075,
                    0.64453125
                  ],
                  [
                    0.27734375,
                    0.6432534284437017
                  ],
                  [
                    0.26953125,
                    0.6406728179646454
                  ],
                  [
                    0.26171875,
                    0.637609708767707
                  ],
                  [
                    0.2597379802496421,
                    0.63671875
                  ],
                  [
                    0.25390625,
                    0.634010059905166
                  ],
                  [
                    0.24609375,
                    0.6298560054957155
                  ],
                  [
                    0.24449238024864745,
                    0.62890625
                  ],
                  [
                    0.23828125,
                    0.6250581589858167
                  ],
                  [
                    0.23254797017035625,
                    0.62109375
                  ],
                  [
                    0.23046875,
                    0.619578476284263
                  ],
                  [
                    0.22265625,
                    0.613306825818858
                  ],
                  [
                    0.22262679306200273,
                    0.61328125
                  ],
                  [
                    0.21484375,
                    0.6060680617648366
                  ],
                  [
                    0.21424409174032855,
                    0.60546875
                  ],
                  [
                    0.20703125,
                    0.5976944115809476
                  ],
                  [
                    0.2069980658648428,
                    0.59765625
                  ],
                  [
                    0.20071955324385313,
                    0.58984375
                  ],
                  [
                    0.19921875,
                    0.5877869197484042
                  ],
                  [
                    0.19523309763107644,
                    0.58203125
                  ],
                  [
                    0.19140625,
                    0.5758620552235624
                  ],
                  [
                    0.19043007544654636,
                    0.57421875
                  ],
                  [
                    0.18626872351589976,
                    0.56640625
                  ],
                  [
                    0.18359375,
                    0.5606572912174066
                  ],
                  [
                    0.18266395262375598,
                    0.55859375
                  ],
                  [
                    0.17959471876492383,
                    0.55078125
                  ],
                  [
                    0.17700850714894084,
                    0.54296875
                  ],
                  [
                    0.17578125,
                    0.5384785719663472
                  ],
                  [
                    0.17488939340375784,
                    0.53515625
                  ],
                  [
                    0.17321661850739173,
                    0.52734375
                  ],
                  [
                    0.17197143951355845,
                    0.51953125
                  ],
                  [
                    0.17114418305454107,
                    0.51171875
                  ],
                  [
                    0.17072809419077326,
                    0.50390625
                  ]
                ],
                [
                  [
                    0.3507518939654611,
                    0.31640625
                  ],
                  [
                    0.35116231617402355,
                    0.30859375
                  ],
                  [
                    0.35198762107346243,
                    0.30078125
                  ],
                  [
                    0.35323204809531583,
                    0.29296875
                  ],
                  [
                    0.3549067476255111,
                    0.28515625
                  ],
                  [
                    0.35546875,
                    0.2830610756182456
                  ],
                  [
                    0.35703094967037463,
                    0.27734375
                  ],
                  [
                    0.359622885195756,
                    0.26953125
                  ],
                  [
                    0.36269791480422847,
                    0.26171875
                  ],
                  [
                    0.36328125,
                    0.2604242131736468
                  ],
                  [
                    0.366315246150452,
                    0.25390625
                  ],
                  [
                    0.3704845568927042,
                    0.24609375
                  ],
                  [
                    0.37109375,
                    0.24506799250031636
                  ],
                  [
                    0.37530539701534327,
                    0.23828125
                  ],
                  [
                    0.37890625,
                    0.23308071284227683
                  ],
                  [
                    0.3808127269526286,
                    0.23046875
                  ],
                  [
                    0.38671875,
                    0.22311975429154457
                  ],
                  [
                    0.3871152507964229,
                    0.22265625
                  ],
                  [
                    0.39437734122139034,
                    0.21484375
                  ],
                  [
                    0.39453125,
                    0.21468990739266275
                  ],
                  [
                    0.40234375,
                    0.20743518821138626
                  ],
                  [
                    0.40281669914084717,
                    0.20703125
                  ],
                  [
                    0.41015625,
                    0.2011385423766898
                  ],
                  [
                    0.41279002811457705,
                    0.19921875
                  ],
                  [
                    0.41796875,
                    0.19563562421311365
                  ],
                  [
                    0.42479164719814433,
                    0.19140625
                  ],
                  [
                    0.42578125,
                    0.1908188468718345
                  ],
                  [
                    0.43359375,
                    0.1866514038314073
                  ],
                  [
                    0.4401680094598208,
                    0.18359375
                  ],
                  [
                    0.44140625,
                    0.18303607478908737
                  ],
                  [
                    0.44921875,
                    0.17996094265374063
                  ],
                  [
                    0.45703125,
                    0.17736844488736758
                  ],
                  [
                    0.46283504520209245,
                    0.17578125
                  ],
                  [
                    0.46484375,
                    0.17524200281722335
                  ],
                  [
                    0.47265625,
                    0.1735649032427937
                  ],
                  [
                    0.48046875,
                    0.1723156321043561
                  ],
                  [
                    0.48828125,
                    0.17148458851618406
                  ],
                  [
                    0.49609375,
                    0.17106505698987579
                  ],
                  [
                    0.50390625,
                    0.17105358110563765
                  ],
                  [
                    0.51171875,
                    0.1714513078123538
                  ],
                  [
                    0.51953125,
                    0.17226298651870006
                  ],
                  [
                    0.52734375,
                    0.17349483394178714
                  ],
                  [
                    0.53515625,
                    0.17515566025391818
                  ],
                  [
                    0.5375020610726745,
                    0.17578125
                  ],
                  [
                    0.54296875,
                    0.17726570223312385
                  ],
                  [
                    0.55078125,
                    0.17984230509850935
                  ],
                  [
                    0.55859375,
                    0.1829020422405841
                  ],
                  [
                    0.5601349111146205,
                    0.18359375
                  ],
                  [
                    0.56640625,
                    0.1864994972181371
                  ],
                  [
                    0.57421875,
                    0.19065056005020306
                  ],
                  [
                    0.5754951124177464,
                    0.19140625
                  ],
                  [
                    0.58203125,
                    0.19544688473552824
                  ],
                  [
                    0.5874947009846074,
                    0.19921875
                  ],
                  [
                    0.58984375,
                    0.20092686679856867
                  ],
                  [
                    0.597461584197373,
                    0.20703125
                  ],
                  [
                    0.59765625,
                    0.20719714478806286
                  ],
                  [
                    0.60546875,
                    0.21443004177117758
                  ],
                  [
                    0.6058832700059602,
                    0.21484375
                  ],
                  [
                    0.6131505941109099,
                    0.22265625
                  ],
                  [
                    0.61328125,
                    0.22280866585247486
                  ],
                  [
                    0.6194485027965254,
                    0.23046875
                  ],
                  [
                    0.62109375,
                    0.23271842853631355
                  ],
                  [
                    0.6249522637310867,
                    0.23828125
                  ],
                  [
                    0.62890625,
                    0.244642315073686
                  ],
                  [
                    0.6297695915849899,
                    0.24609375
                  ],
                  [
                    0.6339405347129745,
                    0.25390625
                  ],
                  [
                    0.63671875,
                    0.25986624175718054
                  ],
                  [
                    0.6375547150267432,
                    0.26171875
                  ],
                  [
                    0.6406309129011826,
                    0.26953125
                  ],
                  [
                    0.6432226104177556,
                    0.27734375
                  ],
                  [
                    0.64453125,
                    0.2821250698789053
                  ],
                  [
                    0.64534583633437,
                    0.28515625
                  ],
                  [
                    0.6470207190169142,
                    0.29296875
                  ],
                  [
                    0.648266431014176,
                    0.30078125
                  ],
                  [
                    0.6490926769363599,
                    0.30859375
                  ],
                  [
                    0.6495062477440149,
                    0.31640625
                  ],
                  [
                    0.6495107283251285,
                    0.32421875
                  ],
                  [
                    0.6491055557541213,
                    0.33203125
                  ],
                  [
                    0.6482868037287454,
                    0.33984375
                  ],
                  [
                    0.6470480793457507,
                    0.34765625
                  ],
                  [
                    0.6453800244828297,
                    0.35546875
                  ],
                  [
                    0.64453125,
                    0.3586362616874354
                  ],
                  [
                    0.6432643916976728,
                    0.36328125
                  ],
                  [
                    0.640680934072917,
                    0.37109375
                  ],
                  [
                    0.6376133698539318,
                    0.37890625
                  ],
                  [
                    0.63671875,
                    0.3808926946610368
                  ],
                  [
                    0.6340103090898023,
                    0.38671875
                  ],
                  [
                    0.6298507440454416,
                    0.39453125
                  ],
                  [
                    0.62890625,
                    0.3961220423661763
                  ],
                  [
                    0.6250488487334461,
                    0.40234375
                  ],
                  [
                    0.62109375,
                    0.4080578142870667
                  ],
                  [
                    0.6195635410890499,
                    0.41015625
                  ],
                  [
                    0.6132882433539788,
                    0.41796875
                  ],
                  [
                    0.61328125,
                    0.41797679902570634
                  ],
                  [
                    0.6060453408109009,
                    0.42578125
                  ],
                  [
                    0.60546875,
                    0.4263579191156856
                  ],
                  [
                    0.5976687776891367,
                    0.43359375
                  ],
                  [
                    0.59765625,
                    0.4336046390180528
                  ],
                  [
                    0.58984375,
                    0.4398834102217672
                  ],
                  [
                    0.5877572208163699,
                    0.44140625
                  ],
                  [
                    0.58203125,
                    0.44537215863366336
                  ],
                  [
                    0.5758327596094085,
                    0.44921875
                  ],
                  [
                    0.57421875,
                    0.45017775539445304
                  ],
                  [
                    0.56640625,
                    0.4543414716808468
                  ],
                  [
                    0.5606285051444375,
                    0.45703125
                  ],
                  [
                    0.55859375,
                    0.4579487909847582
                  ],
                  [
                    0.55078125,
                    0.46102106126926756
                  ],
                  [
                    0.54296875,
                    0.46360935787731344
                  ],
                  [
                    0.5384537036313096,
                    0.46484375
                  ],
                  [
                    0.53515625,
                    0.46572937960315136
                  ],
                  [
                    0.52734375,
                    0.4674011234464889
                  ],
                  [
                    0.51953125,
                    0.46864244775590586
                  ],
                  [
                    0.51171875,
                    0.46946198857922905
                  ],
                  [
                    0.50390625,
                    0.4698657530194684
                  ],
                  [
                    0.49609375,
                    0.469857481302348
                  ],
                  [
                    0.48828125,
                    0.46943894912859013
                  ],
                  [
                    0.48046875,
                    0.46860584580168435
                  ],
                  [
                    0.47265625,
                    0.467351006899314
                  ],
                  [
                    0.46484375,
                    0.46566530999804034
                  ],
                  [
                    0.46180385635202204,
                    0.46484375
                  ],
                  [
                    0.45703125,
                    0.4635302575253445
                  ],
                  [
                    0.44921875,
                    0.46092641892660285
                  ],
                  [
                    0.44140625,
                    0.4578382000573697
                  ],
                  [
                    0.4396235941255871,
                    0.45703125
                  ],
                  [
                    0.43359375,
                    0.45421205058336644
                  ],
                  [
                    0.42578125,
                    0.45003003070589004
                  ],
                  [
                    0.4244199881151298,
                    0.44921875
                  ],
                  [
                    0.41796875,
                    0.44520146847165326
                  ],
                  [
                    0.4125048167495413,
                    0.44140625
                  ],
                  [
                    0.41015625,
                    0.4396865864137623
                  ],
                  [
                    0.4025956566891169,
                    0.43359375
                  ],
                  [
                    0.40234375,
                    0.43337765321509325
                  ],
                  [
                    0.39453125,
                    0.42610326015929373
                  ],
                  [
                    0.394210006014393,
                    0.42578125
                  ],
                  [
                    0.3869753358832098,
                    0.41796875
                  ],
                  [
                    0.38671875,
                    0.4176676810823473
                  ],
                  [
                    0.38069905527267045,
                    0.41015625
                  ],
                  [
                    0.37890625,
                    0.40769160664805454
                  ],
                  [
                    0.3752127716252024,
                    0.40234375
                  ],
                  [
                    0.37109375,
                    0.39568479787826816
                  ],
                  [
                    0.3704103174992961,
                    0.39453125
                  ],
                  [
                    0.3662539435389286,
                    0.38671875
                  ],
                  [
                    0.36328125,
                    0.38031024486283027
                  ],
                  [
                    0.362650319678649,
                    0.37890625
                  ],
                  [
                    0.3595848931592589,
                    0.37109375
                  ],
                  [
                    0.3570025047174395,
                    0.36328125
                  ],
                  [
                    0.35546875,
                    0.3576470585952232
                  ],
                  [
                    0.35488628154481316,
                    0.35546875
                  ],
                  [
                    0.3532186684389296,
                    0.34765625
                  ],
                  [
                    0.35197938374309645,
                    0.33984375
                  ],
                  [
                    0.3511589815766216,
                    0.33203125
                  ],
                  [
                    0.35075094284314245,
                    0.32421875
                  ]
                ],
                [
                  [
                    0.5301718867415088,
                    0.49609375
                  ],
                  [
                    0.5305951777835665,
                    0.48828125
                  ],
                  [
                    0.5314342690527366,
                    0.48046875
                  ],
                  [
                    0.5326959103696509,
                    0.47265625
                  ],
                  [
                    0.5343892461094136,
                    0.46484375
                  ],
                  [
                    0.53515625,
                    0.4620157867310521
                  ],
                  [
                    0.5365334275899096,
                    0.45703125
                  ],
                  [
                    0.539147137899506,
                    0.44921875
                  ],
                  [
                    0.5422457319671817,
                    0.44140625
                  ],
                  [
                    0.54296875,
                    0.4398130192695773
                  ],
                  [
                    0.5458848555051234,
                    0.43359375
                  ],
                  [
                    0.5500795691878911,
                    0.42578125
                  ],
                  [
                    0.55078125,
                    0.4246064053868667
                  ],
                  [
                    0.554924862614815,
                    0.41796875
                  ],
                  [
                    0.55859375,
                    0.4126976537446465
                  ],
                  [
                    0.5604591083373024,
                    0.41015625
                  ],
                  [
                    0.56640625,
                    0.40279147690749767
                  ],
                  [
                    0.5667912363492688,
                    0.40234375
                  ],
                  [
                    0.5740869214131384,
                    0.39453125
                  ],
                  [
                    0.57421875,
                    0.3943999768886031
                  ],
                  [
                    0.58203125,
                    0.3871733637504007
                  ],
                  [
                    0.5825658775275572,
                    0.38671875
                  ],
                  [
                    0.58984375,
                    0.3808980465544989
                  ],
                  [
                    0.592587986411389,
                    0.37890625
                  ],
                  [
                    0.59765625,
                    0.375413051743044
                  ],
                  [
                    0.6046541645173424,
                    0.37109375
                  ],
                  [
                    0.60546875,
                    0.37061214939689086
                  ],
                  [
                    0.61328125,
                    0.36646068672124377
                  ],
                  [
                    0.6201519289647909,
                    0.36328125
                  ],
                  [
                    0.62109375,
                    0.3628590406455719
                  ],
                  [
                    0.62890625,
                    0.3597982625252223
                  ],
                  [
                    0.63671875,
                    0.35722004729585083
                  ],
                  [
                    0.6431735394417066,
                    0.35546875
                  ],
                  [
                    0.64453125,
                    0.35510698248654066
                  ],
                  [
                    0.65234375,
                    0.35344430462885024
                  ],
                  [
                    0.66015625,
                    0.35221003043868243
                  ],
                  [
                    0.66796875,
                    0.3513948603698188
                  ],
                  [
                    0.67578125,
                    0.3509924213082636
                  ],
                  [
                    0.68359375,
                    0.35099947620792554
                  ],
                  [
                    0.69140625,
                    0.3514168791413773
                  ],
                  [
                    0.69921875,
                    0.3522490927912236
                  ],
                  [
                    0.70703125,
                    0.35350199608697025
                  ],
                  [
                    0.71484375,
                    0.35518518078614914
                  ],
                  [
                    0.7158979215891004,
                    0.35546875
                  ],
                  [
                    0.72265625,
                    0.3573215138767804
                  ],
                  [
                    0.73046875,
                    0.359925010370924
                  ],
                  [
                    0.73828125,
                    0.3630121047714016
                  ],
                  [
                    0.738877711776369,
                    0.36328125
                  ],
                  [
                    0.74609375,
                    0.3666459505746298
                  ],
                  [
                    0.75390625,
                    0.3708295842085979
                  ],
                  [
                    0.7543505495909629,
                    0.37109375
                  ],
                  [
                    0.76171875,
                    0.3756727143738151
                  ],
                  [
                    0.766382904654745,
                    0.37890625
                  ],
                  [
                    0.76953125,
                    0.38120766667904765
                  ],
                  [
                    0.7763808870986026,
                    0.38671875
                  ],
                  [
                    0.77734375,
                    0.3875434944488556
                  ],
                  [
                    0.7848478416890294,
                    0.39453125
                  ],
                  [
                    0.78515625,
                    0.39484021027506383
                  ],
                  [
                    0.7921234626909368,
                    0.40234375
                  ],
                  [
                    0.79296875,
                    0.4033342318301045
                  ],
                  [
                    0.7984408588598035,
                    0.41015625
                  ],
                  [
                    0.80078125,
                    0.41336954078741933
                  ],
                  [
                    0.8039607901101611,
                    0.41796875
                  ],
                  [
                    0.80859375,
                    0.42544723338468304
                  ],
                  [
                    0.80879187069985,
                    0.42578125
                  ],
                  [
                    0.812965455385643,
                    0.43359375
                  ],
                  [
                    0.81640625,
                    0.4409949006568547
                  ],
                  [
                    0.8165913841838413,
                    0.44140625
                  ],
                  [
                    0.8196712998811769,
                    0.44921875
                  ],
                  [
                    0.8222689685454124,
                    0.45703125
                  ],
                  [
                    0.82421875,
                    0.46415945990666224
                  ],
                  [
                    0.8244024205240337,
                    0.46484375
                  ],
                  [
                    0.8260836181436039,
                    0.47265625
                  ],
                  [
                    0.827336894242625,
                    0.48046875
                  ],
                  [
                    0.8281716133252032,
                    0.48828125
                  ],
                  [
                    0.8285943528958919,
                    0.49609375
                  ],
                  [
                    0.8286085381810029,
                    0.50390625
                  ],
                  [
                    0.8282131791043063,
                    0.51171875
                  ],
                  [
                    0.8274035083866639,
                    0.51953125
                  ],
                  [
                    0.8261735963559474,
                    0.52734375
                  ],
                  [
                    0.82451435306067,
                    0.53515625
                  ],
                  [
                    0.82421875,
                    0.5362675264561113
                  ],
                  [
                    0.8224034006560189,
                    0.54296875
                  ],
                  [
                    0.819827239520862,
                    0.55078125
                  ],
                  [
                    0.816768327897201,
                    0.55859375
                  ],
                  [
                    0.81640625,
                    0.5594020970311806
                  ],
                  [
                    0.8131672068905996,
                    0.56640625
                  ],
                  [
                    0.8090165867000433,
                    0.57421875
                  ],
                  [
                    0.80859375,
                    0.5749342454371035
                  ],
                  [
                    0.8042143937806154,
                    0.58203125
                  ],
                  [
                    0.80078125,
                    0.5870130475445181
                  ],
                  [
                    0.7987266177758482,
                    0.58984375
                  ],
                  [
                    0.79296875,
                    0.5970418443938492
                  ],
                  [
                    0.7924461085614857,
                    0.59765625
                  ],
                  [
                    0.7852133901780167,
                    0.60546875
                  ],
                  [
                    0.78515625,
                    0.6055260953555549
                  ],
                  [
                    0.77734375,
                    0.6128179685551786
                  ],
                  [
                    0.7768043449596268,
                    0.61328125
                  ],
                  [
                    0.76953125,
                    0.6191467784796972
                  ],
                  [
                    0.7668742846819772,
                    0.62109375
                  ],
                  [
                    0.76171875,
                    0.6246758239661487
                  ],
                  [
                    0.7549269911615739,
                    0.62890625
                  ],
                  [
                    0.75390625,
                    0.6295144697556602
                  ],
                  [
                    0.74609375,
                    0.6336999600781946
                  ],
                  [
                    0.7396339222107572,
                    0.63671875
                  ],
                  [
                    0.73828125,
                    0.637330475770519
                  ],
                  [
                    0.73046875,
                    0.6404187982089072
                  ],
                  [
                    0.72265625,
                    0.6430221779856189
                  ],
                  [
                    0.7171641270024822,
                    0.64453125
                  ],
                  [
                    0.71484375,
                    0.645157016334786
                  ],
                  [
                    0.70703125,
                    0.6468413899421683
                  ],
                  [
                    0.69921875,
                    0.6480959500587619
                  ],
                  [
                    0.69140625,
                    0.6489303451237983
                  ],
                  [
                    0.68359375,
                    0.6493513518029341
                  ],
                  [
                    0.67578125,
                    0.6493625855340306
                  ],
                  [
                    0.66796875,
                    0.6489636069541543
                  ],
                  [
                    0.66015625,
                    0.6481505338682426
                  ],
                  [
                    0.65234375,
                    0.6469170495013701
                  ],
                  [
                    0.64453125,
                    0.6452538887062405
                  ],
                  [
                    0.6418266954903803,
                    0.64453125
                  ],
                  [
                    0.63671875,
                    0.6431420134603486
                  ],
                  [
                    0.62890625,
                    0.6405624701544416
                  ],
                  [
                    0.62109375,
                    0.6374988386388276
                  ],
                  [
                    0.6193586865607213,
                    0.63671875
                  ],
                  [
                    0.61328125,
                    0.6338981520876861
                  ],
                  [
                    0.60546875,
                    0.6297422570750626
                  ],
                  [
                    0.6040587866669669,
                    0.62890625
                  ],
                  [
                    0.59765625,
                    0.6249421418208778
                  ],
                  [
                    0.5920895010289137,
                    0.62109375
                  ],
                  [
                    0.58984375,
                    0.6194582086829297
                  ],
                  [
                    0.5821449573778753,
                    0.61328125
                  ],
                  [
                    0.58203125,
                    0.6131842032129521
                  ],
                  [
                    0.57421875,
                    0.6059455123671793
                  ],
                  [
                    0.573741431599248,
                    0.60546875
                  ],
                  [
                    0.5664830815432845,
                    0.59765625
                  ],
                  [
                    0.56640625,
                    0.5975665203747274
                  ],
                  [
                    0.5601927830684836,
                    0.58984375
                  ],
                  [
                    0.55859375,
                    0.5876554577904687
                  ],
                  [
                    0.5546942176909131,
                    0.58203125
                  ],
                  [
                    0.55078125,
                    0.5757334837198833
                  ],
                  [
                    0.5498802833894169,
                    0.57421875
                  ],
                  [
                    0.5457103810540155,
                    0.56640625
                  ],
                  [
                    0.54296875,
                    0.560525041071796
                  ],
                  [
                    0.5420968340664939,
                    0.55859375
                  ],
                  [
                    0.5390198304804167,
                    0.55078125
                  ],
                  [
                    0.536427207651217,
                    0.54296875
                  ],
                  [
                    0.53515625,
                    0.5383272911278467
                  ],
                  [
                    0.5343033485867629,
                    0.53515625
                  ],
                  [
                    0.5326287570901254,
                    0.52734375
                  ],
                  [
                    0.5313852478614582,
                    0.51953125
                  ],
                  [
                    0.5305645081029584,
                    0.51171875
                  ],
                  [
                    0.5301610627501135,
                    0.50390625
                  ]
                ]
              ],
              "maximum_courant": 0.35,
              "maximum_interface_error": 0.0013945082921070773,
              "maximum_reinitialization_area_jump": 0.0,
              "maximum_relative_area_error": 0.010638924591504395,
              "mode": "advection-only",
              "n": 128,
              "observed_order": 2.0215147988362197,
              "pseudo_steps": 0,
              "redistance_calls": 0,
              "redistance_log": [],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07065326517099602,
                  "band_distance_gradient_rms": 0.0004176455576502663,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 152,
                  "interface_max_radial_error": 4.722375220916897e-05,
                  "interface_rms_radial_error": 1.704570244933195e-05,
                  "relative_area_bias": -0.0004607646625367501,
                  "time": 0.0
                },
                {
                  "area": 0.07047580703315635,
                  "band_distance_gradient_rms": 0.0026061378113108324,
                  "band_phi_rms_error": 0.00021742009134374118,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.0003910621579105711,
                  "interface_rms_radial_error": 0.00022580788662341424,
                  "relative_area_bias": -0.00297128375845368,
                  "time": 0.25
                },
                {
                  "area": 0.07029687292653455,
                  "band_distance_gradient_rms": 0.0049189832752084064,
                  "band_phi_rms_error": 0.0004354791634437237,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.0007363126807733988,
                  "interface_rms_radial_error": 0.00044228114637537015,
                  "relative_area_bias": -0.005502683541261821,
                  "time": 0.5
                },
                {
                  "area": 0.07011636839311772,
                  "band_distance_gradient_rms": 0.00729113910914413,
                  "band_phi_rms_error": 0.0006542324174124798,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.001069540668495239,
                  "interface_rms_radial_error": 0.0006607228153986807,
                  "relative_area_bias": -0.008056300318487142,
                  "time": 0.75
                },
                {
                  "area": 0.06993381344064811,
                  "band_distance_gradient_rms": 0.00964581672802804,
                  "band_phi_rms_error": 0.0008745323140918221,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.0013945082921070773,
                  "interface_rms_radial_error": 0.0008815769879702218,
                  "relative_area_bias": -0.010638924591504395,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 2280,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.5308250426840467,
                    0.484375
                  ],
                  [
                    0.5375776444591043,
                    0.453125
                  ],
                  [
                    0.546875,
                    0.4321723756777204
                  ],
                  [
                    0.5521159122090571,
                    0.421875
                  ],
                  [
                    0.5773998931060071,
                    0.390625
                  ],
                  [
                    0.578125,
                    0.3899405292060205
                  ],
                  [
                    0.609375,
                    0.3678447908726709
                  ],
                  [
                    0.6296847613866671,
                    0.359375
                  ],
                  [
                    0.640625,
                    0.35528332908431504
                  ],
                  [
                    0.671875,
                    0.3502220527643591
                  ],
                  [
                    0.703125,
                    0.35180635840030294
                  ],
                  [
                    0.7314555687688469,
                    0.359375
                  ],
                  [
                    0.734375,
                    0.36021717127401426
                  ],
                  [
                    0.765625,
                    0.37715329294449956
                  ],
                  [
                    0.7820062670016366,
                    0.390625
                  ],
                  [
                    0.796875,
                    0.4067733145057135
                  ],
                  [
                    0.8078229447046384,
                    0.421875
                  ],
                  [
                    0.8224302171937452,
                    0.453125
                  ],
                  [
                    0.828125,
                    0.4792470954418935
                  ],
                  [
                    0.8291830035814671,
                    0.484375
                  ],
                  [
                    0.8291830035814671,
                    0.515625
                  ],
                  [
                    0.828125,
                    0.5207529045581065
                  ],
                  [
                    0.8224302171937452,
                    0.546875
                  ],
                  [
                    0.8078229447046384,
                    0.578125
                  ],
                  [
                    0.796875,
                    0.5932266854942865
                  ],
                  [
                    0.7820062670016366,
                    0.609375
                  ],
                  [
                    0.765625,
                    0.6228467070555005
                  ],
                  [
                    0.734375,
                    0.6397828287259858
                  ],
                  [
                    0.7314555687688469,
                    0.640625
                  ],
                  [
                    0.703125,
                    0.6481936415996971
                  ],
                  [
                    0.671875,
                    0.6497779472356409
                  ],
                  [
                    0.640625,
                    0.644716670915685
                  ],
                  [
                    0.6296847613866671,
                    0.640625
                  ],
                  [
                    0.609375,
                    0.632155209127329
                  ],
                  [
                    0.578125,
                    0.6100594707939795
                  ],
                  [
                    0.5773998931060071,
                    0.609375
                  ],
                  [
                    0.5521159122090571,
                    0.578125
                  ],
                  [
                    0.546875,
                    0.5678276243222796
                  ],
                  [
                    0.5375776444591043,
                    0.546875
                  ],
                  [
                    0.5308250426840467,
                    0.515625
                  ]
                ],
                [
                  [
                    0.354940721112938,
                    0.671875
                  ],
                  [
                    0.3593633153307713,
                    0.640625
                  ],
                  [
                    0.359375,
                    0.64059142411528
                  ],
                  [
                    0.37145368050976585,
                    0.609375
                  ],
                  [
                    0.390625,
                    0.5816035397340784
                  ],
                  [
                    0.3937271120943205,
                    0.578125
                  ],
                  [
                    0.421875,
                    0.5552156384869971
                  ],
                  [
                    0.43792518903250577,
                    0.546875
                  ],
                  [
                    0.453125,
                    0.5401016695403111
                  ],
                  [
                    0.484375,
                    0.5331364064606954
                  ],
                  [
                    0.515625,
                    0.5332427780436739
                  ],
                  [
                    0.546875,
                    0.5401918194874935
                  ],
                  [
                    0.5615358863184152,
                    0.546875
                  ],
                  [
                    0.578125,
                    0.5556994901655253
                  ],
                  [
                    0.6051120610570356,
                    0.578125
                  ],
                  [
                    0.609375,
                    0.5829853801318156
                  ],
                  [
                    0.6272534930402421,
                    0.609375
                  ],
                  [
                    0.6395866760350836,
                    0.640625
                  ],
                  [
                    0.640625,
                    0.6471058307717693
                  ],
                  [
                    0.6443503008951217,
                    0.671875
                  ],
                  [
                    0.6426684686056829,
                    0.703125
                  ],
                  [
                    0.640625,
                    0.7106324711463182
                  ],
                  [
                    0.6334451563038629,
                    0.734375
                  ],
                  [
                    0.6152074229662178,
                    0.765625
                  ],
                  [
                    0.609375,
                    0.7724611239095757
                  ],
                  [
                    0.581633427581843,
                    0.796875
                  ],
                  [
                    0.578125,
                    0.7993105584556314
                  ],
                  [
                    0.546875,
                    0.8140035994238046
                  ],
                  [
                    0.515625,
                    0.8211833106761983
                  ],
                  [
                    0.484375,
                    0.8217538164327687
                  ],
                  [
                    0.453125,
                    0.8155232723005438
                  ],
                  [
                    0.421875,
                    0.8009401499683502
                  ],
                  [
                    0.41623657674705306,
                    0.796875
                  ],
                  [
                    0.390625,
                    0.7733038743367037
                  ],
                  [
                    0.3843426019235769,
                    0.765625
                  ],
                  [
                    0.3666349831827318,
                    0.734375
                  ],
                  [
                    0.359375,
                    0.7106205392308974
                  ],
                  [
                    0.3572793823063176,
                    0.703125
                  ]
                ],
                [
                  [
                    0.18647841341212,
                    0.484375
                  ],
                  [
                    0.19335620676301032,
                    0.453125
                  ],
                  [
                    0.203125,
                    0.4319072070432653
                  ],
                  [
                    0.20883042517289674,
                    0.421875
                  ],
                  [
                    0.234375,
                    0.3930181215740044
                  ],
                  [
                    0.2375154844410386,
                    0.390625
                  ],
                  [
                    0.265625,
                    0.3744029591172967
                  ],
                  [
                    0.296875,
                    0.3634788238732513
                  ],
                  [
                    0.328125,
                    0.360315187904889
                  ],
                  [
                    0.359375,
                    0.36457611840398213
                  ],
                  [
                    0.390625,
                    0.37716342166030736
                  ],
                  [
                    0.4110268334555897,
                    0.390625
                  ],
                  [
                    0.421875,
                    0.4000586140745056
                  ],
                  [
                    0.43993676988270736,
                    0.421875
                  ],
                  [
                    0.453125,
                    0.4451176984900325
                  ],
                  [
                    0.4569308884870555,
                    0.453125
                  ],
                  [
                    0.4641511921948972,
                    0.484375
                  ],
                  [
                    0.46377742613711165,
                    0.515625
                  ],
                  [
                    0.45631265600714926,
                    0.546875
                  ],
                  [
                    0.453125,
                    0.5534275605195139
                  ],
                  [
                    0.43873452317647565,
                    0.578125
                  ],
                  [
                    0.421875,
                    0.5979326273025437
                  ],
                  [
                    0.4083271385441409,
                    0.609375
                  ],
                  [
                    0.390625,
                    0.620878523150959
                  ],
                  [
                    0.359375,
                    0.6334338016100013
                  ],
                  [
                    0.328125,
                    0.6382853407994806
                  ],
                  [
                    0.296875,
                    0.6356382287350368
                  ],
                  [
                    0.265625,
                    0.624932330083895
                  ],
                  [
                    0.23914440432035827,
                    0.609375
                  ],
                  [
                    0.234375,
                    0.6056308594699051
                  ],
                  [
                    0.21070013876873717,
                    0.578125
                  ],
                  [
                    0.203125,
                    0.5648271732854102
                  ],
                  [
                    0.1947108766540714,
                    0.546875
                  ],
                  [
                    0.18709054717214899,
                    0.515625
                  ]
                ],
                [
                  [
                    0.3714258746458402,
                    0.296875
                  ],
                  [
                    0.38266593374674945,
                    0.265625
                  ],
                  [
                    0.390625,
                    0.253150299397406
                  ],
                  [
                    0.4059044655445963,
                    0.234375
                  ],
                  [
                    0.421875,
                    0.22072736801838702
                  ],
                  [
                    0.453125,
                    0.20352726080192043
                  ],
                  [
                    0.45454586847075135,
                    0.203125
                  ],
                  [
                    0.484375,
                    0.19553241322237616
                  ],
                  [
                    0.515625,
                    0.19461479318212188
                  ],
                  [
                    0.546875,
                    0.20120936883576854
                  ],
                  [
                    0.550960210280844,
                    0.203125
                  ],
                  [
                    0.578125,
                    0.21830451509939774
                  ],
                  [
                    0.5960744812761126,
                    0.234375
                  ],
                  [
                    0.609375,
                    0.2512023836571483
                  ],
                  [
                    0.6183897107853139,
                    0.265625
                  ],
                  [
                    0.6300227365217362,
                    0.296875
                  ],
                  [
                    0.6340616741706556,
                    0.328125
                  ],
                  [
                    0.630726313506828,
                    0.359375
                  ],
                  [
                    0.618720494243288,
                    0.390625
                  ],
                  [
                    0.609375,
                    0.40473108209841363
                  ],
                  [
                    0.5950897885715424,
                    0.421875
                  ],
                  [
                    0.578125,
                    0.43644590819227924
                  ],
                  [
                    0.5488992638341579,
                    0.453125
                  ],
                  [
                    0.546875,
                    0.45409708408063476
                  ],
                  [
                    0.515625,
                    0.46180129119667246
                  ],
                  [
                    0.484375,
                    0.46099612366932263
                  ],
                  [
                    0.4541856982233409,
                    0.453125
                  ],
                  [
                    0.453125,
                    0.4528134992804265
                  ],
                  [
                    0.421875,
                    0.43432250681396595
                  ],
                  [
                    0.40814709491759876,
                    0.421875
                  ],
                  [
                    0.390625,
                    0.39956158758837046
                  ],
                  [
                    0.3850257854484086,
                    0.390625
                  ],
                  [
                    0.37295316823969715,
                    0.359375
                  ],
                  [
                    0.3684964781157933,
                    0.328125
                  ]
                ],
                [
                  [
                    0.5420643358289418,
                    0.484375
                  ],
                  [
                    0.546875,
                    0.4670666682030452
                  ],
                  [
                    0.5513808301444384,
                    0.453125
                  ],
                  [
                    0.5715225082942457,
                    0.421875
                  ],
                  [
                    0.578125,
                    0.41482295249519513
                  ],
                  [
                    0.6092381154900265,
                    0.390625
                  ],
                  [
                    0.609375,
                    0.39053932803888114
                  ],
                  [
                    0.640625,
                    0.3797208082738468
                  ],
                  [
                    0.671875,
                    0.3756867024137811
                  ],
                  [
                    0.703125,
                    0.3798467881420474
                  ],
                  [
                    0.7319584584735344,
                    0.390625
                  ],
                  [
                    0.734375,
                    0.3917607728896029
                  ],
                  [
                    0.765625,
                    0.4184881309964912
                  ],
                  [
                    0.7685361424872934,
                    0.421875
                  ],
                  [
                    0.7859388505432168,
                    0.453125
                  ],
                  [
                    0.7952901550581833,
                    0.484375
                  ],
                  [
                    0.7962330222449727,
                    0.515625
                  ],
                  [
                    0.7884371464591506,
                    0.546875
                  ],
                  [
                    0.771115627505399,
                    0.578125
                  ],
                  [
                    0.765625,
                    0.5844939875182213
                  ],
                  [
                    0.736486937138519,
                    0.609375
                  ],
                  [
                    0.734375,
                    0.6107939874140208
                  ],
                  [
                    0.703125,
                    0.6229333780511177
                  ],
                  [
                    0.671875,
                    0.6279666691167053
                  ],
                  [
                    0.640625,
                    0.6245610028632264
                  ],
                  [
                    0.609375,
                    0.6132145555928813
                  ],
                  [
                    0.6034057311591126,
                    0.609375
                  ],
                  [
                    0.578125,
                    0.5887126334918177
                  ],
                  [
                    0.5686903616320645,
                    0.578125
                  ],
                  [
                    0.5494940809240678,
                    0.546875
                  ],
                  [
                    0.546875,
                    0.5376521293151831
                  ],
                  [
                    0.5414476706537474,
                    0.515625
                  ]
                ]
              ],
              "maximum_courant": 0.35,
              "maximum_interface_error": 0.03415395699715071,
              "maximum_reinitialization_area_jump": 0.0005648260383181863,
              "maximum_relative_area_error": 0.29181876861230627,
              "mode": "redistance",
              "n": 32,
              "pseudo_steps": 50,
              "redistance_calls": 10,
              "redistance_log": [
                {
                  "area_after": 0.06843430408189864,
                  "area_before": 0.06899913012021683,
                  "area_change": -0.0005648260383181863,
                  "interface_error_after": 0.0036000900905983346,
                  "interface_error_before": 0.0029268771131526206,
                  "time": 0.1
                },
                {
                  "area_after": 0.06646195175002922,
                  "area_before": 0.06697174717639978,
                  "area_change": -0.0005097954263705573,
                  "interface_error_after": 0.006958913986092469,
                  "interface_error_before": 0.006255926914126325,
                  "time": 0.2
                },
                {
                  "area_after": 0.06440483014313188,
                  "area_before": 0.06494499727259562,
                  "area_change": -0.0005401671294637395,
                  "interface_error_after": 0.009247403193760106,
                  "interface_error_before": 0.008957325946563705,
                  "time": 0.3
                },
                {
                  "area_after": 0.06237173874089059,
                  "area_before": 0.06289899736594799,
                  "area_change": -0.0005272586250574043,
                  "interface_error_after": 0.012694509621233752,
                  "interface_error_before": 0.012131916429131279,
                  "time": 0.4
                },
                {
                  "area_after": 0.06030411160731544,
                  "area_before": 0.06084745909489582,
                  "area_change": -0.0005433474875803784,
                  "interface_error_after": 0.016349979344645854,
                  "interface_error_before": 0.01586832596968213,
                  "time": 0.5
                },
                {
                  "area_after": 0.05832797565434242,
                  "area_before": 0.058773857388977106,
                  "area_change": -0.00044588173463468855,
                  "interface_error_after": 0.01921496073571835,
                  "interface_error_before": 0.018616064310343433,
                  "time": 0.6
                },
                {
                  "area_after": 0.056279067166020345,
                  "area_before": 0.0567615257723056,
                  "area_change": -0.0004824586062852562,
                  "interface_error_after": 0.023413034687897377,
                  "interface_error_before": 0.022534178649289555,
                  "time": 0.7
                },
                {
                  "area_after": 0.0541789652000606,
                  "area_before": 0.05466420608739638,
                  "area_change": -0.00048524088733577914,
                  "interface_error_after": 0.025731183151349993,
                  "interface_error_before": 0.025633575294236655,
                  "time": 0.8
                },
                {
                  "area_after": 0.05209907823543557,
                  "area_before": 0.052613120439400786,
                  "area_change": -0.000514042203965219,
                  "interface_error_after": 0.0304406701698144,
                  "interface_error_before": 0.029215447973653982,
                  "time": 0.9
                },
                {
                  "area_after": 0.05005838146359942,
                  "area_before": 0.050503892128539826,
                  "area_change": -0.0004455106649404045,
                  "interface_error_after": 0.03415395699715071,
                  "interface_error_before": 0.03355223632436491,
                  "time": 1
                }
              ],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07017403015359418,
                  "band_distance_gradient_rms": 0.0077689978665361255,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 40,
                  "interface_max_radial_error": 0.0006446724695880479,
                  "interface_rms_radial_error": 0.00028404094866945945,
                  "relative_area_bias": -0.00724055327784634,
                  "time": 0.0
                },
                {
                  "area": 0.06564450888412307,
                  "band_distance_gradient_rms": 0.03566433832507737,
                  "band_phi_rms_error": 0.005383953943197293,
                  "crossing_count": 38,
                  "interface_max_radial_error": 0.008034404577956011,
                  "interface_rms_radial_error": 0.005265862552079238,
                  "relative_area_bias": -0.07132017104461996,
                  "time": 0.25
                },
                {
                  "area": 0.06030411160731544,
                  "band_distance_gradient_rms": 0.02953877631480527,
                  "band_phi_rms_error": 0.011844699913276368,
                  "crossing_count": 34,
                  "interface_max_radial_error": 0.016349979344645854,
                  "interface_rms_radial_error": 0.011478660431305627,
                  "relative_area_bias": -0.14687133768270277,
                  "time": 0.5
                },
                {
                  "area": 0.05542725217757876,
                  "band_distance_gradient_rms": 0.03259955291455441,
                  "band_phi_rms_error": 0.017580107705131777,
                  "crossing_count": 34,
                  "interface_max_radial_error": 0.02459727396073791,
                  "interface_rms_radial_error": 0.017566132314339546,
                  "relative_area_bias": -0.21586478523887298,
                  "time": 0.75
                },
                {
                  "area": 0.05005838146359942,
                  "band_distance_gradient_rms": 0.02778529320966453,
                  "band_phi_rms_error": 0.02487874028771356,
                  "crossing_count": 32,
                  "interface_max_radial_error": 0.03415395699715071,
                  "interface_rms_radial_error": 0.023629876636624032,
                  "relative_area_bias": -0.29181876861230627,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 560,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.5302041405797364,
                    0.4921875
                  ],
                  [
                    0.5318473428906232,
                    0.4765625
                  ],
                  [
                    0.535185719819055,
                    0.4609375
                  ],
                  [
                    0.5390625,
                    0.4490425624781656
                  ],
                  [
                    0.5403338415271212,
                    0.4453125
                  ],
                  [
                    0.5475503446481205,
                    0.4296875
                  ],
                  [
                    0.5546875,
                    0.4177500555461592
                  ],
                  [
                    0.557103277663228,
                    0.4140625
                  ],
                  [
                    0.5696337281164108,
                    0.3984375
                  ],
                  [
                    0.5703125,
                    0.3977101562377832
                  ],
                  [
                    0.5859375,
                    0.38316704051285827
                  ],
                  [
                    0.5863911258018205,
                    0.3828125
                  ],
                  [
                    0.6015625,
                    0.3722013387563806
                  ],
                  [
                    0.6106139188536087,
                    0.3671875
                  ],
                  [
                    0.6171875,
                    0.36381007782349223
                  ],
                  [
                    0.6328125,
                    0.3576361905165788
                  ],
                  [
                    0.6484375,
                    0.35336231082240227
                  ],
                  [
                    0.6595667037629878,
                    0.3515625
                  ],
                  [
                    0.6640625,
                    0.35084945075924234
                  ],
                  [
                    0.6796875,
                    0.3500003258148346
                  ],
                  [
                    0.6953125,
                    0.350783991726029
                  ],
                  [
                    0.7003524287275253,
                    0.3515625
                  ],
                  [
                    0.7109375,
                    0.353228768809313
                  ],
                  [
                    0.7265625,
                    0.3574297968979452
                  ],
                  [
                    0.7421875,
                    0.3635246092631649
                  ],
                  [
                    0.7493782983349669,
                    0.3671875
                  ],
                  [
                    0.7578125,
                    0.3718166544634888
                  ],
                  [
                    0.7734375,
                    0.382660371305907
                  ],
                  [
                    0.7736239289314583,
                    0.3828125
                  ],
                  [
                    0.7890625,
                    0.39706503973399754
                  ],
                  [
                    0.7903499226420657,
                    0.3984375
                  ],
                  [
                    0.8029067879037967,
                    0.4140625
                  ],
                  [
                    0.8046875,
                    0.41676585242294883
                  ],
                  [
                    0.8124489090271503,
                    0.4296875
                  ],
                  [
                    0.8196705905415412,
                    0.4453125
                  ],
                  [
                    0.8203125,
                    0.4471870478682759
                  ],
                  [
                    0.8248131819642647,
                    0.4609375
                  ],
                  [
                    0.828152586540477,
                    0.4765625
                  ],
                  [
                    0.8297958705192394,
                    0.4921875
                  ],
                  [
                    0.8297958705192394,
                    0.5078125
                  ],
                  [
                    0.828152586540477,
                    0.5234375
                  ],
                  [
                    0.8248131819642647,
                    0.5390625
                  ],
                  [
                    0.8203125,
                    0.5528129521317241
                  ],
                  [
                    0.8196705905415412,
                    0.5546875
                  ],
                  [
                    0.8124489090271503,
                    0.5703125
                  ],
                  [
                    0.8046875,
                    0.5832341475770512
                  ],
                  [
                    0.8029067879037967,
                    0.5859375
                  ],
                  [
                    0.7903499226420657,
                    0.6015625
                  ],
                  [
                    0.7890625,
                    0.6029349602660025
                  ],
                  [
                    0.7736239289314583,
                    0.6171875
                  ],
                  [
                    0.7734375,
                    0.617339628694093
                  ],
                  [
                    0.7578125,
                    0.6281833455365111
                  ],
                  [
                    0.7493782983349669,
                    0.6328125
                  ],
                  [
                    0.7421875,
                    0.6364753907368351
                  ],
                  [
                    0.7265625,
                    0.6425702031020548
                  ],
                  [
                    0.7109375,
                    0.646771231190687
                  ],
                  [
                    0.7003524287275253,
                    0.6484375
                  ],
                  [
                    0.6953125,
                    0.649216008273971
                  ],
                  [
                    0.6796875,
                    0.6499996741851655
                  ],
                  [
                    0.6640625,
                    0.6491505492407577
                  ],
                  [
                    0.6595667037629878,
                    0.6484375
                  ],
                  [
                    0.6484375,
                    0.6466376891775977
                  ],
                  [
                    0.6328125,
                    0.6423638094834212
                  ],
                  [
                    0.6171875,
                    0.6361899221765078
                  ],
                  [
                    0.6106139188536087,
                    0.6328125
                  ],
                  [
                    0.6015625,
                    0.6277986612436194
                  ],
                  [
                    0.5863911258018205,
                    0.6171875
                  ],
                  [
                    0.5859375,
                    0.6168329594871417
                  ],
                  [
                    0.5703125,
                    0.6022898437622167
                  ],
                  [
                    0.5696337281164108,
                    0.6015625
                  ],
                  [
                    0.557103277663228,
                    0.5859375
                  ],
                  [
                    0.5546875,
                    0.5822499444538408
                  ],
                  [
                    0.5475503446481205,
                    0.5703125
                  ],
                  [
                    0.5403338415271212,
                    0.5546875
                  ],
                  [
                    0.5390625,
                    0.5509574375218345
                  ],
                  [
                    0.535185719819055,
                    0.5390625
                  ],
                  [
                    0.5318473428906232,
                    0.5234375
                  ],
                  [
                    0.5302041405797364,
                    0.5078125
                  ]
                ],
                [
                  [
                    0.3512407547980126,
                    0.6796875
                  ],
                  [
                    0.3515625,
                    0.6728723635254259
                  ],
                  [
                    0.3519829505697724,
                    0.6640625
                  ],
                  [
                    0.3544032111344883,
                    0.6484375
                  ],
                  [
                    0.35863699566428947,
                    0.6328125
                  ],
                  [
                    0.36476921658340744,
                    0.6171875
                  ],
                  [
                    0.3671875,
                    0.612445987366115
                  ],
                  [
                    0.37316918054821846,
                    0.6015625
                  ],
                  [
                    0.3828125,
                    0.5876435180163453
                  ],
                  [
                    0.3841317209291784,
                    0.5859375
                  ],
                  [
                    0.3984375,
                    0.5704492009640602
                  ],
                  [
                    0.39858459960468234,
                    0.5703125
                  ],
                  [
                    0.4140625,
                    0.5577937218294615
                  ],
                  [
                    0.41877142130107453,
                    0.5546875
                  ],
                  [
                    0.4296875,
                    0.5481769112031867
                  ],
                  [
                    0.4453125,
                    0.5409456829308683
                  ],
                  [
                    0.45081570138853405,
                    0.5390625
                  ],
                  [
                    0.4609375,
                    0.5357924911114905
                  ],
                  [
                    0.4765625,
                    0.5324719411543613
                  ],
                  [
                    0.4921875,
                    0.5307975144962664
                  ],
                  [
                    0.5078125,
                    0.5308119720510531
                  ],
                  [
                    0.5234375,
                    0.5324500823988277
                  ],
                  [
                    0.5390625,
                    0.5358163342101563
                  ],
                  [
                    0.548977119221155,
                    0.5390625
                  ],
                  [
                    0.5546875,
                    0.5410299273716566
                  ],
                  [
                    0.5703125,
                    0.5483775648109569
                  ],
                  [
                    0.5807611831497107,
                    0.5546875
                  ],
                  [
                    0.5859375,
                    0.5581193307244513
                  ],
                  [
                    0.6010068844219498,
                    0.5703125
                  ],
                  [
                    0.6015625,
                    0.5708253823331841
                  ],
                  [
                    0.6155887451640671,
                    0.5859375
                  ],
                  [
                    0.6171875,
                    0.5880005020039073
                  ],
                  [
                    0.6265491420309734,
                    0.6015625
                  ],
                  [
                    0.6328125,
                    0.6130525778262033
                  ],
                  [
                    0.6348957659690463,
                    0.6171875
                  ],
                  [
                    0.6409678148882164,
                    0.6328125
                  ],
                  [
                    0.6451772574767703,
                    0.6484375
                  ],
                  [
                    0.6476578181433692,
                    0.6640625
                  ],
                  [
                    0.6484375,
                    0.6786676702692543
                  ],
                  [
                    0.6484913067203096,
                    0.6796875
                  ],
                  [
                    0.6484375,
                    0.6807684816661846
                  ],
                  [
                    0.6477053033288066,
                    0.6953125
                  ],
                  [
                    0.6452321327571252,
                    0.7109375
                  ],
                  [
                    0.6409705470197781,
                    0.7265625
                  ],
                  [
                    0.6347744891690444,
                    0.7421875
                  ],
                  [
                    0.6328125,
                    0.7460119202115402
                  ],
                  [
                    0.6262699558287291,
                    0.7578125
                  ],
                  [
                    0.6171875,
                    0.7708211435600982
                  ],
                  [
                    0.6151428799158464,
                    0.7734375
                  ],
                  [
                    0.6015625,
                    0.7880038082205838
                  ],
                  [
                    0.6004112039647183,
                    0.7890625
                  ],
                  [
                    0.5859375,
                    0.8006832017479197
                  ],
                  [
                    0.5798198207574381,
                    0.8046875
                  ],
                  [
                    0.5703125,
                    0.8103313104141032
                  ],
                  [
                    0.5546875,
                    0.8175603851610295
                  ],
                  [
                    0.546582297065194,
                    0.8203125
                  ],
                  [
                    0.5390625,
                    0.8227429689257744
                  ],
                  [
                    0.5234375,
                    0.8260980966458763
                  ],
                  [
                    0.5078125,
                    0.8277856194361081
                  ],
                  [
                    0.4921875,
                    0.8278573694422613
                  ],
                  [
                    0.4765625,
                    0.8262930657408633
                  ],
                  [
                    0.4609375,
                    0.8230122472674322
                  ],
                  [
                    0.45254420097041137,
                    0.8203125
                  ],
                  [
                    0.4453125,
                    0.8178676710935555
                  ],
                  [
                    0.4296875,
                    0.8106505124128969
                  ],
                  [
                    0.4196604163891968,
                    0.8046875
                  ],
                  [
                    0.4140625,
                    0.8010372148297178
                  ],
                  [
                    0.39914784051503444,
                    0.7890625
                  ],
                  [
                    0.3984375,
                    0.78841138185885
                  ],
                  [
                    0.3844948313563742,
                    0.7734375
                  ],
                  [
                    0.3828125,
                    0.7712767738481148
                  ],
                  [
                    0.37346855021561853,
                    0.7578125
                  ],
                  [
                    0.3671875,
                    0.7463786391715029
                  ],
                  [
                    0.36505642997489024,
                    0.7421875
                  ],
                  [
                    0.3589148441778836,
                    0.7265625
                  ],
                  [
                    0.3546482938607199,
                    0.7109375
                  ],
                  [
                    0.35211765845785425,
                    0.6953125
                  ],
                  [
                    0.3515625,
                    0.6854606134444813
                  ]
                ],
                [
                  [
                    0.17420606132611186,
                    0.4921875
                  ],
                  [
                    0.17581210413904114,
                    0.4765625
                  ],
                  [
                    0.17903580601116614,
                    0.4609375
                  ],
                  [
                    0.1796875,
                    0.45891948261675947
                  ],
                  [
                    0.18435575524105444,
                    0.4453125
                  ],
                  [
                    0.19158176908862767,
                    0.4296875
                  ],
                  [
                    0.1953125,
                    0.423366366298718
                  ],
                  [
                    0.20141882663725943,
                    0.4140625
                  ],
                  [
                    0.2109375,
                    0.40200476989231737
                  ],
                  [
                    0.21418655771434905,
                    0.3984375
                  ],
                  [
                    0.2265625,
                    0.38688123572772976
                  ],
                  [
                    0.2317386111456918,
                    0.3828125
                  ],
                  [
                    0.2421875,
                    0.3755647001899522
                  ],
                  [
                    0.25680588931766857,
                    0.3671875
                  ],
                  [
                    0.2578125,
                    0.36666153532670437
                  ],
                  [
                    0.2734375,
                    0.3605624727396587
                  ],
                  [
                    0.2890625,
                    0.3561413502690708
                  ],
                  [
                    0.3046875,
                    0.3534782077647475
                  ],
                  [
                    0.3203125,
                    0.35253999485232074
                  ],
                  [
                    0.3359375,
                    0.3532835252202515
                  ],
                  [
                    0.3515625,
                    0.35575344327334163
                  ],
                  [
                    0.3671875,
                    0.35998832790114244
                  ],
                  [
                    0.3828125,
                    0.3659201036205733
                  ],
                  [
                    0.38530490208621226,
                    0.3671875
                  ],
                  [
                    0.3984375,
                    0.37450232736791
                  ],
                  [
                    0.4106976302368806,
                    0.3828125
                  ],
                  [
                    0.4140625,
                    0.3853990785377557
                  ],
                  [
                    0.4282821124539807,
                    0.3984375
                  ],
                  [
                    0.4296875,
                    0.3999522463994208
                  ],
                  [
                    0.44098845318883667,
                    0.4140625
                  ],
                  [
                    0.4453125,
                    0.4205373020589409
                  ],
                  [
                    0.450795147154198,
                    0.4296875
                  ],
                  [
                    0.4582815024832778,
                    0.4453125
                  ],
                  [
                    0.4609375,
                    0.4529158120138913
                  ],
                  [
                    0.46355875802707525,
                    0.4609375
                  ],
                  [
                    0.4669031694022235,
                    0.4765625
                  ],
                  [
                    0.4685955347508358,
                    0.4921875
                  ],
                  [
                    0.46853274861910227,
                    0.5078125
                  ],
                  [
                    0.46673297413725207,
                    0.5234375
                  ],
                  [
                    0.4632933607852011,
                    0.5390625
                  ],
                  [
                    0.4609375,
                    0.5461612747953856
                  ],
                  [
                    0.4579177528293742,
                    0.5546875
                  ],
                  [
                    0.4504081322924985,
                    0.5703125
                  ],
                  [
                    0.4453125,
                    0.5787674009065844
                  ],
                  [
                    0.4404902726295475,
                    0.5859375
                  ],
                  [
                    0.4296875,
                    0.5992957506910332
                  ],
                  [
                    0.42756332418564025,
                    0.6015625
                  ],
                  [
                    0.4140625,
                    0.6138474980051911
                  ],
                  [
                    0.4096935578280514,
                    0.6171875
                  ],
                  [
                    0.3984375,
                    0.6248005334441264
                  ],
                  [
                    0.38406561574299797,
                    0.6328125
                  ],
                  [
                    0.3828125,
                    0.6334509846748183
                  ],
                  [
                    0.3671875,
                    0.6393624513703102
                  ],
                  [
                    0.3515625,
                    0.6435928534646187
                  ],
                  [
                    0.3359375,
                    0.64607653949066
                  ],
                  [
                    0.3203125,
                    0.6468486974703028
                  ],
                  [
                    0.3046875,
                    0.6459264692489203
                  ],
                  [
                    0.2890625,
                    0.6432856703781543
                  ],
                  [
                    0.2734375,
                    0.6388980661194663
                  ],
                  [
                    0.2578125,
                    0.6328396129635043
                  ],
                  [
                    0.25776062997051447,
                    0.6328125
                  ],
                  [
                    0.2421875,
                    0.6238800320393328
                  ],
                  [
                    0.23256117171798427,
                    0.6171875
                  ],
                  [
                    0.2265625,
                    0.6124623930794875
                  ],
                  [
                    0.21490706121737066,
                    0.6015625
                  ],
                  [
                    0.2109375,
                    0.597206017358318
                  ],
                  [
                    0.20202307778521383,
                    0.5859375
                  ],
                  [
                    0.1953125,
                    0.575768094328882
                  ],
                  [
                    0.19207180596269655,
                    0.5703125
                  ],
                  [
                    0.18479036297098886,
                    0.5546875
                  ],
                  [
                    0.1796875,
                    0.5401136550967701
                  ],
                  [
                    0.17934096485607048,
                    0.5390625
                  ],
                  [
                    0.17601640815565037,
                    0.5234375
                  ],
                  [
                    0.17428357373016212,
                    0.5078125
                  ]
                ],
                [
                  [
                    0.35575283232871485,
                    0.3046875
                  ],
                  [
                    0.3583847740312104,
                    0.2890625
                  ],
                  [
                    0.36286959544169956,
                    0.2734375
                  ],
                  [
                    0.3671875,
                    0.26286664326406145
                  ],
                  [
                    0.36938835694746686,
                    0.2578125
                  ],
                  [
                    0.3782857094561712,
                    0.2421875
                  ],
                  [
                    0.3828125,
                    0.23578477965268685
                  ],
                  [
                    0.39011657472688677,
                    0.2265625
                  ],
                  [
                    0.3984375,
                    0.21775617783767057
                  ],
                  [
                    0.4059648046278358,
                    0.2109375
                  ],
                  [
                    0.4140625,
                    0.204508704925903
                  ],
                  [
                    0.4282662508790595,
                    0.1953125
                  ],
                  [
                    0.4296875,
                    0.19447405037626478
                  ],
                  [
                    0.4453125,
                    0.18706843485091787
                  ],
                  [
                    0.4609375,
                    0.1816844504593767
                  ],
                  [
                    0.46967281079687306,
                    0.1796875
                  ],
                  [
                    0.4765625,
                    0.17816648784181455
                  ],
                  [
                    0.4921875,
                    0.17637691039390024
                  ],
                  [
                    0.5078125,
                    0.17624138977279238
                  ],
                  [
                    0.5234375,
                    0.17778748731751093
                  ],
                  [
                    0.532520666561656,
                    0.1796875
                  ],
                  [
                    0.5390625,
                    0.1811047885094264
                  ],
                  [
                    0.5546875,
                    0.18633629537084978
                  ],
                  [
                    0.5703125,
                    0.1936315156185509
                  ],
                  [
                    0.5731653061972202,
                    0.1953125
                  ],
                  [
                    0.5859375,
                    0.2035565346106212
                  ],
                  [
                    0.5952093428031309,
                    0.2109375
                  ],
                  [
                    0.6015625,
                    0.21670280816826495
                  ],
                  [
                    0.6108376830077776,
                    0.2265625
                  ],
                  [
                    0.6171875,
                    0.23461011192766332
                  ],
                  [
                    0.622521271712878,
                    0.2421875
                  ],
                  [
                    0.6313516405493425,
                    0.2578125
                  ],
                  [
                    0.6328125,
                    0.261162099183836
                  ],
                  [
                    0.6378340332109975,
                    0.2734375
                  ],
                  [
                    0.6423562417478386,
                    0.2890625
                  ],
                  [
                    0.64509237140072,
                    0.3046875
                  ],
                  [
                    0.6461278442414822,
                    0.3203125
                  ],
                  [
                    0.6454959114315523,
                    0.3359375
                  ],
                  [
                    0.643134221696256,
                    0.3515625
                  ],
                  [
                    0.6389725766506394,
                    0.3671875
                  ],
                  [
                    0.6328829329112065,
                    0.3828125
                  ],
                  [
                    0.6328125,
                    0.38295256019684004
                  ],
                  [
                    0.6244249708332382,
                    0.3984375
                  ],
                  [
                    0.6171875,
                    0.4089909839359749
                  ],
                  [
                    0.6133103882857837,
                    0.4140625
                  ],
                  [
                    0.6015625,
                    0.4268934276294922
                  ],
                  [
                    0.5985889362626781,
                    0.4296875
                  ],
                  [
                    0.5859375,
                    0.4400379700844918
                  ],
                  [
                    0.5780704986790187,
                    0.4453125
                  ],
                  [
                    0.5703125,
                    0.45001816972215125
                  ],
                  [
                    0.5546875,
                    0.4574627575227166
                  ],
                  [
                    0.544788136818493,
                    0.4609375
                  ],
                  [
                    0.5390625,
                    0.4628331287960183
                  ],
                  [
                    0.5234375,
                    0.4662652910528587
                  ],
                  [
                    0.5078125,
                    0.4679713971338103
                  ],
                  [
                    0.4921875,
                    0.46788964832501884
                  ],
                  [
                    0.4765625,
                    0.46613455650279584
                  ],
                  [
                    0.4609375,
                    0.4625940719012283
                  ],
                  [
                    0.45605540713738485,
                    0.4609375
                  ],
                  [
                    0.4453125,
                    0.4570907610477634
                  ],
                  [
                    0.4296875,
                    0.44942557347706885
                  ],
                  [
                    0.4230268735987283,
                    0.4453125
                  ],
                  [
                    0.4140625,
                    0.4392253014729002
                  ],
                  [
                    0.4025136730442609,
                    0.4296875
                  ],
                  [
                    0.3984375,
                    0.4258317497274191
                  ],
                  [
                    0.38775119815022885,
                    0.4140625
                  ],
                  [
                    0.3828125,
                    0.40753137096951564
                  ],
                  [
                    0.3766586173610117,
                    0.3984375
                  ],
                  [
                    0.3682738198130445,
                    0.3828125
                  ],
                  [
                    0.3671875,
                    0.38015826419441195
                  ],
                  [
                    0.36219749963618736,
                    0.3671875
                  ],
                  [
                    0.3580264606374197,
                    0.3515625
                  ],
                  [
                    0.35560021680816534,
                    0.3359375
                  ],
                  [
                    0.3548449148262762,
                    0.3203125
                  ]
                ],
                [
                  [
                    0.5327822409186357,
                    0.4921875
                  ],
                  [
                    0.5347051319764333,
                    0.4765625
                  ],
                  [
                    0.5382873546911113,
                    0.4609375
                  ],
                  [
                    0.5390625,
                    0.4587175922732124
                  ],
                  [
                    0.5440621294472688,
                    0.4453125
                  ],
                  [
                    0.5517553657661823,
                    0.4296875
                  ],
                  [
                    0.5546875,
                    0.4249830402633303
                  ],
                  [
                    0.5622907141489557,
                    0.4140625
                  ],
                  [
                    0.5703125,
                    0.4044168280425703
                  ],
                  [
                    0.5760545643786131,
                    0.3984375
                  ],
                  [
                    0.5859375,
                    0.389591023834456
                  ],
                  [
                    0.5949193942372448,
                    0.3828125
                  ],
                  [
                    0.6015625,
                    0.37835535315401975
                  ],
                  [
                    0.6171875,
                    0.36988531893467236
                  ],
                  [
                    0.6237986684403868,
                    0.3671875
                  ],
                  [
                    0.6328125,
                    0.36377807961680836
                  ],
                  [
                    0.6484375,
                    0.3596619715694021
                  ],
                  [
                    0.6640625,
                    0.35725536238406586
                  ],
                  [
                    0.6796875,
                    0.35655854931568837
                  ],
                  [
                    0.6953125,
                    0.35762246593764596
                  ],
                  [
                    0.7109375,
                    0.36041308616073664
                  ],
                  [
                    0.7265625,
                    0.3649183437970523
                  ],
                  [
                    0.732093115179025,
                    0.3671875
                  ],
                  [
                    0.7421875,
                    0.3716706191834982
                  ],
                  [
                    0.7578125,
                    0.3806153409094782
                  ],
                  [
                    0.7608910191884563,
                    0.3828125
                  ],
                  [
                    0.7734375,
                    0.39294814226585617
                  ],
                  [
                    0.7792230778781828,
                    0.3984375
                  ],
                  [
                    0.7890625,
                    0.40928934408036804
                  ],
                  [
                    0.7928547061674718,
                    0.4140625
                  ],
                  [
                    0.8031714232103883,
                    0.4296875
                  ],
                  [
                    0.8046875,
                    0.43264540877837854
                  ],
                  [
                    0.8105794965962982,
                    0.4453125
                  ],
                  [
                    0.8160712523955078,
                    0.4609375
                  ],
                  [
                    0.8197377273269745,
                    0.4765625
                  ],
                  [
                    0.8203125,
                    0.4814857111243488
                  ],
                  [
                    0.8215297843128994,
                    0.4921875
                  ],
                  [
                    0.8216539382959794,
                    0.5078125
                  ],
                  [
                    0.8203125,
                    0.5213752622628025
                  ],
                  [
                    0.8201036656144439,
                    0.5234375
                  ],
                  [
                    0.8166548471195597,
                    0.5390625
                  ],
                  [
                    0.8113399628993989,
                    0.5546875
                  ],
                  [
                    0.8046875,
                    0.5693856846329303
                  ],
                  [
                    0.8042237248383164,
                    0.5703125
                  ],
                  [
                    0.7939369581688102,
                    0.5859375
                  ],
                  [
                    0.7890625,
                    0.5921090604103523
                  ],
                  [
                    0.780531106116659,
                    0.6015625
                  ],
                  [
                    0.7734375,
                    0.6083024767189239
                  ],
                  [
                    0.7624379149662369,
                    0.6171875
                  ],
                  [
                    0.7578125,
                    0.6204901482690018
                  ],
                  [
                    0.7421875,
                    0.6295372797753711
                  ],
                  [
                    0.7348329791495155,
                    0.6328125
                  ],
                  [
                    0.7265625,
                    0.6362091827405759
                  ],
                  [
                    0.7109375,
                    0.6407920492745102
                  ],
                  [
                    0.6953125,
                    0.6436410141790615
                  ],
                  [
                    0.6796875,
                    0.6447608728093922
                  ],
                  [
                    0.6640625,
                    0.6441249037160829
                  ],
                  [
                    0.6484375,
                    0.6417461184030876
                  ],
                  [
                    0.6328125,
                    0.6376167462760616
                  ],
                  [
                    0.6199789256076902,
                    0.6328125
                  ],
                  [
                    0.6171875,
                    0.6316801901280485
                  ],
                  [
                    0.6015625,
                    0.6230817623681493
                  ],
                  [
                    0.5928450140085957,
                    0.6171875
                  ],
                  [
                    0.5859375,
                    0.6119099244086753
                  ],
                  [
                    0.5745590401341948,
                    0.6015625
                  ],
                  [
                    0.5703125,
                    0.5970500929439776
                  ],
                  [
                    0.5612478715150856,
                    0.5859375
                  ],
                  [
                    0.5546875,
                    0.5763486859037396
                  ],
                  [
                    0.550981896869717,
                    0.5703125
                  ],
                  [
                    0.543374886446795,
                    0.5546875
                  ],
                  [
                    0.5390625,
                    0.5428160082999958
                  ],
                  [
                    0.5377879814456431,
                    0.5390625
                  ],
                  [
                    0.5343771675307828,
                    0.5234375
                  ],
                  [
                    0.5326627916231461,
                    0.5078125
                  ]
                ]
              ],
              "maximum_courant": 0.35,
              "maximum_interface_error": 0.008471287192947846,
              "maximum_reinitialization_area_jump": 0.00014274373172039334,
              "maximum_relative_area_error": 0.07629195525828647,
              "mode": "redistance",
              "n": 64,
              "observed_order": 2.011399629875948,
              "pseudo_steps": 50,
              "redistance_calls": 10,
              "redistance_log": [
                {
                  "area_after": 0.0701406971938664,
                  "area_before": 0.0702672122878987,
                  "area_change": -0.00012651509403230343,
                  "interface_error_after": 0.0009418456320140489,
                  "interface_error_before": 0.0008402773191256152,
                  "time": 0.1
                },
                {
                  "area_after": 0.06962250497217563,
                  "area_before": 0.06974454986333134,
                  "area_change": -0.00012204489115570649,
                  "interface_error_after": 0.0017921441771780178,
                  "interface_error_before": 0.001655444768833031,
                  "time": 0.2
                },
                {
                  "area_after": 0.06907942072433719,
                  "area_before": 0.06920582111007967,
                  "area_change": -0.00012640038574247836,
                  "interface_error_after": 0.0023924212783613397,
                  "interface_error_before": 0.002231907599691302,
                  "time": 0.3
                },
                {
                  "area_after": 0.06853788550683068,
                  "area_before": 0.06867133188844042,
                  "area_change": -0.0001334463816097392,
                  "interface_error_after": 0.00337982751055102,
                  "interface_error_before": 0.003233260422935258,
                  "time": 0.4
                },
                {
                  "area_after": 0.06800007548289504,
                  "area_before": 0.06813523273057354,
                  "area_change": -0.00013515724767849957,
                  "interface_error_after": 0.004149499137757751,
                  "interface_error_before": 0.004056297834844319,
                  "time": 0.5
                },
                {
                  "area_after": 0.06745539640150217,
                  "area_before": 0.06759123833723968,
                  "area_change": -0.0001358419357375129,
                  "interface_error_after": 0.0047779886119466985,
                  "interface_error_before": 0.004760106180080964,
                  "time": 0.6
                },
                {
                  "area_after": 0.06691956591225076,
                  "area_before": 0.06705815908332113,
                  "area_change": -0.0001385931710703725,
                  "interface_error_after": 0.005970287461148832,
                  "interface_error_before": 0.005845404021938366,
                  "time": 0.7
                },
                {
                  "area_after": 0.06637427570802477,
                  "area_before": 0.06651182727659347,
                  "area_change": -0.00013755156856869177,
                  "interface_error_after": 0.006596156704935963,
                  "interface_error_before": 0.006513689390859223,
                  "time": 0.8
                },
                {
                  "area_after": 0.0658436028303545,
                  "area_before": 0.06597026987955752,
                  "area_change": -0.00012666704920302752,
                  "interface_error_after": 0.007512297287529501,
                  "interface_error_before": 0.007334899523222388,
                  "time": 0.9
                },
                {
                  "area_after": 0.06529307416700308,
                  "area_before": 0.06543581789872348,
                  "area_change": -0.00014274373172039334,
                  "interface_error_after": 0.008471287192947846,
                  "interface_error_before": 0.008456305910226669,
                  "time": 1
                }
              ],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.070554024078708,
                  "band_distance_gradient_rms": 0.0017211580684210444,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 78,
                  "interface_max_radial_error": 0.00017372472974241937,
                  "interface_rms_radial_error": 6.473670971569131e-05,
                  "relative_area_bias": -0.0018647389199123454,
                  "time": 0.0
                },
                {
                  "area": 0.06938695509707662,
                  "band_distance_gradient_rms": 0.010356791725145292,
                  "band_phi_rms_error": 0.0013826148076715198,
                  "crossing_count": 78,
                  "interface_max_radial_error": 0.002157150811681219,
                  "interface_rms_radial_error": 0.0013664686098412856,
                  "relative_area_bias": -0.018375387573766444,
                  "time": 0.25
                },
                {
                  "area": 0.06800007548289504,
                  "band_distance_gradient_rms": 0.011892396764837858,
                  "band_phi_rms_error": 0.0030074437030898956,
                  "crossing_count": 74,
                  "interface_max_radial_error": 0.004149499137757751,
                  "interface_rms_radial_error": 0.0029170687325461,
                  "relative_area_bias": -0.03799572055780032,
                  "time": 0.5
                },
                {
                  "area": 0.0666934750631573,
                  "band_distance_gradient_rms": 0.009809645343802504,
                  "band_phi_rms_error": 0.004443585649484817,
                  "crossing_count": 74,
                  "interface_max_radial_error": 0.006447444950595738,
                  "interface_rms_radial_error": 0.0044520618295809085,
                  "relative_area_bias": -0.056480335264218584,
                  "time": 0.75
                },
                {
                  "area": 0.06529307416700308,
                  "band_distance_gradient_rms": 0.010992051883014047,
                  "band_phi_rms_error": 0.00611789050799152,
                  "crossing_count": 74,
                  "interface_max_radial_error": 0.008471287192947846,
                  "interface_rms_radial_error": 0.006055524290578028,
                  "relative_area_bias": -0.07629195525828647,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 1140,
              "volume_correction_count": 0
            },
            {
              "contours": [
                [
                  [
                    0.5300509030376759,
                    0.49609375
                  ],
                  [
                    0.5304587662929479,
                    0.48828125
                  ],
                  [
                    0.5312778714993706,
                    0.48046875
                  ],
                  [
                    0.5325148394491381,
                    0.47265625
                  ],
                  [
                    0.5341792724989858,
                    0.46484375
                  ],
                  [
                    0.53515625,
                    0.4611911969991665
                  ],
                  [
                    0.5362883340592055,
                    0.45703125
                  ],
                  [
                    0.5388634887111767,
                    0.44921875
                  ],
                  [
                    0.5419212992406178,
                    0.44140625
                  ],
                  [
                    0.54296875,
                    0.4390749842171776
                  ],
                  [
                    0.5455100769866921,
                    0.43359375
                  ],
                  [
                    0.5496551082602302,
                    0.42578125
                  ],
                  [
                    0.55078125,
                    0.4238798165087803
                  ],
                  [
                    0.554436017980711,
                    0.41796875
                  ],
                  [
                    0.55859375,
                    0.41194696494867566
                  ],
                  [
                    0.5598959980618814,
                    0.41015625
                  ],
                  [
                    0.5661472128155888,
                    0.40234375
                  ],
                  [
                    0.56640625,
                    0.40204484956975467
                  ],
                  [
                    0.5733536013436307,
                    0.39453125
                  ],
                  [
                    0.57421875,
                    0.39366367438751887
                  ],
                  [
                    0.5816845538055454,
                    0.38671875
                  ],
                  [
                    0.58203125,
                    0.3864165940125818
                  ],
                  [
                    0.58984375,
                    0.38012985498006485
                  ],
                  [
                    0.591515587812092,
                    0.37890625
                  ],
                  [
                    0.59765625,
                    0.37464081209414374
                  ],
                  [
                    0.6033554475915118,
                    0.37109375
                  ],
                  [
                    0.60546875,
                    0.36983427820120135
                  ],
                  [
                    0.61328125,
                    0.36566460052559735
                  ],
                  [
                    0.6183837338618546,
                    0.36328125
                  ],
                  [
                    0.62109375,
                    0.3620549117791711
                  ],
                  [
                    0.62890625,
                    0.3589763610020208
                  ],
                  [
                    0.63671875,
                    0.3563817979974162
                  ],
                  [
                    0.640039624954555,
                    0.35546875
                  ],
                  [
                    0.64453125,
                    0.35425524029810196
                  ],
                  [
                    0.65234375,
                    0.35257322535364555
                  ],
                  [
                    0.66015625,
                    0.35131927314844913
                  ],
                  [
                    0.66796875,
                    0.35048358963296317
                  ],
                  [
                    0.67578125,
                    0.3500593729194504
                  ],
                  [
                    0.68359375,
                    0.35004308162207387
                  ],
                  [
                    0.69140625,
                    0.35043457851897825
                  ],
                  [
                    0.69921875,
                    0.3512371361736305
                  ],
                  [
                    0.70703125,
                    0.3524573039854573
                  ],
                  [
                    0.71484375,
                    0.35410464906084593
                  ],
                  [
                    0.7199734682825375,
                    0.35546875
                  ],
                  [
                    0.72265625,
                    0.3561945387823839
                  ],
                  [
                    0.73046875,
                    0.3587512564911068
                  ],
                  [
                    0.73828125,
                    0.3617903275760697
                  ],
                  [
                    0.7416085761160602,
                    0.36328125
                  ],
                  [
                    0.74609375,
                    0.36535508698673913
                  ],
                  [
                    0.75390625,
                    0.36947988774182816
                  ],
                  [
                    0.7566355559661804,
                    0.37109375
                  ],
                  [
                    0.76171875,
                    0.37423175392008484
                  ],
                  [
                    0.7684964801100058,
                    0.37890625
                  ],
                  [
                    0.76953125,
                    0.37965799527651173
                  ],
                  [
                    0.77734375,
                    0.38588680048512564
                  ],
                  [
                    0.7783041156646613,
                    0.38671875
                  ],
                  [
                    0.78515625,
                    0.39305298617679085
                  ],
                  [
                    0.7866386723773244,
                    0.39453125
                  ],
                  [
                    0.79296875,
                    0.4013375798285563
                  ],
                  [
                    0.7938453173575318,
                    0.40234375
                  ],
                  [
                    0.800109609793604,
                    0.41015625
                  ],
                  [
                    0.80078125,
                    0.4110748381364321
                  ],
                  [
                    0.8055647045429205,
                    0.41796875
                  ],
                  [
                    0.80859375,
                    0.4228431144773486
                  ],
                  [
                    0.810342026467768,
                    0.42578125
                  ],
                  [
                    0.8144914181950959,
                    0.43359375
                  ],
                  [
                    0.81640625,
                    0.43770427977271487
                  ],
                  [
                    0.8180769637428731,
                    0.44140625
                  ],
                  [
                    0.8211367249616306,
                    0.44921875
                  ],
                  [
                    0.8237128016579838,
                    0.45703125
                  ],
                  [
                    0.82421875,
                    0.4588822273436191
                  ],
                  [
                    0.8258201198276843,
                    0.46484375
                  ],
                  [
                    0.8274850150978003,
                    0.47265625
                  ],
                  [
                    0.828722141720131,
                    0.48046875
                  ],
                  [
                    0.8295412598818822,
                    0.48828125
                  ],
                  [
                    0.8299491010752237,
                    0.49609375
                  ],
                  [
                    0.8299491010752237,
                    0.50390625
                  ],
                  [
                    0.8295412598818822,
                    0.51171875
                  ],
                  [
                    0.828722141720131,
                    0.51953125
                  ],
                  [
                    0.8274850150978003,
                    0.52734375
                  ],
                  [
                    0.8258201198276843,
                    0.53515625
                  ],
                  [
                    0.82421875,
                    0.541117772656381
                  ],
                  [
                    0.8237128016579838,
                    0.54296875
                  ],
                  [
                    0.8211367249616306,
                    0.55078125
                  ],
                  [
                    0.8180769637428731,
                    0.55859375
                  ],
                  [
                    0.81640625,
                    0.5622957202272851
                  ],
                  [
                    0.8144914181950959,
                    0.56640625
                  ],
                  [
                    0.810342026467768,
                    0.57421875
                  ],
                  [
                    0.80859375,
                    0.5771568855226514
                  ],
                  [
                    0.8055647045429205,
                    0.58203125
                  ],
                  [
                    0.80078125,
                    0.5889251618635679
                  ],
                  [
                    0.800109609793604,
                    0.58984375
                  ],
                  [
                    0.7938453173575318,
                    0.59765625
                  ],
                  [
                    0.79296875,
                    0.5986624201714437
                  ],
                  [
                    0.7866386723773244,
                    0.60546875
                  ],
                  [
                    0.78515625,
                    0.6069470138232091
                  ],
                  [
                    0.7783041156646613,
                    0.61328125
                  ],
                  [
                    0.77734375,
                    0.6141131995148744
                  ],
                  [
                    0.76953125,
                    0.6203420047234882
                  ],
                  [
                    0.7684964801100058,
                    0.62109375
                  ],
                  [
                    0.76171875,
                    0.6257682460799151
                  ],
                  [
                    0.7566355559661804,
                    0.62890625
                  ],
                  [
                    0.75390625,
                    0.6305201122581718
                  ],
                  [
                    0.74609375,
                    0.6346449130132609
                  ],
                  [
                    0.7416085761160602,
                    0.63671875
                  ],
                  [
                    0.73828125,
                    0.6382096724239302
                  ],
                  [
                    0.73046875,
                    0.6412487435088932
                  ],
                  [
                    0.72265625,
                    0.6438054612176161
                  ],
                  [
                    0.7199734682825375,
                    0.64453125
                  ],
                  [
                    0.71484375,
                    0.6458953509391541
                  ],
                  [
                    0.70703125,
                    0.6475426960145427
                  ],
                  [
                    0.69921875,
                    0.6487628638263695
                  ],
                  [
                    0.69140625,
                    0.6495654214810217
                  ],
                  [
                    0.68359375,
                    0.6499569183779261
                  ],
                  [
                    0.67578125,
                    0.6499406270805497
                  ],
                  [
                    0.66796875,
                    0.6495164103670368
                  ],
                  [
                    0.66015625,
                    0.6486807268515509
                  ],
                  [
                    0.65234375,
                    0.6474267746463545
                  ],
                  [
                    0.64453125,
                    0.645744759701898
                  ],
                  [
                    0.640039624954555,
                    0.64453125
                  ],
                  [
                    0.63671875,
                    0.6436182020025838
                  ],
                  [
                    0.62890625,
                    0.6410236389979792
                  ],
                  [
                    0.62109375,
                    0.6379450882208288
                  ],
                  [
                    0.6183837338618546,
                    0.63671875
                  ],
                  [
                    0.61328125,
                    0.6343353994744027
                  ],
                  [
                    0.60546875,
                    0.6301657217987987
                  ],
                  [
                    0.6033554475915118,
                    0.62890625
                  ],
                  [
                    0.59765625,
                    0.6253591879058562
                  ],
                  [
                    0.591515587812092,
                    0.62109375
                  ],
                  [
                    0.58984375,
                    0.6198701450199352
                  ],
                  [
                    0.58203125,
                    0.6135834059874182
                  ],
                  [
                    0.5816845538055454,
                    0.61328125
                  ],
                  [
                    0.57421875,
                    0.6063363256124812
                  ],
                  [
                    0.5733536013436307,
                    0.60546875
                  ],
                  [
                    0.56640625,
                    0.5979551504302454
                  ],
                  [
                    0.5661472128155888,
                    0.59765625
                  ],
                  [
                    0.5598959980618814,
                    0.58984375
                  ],
                  [
                    0.55859375,
                    0.5880530350513243
                  ],
                  [
                    0.554436017980711,
                    0.58203125
                  ],
                  [
                    0.55078125,
                    0.5761201834912197
                  ],
                  [
                    0.5496551082602302,
                    0.57421875
                  ],
                  [
                    0.5455100769866921,
                    0.56640625
                  ],
                  [
                    0.54296875,
                    0.5609250157828224
                  ],
                  [
                    0.5419212992406178,
                    0.55859375
                  ],
                  [
                    0.5388634887111767,
                    0.55078125
                  ],
                  [
                    0.5362883340592055,
                    0.54296875
                  ],
                  [
                    0.53515625,
                    0.5388088030008336
                  ],
                  [
                    0.5341792724989858,
                    0.53515625
                  ],
                  [
                    0.5325148394491381,
                    0.52734375
                  ],
                  [
                    0.5312778714993706,
                    0.51953125
                  ],
                  [
                    0.5304587662929479,
                    0.51171875
                  ],
                  [
                    0.5300509030376759,
                    0.50390625
                  ]
                ],
                [
                  [
                    0.35038981762703214,
                    0.67578125
                  ],
                  [
                    0.3508013719394977,
                    0.66796875
                  ],
                  [
                    0.3516248856068264,
                    0.66015625
                  ],
                  [
                    0.3528630542429064,
                    0.65234375
                  ],
                  [
                    0.35452906293084113,
                    0.64453125
                  ],
                  [
                    0.35546875,
                    0.6410350767433949
                  ],
                  [
                    0.356650714506457,
                    0.63671875
                  ],
                  [
                    0.3592441114760643,
                    0.62890625
                  ],
                  [
                    0.36232053669362835,
                    0.62109375
                  ],
                  [
                    0.36328125,
                    0.618966439506575
                  ],
                  [
                    0.3659316672667683,
                    0.61328125
                  ],
                  [
                    0.3700990271209841,
                    0.60546875
                  ],
                  [
                    0.37109375,
                    0.6037962386888264
                  ],
                  [
                    0.374906569043154,
                    0.59765625
                  ],
                  [
                    0.37890625,
                    0.5918828206613738
                  ],
                  [
                    0.380394459710443,
                    0.58984375
                  ],
                  [
                    0.3866706564264804,
                    0.58203125
                  ],
                  [
                    0.38671875,
                    0.5819759388073211
                  ],
                  [
                    0.3939103820948975,
                    0.57421875
                  ],
                  [
                    0.39453125,
                    0.5735978882225404
                  ],
                  [
                    0.40228117383706496,
                    0.56640625
                  ],
                  [
                    0.40234375,
                    0.5663519043966943
                  ],
                  [
                    0.41015625,
                    0.560083799957073
                  ],
                  [
                    0.412201382085087,
                    0.55859375
                  ],
                  [
                    0.41796875,
                    0.5546141686208428
                  ],
                  [
                    0.4241674000469509,
                    0.55078125
                  ],
                  [
                    0.42578125,
                    0.5498272669299649
                  ],
                  [
                    0.43359375,
                    0.5456900734182136
                  ],
                  [
                    0.43945845006776124,
                    0.54296875
                  ],
                  [
                    0.44140625,
                    0.542095535876486
                  ],
                  [
                    0.44921875,
                    0.5390446128145935
                  ],
                  [
                    0.45703125,
                    0.5364655994691246
                  ],
                  [
                    0.4618280759043196,
                    0.53515625
                  ],
                  [
                    0.46484375,
                    0.5343518461912149
                  ],
                  [
                    0.47265625,
                    0.5326857878584426
                  ],
                  [
                    0.48046875,
                    0.5314396018033195
                  ],
                  [
                    0.48828125,
                    0.53061595483934
                  ],
                  [
                    0.49609375,
                    0.5302078209584004
                  ],
                  [
                    0.50390625,
                    0.5302059281203138
                  ],
                  [
                    0.51171875,
                    0.530615121439303
                  ],
                  [
                    0.51953125,
                    0.5314408230274609
                  ],
                  [
                    0.52734375,
                    0.5326801998196518
                  ],
                  [
                    0.53515625,
                    0.5343483303593397
                  ],
                  [
                    0.5381699195515663,
                    0.53515625
                  ],
                  [
                    0.54296875,
                    0.5364671520494543
                  ],
                  [
                    0.55078125,
                    0.5390568402124722
                  ],
                  [
                    0.55859375,
                    0.5421319937399572
                  ],
                  [
                    0.560449188946805,
                    0.54296875
                  ],
                  [
                    0.56640625,
                    0.5457427586812599
                  ],
                  [
                    0.57421875,
                    0.5499039252682519
                  ],
                  [
                    0.5756973557930009,
                    0.55078125
                  ],
                  [
                    0.58203125,
                    0.5547065137009816
                  ],
                  [
                    0.5876518688163072,
                    0.55859375
                  ],
                  [
                    0.58984375,
                    0.5601910846677373
                  ],
                  [
                    0.5975916193765813,
                    0.56640625
                  ],
                  [
                    0.59765625,
                    0.5664613910588338
                  ],
                  [
                    0.60546875,
                    0.5736924025963992
                  ],
                  [
                    0.6059961476239492,
                    0.57421875
                  ],
                  [
                    0.6132599708040857,
                    0.58203125
                  ],
                  [
                    0.61328125,
                    0.5820560810691081
                  ],
                  [
                    0.6195454879119459,
                    0.58984375
                  ],
                  [
                    0.62109375,
                    0.5919646070274452
                  ],
                  [
                    0.6250310508395018,
                    0.59765625
                  ],
                  [
                    0.62890625,
                    0.603912831760446
                  ],
                  [
                    0.6298282136805498,
                    0.60546875
                  ],
                  [
                    0.6339789953049705,
                    0.61328125
                  ],
                  [
                    0.63671875,
                    0.6191803209794795
                  ],
                  [
                    0.6375790479297101,
                    0.62109375
                  ],
                  [
                    0.6406438781122785,
                    0.62890625
                  ],
                  [
                    0.6432294586508803,
                    0.63671875
                  ],
                  [
                    0.64453125,
                    0.6414800694080875
                  ],
                  [
                    0.6453498267645428,
                    0.64453125
                  ],
                  [
                    0.6470232078254631,
                    0.65234375
                  ],
                  [
                    0.6482709460675968,
                    0.66015625
                  ],
                  [
                    0.6491028848618713,
                    0.66796875
                  ],
                  [
                    0.649525664165129,
                    0.67578125
                  ],
                  [
                    0.6495424732791952,
                    0.68359375
                  ],
                  [
                    0.6491518054197174,
                    0.69140625
                  ],
                  [
                    0.6483492583376036,
                    0.69921875
                  ],
                  [
                    0.6471324131680433,
                    0.70703125
                  ],
                  [
                    0.6454863452718692,
                    0.71484375
                  ],
                  [
                    0.64453125,
                    0.7184351792970128
                  ],
                  [
                    0.6433879036498631,
                    0.72265625
                  ],
                  [
                    0.6408174909989078,
                    0.73046875
                  ],
                  [
                    0.6377620442679554,
                    0.73828125
                  ],
                  [
                    0.63671875,
                    0.7406035505900478
                  ],
                  [
                    0.6341720911544233,
                    0.74609375
                  ],
                  [
                    0.6300258641570823,
                    0.75390625
                  ],
                  [
                    0.62890625,
                    0.7557961710374408
                  ],
                  [
                    0.6252427178294782,
                    0.76171875
                  ],
                  [
                    0.62109375,
                    0.7677277877944716
                  ],
                  [
                    0.61978202904596,
                    0.76953125
                  ],
                  [
                    0.6135315568431224,
                    0.77734375
                  ],
                  [
                    0.61328125,
                    0.7776326014691187
                  ],
                  [
                    0.606325220164835,
                    0.78515625
                  ],
                  [
                    0.60546875,
                    0.7860148968968542
                  ],
                  [
                    0.5979901063519037,
                    0.79296875
                  ],
                  [
                    0.59765625,
                    0.7932593342399029
                  ],
                  [
                    0.58984375,
                    0.7995348354382018
                  ],
                  [
                    0.5881370575777795,
                    0.80078125
                  ],
                  [
                    0.58203125,
                    0.8050073531984431
                  ],
                  [
                    0.576246481406294,
                    0.80859375
                  ],
                  [
                    0.57421875,
                    0.8097961535415983
                  ],
                  [
                    0.56640625,
                    0.8139432605792485
                  ],
                  [
                    0.5611031389811753,
                    0.81640625
                  ],
                  [
                    0.55859375,
                    0.8175341568330062
                  ],
                  [
                    0.55078125,
                    0.8205914154323708
                  ],
                  [
                    0.54296875,
                    0.8231687399572851
                  ],
                  [
                    0.5391217557079909,
                    0.82421875
                  ],
                  [
                    0.53515625,
                    0.8252807098942061
                  ],
                  [
                    0.52734375,
                    0.826947638901417
                  ],
                  [
                    0.51953125,
                    0.8281889595006343
                  ],
                  [
                    0.51171875,
                    0.829014407630056
                  ],
                  [
                    0.50390625,
                    0.8294305627806332
                  ],
                  [
                    0.49609375,
                    0.829440458808884
                  ],
                  [
                    0.48828125,
                    0.8290425902461545
                  ],
                  [
                    0.48046875,
                    0.828232198300166
                  ],
                  [
                    0.47265625,
                    0.827003064524419
                  ],
                  [
                    0.46484375,
                    0.8253456449172965
                  ],
                  [
                    0.4606233174510005,
                    0.82421875
                  ],
                  [
                    0.45703125,
                    0.8232416589516832
                  ],
                  [
                    0.44921875,
                    0.8206682966751094
                  ],
                  [
                    0.44140625,
                    0.817610800342695
                  ],
                  [
                    0.43873043402488443,
                    0.81640625
                  ],
                  [
                    0.43359375,
                    0.8140176976556674
                  ],
                  [
                    0.42578125,
                    0.8098664109889937
                  ],
                  [
                    0.42363788896570653,
                    0.80859375
                  ],
                  [
                    0.41796875,
                    0.8050782088361796
                  ],
                  [
                    0.41175800472053636,
                    0.80078125
                  ],
                  [
                    0.41015625,
                    0.7996136441760537
                  ],
                  [
                    0.40234375,
                    0.7933532681550736
                  ],
                  [
                    0.40190122003723555,
                    0.79296875
                  ],
                  [
                    0.39453125,
                    0.7861334430233774
                  ],
                  [
                    0.3935547997049234,
                    0.78515625
                  ],
                  [
                    0.38671875,
                    0.7777751714343661
                  ],
                  [
                    0.3863446245255714,
                    0.77734375
                  ],
                  [
                    0.3800979768045359,
                    0.76953125
                  ],
                  [
                    0.37890625,
                    0.767891811493698
                  ],
                  [
                    0.37465102196493344,
                    0.76171875
                  ],
                  [
                    0.37109375,
                    0.7559545388187038
                  ],
                  [
                    0.3698838978260475,
                    0.75390625
                  ],
                  [
                    0.36575532185701903,
                    0.74609375
                  ],
                  [
                    0.36328125,
                    0.7407389067279393
                  ],
                  [
                    0.36218168245144616,
                    0.73828125
                  ],
                  [
                    0.3591400786038709,
                    0.73046875
                  ],
                  [
                    0.3565777004178193,
                    0.72265625
                  ],
                  [
                    0.35546875,
                    0.718563075164495
                  ],
                  [
                    0.3544795126867957,
                    0.71484375
                  ],
                  [
                    0.3528258468188687,
                    0.70703125
                  ],
                  [
                    0.3515978662062239,
                    0.69921875
                  ],
                  [
                    0.350786456545624,
                    0.69140625
                  ],
                  [
                    0.35038503425642425,
                    0.68359375
                  ]
                ],
                [
                  [
                    0.17110160081114678,
                    0.49609375
                  ],
                  [
                    0.17150901006112731,
                    0.48828125
                  ],
                  [
                    0.17232703139896494,
                    0.48046875
                  ],
                  [
                    0.17355811498700774,
                    0.47265625
                  ],
                  [
                    0.1752015140660766,
                    0.46484375
                  ],
                  [
                    0.17578125,
                    0.46267238021054435
                  ],
                  [
                    0.17732622947843799,
                    0.45703125
                  ],
                  [
                    0.17991891870923507,
                    0.44921875
                  ],
                  [
                    0.18293852253841109,
                    0.44140625
                  ],
                  [
                    0.18359375,
                    0.439950986520207
                  ],
                  [
                    0.1865746784053728,
                    0.43359375
                  ],
                  [
                    0.1906830869161248,
                    0.42578125
                  ],
                  [
                    0.19140625,
                    0.42456392287208716
                  ],
                  [
                    0.19553174740054924,
                    0.41796875
                  ],
                  [
                    0.19921875,
                    0.412596223070034
                  ],
                  [
                    0.20099384090058997,
                    0.41015625
                  ],
                  [
                    0.20703125,
                    0.4025590373891303
                  ],
                  [
                    0.20721461792220844,
                    0.40234375
                  ],
                  [
                    0.21446989519159593,
                    0.39453125
                  ],
                  [
                    0.21484375,
                    0.3941572789485694
                  ],
                  [
                    0.22265625,
                    0.38689572394207195
                  ],
                  [
                    0.22286376394342888,
                    0.38671875
                  ],
                  [
                    0.23046875,
                    0.3806672752890915
                  ],
                  [
                    0.23288526685846836,
                    0.37890625
                  ],
                  [
                    0.23828125,
                    0.3751969117017698
                  ],
                  [
                    0.24482788341055606,
                    0.37109375
                  ],
                  [
                    0.24609375,
                    0.3703403935871132
                  ],
                  [
                    0.25390625,
                    0.3662229100358413
                  ],
                  [
                    0.2601709079208738,
                    0.36328125
                  ],
                  [
                    0.26171875,
                    0.3625834728554957
                  ],
                  [
                    0.26953125,
                    0.3595600221503873
                  ],
                  [
                    0.27734375,
                    0.35696605825405264
                  ],
                  [
                    0.28281579449217814,
                    0.35546875
                  ],
                  [
                    0.28515625,
                    0.3548444035558847
                  ],
                  [
                    0.29296875,
                    0.3532011750124785
                  ],
                  [
                    0.30078125,
                    0.35196939461184695
                  ],
                  [
                    0.30859375,
                    0.3511498376150911
                  ],
                  [
                    0.31640625,
                    0.35074005468205394
                  ],
                  [
                    0.32421875,
                    0.3507436862374994
                  ],
                  [
                    0.33203125,
                    0.3511608503064912
                  ],
                  [
                    0.33984375,
                    0.35198663125787893
                  ],
                  [
                    0.34765625,
                    0.35322575847560816
                  ],
                  [
                    0.35546875,
                    0.3548764430024768
                  ],
                  [
                    0.3576782361273653,
                    0.35546875
                  ],
                  [
                    0.36328125,
                    0.357009781799396
                  ],
                  [
                    0.37109375,
                    0.35961586002504603
                  ],
                  [
                    0.37890625,
                    0.36264901497944707
                  ],
                  [
                    0.38030646744444574,
                    0.36328125
                  ],
                  [
                    0.38671875,
                    0.3662956088757313
                  ],
                  [
                    0.39453125,
                    0.37040960551062374
                  ],
                  [
                    0.39568136275711385,
                    0.37109375
                  ],
                  [
                    0.40234375,
                    0.3752679755880147
                  ],
                  [
                    0.4076359237240001,
                    0.37890625
                  ],
                  [
                    0.41015625,
                    0.3807432576960412
                  ],
                  [
                    0.41766254933777575,
                    0.38671875
                  ],
                  [
                    0.41796875,
                    0.38697983599595703
                  ],
                  [
                    0.42578125,
                    0.39423226515659743
                  ],
                  [
                    0.4260804281084918,
                    0.39453125
                  ],
                  [
                    0.4333436023439569,
                    0.40234375
                  ],
                  [
                    0.43359375,
                    0.402636847187784
                  ],
                  [
                    0.4395817079546732,
                    0.41015625
                  ],
                  [
                    0.44140625,
                    0.41265861413150995
                  ],
                  [
                    0.4450577242829922,
                    0.41796875
                  ],
                  [
                    0.44921875,
                    0.4246040267944204
                  ],
                  [
                    0.44991964702254394,
                    0.42578125
                  ],
                  [
                    0.4540409360678876,
                    0.43359375
                  ],
                  [
                    0.45703125,
                    0.4399387274829463
                  ],
                  [
                    0.45769525115375503,
                    0.44140625
                  ],
                  [
                    0.4607337192068707,
                    0.44921875
                  ],
                  [
                    0.46334580302843964,
                    0.45703125
                  ],
                  [
                    0.46484375,
                    0.46245460178831965
                  ],
                  [
                    0.46548636571390667,
                    0.46484375
                  ],
                  [
                    0.4671422620752895,
                    0.47265625
                  ],
                  [
                    0.46838856437099147,
                    0.48046875
                  ],
                  [
                    0.4692216481642864,
                    0.48828125
                  ],
                  [
                    0.46963534413311897,
                    0.49609375
                  ],
                  [
                    0.4696208750448222,
                    0.50390625
                  ],
                  [
                    0.4691895840179702,
                    0.51171875
                  ],
                  [
                    0.46834862803144073,
                    0.51953125
                  ],
                  [
                    0.46709125054114786,
                    0.52734375
                  ],
                  [
                    0.46542227920189855,
                    0.53515625
                  ],
                  [
                    0.46484375,
                    0.5372969455617828
                  ],
                  [
                    0.4632706565934231,
                    0.54296875
                  ],
                  [
                    0.460649972154315,
                    0.55078125
                  ],
                  [
                    0.45760352178851293,
                    0.55859375
                  ],
                  [
                    0.45703125,
                    0.5598552944481932
                  ],
                  [
                    0.4539366892413218,
                    0.56640625
                  ],
                  [
                    0.4498096387589262,
                    0.57421875
                  ],
                  [
                    0.44921875,
                    0.5752090407772731
                  ],
                  [
                    0.4449310003675786,
                    0.58203125
                  ],
                  [
                    0.44140625,
                    0.5871447365133518
                  ],
                  [
                    0.4394335935073183,
                    0.58984375
                  ],
                  [
                    0.43359375,
                    0.5971603633542858
                  ],
                  [
                    0.433169875054751,
                    0.59765625
                  ],
                  [
                    0.42590974029967926,
                    0.60546875
                  ],
                  [
                    0.42578125,
                    0.6055970488809044
                  ],
                  [
                    0.41796875,
                    0.6128334300675801
                  ],
                  [
                    0.4174430362616197,
                    0.61328125
                  ],
                  [
                    0.41015625,
                    0.6190786577048187
                  ],
                  [
                    0.40739083495204786,
                    0.62109375
                  ],
                  [
                    0.40234375,
                    0.6245636727571607
                  ],
                  [
                    0.3954165260245594,
                    0.62890625
                  ],
                  [
                    0.39453125,
                    0.629433137395595
                  ],
                  [
                    0.38671875,
                    0.6335439037438172
                  ],
                  [
                    0.37996829617064937,
                    0.63671875
                  ],
                  [
                    0.37890625,
                    0.6371983962065195
                  ],
                  [
                    0.37109375,
                    0.6402235487340531
                  ],
                  [
                    0.36328125,
                    0.6428228453966368
                  ],
                  [
                    0.35707084418874463,
                    0.64453125
                  ],
                  [
                    0.35546875,
                    0.64496091984002
                  ],
                  [
                    0.34765625,
                    0.6466100110254671
                  ],
                  [
                    0.33984375,
                    0.6478475055397542
                  ],
                  [
                    0.33203125,
                    0.6486727375141688
                  ],
                  [
                    0.32421875,
                    0.6490883254545133
                  ],
                  [
                    0.31640625,
                    0.6490904933363045
                  ],
                  [
                    0.30859375,
                    0.6486785615974756
                  ],
                  [
                    0.30078125,
                    0.6478572690508904
                  ],
                  [
                    0.29296875,
                    0.6466249744290185
                  ],
                  [
                    0.28515625,
                    0.6449817391991438
                  ],
                  [
                    0.28347099785779806,
                    0.64453125
                  ],
                  [
                    0.27734375,
                    0.6428515736653356
                  ],
                  [
                    0.26953125,
                    0.6402591707542898
                  ],
                  [
                    0.26171875,
                    0.6372400402512717
                  ],
                  [
                    0.2605620106141804,
                    0.63671875
                  ],
                  [
                    0.25390625,
                    0.6335954583049022
                  ],
                  [
                    0.24609375,
                    0.6294889358578605
                  ],
                  [
                    0.24511383113904403,
                    0.62890625
                  ],
                  [
                    0.23828125,
                    0.6246266831615017
                  ],
                  [
                    0.233140443269895,
                    0.62109375
                  ],
                  [
                    0.23046875,
                    0.6191473063322276
                  ],
                  [
                    0.22309611649504196,
                    0.61328125
                  ],
                  [
                    0.22265625,
                    0.612906343084797
                  ],
                  [
                    0.21484375,
                    0.6056597935122171
                  ],
                  [
                    0.21465266246209383,
                    0.60546875
                  ],
                  [
                    0.2074024414884094,
                    0.59765625
                  ],
                  [
                    0.20703125,
                    0.5972210399869344
                  ],
                  [
                    0.20115650856561965,
                    0.58984375
                  ],
                  [
                    0.19921875,
                    0.5871874585453033
                  ],
                  [
                    0.1956697497444085,
                    0.58203125
                  ],
                  [
                    0.19140625,
                    0.575239571790147
                  ],
                  [
                    0.19079775492875992,
                    0.57421875
                  ],
                  [
                    0.1866769435463853,
                    0.56640625
                  ],
                  [
                    0.18359375,
                    0.559861097942891
                  ],
                  [
                    0.18302056568568179,
                    0.55859375
                  ],
                  [
                    0.1799892784414634,
                    0.55078125
                  ],
                  [
                    0.17738588568025507,
                    0.54296875
                  ],
                  [
                    0.17578125,
                    0.537138608095448
                  ],
                  [
                    0.17524940711615913,
                    0.53515625
                  ],
                  [
                    0.1735973244516506,
                    0.52734375
                  ],
                  [
                    0.17235670234120737,
                    0.51953125
                  ],
                  [
                    0.17152792652037888,
                    0.51171875
                  ],
                  [
                    0.17110836731009688,
                    0.50390625
                  ]
                ],
                [
                  [
                    0.351346535787674,
                    0.31640625
                  ],
                  [
                    0.3517528480450795,
                    0.30859375
                  ],
                  [
                    0.3525722730609327,
                    0.30078125
                  ],
                  [
                    0.35381126444437644,
                    0.29296875
                  ],
                  [
                    0.35546875,
                    0.28522528206465086
                  ],
                  [
                    0.35548374669451305,
                    0.28515625
                  ],
                  [
                    0.3576149496935682,
                    0.27734375
                  ],
                  [
                    0.360214738330146,
                    0.26953125
                  ],
                  [
                    0.36328125,
                    0.2617663833152643
                  ],
                  [
                    0.3633006029117023,
                    0.26171875
                  ],
                  [
                    0.36693582064690394,
                    0.25390625
                  ],
                  [
                    0.37109375,
                    0.2461425204950421
                  ],
                  [
                    0.3711209369563949,
                    0.24609375
                  ],
                  [
                    0.3759677767579544,
                    0.23828125
                  ],
                  [
                    0.37890625,
                    0.2340359660394355
                  ],
                  [
                    0.3815076029131535,
                    0.23046875
                  ],
                  [
                    0.38671875,
                    0.22397969110272078
                  ],
                  [
                    0.38784953772926045,
                    0.22265625
                  ],
                  [
                    0.39453125,
                    0.21546803539494863
                  ],
                  [
                    0.3951553130531736,
                    0.21484375
                  ],
                  [
                    0.40234375,
                    0.20815888285944018
                  ],
                  [
                    0.40366273582256185,
                    0.20703125
                  ],
                  [
                    0.41015625,
                    0.2018179629542382
                  ],
                  [
                    0.41372147883203236,
                    0.19921875
                  ],
                  [
                    0.41796875,
                    0.19628356058394744
                  ],
                  [
                    0.42578125,
                    0.19144560212909412
                  ],
                  [
                    0.42585199180933475,
                    0.19140625
                  ],
                  [
                    0.43359375,
                    0.18727367917195636
                  ],
                  [
                    0.44140625,
                    0.18364769258051516
                  ],
                  [
                    0.44153928124889574,
                    0.18359375
                  ],
                  [
                    0.44921875,
                    0.18057017212168902
                  ],
                  [
                    0.45703125,
                    0.17797485808355873
                  ],
                  [
                    0.46484375,
                    0.17584019028270292
                  ],
                  [
                    0.46511327651371587,
                    0.17578125
                  ],
                  [
                    0.47265625,
                    0.1741580562562845
                  ],
                  [
                    0.48046875,
                    0.17290359130763994
                  ],
                  [
                    0.48828125,
                    0.17206704142171317
                  ],
                  [
                    0.49609375,
                    0.1716421262896529
                  ],
                  [
                    0.50390625,
                    0.17162595189562607
                  ],
                  [
                    0.51171875,
                    0.172020322554345
                  ],
                  [
                    0.51953125,
                    0.1728303028943416
                  ],
                  [
                    0.52734375,
                    0.1740611549096359
                  ],
                  [
                    0.53515625,
                    0.17572171170078352
                  ],
                  [
                    0.5353801926449296,
                    0.17578125
                  ],
                  [
                    0.54296875,
                    0.17783600765847868
                  ],
                  [
                    0.55078125,
                    0.1804159288862931
                  ],
                  [
                    0.55859375,
                    0.1834812976476905
                  ],
                  [
                    0.5588444561254425,
                    0.18359375
                  ],
                  [
                    0.56640625,
                    0.187096548703444
                  ],
                  [
                    0.57421875,
                    0.19125870225209732
                  ],
                  [
                    0.574468062193119,
                    0.19140625
                  ],
                  [
                    0.58203125,
                    0.19607986764278548
                  ],
                  [
                    0.5865819845513979,
                    0.19921875
                  ],
                  [
                    0.58984375,
                    0.20158898068689382
                  ],
                  [
                    0.5966419179236959,
                    0.20703125
                  ],
                  [
                    0.59765625,
                    0.2078952331365308
                  ],
                  [
                    0.6051501037167785,
                    0.21484375
                  ],
                  [
                    0.60546875,
                    0.21516150248746466
                  ],
                  [
                    0.6124508284901674,
                    0.22265625
                  ],
                  [
                    0.61328125,
                    0.22362602357873854
                  ],
                  [
                    0.6187825335206727,
                    0.23046875
                  ],
                  [
                    0.62109375,
                    0.2336354401210123
                  ],
                  [
                    0.6243090040005655,
                    0.23828125
                  ],
                  [
                    0.62890625,
                    0.2456982010963538
                  ],
                  [
                    0.6291408865359572,
                    0.24609375
                  ],
                  [
                    0.6333112477104577,
                    0.25390625
                  ],
                  [
                    0.63671875,
                    0.2612431305438829
                  ],
                  [
                    0.6369326300346737,
                    0.26171875
                  ],
                  [
                    0.6400080804156045,
                    0.26953125
                  ],
                  [
                    0.6426016699399615,
                    0.27734375
                  ],
                  [
                    0.64453125,
                    0.2844056781432298
                  ],
                  [
                    0.6447325705167446,
                    0.28515625
                  ],
                  [
                    0.6464117656541587,
                    0.29296875
                  ],
                  [
                    0.6476626063345791,
                    0.30078125
                  ],
                  [
                    0.6484942393387144,
                    0.30859375
                  ],
                  [
                    0.6489129665734027,
                    0.31640625
                  ],
                  [
                    0.6489223333776702,
                    0.32421875
                  ],
                  [
                    0.6485221076372416,
                    0.33203125
                  ],
                  [
                    0.6477077055415783,
                    0.33984375
                  ],
                  [
                    0.6464760295287425,
                    0.34765625
                  ],
                  [
                    0.6448140961904538,
                    0.35546875
                  ],
                  [
                    0.64453125,
                    0.3565264796270448
                  ],
                  [
                    0.6426906948373965,
                    0.36328125
                  ],
                  [
                    0.6400992136349385,
                    0.37109375
                  ],
                  [
                    0.6370254581251225,
                    0.37890625
                  ],
                  [
                    0.63671875,
                    0.37958834247829243
                  ],
                  [
                    0.6334089101531389,
                    0.38671875
                  ],
                  [
                    0.6292424664684461,
                    0.39453125
                  ],
                  [
                    0.62890625,
                    0.39509849748187864
                  ],
                  [
                    0.6244218313391259,
                    0.40234375
                  ],
                  [
                    0.62109375,
                    0.40716129575800036
                  ],
                  [
                    0.6189140385679358,
                    0.41015625
                  ],
                  [
                    0.61328125,
                    0.4171849286849343
                  ],
                  [
                    0.6126132947523334,
                    0.41796875
                  ],
                  [
                    0.60546875,
                    0.4256772157878468
                  ],
                  [
                    0.6053651247315339,
                    0.42578125
                  ],
                  [
                    0.59765625,
                    0.4329739219102474
                  ],
                  [
                    0.5969337702191528,
                    0.43359375
                  ],
                  [
                    0.58984375,
                    0.4393013872644262
                  ],
                  [
                    0.5869650344547401,
                    0.44140625
                  ],
                  [
                    0.58203125,
                    0.44482268559329885
                  ],
                  [
                    0.5749519701184147,
                    0.44921875
                  ],
                  [
                    0.57421875,
                    0.44965396307340716
                  ],
                  [
                    0.56640625,
                    0.45382227563642574
                  ],
                  [
                    0.559529320854197,
                    0.45703125
                  ],
                  [
                    0.55859375,
                    0.45745303211489136
                  ],
                  [
                    0.55078125,
                    0.46053053908346137
                  ],
                  [
                    0.54296875,
                    0.4631340641169648
                  ],
                  [
                    0.5367662089975045,
                    0.46484375
                  ],
                  [
                    0.53515625,
                    0.4652773169711873
                  ],
                  [
                    0.52734375,
                    0.466964877671538
                  ],
                  [
                    0.51953125,
                    0.4682248713850609
                  ],
                  [
                    0.51171875,
                    0.469058070997145
                  ],
                  [
                    0.50390625,
                    0.4694695983179733
                  ],
                  [
                    0.49609375,
                    0.46946011256415104
                  ],
                  [
                    0.48828125,
                    0.46903469572898965
                  ],
                  [
                    0.48046875,
                    0.46818639067093787
                  ],
                  [
                    0.47265625,
                    0.46692012475529293
                  ],
                  [
                    0.46484375,
                    0.46522372432881687
                  ],
                  [
                    0.46344314897166056,
                    0.46484375
                  ],
                  [
                    0.45703125,
                    0.463070475505432
                  ],
                  [
                    0.44921875,
                    0.4604455402623989
                  ],
                  [
                    0.44140625,
                    0.4573337514715035
                  ],
                  [
                    0.4407404073829791,
                    0.45703125
                  ],
                  [
                    0.43359375,
                    0.4536779264954404
                  ],
                  [
                    0.42578125,
                    0.4494758528715436
                  ],
                  [
                    0.4253504620059811,
                    0.44921875
                  ],
                  [
                    0.41796875,
                    0.44461550711909487
                  ],
                  [
                    0.41335428735133556,
                    0.44140625
                  ],
                  [
                    0.41015625,
                    0.4390616000575196
                  ],
                  [
                    0.4033776792538809,
                    0.43359375
                  ],
                  [
                    0.40234375,
                    0.432706283261368
                  ],
                  [
                    0.39492147128370286,
                    0.42578125
                  ],
                  [
                    0.39453125,
                    0.42538976057226585
                  ],
                  [
                    0.38765177965196906,
                    0.41796875
                  ],
                  [
                    0.38671875,
                    0.4168739737782383
                  ],
                  [
                    0.3813411914592392,
                    0.41015625
                  ],
                  [
                    0.37890625,
                    0.4068048024678561
                  ],
                  [
                    0.3758336202697688,
                    0.40234375
                  ],
                  [
                    0.37109375,
                    0.3946568511191827
                  ],
                  [
                    0.3710196455106556,
                    0.39453125
                  ],
                  [
                    0.36686905802219794,
                    0.38671875
                  ],
                  [
                    0.36328125,
                    0.3789525930764507
                  ],
                  [
                    0.3632605206714339,
                    0.37890625
                  ],
                  [
                    0.36019879625864765,
                    0.37109375
                  ],
                  [
                    0.3576170806918782,
                    0.36328125
                  ],
                  [
                    0.3554963545527745,
                    0.35546875
                  ],
                  [
                    0.35546875,
                    0.35534141225644034
                  ],
                  [
                    0.3538283980868165,
                    0.34765625
                  ],
                  [
                    0.3525873277412051,
                    0.33984375
                  ],
                  [
                    0.3517635582575001,
                    0.33203125
                  ],
                  [
                    0.35135089050583956,
                    0.32421875
                  ]
                ],
                [
                  [
                    0.5307171749244345,
                    0.49609375
                  ],
                  [
                    0.5311635211863073,
                    0.48828125
                  ],
                  [
                    0.5320255198291038,
                    0.48046875
                  ],
                  [
                    0.5333058066407843,
                    0.47265625
                  ],
                  [
                    0.5349978805563742,
                    0.46484375
                  ],
                  [
                    0.53515625,
                    0.46426747274702995
                  ],
                  [
                    0.5371975572257847,
                    0.45703125
                  ],
                  [
                    0.5398447038320806,
                    0.44921875
                  ],
                  [
                    0.5429125192368085,
                    0.44140625
                  ],
                  [
                    0.54296875,
                    0.441283636297289
                  ],
                  [
                    0.5466426771871487,
                    0.43359375
                  ],
                  [
                    0.55078125,
                    0.42579194497248596
                  ],
                  [
                    0.5507872237875245,
                    0.42578125
                  ],
                  [
                    0.5557433474811967,
                    0.41796875
                  ],
                  [
                    0.55859375,
                    0.4138690891611131
                  ],
                  [
                    0.561330266634115,
                    0.41015625
                  ],
                  [
                    0.56640625,
                    0.4038453443153041
                  ],
                  [
                    0.5676986875820339,
                    0.40234375
                  ],
                  [
                    0.57421875,
                    0.39536291379258226
                  ],
                  [
                    0.5750566168248947,
                    0.39453125
                  ],
                  [
                    0.58203125,
                    0.38810843392768557
                  ],
                  [
                    0.5836696021116575,
                    0.38671875
                  ],
                  [
                    0.58984375,
                    0.3818198384437066
                  ],
                  [
                    0.5938510088070378,
                    0.37890625
                  ],
                  [
                    0.59765625,
                    0.37629396238437124
                  ],
                  [
                    0.60546875,
                    0.37141428187325576
                  ],
                  [
                    0.6060508393319047,
                    0.37109375
                  ],
                  [
                    0.61328125,
                    0.36730834162507814
                  ],
                  [
                    0.62109375,
                    0.3636445190710091
                  ],
                  [
                    0.6219999195536681,
                    0.36328125
                  ],
                  [
                    0.62890625,
                    0.3606170779317666
                  ],
                  [
                    0.63671875,
                    0.3580346034883106
                  ],
                  [
                    0.64453125,
                    0.3558912862558018
                  ],
                  [
                    0.6464984825634216,
                    0.35546875
                  ],
                  [
                    0.65234375,
                    0.3542394020865628
                  ],
                  [
                    0.66015625,
                    0.3530138553334752
                  ],
                  [
                    0.66796875,
                    0.35219936200200846
                  ],
                  [
                    0.67578125,
                    0.351794502362823
                  ],
                  [
                    0.68359375,
                    0.3518050536897992
                  ],
                  [
                    0.69140625,
                    0.35223110345648
                  ],
                  [
                    0.69921875,
                    0.3530676777417293
                  ],
                  [
                    0.70703125,
                    0.3543157356205966
                  ],
                  [
                    0.7124298394645768,
                    0.35546875
                  ],
                  [
                    0.71484375,
                    0.35599537084024746
                  ],
                  [
                    0.72265625,
                    0.3581641981262985
                  ],
                  [
                    0.73046875,
                    0.36077145330021254
                  ],
                  [
                    0.7369125879657311,
                    0.36328125
                  ],
                  [
                    0.73828125,
                    0.3638351466037312
                  ],
                  [
                    0.74609375,
                    0.36752254437511234
                  ],
                  [
                    0.7528587450921131,
                    0.37109375
                  ],
                  [
                    0.75390625,
                    0.3716753483989564
                  ],
                  [
                    0.76171875,
                    0.3765827426552343
                  ],
                  [
                    0.7650763338272972,
                    0.37890625
                  ],
                  [
                    0.76953125,
                    0.38217384863684867
                  ],
                  [
                    0.7752095649852565,
                    0.38671875
                  ],
                  [
                    0.77734375,
                    0.3885455753118836
                  ],
                  [
                    0.7837862124456079,
                    0.39453125
                  ],
                  [
                    0.78515625,
                    0.3959040113627726
                  ],
                  [
                    0.7911169397486412,
                    0.40234375
                  ],
                  [
                    0.79296875,
                    0.4045151982925926
                  ],
                  [
                    0.7974690442335707,
                    0.41015625
                  ],
                  [
                    0.80078125,
                    0.414684757877576
                  ],
                  [
                    0.803048697550183,
                    0.41796875
                  ],
                  [
                    0.807946350282386,
                    0.42578125
                  ],
                  [
                    0.80859375,
                    0.4269478538046048
                  ],
                  [
                    0.8121019033240646,
                    0.43359375
                  ],
                  [
                    0.8157889347190703,
                    0.44140625
                  ],
                  [
                    0.81640625,
                    0.44293113419759433
                  ],
                  [
                    0.8188554965642783,
                    0.44921875
                  ],
                  [
                    0.8214603699192418,
                    0.45703125
                  ],
                  [
                    0.8236266362522783,
                    0.46484375
                  ],
                  [
                    0.82421875,
                    0.46755945763913953
                  ],
                  [
                    0.8253066189854154,
                    0.47265625
                  ],
                  [
                    0.8265537146150717,
                    0.48046875
                  ],
                  [
                    0.8273901722982726,
                    0.48828125
                  ],
                  [
                    0.8278171504314064,
                    0.49609375
                  ],
                  [
                    0.8278296061272554,
                    0.50390625
                  ],
                  [
                    0.8274257442776288,
                    0.51171875
                  ],
                  [
                    0.8266108879364553,
                    0.51953125
                  ],
                  [
                    0.8253840947110063,
                    0.52734375
                  ],
                  [
                    0.82421875,
                    0.5328744987144437
                  ],
                  [
                    0.8237277252861898,
                    0.53515625
                  ],
                  [
                    0.8215831758870522,
                    0.54296875
                  ],
                  [
                    0.8190010347360528,
                    0.55078125
                  ],
                  [
                    0.81640625,
                    0.557507425075579
                  ],
                  [
                    0.8159707876873453,
                    0.55859375
                  ],
                  [
                    0.8123095802222391,
                    0.56640625
                  ],
                  [
                    0.80859375,
                    0.5735023802728166
                  ],
                  [
                    0.808199211259339,
                    0.57421875
                  ],
                  [
                    0.8033200038462696,
                    0.58203125
                  ],
                  [
                    0.80078125,
                    0.5857260236858216
                  ],
                  [
                    0.7977837028762715,
                    0.58984375
                  ],
                  [
                    0.79296875,
                    0.5959017479449129
                  ],
                  [
                    0.7914773100786932,
                    0.59765625
                  ],
                  [
                    0.78515625,
                    0.6045013025396683
                  ],
                  [
                    0.7841926282624982,
                    0.60546875
                  ],
                  [
                    0.77734375,
                    0.6118406248471068
                  ],
                  [
                    0.7756627933171488,
                    0.61328125
                  ],
                  [
                    0.76953125,
                    0.6181929824904857
                  ],
                  [
                    0.7655805436071362,
                    0.62109375
                  ],
                  [
                    0.76171875,
                    0.6237696996595582
                  ],
                  [
                    0.75390625,
                    0.6287016111885735
                  ],
                  [
                    0.7535383723582126,
                    0.62890625
                  ],
                  [
                    0.74609375,
                    0.6328407035316859
                  ],
                  [
                    0.73828125,
                    0.6365455351965688
                  ],
                  [
                    0.7378532595171731,
                    0.63671875
                  ],
                  [
                    0.73046875,
                    0.6395925395440224
                  ],
                  [
                    0.72265625,
                    0.6422053977299282
                  ],
                  [
                    0.71484375,
                    0.6443768327167394
                  ],
                  [
                    0.7141339054505523,
                    0.64453125
                  ],
                  [
                    0.70703125,
                    0.6460434239537713
                  ],
                  [
                    0.69921875,
                    0.6472936807305409
                  ],
                  [
                    0.69140625,
                    0.6481313962586738
                  ],
                  [
                    0.68359375,
                    0.6485577867103482
                  ],
                  [
                    0.67578125,
                    0.6485683821199606
                  ],
                  [
                    0.66796875,
                    0.6481624123987662
                  ],
                  [
                    0.66015625,
                    0.6473466112679883
                  ],
                  [
                    0.65234375,
                    0.6461176888092546
                  ],
                  [
                    0.6447847774325787,
                    0.64453125
                  ],
                  [
                    0.64453125,
                    0.6444768910344644
                  ],
                  [
                    0.63671875,
                    0.6423269985882281
                  ],
                  [
                    0.62890625,
                    0.6397339521486007
                  ],
                  [
                    0.62109375,
                    0.6367202229300885
                  ],
                  [
                    0.6210904875034505,
                    0.63671875
                  ],
                  [
                    0.61328125,
                    0.6330478956534652
                  ],
                  [
                    0.60546875,
                    0.6289613017795307
                  ],
                  [
                    0.6053761280053589,
                    0.62890625
                  ],
                  [
                    0.59765625,
                    0.6240691591274679
                  ],
                  [
                    0.5933279423840585,
                    0.62109375
                  ],
                  [
                    0.58984375,
                    0.6185558466463553
                  ],
                  [
                    0.583211620133158,
                    0.61328125
                  ],
                  [
                    0.58203125,
                    0.6122771907941792
                  ],
                  [
                    0.5746588201586585,
                    0.60546875
                  ],
                  [
                    0.57421875,
                    0.60503046227904
                  ],
                  [
                    0.567356654654266,
                    0.59765625
                  ],
                  [
                    0.56640625,
                    0.5965471025799726
                  ],
                  [
                    0.5610409169031458,
                    0.58984375
                  ],
                  [
                    0.55859375,
                    0.5865064640599212
                  ],
                  [
                    0.5554977932570427,
                    0.58203125
                  ],
                  [
                    0.55078125,
                    0.5745605919059331
                  ],
                  [
                    0.5505765130169054,
                    0.57421875
                  ],
                  [
                    0.546445390463977,
                    0.56640625
                  ],
                  [
                    0.54296875,
                    0.5590917699294272
                  ],
                  [
                    0.542741549864503,
                    0.55859375
                  ],
                  [
                    0.5396883605741798,
                    0.55078125
                  ],
                  [
                    0.5370578268183631,
                    0.54296875
                  ],
                  [
                    0.53515625,
                    0.5361712779278995
                  ],
                  [
                    0.5348797697669011,
                    0.53515625
                  ],
                  [
                    0.5332090346077553,
                    0.52734375
                  ],
                  [
                    0.5319502898221482,
                    0.51953125
                  ],
                  [
                    0.5311096087940593,
                    0.51171875
                  ],
                  [
                    0.530695162191471,
                    0.50390625
                  ]
                ]
              ],
              "maximum_courant": 0.35,
              "maximum_interface_error": 0.0021776855808661455,
              "maximum_reinitialization_area_jump": 3.270320851329889e-05,
              "maximum_relative_area_error": 0.020243352863389963,
              "mode": "redistance",
              "n": 128,
              "observed_order": 1.9597855309239907,
              "pseudo_steps": 50,
              "redistance_calls": 10,
              "redistance_log": [
                {
                  "area_after": 0.07055069998546099,
                  "area_before": 0.07058148051495496,
                  "area_change": -3.078052949397059e-05,
                  "interface_error_after": 0.0002391816842914063,
                  "interface_error_before": 0.0002216124155037802,
                  "time": 0.1
                },
                {
                  "area_after": 0.07040916558127289,
                  "area_before": 0.07044082300143867,
                  "area_change": -3.165742016578155e-05,
                  "interface_error_after": 0.00046451085421522764,
                  "interface_error_before": 0.0004562970595369531,
                  "time": 0.2
                },
                {
                  "area_after": 0.07026270787622697,
                  "area_before": 0.0702937617392744,
                  "area_change": -3.10538630474283e-05,
                  "interface_error_after": 0.0006344980873776718,
                  "interface_error_before": 0.0005848785617159624,
                  "time": 0.3
                },
                {
                  "area_after": 0.07011938710209127,
                  "area_before": 0.07015044385752879,
                  "area_change": -3.105675543751962e-05,
                  "interface_error_after": 0.0008878023864799522,
                  "interface_error_before": 0.0008516756804554382,
                  "time": 0.4
                },
                {
                  "area_after": 0.06997604390293,
                  "area_before": 0.0700060689397852,
                  "area_change": -3.0025036855202414e-05,
                  "interface_error_after": 0.0010761131892208509,
                  "interface_error_before": 0.0010647506953255503,
                  "time": 0.5
                },
                {
                  "area_after": 0.06982915506022389,
                  "area_before": 0.06986073171606862,
                  "area_change": -3.157665584473113e-05,
                  "interface_error_after": 0.0012663349147506164,
                  "interface_error_before": 0.0012596121189050458,
                  "time": 0.6
                },
                {
                  "area_after": 0.06968628990410705,
                  "area_before": 0.0697188370264245,
                  "area_change": -3.2547122317441723e-05,
                  "interface_error_after": 0.0015441806118962342,
                  "interface_error_before": 0.001534361933760664,
                  "time": 0.7
                },
                {
                  "area_after": 0.06954041259536316,
                  "area_before": 0.06957311580387646,
                  "area_change": -3.270320851329889e-05,
                  "interface_error_after": 0.0016991494261819062,
                  "interface_error_before": 0.0016878215346267933,
                  "time": 0.8
                },
                {
                  "area_after": 0.06939744681443878,
                  "area_before": 0.06943007900281008,
                  "area_change": -3.2632188371295445e-05,
                  "interface_error_after": 0.001955857120802318,
                  "interface_error_before": 0.0019038327315216985,
                  "time": 0.9
                },
                {
                  "area_after": 0.06925491641137818,
                  "area_before": 0.06928676356425101,
                  "area_change": -3.184715287282702e-05,
                  "interface_error_after": 0.0021776855808661455,
                  "interface_error_before": 0.002167620593963665,
                  "time": 1
                }
              ],
              "rejected_steps": 0,
              "snapshots": [
                {
                  "area": 0.07065326517099602,
                  "band_distance_gradient_rms": 0.0004176455576502663,
                  "band_phi_rms_error": 0.0,
                  "crossing_count": 152,
                  "interface_max_radial_error": 4.722375220916897e-05,
                  "interface_rms_radial_error": 1.704570244933195e-05,
                  "relative_area_bias": -0.0004607646625367501,
                  "time": 0.0
                },
                {
                  "area": 0.07034087406802418,
                  "band_distance_gradient_rms": 0.003144115018448937,
                  "band_phi_rms_error": 0.0003620617334835904,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.0005692146134599063,
                  "interface_rms_radial_error": 0.0003594467611230698,
                  "relative_area_bias": -0.00488019472617196,
                  "time": 0.25
                },
                {
                  "area": 0.06997604390293,
                  "band_distance_gradient_rms": 0.005555634373478241,
                  "band_phi_rms_error": 0.0007902104164043714,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.0010761131892208509,
                  "interface_rms_radial_error": 0.000757573918426943,
                  "relative_area_bias": -0.010041485762951718,
                  "time": 0.5
                },
                {
                  "area": 0.06961995855497698,
                  "band_distance_gradient_rms": 0.0032347404023980054,
                  "band_phi_rms_error": 0.001169118958652865,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.001621661529821239,
                  "interface_rms_radial_error": 0.0011618473831905567,
                  "relative_area_bias": -0.015079062944224675,
                  "time": 0.75
                },
                {
                  "area": 0.06925491641137818,
                  "band_distance_gradient_rms": 0.00531564206650159,
                  "band_phi_rms_error": 0.0015989706668651912,
                  "crossing_count": 152,
                  "interface_max_radial_error": 0.0021776855808661455,
                  "interface_rms_radial_error": 0.0015687906633449385,
                  "relative_area_bias": -0.020243352863389963,
                  "time": 1.0
                }
              ],
              "state_clip_count": 0,
              "steps": 2280,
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
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-level-set/#level-set-rotation",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-level-set/#level-set-rotation"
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
          "en": "Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
          "ja": "中心(.68,.5)の半径.15の円を(.5,.5)周りに角速度2πで1周回転させます。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
        },
        "title": {
          "en": "2D rigid rotation of an off-center level-set circle",
          "ja": "偏心したレベルセット円の2D剛体回転"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/",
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
        "pointer": "/cases/55",
        "record_sha256": "9928039f5ef1de7b3e3f74a81f63659d1aa593377d0eb594bf69ff6667ab52a3",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-level-set/#level-set-rotation",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-level-set/#level-set-rotation"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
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
      "title": "2D rigid rotation of an off-center level-set circle",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000092"
    },
    "coverage": "Resource metadata for case level-set-rotation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000092.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000092-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
        "keywords": [
          "case",
          "level-set-rotation",
          "偏心したレベルセット円の2D剛体回転",
          "2D rigid rotation of an off-center level-set circle",
          "level-set",
          "NMA-C-000092"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "2D rigid rotation of an off-center level-set circle",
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
  "id": "NMA-C-000092",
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
    "level-set-rotation",
    "偏心したレベルセット円の2D剛体回転",
    "2D rigid rotation of an off-center level-set circle",
    "level-set",
    "NMA-C-000092"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "2D rigid rotation of an off-center level-set circle",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000092",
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

# 2D rigid rotation of an off-center level-set circle

Metadata record describing an atlas case resource. Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.

## Identity and scope

- Card ID: NMA-C-000092
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/55
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

偏心したレベルセット円の2D剛体回転

中心(.68,.5)の半径.15の円を(.5,.5)周りに角速度2πで1周回転させます。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000083 — Advection of a level-set circle
- NMA-S-000045 — Level sets: 2D circle translation and rigid rotation
- nma-method-level-set — Level-set method
