---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Nonuniform ALE transport and2D rotating shallow-water waves\". Linked methods: ALE uniform-state / geometric-conservation model; Upwind finite differences; Heun / SSPRK(2,2); Centered spatial difference; Classical RK4; ALE uniform-state / geometric-conservation model; Upwind finite differences; Heun / SSPRK(2,2); Centered spatial difference; Classical RK4. Scope of linked resources: Upwind relative flux(a-w)q advances actual masses with identical predictor/corrector face geometry; record stage volumes and Courant numbers. Linked equations: ALE scalar conservation on moving cells; Linear rotating shallow-water equations; ALE scalar conservation on moving cells; Linear rotating shallow-water equations; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Prescribed nonuniform face positions and cell masses share Heun stages. Evaluate geometric conservation and nonuniform-wave transport separately; this is not an Euler-fluid Lagrange/remap scheme. Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Linked references: ALE scalar transport on genuinely nonuniform moving cells — references and comparison conditions; ALE: analytic moving-cell integrals and separate time reference; Actual2D C-grid rotating shallow-water time advance — references and comparison conditions; C-grid: continuous Fourier solution and discrete-symbol exponential; ALE: analytic moving-cell integrals and separate time reference; C-grid: continuous Fourier solution and discrete-symbol exponential; ALE scalar transport on genuinely nonuniform moving cells — references and checks; ALE: analytic moving-cell integrals and separate time reference; Actual2D C-grid rotating shallow-water time advance — references and checks; C-grid: continuous Fourier solution and discrete-symbol exponential. Scope of linked resources: Separate analytic moving-cell-integral error, global/stage mass, constant GCL and geometry error. Qualify an independent DOP853 integration of the same FV ODE with two tolerances. Linked code: ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance. Scope of linked resources: Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check. Linked figures: ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance; ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-moving-waves",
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
      "en": "Nonuniform ALE transport and2D rotating shallow-water waves",
      "ja": "非一様ALE輸送・2次元回転浅水波"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-moving-waves. See the original record for evidence and limitations."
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
        "id": "validation-moving-waves",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "ale-nonuniform-transport",
                "method_ids": [
                  "ale",
                  "upwind",
                  "heun"
                ],
                "name": {
                  "en": "ALE scalar transport on genuinely nonuniform moving cells",
                  "ja": "非一様移動格子で実際に運ぶALEスカラー"
                },
                "note": {
                  "en": "Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check.",
                  "ja": "質量と格子面位置を同じHeun段で更新し、一様GCLだけでなく非一様な解析波を運びます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "cgrid-rotating-wave",
                "method_ids": [
                  "centered-difference",
                  "rk4"
                ],
                "name": {
                  "en": "Actual2D C-grid rotating shallow-water time advance",
                  "ja": "2D C-grid回転浅水波の実時間発展"
                },
                "note": {
                  "en": "Time-advance actual2D staggered fields and distinguish continuous-wave references from semidiscrete symbols.",
                  "ja": "実際の2D staggered場を時間積分し、連続波と離散symbolの参照を分けて比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "ale-nonuniform-transport",
                "id": "ale-scalar-transport",
                "name": {
                  "en": "ALE scalar conservation on moving cells",
                  "ja": "移動セル上のALEスカラー保存式"
                },
                "note": {
                  "en": "Prescribed nonuniform face positions and cell masses share Heun stages. Evaluate geometric conservation and nonuniform-wave transport separately; this is not an Euler-fluid Lagrange/remap scheme. Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps.",
                  "ja": "指定した非一様格子の面位置とセル質量を同じHeun段で更新し、幾何保存則と非一様な波の輸送を別々に評価します。Euler流体のLagrange/remap法ではありません。 周期[0,1]、速度.7、q0=1+.2sin(2pi x)、面速度w=.2sin(2pi xi)cos(2pi t)、N40/80/160、T1。時間比較N40,T.25,32/64/128step。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#ale-scalar-transport-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#ale-scalar-transport-ja"
                }
              },
              {
                "context_problem_id": "cgrid-rotating-wave",
                "id": "linear-rotating-shallow-water",
                "name": {
                  "en": "Linear rotating shallow-water equations",
                  "ja": "線形回転浅水方程式"
                },
                "note": {
                  "en": "Actual2D staggered C-grid fields use RK4 on a planar linear f-plane. Separate continuous and semidiscrete references, checking mass,energy,inertial oscillation and discrete geostrophic balance. Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes.",
                  "ja": "平面f-planeの線形波を実際の2D staggered C-gridでRK4時間発展します。連続分散と離散記号の参照を分け、質量・エネルギー・慣性振動・離散定常釣合いを確認します。 線形f-plane、g=H=f=1、周期単位正方形、(k,l)=(1,2)、eta振幅.01、N16/32/64,T.5。別の固定N16時間系列、zero-modeと離散geostrophic診断。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-rotating-shallow-water-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-rotating-shallow-water-ja"
                }
              },
              {
                "id": "ale-scalar-transport",
                "name": {
                  "en": "ALE scalar conservation on moving cells",
                  "ja": "移動セル上のALEスカラー保存式"
                },
                "note": {
                  "en": "Prescribed nonuniform face positions and cell masses share Heun stages. Evaluate geometric conservation and nonuniform-wave transport separately; this is not an Euler-fluid Lagrange/remap scheme.",
                  "ja": "指定した非一様格子の面位置とセル質量を同じHeun段で更新し、幾何保存則と非一様な波の輸送を別々に評価します。Euler流体のLagrange/remap法ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#ale-scalar-transport-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#ale-scalar-transport-ja"
                }
              },
              {
                "id": "linear-rotating-shallow-water",
                "name": {
                  "en": "Linear rotating shallow-water equations",
                  "ja": "線形回転浅水方程式"
                },
                "note": {
                  "en": "Actual2D staggered C-grid fields use RK4 on a planar linear f-plane. Separate continuous and semidiscrete references, checking mass,energy,inertial oscillation and discrete geostrophic balance.",
                  "ja": "平面f-planeの線形波を実際の2D staggered C-gridでRK4時間発展します。連続分散と離散記号の参照を分け、質量・エネルギー・慣性振動・離散定常釣合いを確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-rotating-shallow-water-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-rotating-shallow-water-ja"
                }
              },
              {
                "id": "formulation-ale-nonuniform-transport",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Upwind relative flux(a-w)q advances actual masses with identical predictor/corrector face geometry; record stage volumes and Courant numbers.",
                  "ja": "実セル質量の上流相対流束(a−w)qと実面位置を同じHeun predictor/correctorで進め、各段体積・面Courant数を記録。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=en#ale-nonuniform-transport-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=ja#ale-nonuniform-transport-ja-algorithm"
                }
              },
              {
                "id": "formulation-cgrid-rotating-wave",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Actual2D cell-height/face-velocity differences and four-point Coriolis interpolation use RK4. The3×3 matrix exponential is reference-only, never the PDE update.",
                  "ja": "セルeta・法線face u/vの差分と4点Coriolis補間を2Dで評価しRK4更新。3×3行列指数は参照だけで、PDE場の更新には使いません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=en#cgrid-rotating-wave-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=ja#cgrid-rotating-wave-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "ale-nonuniform-transport",
                "image": {
                  "caption": {
                    "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                    "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
                  },
                  "height": 608,
                  "sha256": "9d478cec0c80d34b7ea186af511711f8d0fff239eb9e2db18b3b6027563766be",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "ALE scalar transport on genuinely nonuniform moving cells",
                  "ja": "非一様移動格子で実際に運ぶALEスカラー"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/ale-nonuniform-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/ale-nonuniform-transport/?lang=ja"
                }
              },
              {
                "id": "cgrid-rotating-wave",
                "image": {
                  "caption": {
                    "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                    "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
                  },
                  "height": 608,
                  "sha256": "363d1ee6a1c02f5fbfff257511b85cc00ef5cf80817cc265eb866847f5609a4c",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Actual2D C-grid rotating shallow-water time advance",
                  "ja": "2D C-grid回転浅水波の実時間発展"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cgrid-rotating-wave/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cgrid-rotating-wave/?lang=ja"
                }
              },
              {
                "id": "ale-nonuniform-transport",
                "image": {
                  "caption": {
                    "en": "ALE scalar transport on genuinely nonuniform moving cells: saved validation figure for this execution.",
                    "ja": "非一様移動格子で実際に運ぶALEスカラー：この実行例の保存済み検証図。"
                  },
                  "height": 1140,
                  "kind": "case-validation",
                  "sha256": "890de149235b3b4eb59127eb2fa19821f8edf2aada5ee42c35ca901db4719d8d",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport.png",
                  "width": 1800
                },
                "name": {
                  "en": "ALE scalar transport on genuinely nonuniform moving cells",
                  "ja": "非一様移動格子で実際に運ぶALEスカラー"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "ale-nonuniform-transport",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport.png"
                }
              },
              {
                "id": "cgrid-rotating-wave",
                "image": {
                  "caption": {
                    "en": "Actual2D C-grid rotating shallow-water time advance: saved validation figure for this execution.",
                    "ja": "2D C-grid回転浅水波の実時間発展：この実行例の保存済み検証図。"
                  },
                  "height": 1140,
                  "kind": "case-validation",
                  "sha256": "6cbefd032d2e6324686e5ad43cb9d12687a6b65fe45f0f1b729c879e80ed9f6c",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave.png",
                  "width": 1800
                },
                "name": {
                  "en": "Actual2D C-grid rotating shallow-water time advance",
                  "ja": "2D C-grid回転浅水波の実時間発展"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "cgrid-rotating-wave",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "ale-nonuniform-transport",
                "id": "ale",
                "name": {
                  "en": "ALE uniform-state / geometric-conservation model",
                  "ja": "ALE一様状態・幾何保存モデル"
                },
                "note": {
                  "en": "Upwind relative flux(a-w)q advances actual masses with identical predictor/corrector face geometry; record stage volumes and Courant numbers.",
                  "ja": "実セル質量の上流相対流束(a−w)qと実面位置を同じHeun predictor/correctorで進め、各段体積・面Courant数を記録。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=ja"
                }
              },
              {
                "context_problem_id": "ale-nonuniform-transport",
                "id": "upwind",
                "name": {
                  "en": "Upwind finite differences",
                  "ja": "風上差分（upwind）"
                },
                "note": {
                  "en": "Upwind relative flux(a-w)q advances actual masses with identical predictor/corrector face geometry; record stage volumes and Courant numbers.",
                  "ja": "実セル質量の上流相対流束(a−w)qと実面位置を同じHeun predictor/correctorで進め、各段体積・面Courant数を記録。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja"
                }
              },
              {
                "context_problem_id": "ale-nonuniform-transport",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Upwind relative flux(a-w)q advances actual masses with identical predictor/corrector face geometry; record stage volumes and Courant numbers.",
                  "ja": "実セル質量の上流相対流束(a−w)qと実面位置を同じHeun predictor/correctorで進め、各段体積・面Courant数を記録。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "context_problem_id": "cgrid-rotating-wave",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Actual2D cell-height/face-velocity differences and four-point Coriolis interpolation use RK4. The3×3 matrix exponential is reference-only, never the PDE update.",
                  "ja": "セルeta・法線face u/vの差分と4点Coriolis補間を2Dで評価しRK4更新。3×3行列指数は参照だけで、PDE場の更新には使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "cgrid-rotating-wave",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Actual2D cell-height/face-velocity differences and four-point Coriolis interpolation use RK4. The3×3 matrix exponential is reference-only, never the PDE update.",
                  "ja": "セルeta・法線face u/vの差分と4点Coriolis補間を2Dで評価しRK4更新。3×3行列指数は参照だけで、PDE場の更新には使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "id": "ale",
                "name": {
                  "en": "ALE uniform-state / geometric-conservation model",
                  "ja": "ALE一様状態・幾何保存モデル"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=ja"
                }
              },
              {
                "id": "upwind",
                "name": {
                  "en": "Upwind finite differences",
                  "ja": "風上差分（upwind）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja"
                }
              },
              {
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-ale-nonuniform-transport",
                "name": {
                  "en": "ALE scalar transport on genuinely nonuniform moving cells — references and comparison conditions",
                  "ja": "非一様移動格子で実際に運ぶALEスカラー：参照・比較条件"
                },
                "note": {
                  "en": "Separate analytic moving-cell-integral error, global/stage mass, constant GCL and geometry error. Qualify an independent DOP853 integration of the same FV ODE with two tolerances.",
                  "ja": "解析的移動セル積分、全体/段の質量、GCLconstant、格子幾何誤差を分離。独立DOP853による同じFV ODEの時間参照を二公差で確認。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/ale-nonuniform-transport/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/ale-nonuniform-transport/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "ale-nonuniform-transport",
                "id": "ale-nonuniform-transport",
                "name": {
                  "en": "ALE: analytic moving-cell integrals and separate time reference",
                  "ja": "ALE：実際の移動セル上の解析積分と時間参照"
                },
                "note": {
                  "en": "Analytic reference Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Integrate q(x,t)=1+.2sin[2pi(x-.7t)] between the actual saved primary faces. Separately record geometry error against analytic face positions. Time checks use independent DOP853 at two tolerances for the same FV ODE. First-stage1D prescribed mesh motion. The x–t image is not2D physics; Euler Lagrange/remap and Saltzman piston remain future work.",
                  "ja": "解析解 周期[0,1]、速度.7、q0=1+.2sin(2pi x)、面速度w=.2sin(2pi xi)cos(2pi t)、N40/80/160、T1。時間比較N40,T.25,32/64/128step。解析解q(x,t)=1+.2sin[2π(x−.7t)]を、主計算が保存した実際の面位置の間で積分します。解析面位置との幾何誤差を別記し、時間検査は同じFV ODEを二公差の独立DOP853で解きます。 1D指定格子運動の第一段階です。図のx–tは2D物理計算ではなく、Euler Lagrange/remapやSaltzmanピストンは未実装の後続課題。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ale-nonuniform-transport-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ale-nonuniform-transport-ja"
                }
              },
              {
                "id": "problem-cgrid-rotating-wave",
                "name": {
                  "en": "Actual2D C-grid rotating shallow-water time advance — references and comparison conditions",
                  "ja": "2D C-grid回転浅水波の実時間発展：参照・比較条件"
                },
                "note": {
                  "en": "Retain continuous-PDE spatial and discrete-symbol temporal errors, mass/energy, stencil-symbol identity, zero-mode inertia and discrete steady balance.",
                  "ja": "連続PDE空間誤差と離散symbol時間誤差、mass/energy、stencil-symbol一致、zero-mode慣性振動と離散定常釣合いを保存。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cgrid-rotating-wave/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cgrid-rotating-wave/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "cgrid-rotating-wave",
                "id": "cgrid-rotating-wave",
                "name": {
                  "en": "C-grid: continuous Fourier solution and discrete-symbol exponential",
                  "ja": "C-grid：連続Fourier解と離散記号の行列指数"
                },
                "note": {
                  "en": "Analytic reference Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes. Evolve eta0=.01cos[2pi(x+2y)],u0=v0=0 with separate continuous3x3 Fourier-operator and discrete3x3-symbol exponentials. The primary actually advances2D staggered fields. Linear planar periodic square only. Nonlinear SWE,PV,spherical dynamics and Williamson tests remain future work.",
                  "ja": "解析解 線形f-plane、g=H=f=1、周期単位正方形、(k,l)=(1,2)、eta振幅.01、N16/32/64,T.5。別の固定N16時間系列、zero-modeと離散geostrophic診断。η₀=.01cos[2π(x+2y)]、u₀=v₀=0を、連続3×3 Fourier作用素と離散3×3記号の行列指数で別々に発展させます。主計算は実際の2次元staggered場を時間更新します。 線形・平面・周期squareの限定例。非線形浅水、PV・球面格子・全球dynamical coreやWilliamsonは未実装の後続課題。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-cgrid-rotating-wave-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-cgrid-rotating-wave-ja"
                }
              },
              {
                "id": "ale-nonuniform-transport",
                "name": {
                  "en": "ALE: analytic moving-cell integrals and separate time reference",
                  "ja": "ALE：実際の移動セル上の解析積分と時間参照"
                },
                "note": {
                  "en": "Analytic reference Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Integrate q(x,t)=1+.2sin[2pi(x-.7t)] between the actual saved primary faces. Separately record geometry error against analytic face positions. Time checks use independent DOP853 at two tolerances for the same FV ODE.",
                  "ja": "解析解 周期[0,1]、速度.7、q0=1+.2sin(2pi x)、面速度w=.2sin(2pi xi)cos(2pi t)、N40/80/160、T1。時間比較N40,T.25,32/64/128step。解析解q(x,t)=1+.2sin[2π(x−.7t)]を、主計算が保存した実際の面位置の間で積分します。解析面位置との幾何誤差を別記し、時間検査は同じFV ODEを二公差の独立DOP853で解きます。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ale-nonuniform-transport-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ale-nonuniform-transport-ja"
                }
              },
              {
                "id": "cgrid-rotating-wave",
                "name": {
                  "en": "C-grid: continuous Fourier solution and discrete-symbol exponential",
                  "ja": "C-grid：連続Fourier解と離散記号の行列指数"
                },
                "note": {
                  "en": "Analytic reference Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes. Evolve eta0=.01cos[2pi(x+2y)],u0=v0=0 with separate continuous3x3 Fourier-operator and discrete3x3-symbol exponentials. The primary actually advances2D staggered fields.",
                  "ja": "解析解 線形f-plane、g=H=f=1、周期単位正方形、(k,l)=(1,2)、eta振幅.01、N16/32/64,T.5。別の固定N16時間系列、zero-modeと離散geostrophic診断。η₀=.01cos[2π(x+2y)]、u₀=v₀=0を、連続3×3 Fourier作用素と離散3×3記号の行列指数で別々に発展させます。主計算は実際の2次元staggered場を時間更新します。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-cgrid-rotating-wave-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-cgrid-rotating-wave-ja"
                }
              },
              {
                "id": "validation-ale-nonuniform-transport",
                "name": {
                  "en": "ALE scalar transport on genuinely nonuniform moving cells — references and checks",
                  "ja": "非一様移動格子で実際に運ぶALEスカラー：参照・検証"
                },
                "note": {
                  "en": "Separate analytic moving-cell-integral error, global/stage mass, constant GCL and geometry error. Qualify an independent DOP853 integration of the same FV ODE with two tolerances.",
                  "ja": "解析的移動セル積分、全体/段の質量、GCLconstant、格子幾何誤差を分離。独立DOP853による同じFV ODEの時間参照を二公差で確認。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=en#ale-nonuniform-transport-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=ja#ale-nonuniform-transport-ja-validation"
                }
              },
              {
                "context_execution_id": "ale-nonuniform-transport",
                "id": "ale-nonuniform-transport",
                "name": {
                  "en": "ALE: analytic moving-cell integrals and separate time reference",
                  "ja": "ALE：実際の移動セル上の解析積分と時間参照"
                },
                "note": {
                  "en": "Analytic reference Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Integrate q(x,t)=1+.2sin[2pi(x-.7t)] between the actual saved primary faces. Separately record geometry error against analytic face positions. Time checks use independent DOP853 at two tolerances for the same FV ODE. First-stage1D prescribed mesh motion. The x–t image is not2D physics; Euler Lagrange/remap and Saltzman piston remain future work.",
                  "ja": "解析解 周期[0,1]、速度.7、q0=1+.2sin(2pi x)、面速度w=.2sin(2pi xi)cos(2pi t)、N40/80/160、T1。時間比較N40,T.25,32/64/128step。解析解q(x,t)=1+.2sin[2π(x−.7t)]を、主計算が保存した実際の面位置の間で積分します。解析面位置との幾何誤差を別記し、時間検査は同じFV ODEを二公差の独立DOP853で解きます。 1D指定格子運動の第一段階です。図のx–tは2D物理計算ではなく、Euler Lagrange/remapやSaltzmanピストンは未実装の後続課題。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ale-nonuniform-transport-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ale-nonuniform-transport-ja"
                }
              },
              {
                "id": "validation-cgrid-rotating-wave",
                "name": {
                  "en": "Actual2D C-grid rotating shallow-water time advance — references and checks",
                  "ja": "2D C-grid回転浅水波の実時間発展：参照・検証"
                },
                "note": {
                  "en": "Retain continuous-PDE spatial and discrete-symbol temporal errors, mass/energy, stencil-symbol identity, zero-mode inertia and discrete steady balance.",
                  "ja": "連続PDE空間誤差と離散symbol時間誤差、mass/energy、stencil-symbol一致、zero-mode慣性振動と離散定常釣合いを保存。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=en#cgrid-rotating-wave-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=ja#cgrid-rotating-wave-ja-validation"
                }
              },
              {
                "context_execution_id": "cgrid-rotating-wave",
                "id": "cgrid-rotating-wave",
                "name": {
                  "en": "C-grid: continuous Fourier solution and discrete-symbol exponential",
                  "ja": "C-grid：連続Fourier解と離散記号の行列指数"
                },
                "note": {
                  "en": "Analytic reference Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes. Evolve eta0=.01cos[2pi(x+2y)],u0=v0=0 with separate continuous3x3 Fourier-operator and discrete3x3-symbol exponentials. The primary actually advances2D staggered fields. Linear planar periodic square only. Nonlinear SWE,PV,spherical dynamics and Williamson tests remain future work.",
                  "ja": "解析解 線形f-plane、g=H=f=1、周期単位正方形、(k,l)=(1,2)、eta振幅.01、N16/32/64,T.5。別の固定N16時間系列、zero-modeと離散geostrophic診断。η₀=.01cos[2π(x+2y)]、u₀=v₀=0を、連続3×3 Fourier作用素と離散3×3記号の行列指数で別々に発展させます。主計算は実際の2次元staggered場を時間更新します。 線形・平面・周期squareの限定例。非線形浅水、PV・球面格子・全球dynamical coreやWilliamsonは未実装の後続課題。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-cgrid-rotating-wave-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-cgrid-rotating-wave-ja"
                }
              }
            ]
          },
          "id": "validation-moving-waves",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Time-advance conservative ALE transport on genuinely nonuniform moving cells with GCL, and2D linear rotating C-grid shallow-water waves. Saltzman pistons and global Williamson problems remain future work.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 非一様に動くセルの保存的ALE輸送とGCL、および2次元C格子の線形回転浅水波を時間発展させます。SaltzmanピストンとWilliamson球面問題は次段階の未実装項目です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-moving-waves/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-moving-waves/"
        },
        "title": {
          "en": "Nonuniform ALE transport and2D rotating shallow-water waves",
          "ja": "非一様ALE輸送・2次元回転浅水波"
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
        "pointer": "/chapters/validation-moving-waves",
        "record_sha256": "17f30b4c56da8a52da832e476790af3a567984c5715941b9358bf87abb7967ec",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-moving-waves/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-moving-waves/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Nonuniform ALE transport and2D rotating shallow-water waves\". Linked methods: ALE uniform-state / geometric-conservation model; Upwind finite differences; Heun / SSPRK(2,2); Centered spatial difference; Classical RK4; ALE uniform-state / geometric-conservation model; Upwind finite differences; Heun / SSPRK(2,2); Centered spatial difference; Classical RK4. Scope of linked resources: Upwind relative flux(a-w)q advances actual masses with identical predictor/corrector face geometry; record stage volumes and Courant numbers. Linked equations: ALE scalar conservation on moving cells; Linear rotating shallow-water equations; ALE scalar conservation on moving cells; Linear rotating shallow-water equations; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Prescribed nonuniform face positions and cell masses share Heun stages. Evaluate geometric conservation and nonuniform-wave transport separately; this is not an Euler-fluid Lagrange/remap scheme. Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Linked references: ALE scalar transport on genuinely nonuniform moving cells — references and comparison conditions; ALE: analytic moving-cell integrals and separate time reference; Actual2D C-grid rotating shallow-water time advance — references and comparison conditions; C-grid: continuous Fourier solution and discrete-symbol exponential; ALE: analytic moving-cell integrals and separate time reference; C-grid: continuous Fourier solution and discrete-symbol exponential; ALE scalar transport on genuinely nonuniform moving cells — references and checks; ALE: analytic moving-cell integrals and separate time reference; Actual2D C-grid rotating shallow-water time advance — references and checks; C-grid: continuous Fourier solution and discrete-symbol exponential. Scope of linked resources: Separate analytic moving-cell-integral error, global/stage mass, constant GCL and geometry error. Qualify an independent DOP853 integration of the same FV ODE with two tolerances. Linked code: ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance. Scope of linked resources: Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check. Linked figures: ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance; ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Nonuniform ALE transport and2D rotating shallow-water waves",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-moving-waves"
    },
    "coverage": "Resource metadata for chapter validation-moving-waves. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_moving_waves.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-moving-waves-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Nonuniform ALE transport and2D rotating shallow-water waves\". Linked methods: ALE uniform-state / geometric-conservation model; Upwind finite differences; Heun / SSPRK(2,2); Centered spatial difference; Classical RK4; ALE uniform-state / geometric-conservation model; Upwind finite differences; Heun / SSPRK(2,2); Centered spatial difference; Classical RK4. Scope of linked resources: Upwind relative flux(a-w)q advances actual masses with identical predictor/corrector face geometry; record stage volumes and Courant numbers. Linked equations: ALE scalar conservation on moving cells; Linear rotating shallow-water equations; ALE scalar conservation on moving cells; Linear rotating shallow-water equations; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Prescribed nonuniform face positions and cell masses share Heun stages. Evaluate geometric conservation and nonuniform-wave transport separately; this is not an Euler-fluid Lagrange/remap scheme. Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Linked references: ALE scalar transport on genuinely nonuniform moving cells — references and comparison conditions; ALE: analytic moving-cell integrals and separate time reference; Actual2D C-grid rotating shallow-water time advance — references and comparison conditions; C-grid: continuous Fourier solution and discrete-symbol exponential; ALE: analytic moving-cell integrals and separate time reference; C-grid: continuous Fourier solution and discrete-symbol exponential; ALE scalar transport on genuinely nonuniform moving cells — references and checks; ALE: analytic moving-cell integrals and separate time reference; Actual2D C-grid rotating shallow-water time advance — references and checks; C-grid: continuous Fourier solution and discrete-symbol exponential. Scope of linked resources: Separate analytic moving-cell-integral error, global/stage mass, constant GCL and geometry error. Qualify an independent DOP853 integration of the same FV ODE with two tolerances. Linked code: ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance. Scope of linked resources: Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check. Linked figures: ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance; ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-moving-waves",
          "非一様ALE輸送・2次元回転浅水波",
          "Nonuniform ALE transport and2D rotating shallow-water waves",
          "nma-chapter-validation-moving-waves"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Nonuniform ALE transport and2D rotating shallow-water waves",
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
  "id": "nma-chapter-validation-moving-waves",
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
    "validation-moving-waves",
    "非一様ALE輸送・2次元回転浅水波",
    "Nonuniform ALE transport and2D rotating shallow-water waves",
    "nma-chapter-validation-moving-waves"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Nonuniform ALE transport and2D rotating shallow-water waves",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-moving-waves",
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

# Nonuniform ALE transport and2D rotating shallow-water waves

NaN metadata entry for the chapter "Nonuniform ALE transport and2D rotating shallow-water waves". Linked methods: ALE uniform-state / geometric-conservation model; Upwind finite differences; Heun / SSPRK(2,2); Centered spatial difference; Classical RK4; ALE uniform-state / geometric-conservation model; Upwind finite differences; Heun / SSPRK(2,2); Centered spatial difference; Classical RK4. Scope of linked resources: Upwind relative flux(a-w)q advances actual masses with identical predictor/corrector face geometry; record stage volumes and Courant numbers. Linked equations: ALE scalar conservation on moving cells; Linear rotating shallow-water equations; ALE scalar conservation on moving cells; Linear rotating shallow-water equations; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Prescribed nonuniform face positions and cell masses share Heun stages. Evaluate geometric conservation and nonuniform-wave transport separately; this is not an Euler-fluid Lagrange/remap scheme. Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Linked references: ALE scalar transport on genuinely nonuniform moving cells — references and comparison conditions; ALE: analytic moving-cell integrals and separate time reference; Actual2D C-grid rotating shallow-water time advance — references and comparison conditions; C-grid: continuous Fourier solution and discrete-symbol exponential; ALE: analytic moving-cell integrals and separate time reference; C-grid: continuous Fourier solution and discrete-symbol exponential; ALE scalar transport on genuinely nonuniform moving cells — references and checks; ALE: analytic moving-cell integrals and separate time reference; Actual2D C-grid rotating shallow-water time advance — references and checks; C-grid: continuous Fourier solution and discrete-symbol exponential. Scope of linked resources: Separate analytic moving-cell-integral error, global/stage mass, constant GCL and geometry error. Qualify an independent DOP853 integration of the same FV ODE with two tolerances. Linked code: ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance. Scope of linked resources: Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check. Linked figures: ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance; ALE scalar transport on genuinely nonuniform moving cells; Actual2D C-grid rotating shallow-water time advance. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-moving-waves
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-moving-waves
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

非一様ALE輸送・2次元回転浅水波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
