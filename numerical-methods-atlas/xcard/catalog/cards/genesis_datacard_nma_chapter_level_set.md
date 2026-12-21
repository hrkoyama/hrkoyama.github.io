---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Level sets: moving interfaces and comparison with VOF\". Linked methods: Level-set method; Volume-of-fluid / VOF; Heun / SSPRK(2,2); WENO5-JS; Level-set method. Scope of linked resources: Dedicated2D ENO2/Heun level-set advection. Optional simple Godunov redistancing retains measured area changes; no VOF implementation is assigned. Linked equations: Level-set interface advection; Level-set interface advection; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Nonconservative transport of an implicit zero-contour interface. Dedicated circle translation and rigid rotation distinguish this from VOF fraction transport. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Linked references: Advection of a level-set circle — references and comparison conditions; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D level-set circle translation: interface, area and redistancing — references and checks; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle — references and checks; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference. Linked code: 2D level-set circle translation: interface, area and redistancing; 2D rigid rotation of an off-center level-set circle; Level-set method — code and checks. Scope of linked resources: Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. Linked figures: Advection of a level-set circle; 2D level-set circle translation: interface, area and redistancing; 2D rigid rotation of an off-center level-set circle. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "level-set",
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
      "en": "Level sets: moving interfaces and comparison with VOF",
      "ja": "レベルセット法：動く界面とVOFとの比較"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter level-set. See the original record for evidence and limitations."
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
        "id": "level-set",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "level-set-translation",
                "method_ids": [
                  "level-set"
                ],
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
                },
                "note": {
                  "en": "Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
                  "ja": "中心(.3,.35)の半径.15の円を速度(.2,.1)でT=1まで平行移動します。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "level-set-rotation",
                "method_ids": [
                  "level-set"
                ],
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle",
                  "ja": "偏心したレベルセット円の2D剛体回転"
                },
                "note": {
                  "en": "Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
                  "ja": "中心(.68,.5)の半径.15の円を(.5,.5)周りに角速度2πで1周回転させます。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-level-set",
                "method_ids": [
                  "level-set"
                ],
                "name": {
                  "en": "Level-set method — code and checks",
                  "ja": "レベルセット法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/level-set/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/level-set/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "level-set-circle",
                "id": "level-set-advection",
                "name": {
                  "en": "Level-set interface advection",
                  "ja": "レベルセット界面の移流"
                },
                "note": {
                  "en": "Nonconservative transport of an implicit zero-contour interface. Dedicated circle translation and rigid rotation distinguish this from VOF fraction transport. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "ゼロ等値線で界面を表す非保存形の移流式。円の平行移動・剛体回転を検証し、VOFの体積率輸送と区別します。 円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#level-set-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#level-set-advection-ja"
                }
              },
              {
                "id": "level-set-advection",
                "name": {
                  "en": "Level-set interface advection",
                  "ja": "レベルセット界面の移流"
                },
                "note": {
                  "en": "Nonconservative transport of an implicit zero-contour interface. Dedicated circle translation and rigid rotation distinguish this from VOF fraction transport.",
                  "ja": "ゼロ等値線で界面を表す非保存形の移流式。円の平行移動・剛体回転を検証し、VOFの体積率輸送と区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#level-set-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#level-set-advection-ja"
                }
              },
              {
                "context_chapter_id": "level-set",
                "id": "formulation-level-set-translation",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Both modes use the same second-order ENO one-sided differences and Heun RK2, selecting stencils by absolute second differences. Optional redistancing occurs every.1 physical time: five first-order Godunov steps, dtau=.3dx, with the smoothed sign frozen per call. There is no volume correction, interface projection, phi clipping, hidden retry or analytic interior reset.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 移流は両モードで同じ2次ENO片側微分とHeun RK2。2階差分の絶対値でステンシルを選択します。再初期化ありでは物理時刻.1ごとに、呼出し開始時の平滑符号を固定した1次Godunov法をΔτ=.3Δxで5回実行。体積補正、界面への投影、φのclip、隠れたretry、内部の解析解への置換を行いません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=en#level-set-translation-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=ja#level-set-translation-ja-algorithm"
                }
              },
              {
                "context_chapter_id": "level-set",
                "id": "formulation-level-set-rotation",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Both modes use the same second-order ENO one-sided differences and Heun RK2, selecting stencils by absolute second differences. Optional redistancing occurs every.1 physical time: five first-order Godunov steps, dtau=.3dx, with the smoothed sign frozen per call. There is no volume correction, interface projection, phi clipping, hidden retry or analytic interior reset.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 移流は両モードで同じ2次ENO片側微分とHeun RK2。2階差分の絶対値でステンシルを選択します。再初期化ありでは物理時刻.1ごとに、呼出し開始時の平滑符号を固定した1次Godunov法をΔτ=.3Δxで5回実行。体積補正、界面への投影、φのclip、隠れたretry、内部の解析解への置換を行いません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=en#level-set-rotation-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=ja#level-set-rotation-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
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
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=ja"
                }
              },
              {
                "context_chapter_id": "level-set",
                "id": "level-set-translation",
                "image": {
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
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. The saved validation figure for this execution itself.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 この実行例自身の保存済み検証図です。"
                },
                "problem_id": "level-set-circle",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/level-set-translation.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/level-set-translation.png"
                }
              },
              {
                "context_chapter_id": "level-set",
                "id": "level-set-rotation",
                "image": {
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
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle",
                  "ja": "偏心したレベルセット円の2D剛体回転"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. The saved validation figure for this execution itself.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 この実行例自身の保存済み検証図です。"
                },
                "problem_id": "level-set-circle",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/level-set-rotation.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/level-set-rotation.png"
                }
              }
            ],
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
              },
              {
                "id": "vof",
                "name": {
                  "en": "Volume-of-fluid / VOF",
                  "ja": "VOF法／体積率による界面捕獲"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/vof/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/vof/?lang=ja"
                }
              },
              {
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "id": "weno-js",
                "name": {
                  "en": "WENO5-JS",
                  "ja": "WENO5-JS"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-js/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-js/?lang=ja"
                }
              },
              {
                "context_problem_id": "level-set-circle",
                "id": "level-set",
                "name": {
                  "en": "Level-set method",
                  "ja": "レベルセット法"
                },
                "note": {
                  "en": "Dedicated2D ENO2/Heun level-set advection. Optional simple Godunov redistancing retains measured area changes; no VOF implementation is assigned.",
                  "ja": "専用の2D ENO2／Heunレベルセット移流。任意選択の単純なGodunov再初期化による面積変化も保存し、VOF実装を割り当てません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/level-set/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/level-set/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-level-set-circle",
                "name": {
                  "en": "Advection of a level-set circle — references and comparison conditions",
                  "ja": "レベルセットで表した円の移流：参照・比較条件"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "level-set-circle",
                "id": "level-set-translation",
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照"
                },
                "note": {
                  "en": "Analytic reference All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "解析解 全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。 円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-translation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-translation-ja"
                }
              },
              {
                "context_problem_id": "level-set-circle",
                "id": "level-set-rotation",
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle: analytic signed-distance reference",
                  "ja": "偏心したレベルセット円の2D剛体回転：解析的符号付き距離参照"
                },
                "note": {
                  "en": "Analytic reference All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "解析解 全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。 円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-rotation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-rotation-ja"
                }
              },
              {
                "id": "level-set-translation",
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照"
                },
                "note": {
                  "en": "Analytic reference All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
                  "ja": "解析解 全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-translation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-translation-ja"
                }
              },
              {
                "id": "level-set-rotation",
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle: analytic signed-distance reference",
                  "ja": "偏心したレベルセット円の2D剛体回転：解析的符号付き距離参照"
                },
                "note": {
                  "en": "Analytic reference All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
                  "ja": "解析解 全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-rotation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-rotation-ja"
                }
              },
              {
                "context_chapter_id": "level-set",
                "id": "validation-level-set-translation",
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing — references and checks",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：参照・検証"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 解析的な円の中心運動と符号付き距離を参照し、4つの正の共通時刻の最悪値を測定します。界面位置は格子辺上で線形補間したφ=0点の半径誤差、面積は格子中心間を三角形に分けた区分線形φの負領域から計算。初期の幾何学的な面積偏りも残します。|φ厳密|≤2Δx帯のφ誤差と距離勾配、各再初期化による面積変化、N64でのCourant半減も別記録。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=en#level-set-translation-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=ja#level-set-translation-ja-validation"
                }
              },
              {
                "context_chapter_id": "level-set",
                "context_execution_id": "level-set-translation",
                "id": "level-set-translation",
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Analytic reference All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 解析解 全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。 円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-translation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-translation-ja"
                }
              },
              {
                "context_chapter_id": "level-set",
                "context_execution_id": "level-set-translation",
                "id": "level-set-rotation",
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle: analytic signed-distance reference",
                  "ja": "偏心したレベルセット円の2D剛体回転：解析的符号付き距離参照"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Analytic reference All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 解析解 全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。 円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-rotation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-rotation-ja"
                }
              },
              {
                "context_chapter_id": "level-set",
                "id": "validation-level-set-rotation",
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle — references and checks",
                  "ja": "偏心したレベルセット円の2D剛体回転：参照・検証"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 解析的な円の中心運動と符号付き距離を参照し、4つの正の共通時刻の最悪値を測定します。界面位置は格子辺上で線形補間したφ=0点の半径誤差、面積は格子中心間を三角形に分けた区分線形φの負領域から計算。初期の幾何学的な面積偏りも残します。|φ厳密|≤2Δx帯のφ誤差と距離勾配、各再初期化による面積変化、N64でのCourant半減も別記録。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=en#level-set-rotation-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=ja#level-set-rotation-ja-validation"
                }
              },
              {
                "context_chapter_id": "level-set",
                "context_execution_id": "level-set-rotation",
                "id": "level-set-translation",
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Analytic reference All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 解析解 全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。 円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-translation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-translation-ja"
                }
              },
              {
                "context_chapter_id": "level-set",
                "context_execution_id": "level-set-rotation",
                "id": "level-set-rotation",
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle: analytic signed-distance reference",
                  "ja": "偏心したレベルセット円の2D剛体回転：解析的符号付き距離参照"
                },
                "note": {
                  "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Analytic reference All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
                  "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。 解析解 全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。 円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-level-set-rotation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-level-set-rotation-ja"
                }
              }
            ]
          },
          "id": "level-set",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/level-set/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/level-set/"
        },
        "title": {
          "en": "Level sets: moving interfaces and comparison with VOF",
          "ja": "レベルセット法：動く界面とVOFとの比較"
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
        "pointer": "/chapters/level-set",
        "record_sha256": "f4c1a5469df3b348ce98ba65e4238a25971d60120481193760588d320b9afd5d",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/level-set/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/level-set/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Level sets: moving interfaces and comparison with VOF\". Linked methods: Level-set method; Volume-of-fluid / VOF; Heun / SSPRK(2,2); WENO5-JS; Level-set method. Scope of linked resources: Dedicated2D ENO2/Heun level-set advection. Optional simple Godunov redistancing retains measured area changes; no VOF implementation is assigned. Linked equations: Level-set interface advection; Level-set interface advection; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Nonconservative transport of an implicit zero-contour interface. Dedicated circle translation and rigid rotation distinguish this from VOF fraction transport. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Linked references: Advection of a level-set circle — references and comparison conditions; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D level-set circle translation: interface, area and redistancing — references and checks; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle — references and checks; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference. Linked code: 2D level-set circle translation: interface, area and redistancing; 2D rigid rotation of an off-center level-set circle; Level-set method — code and checks. Scope of linked resources: Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. Linked figures: Advection of a level-set circle; 2D level-set circle translation: interface, area and redistancing; 2D rigid rotation of an off-center level-set circle. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Level sets: moving interfaces and comparison with VOF",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-level-set"
    },
    "coverage": "Resource metadata for chapter level-set. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_level_set.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-level-set-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Level sets: moving interfaces and comparison with VOF\". Linked methods: Level-set method; Volume-of-fluid / VOF; Heun / SSPRK(2,2); WENO5-JS; Level-set method. Scope of linked resources: Dedicated2D ENO2/Heun level-set advection. Optional simple Godunov redistancing retains measured area changes; no VOF implementation is assigned. Linked equations: Level-set interface advection; Level-set interface advection; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Nonconservative transport of an implicit zero-contour interface. Dedicated circle translation and rigid rotation distinguish this from VOF fraction transport. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Linked references: Advection of a level-set circle — references and comparison conditions; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D level-set circle translation: interface, area and redistancing — references and checks; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle — references and checks; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference. Linked code: 2D level-set circle translation: interface, area and redistancing; 2D rigid rotation of an off-center level-set circle; Level-set method — code and checks. Scope of linked resources: Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. Linked figures: Advection of a level-set circle; 2D level-set circle translation: interface, area and redistancing; 2D rigid rotation of an off-center level-set circle. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "level-set",
          "レベルセット法：動く界面とVOFとの比較",
          "Level sets: moving interfaces and comparison with VOF",
          "nma-chapter-level-set"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Level sets: moving interfaces and comparison with VOF",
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
  "id": "nma-chapter-level-set",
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
    "level-set",
    "レベルセット法：動く界面とVOFとの比較",
    "Level sets: moving interfaces and comparison with VOF",
    "nma-chapter-level-set"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Level sets: moving interfaces and comparison with VOF",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-level-set",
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

# Level sets: moving interfaces and comparison with VOF

NaN metadata entry for the chapter "Level sets: moving interfaces and comparison with VOF". Linked methods: Level-set method; Volume-of-fluid / VOF; Heun / SSPRK(2,2); WENO5-JS; Level-set method. Scope of linked resources: Dedicated2D ENO2/Heun level-set advection. Optional simple Godunov redistancing retains measured area changes; no VOF implementation is assigned. Linked equations: Level-set interface advection; Level-set interface advection; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Nonconservative transport of an implicit zero-contour interface. Dedicated circle translation and rigid rotation distinguish this from VOF fraction transport. Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution. Linked references: Advection of a level-set circle — references and comparison conditions; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D level-set circle translation: interface, area and redistancing — references and checks; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle — references and checks; 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference; 2D rigid rotation of an off-center level-set circle: analytic signed-distance reference. Linked code: 2D level-set circle translation: interface, area and redistancing; 2D rigid rotation of an off-center level-set circle; Level-set method — code and checks. Scope of linked resources: Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement. Linked figures: Advection of a level-set circle; 2D level-set circle translation: interface, area and redistancing; 2D rigid rotation of an off-center level-set circle. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-level-set
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/level-set
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

レベルセット法：動く界面とVOFとの比較



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
