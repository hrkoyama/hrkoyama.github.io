---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Shallow water: topography, lakes and dry beds\". Linked methods: Godunov-type finite volumes; HLL; Forward Euler; Godunov-type finite volumes; HLL; Forward Euler; Godunov-type finite volumes; HLL; Forward Euler. Scope of linked resources: Hydrostatic reconstruction, shared HLL flux and left/right pressure corrections discretize the bed source; forward Euler and face CFL .4. Lakes use reflecting walls. Moving subcritical boundaries impose upstream q and downstream h, extrapolating the other datum. No state floors, clipping or retries. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair. Linked equations: Shallow-water equations with bed source; Shallow-water equations; Shallow-water equations with bed source; This execution’s formulation and conditions; This execution’s formulation and conditions; Shallow-water equations. Scope of linked resources: One-dimensional frictionless Saint–Venant flow without rainfall. Distinguish the continuous topography from represented piecewise-constant bed means when checking hydrostatic balance. At a genuinely dry state h=q=0, define the advective momentum flux q²/h as0. 1D, g=9.81, L=25m, compact parabolic bed z=.2-.05(x-10)^2 on8<x<12. Lakes at surface .5/.1m use200 cells. Moving flow q=4.42m2/s, downstream h=2m uses100/200/400 cells to2s. Initialize the steady branch, not the published rest-to-steady transient. Linked references: SWASHES lakes and steady shallow flow over topography — references and comparison conditions; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Ritter dam break onto a dry bed — references and comparison conditions; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; Shallow water / dry-bed fan; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; SWASHES topographic flow: lakes and nonzero steady discharge — references and checks; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Dry-bed dam break: actual wetting and dry states — references and checks; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; Shallow water / dry-bed fan. Scope of linked resources: Freeze31 unit checks and eight group runs. Record lake drift, every FE minimum depth, shared-flux/bed-impulse budgets, conservative-mean L1 errors and three-grid ratios. Qualify an independent Bernoulli bisection by energy and branch checks. Linked code: SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states. Scope of linked resources: Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error. Linked figures: SWASHES lakes and steady shallow flow over topography; Ritter dam break onto a dry bed; SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-shallow-water",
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
      "en": "Shallow water: topography, lakes and dry beds",
      "ja": "浅水流：地形・静止湖・乾燥床"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-shallow-water. See the original record for evidence and limitations."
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
        "id": "validation-shallow-water",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "swashes-topography",
                "method_ids": [
                  "godunov",
                  "hll",
                  "forward-euler"
                ],
                "name": {
                  "en": "SWASHES topographic flow: lakes and nonzero steady discharge",
                  "ja": "SWASHES地形流：静水と非零流量の定常解"
                },
                "note": {
                  "en": "Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error.",
                  "ja": "水没・露出した隆起上の静水と、非零流量の亜臨界定常解を別々に検査します。静水の保存と、動く定常流に残る離散化誤差を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dry-bed-dam-break",
                "method_ids": [
                  "godunov",
                  "hll",
                  "forward-euler"
                ],
                "name": {
                  "en": "Dry-bed dam break: actual wetting and dry states",
                  "ja": "乾いた河床のダム破壊：実際のwetting/drying"
                },
                "note": {
                  "en": "Start the right half at exactly h=q=0 and compare wetting-front advance, conservation and conservative errors with the Ritter analytic solution.",
                  "ja": "右半分を厳密にh=q=0として開始する浅水方程式を解き、実際の乾湿前線の進行と保存をRitter解析解と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "swashes-topography",
                "id": "shallow-water-bed",
                "name": {
                  "en": "Shallow-water equations with bed source",
                  "ja": "地形源項付き浅水方程式"
                },
                "note": {
                  "en": "One-dimensional frictionless Saint–Venant flow without rainfall. Distinguish the continuous topography from represented piecewise-constant bed means when checking hydrostatic balance. At a genuinely dry state h=q=0, define the advective momentum flux q²/h as0. 1D, g=9.81, L=25m, compact parabolic bed z=.2-.05(x-10)^2 on8<x<12. Lakes at surface .5/.1m use200 cells. Moving flow q=4.42m2/s, downstream h=2m uses100/200/400 cells to2s. Initialize the steady branch, not the published rest-to-steady transient.",
                  "ja": "摩擦・降雨なしの1次元Saint–Venant系。連続の地形と、保存平均から表現した区分定数の床を区別し、静水再構成の釣合いを確認します。 真の乾燥状態h=q=0では運動量の移流流束q²/hを0と定義します。 1次元、g=9.81、長さ25m、8<x<12でz=.2−.05(x−10)²m。水位.5/.1mの静水は200セル、流量4.42m²/s・下流深さ2mの定常流は100/200/400セル、t=2s。地形は区分定数セル平均。定常流から開始し、静水からの定常化実験とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#shallow-water-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#shallow-water-bed-ja"
                }
              },
              {
                "context_problem_id": "dry-bed-dam-break",
                "id": "shallow-water",
                "name": {
                  "en": "Shallow-water equations",
                  "ja": "浅水方程式"
                },
                "note": {
                  "en": "The first two equations are 1D flat-bed, frictionless flow; the remaining lines are the linear rotating system about depth H. Distinguish nonlinear flow tests from rotating-system Fourier-symbol checks. Flat frictionless bed on[-10,10]m, dam0, hL=1m/hR=0, initial velocity0, g=9.81, t=.5s,800/1600/3200 cells. The Ritter formula uses an explicit rescaling distinct from the paper numerical example.",
                  "ja": "前2式は平坦床・摩擦なしの1次元系。後2行は水深Hまわりの線形回転系。非線形流れのテストと、回転系のFourier記号の検証を区別します。 平坦床・無摩擦、[−10,10]m、ダムx=0、左深さ1m・右0m、初速0、g=9.81、t=.5s、800/1600/3200セル。SWASHESのRitter式を明示した別スケールで使い、原例の.005m・6s入力とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#shallow-water-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#shallow-water-ja"
                }
              },
              {
                "id": "shallow-water-bed",
                "name": {
                  "en": "Shallow-water equations with bed source",
                  "ja": "地形源項付き浅水方程式"
                },
                "note": {
                  "en": "One-dimensional frictionless Saint–Venant flow without rainfall. Distinguish the continuous topography from represented piecewise-constant bed means when checking hydrostatic balance. At a genuinely dry state h=q=0, define the advective momentum flux q²/h as0.",
                  "ja": "摩擦・降雨なしの1次元Saint–Venant系。連続の地形と、保存平均から表現した区分定数の床を区別し、静水再構成の釣合いを確認します。 真の乾燥状態h=q=0では運動量の移流流束q²/hを0と定義します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#shallow-water-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#shallow-water-bed-ja"
                }
              },
              {
                "id": "formulation-swashes-topography",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Hydrostatic reconstruction, shared HLL flux and left/right pressure corrections discretize the bed source; forward Euler and face CFL .4. Lakes use reflecting walls. Moving subcritical boundaries impose upstream q and downstream h, extrapolating the other datum. No state floors, clipping or retries. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair.",
                  "ja": "非負な静水圧再構成、共有HLL流束と左右の圧力補正で地形源項を離散化します。前進Euler、面Courant数.4。静水は反射壁。亜臨界流は上流で流量・下流で水深のみを指定し他変数を外挿します。floor・clip・retryはありません。 HLL更新を非負の水量packetに代数的に分解し、丸め後の同じ水量から移流運動量を作ります。微小水深閾値や事後修復は使いません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=en#swashes-topography-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=ja#swashes-topography-ja-algorithm"
                }
              },
              {
                "id": "formulation-dry-bed-dam-break",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "The FV solver supports h=q=0 directly; one-sided dry HLL speeds use u-c/u+2c and their reflection. Forward Euler at face CFL .4 records every minimum and shared-flux budget without raising cell depths. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair.",
                  "ja": "同じ有限体積ソルバーが乾状態h=q=0を直接扱います。片側乾床HLL波速はu−c,u+2c（反対向きも同様）。面Courant数.4で前進Euler更新し、状態の切上げなしに全更新後の非負性と共有流束収支を記録します。 HLL更新を非負の水量packetに代数的に分解し、丸め後の同じ水量から移流運動量を作ります。微小水深閾値や事後修復は使いません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=en#dry-bed-dam-break-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=ja#dry-bed-dam-break-ja-algorithm"
                }
              },
              {
                "id": "shallow-water",
                "name": {
                  "en": "Shallow-water equations",
                  "ja": "浅水方程式"
                },
                "note": {
                  "en": "The first two equations are 1D flat-bed, frictionless flow; the remaining lines are the linear rotating system about depth H. Distinguish nonlinear flow tests from rotating-system Fourier-symbol checks.",
                  "ja": "前2式は平坦床・摩擦なしの1次元系。後2行は水深Hまわりの線形回転系。非線形流れのテストと、回転系のFourier記号の検証を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#shallow-water-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#shallow-water-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "swashes-topography",
                "image": {
                  "caption": {
                    "en": "Preview of represented bed, saved FV surfaces and moving-steady errors.",
                    "ja": "保存した有限体積配列から描いた地形・水面と定常誤差のプレビュー。"
                  },
                  "height": 576,
                  "sha256": "dfbcd9dc201a400172a4c82346772383c32b6ff77d9e16d72992994be962e01c",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/swashes-topography-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "SWASHES lakes and steady shallow flow over topography",
                  "ja": "SWASHES地形上の静止湖・定常浅水流"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/swashes-topography/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/swashes-topography/?lang=ja"
                }
              },
              {
                "id": "dry-bed-dam-break",
                "image": {
                  "caption": {
                    "en": "Preview from actual saved 1D shallow-water depth/discharge arrays. The space-time panel shows five saved times, not a 2D flow.",
                    "ja": "実際の1次元浅水計算の保存配列による水深・流量と乾湿前線のプレビュー。時空間図は1次元の5保存時刻です。"
                  },
                  "height": 576,
                  "sha256": "84a63409b927c0ee6214d1c2519e5727493f121cc835340e509d997e3eff32e2",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Ritter dam break onto a dry bed",
                  "ja": "乾燥床へのRitter破堤流"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dry-bed-dam-break/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dry-bed-dam-break/?lang=ja"
                }
              },
              {
                "id": "swashes-topography",
                "image": {
                  "caption": {
                    "en": "SWASHES topographic flow: lakes and nonzero steady discharge: saved validation figure for this execution.",
                    "ja": "SWASHES地形流：静水と非零流量の定常解：この実行例の保存済み検証図。"
                  },
                  "height": 1080,
                  "kind": "case-validation",
                  "sha256": "3b91bc40a354bebf41dfae5658f077c4a2eb8ffcbfd537a6211c9c96a52dce2c",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png",
                  "width": 1800
                },
                "name": {
                  "en": "SWASHES topographic flow: lakes and nonzero steady discharge",
                  "ja": "SWASHES地形流：静水と非零流量の定常解"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "swashes-topography",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png"
                }
              },
              {
                "id": "dry-bed-dam-break",
                "image": {
                  "caption": {
                    "en": "Dry-bed dam break: actual wetting and dry states: saved validation figure for this execution.",
                    "ja": "乾いた河床のダム破壊：実際のwetting/drying：この実行例の保存済み検証図。"
                  },
                  "height": 1080,
                  "kind": "case-validation",
                  "sha256": "462d58375af1a86ce16672c5ac827012a17f13902f40b622736382b1ace5fd6a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png",
                  "width": 1800
                },
                "name": {
                  "en": "Dry-bed dam break: actual wetting and dry states",
                  "ja": "乾いた河床のダム破壊：実際のwetting/drying"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "dry-bed-dam-break",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "swashes-topography",
                "id": "godunov",
                "name": {
                  "en": "Godunov-type finite volumes",
                  "ja": "Godunov型有限体積法"
                },
                "note": {
                  "en": "Hydrostatic reconstruction, shared HLL flux and left/right pressure corrections discretize the bed source; forward Euler and face CFL .4. Lakes use reflecting walls. Moving subcritical boundaries impose upstream q and downstream h, extrapolating the other datum. No state floors, clipping or retries. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair.",
                  "ja": "非負な静水圧再構成、共有HLL流束と左右の圧力補正で地形源項を離散化します。前進Euler、面Courant数.4。静水は反射壁。亜臨界流は上流で流量・下流で水深のみを指定し他変数を外挿します。floor・clip・retryはありません。 HLL更新を非負の水量packetに代数的に分解し、丸め後の同じ水量から移流運動量を作ります。微小水深閾値や事後修復は使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=ja"
                }
              },
              {
                "context_problem_id": "swashes-topography",
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "note": {
                  "en": "Hydrostatic reconstruction, shared HLL flux and left/right pressure corrections discretize the bed source; forward Euler and face CFL .4. Lakes use reflecting walls. Moving subcritical boundaries impose upstream q and downstream h, extrapolating the other datum. No state floors, clipping or retries. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair.",
                  "ja": "非負な静水圧再構成、共有HLL流束と左右の圧力補正で地形源項を離散化します。前進Euler、面Courant数.4。静水は反射壁。亜臨界流は上流で流量・下流で水深のみを指定し他変数を外挿します。floor・clip・retryはありません。 HLL更新を非負の水量packetに代数的に分解し、丸め後の同じ水量から移流運動量を作ります。微小水深閾値や事後修復は使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "context_problem_id": "swashes-topography",
                "id": "forward-euler",
                "name": {
                  "en": "Forward Euler",
                  "ja": "前進Euler法"
                },
                "note": {
                  "en": "Hydrostatic reconstruction, shared HLL flux and left/right pressure corrections discretize the bed source; forward Euler and face CFL .4. Lakes use reflecting walls. Moving subcritical boundaries impose upstream q and downstream h, extrapolating the other datum. No state floors, clipping or retries. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair.",
                  "ja": "非負な静水圧再構成、共有HLL流束と左右の圧力補正で地形源項を離散化します。前進Euler、面Courant数.4。静水は反射壁。亜臨界流は上流で流量・下流で水深のみを指定し他変数を外挿します。floor・clip・retryはありません。 HLL更新を非負の水量packetに代数的に分解し、丸め後の同じ水量から移流運動量を作ります。微小水深閾値や事後修復は使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "dry-bed-dam-break",
                "id": "godunov",
                "name": {
                  "en": "Godunov-type finite volumes",
                  "ja": "Godunov型有限体積法"
                },
                "note": {
                  "en": "The FV solver supports h=q=0 directly; one-sided dry HLL speeds use u-c/u+2c and their reflection. Forward Euler at face CFL .4 records every minimum and shared-flux budget without raising cell depths. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair.",
                  "ja": "同じ有限体積ソルバーが乾状態h=q=0を直接扱います。片側乾床HLL波速はu−c,u+2c（反対向きも同様）。面Courant数.4で前進Euler更新し、状態の切上げなしに全更新後の非負性と共有流束収支を記録します。 HLL更新を非負の水量packetに代数的に分解し、丸め後の同じ水量から移流運動量を作ります。微小水深閾値や事後修復は使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=ja"
                }
              },
              {
                "context_problem_id": "dry-bed-dam-break",
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "note": {
                  "en": "The FV solver supports h=q=0 directly; one-sided dry HLL speeds use u-c/u+2c and their reflection. Forward Euler at face CFL .4 records every minimum and shared-flux budget without raising cell depths. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair.",
                  "ja": "同じ有限体積ソルバーが乾状態h=q=0を直接扱います。片側乾床HLL波速はu−c,u+2c（反対向きも同様）。面Courant数.4で前進Euler更新し、状態の切上げなしに全更新後の非負性と共有流束収支を記録します。 HLL更新を非負の水量packetに代数的に分解し、丸め後の同じ水量から移流運動量を作ります。微小水深閾値や事後修復は使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "context_problem_id": "dry-bed-dam-break",
                "id": "forward-euler",
                "name": {
                  "en": "Forward Euler",
                  "ja": "前進Euler法"
                },
                "note": {
                  "en": "The FV solver supports h=q=0 directly; one-sided dry HLL speeds use u-c/u+2c and their reflection. Forward Euler at face CFL .4 records every minimum and shared-flux budget without raising cell depths. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair.",
                  "ja": "同じ有限体積ソルバーが乾状態h=q=0を直接扱います。片側乾床HLL波速はu−c,u+2c（反対向きも同様）。面Courant数.4で前進Euler更新し、状態の切上げなしに全更新後の非負性と共有流束収支を記録します。 HLL更新を非負の水量packetに代数的に分解し、丸め後の同じ水量から移流運動量を作ります。微小水深閾値や事後修復は使いません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja"
                }
              },
              {
                "id": "godunov",
                "name": {
                  "en": "Godunov-type finite volumes",
                  "ja": "Godunov型有限体積法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/godunov/?lang=ja"
                }
              },
              {
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "id": "forward-euler",
                "name": {
                  "en": "Forward Euler",
                  "ja": "前進Euler法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-swashes-topography",
                "name": {
                  "en": "SWASHES lakes and steady shallow flow over topography — references and comparison conditions",
                  "ja": "SWASHES地形上の静止湖・定常浅水流：参照・比較条件"
                },
                "note": {
                  "en": "Freeze31 unit checks and eight group runs. Record lake drift, every FE minimum depth, shared-flux/bed-impulse budgets, conservative-mean L1 errors and three-grid ratios. Qualify an independent Bernoulli bisection by energy and branch checks.",
                  "ja": "31単体検査と8固定計算を事前固定。静水の水深・流量の最大変化、全FE段の非負水深、共有流束と地形運動量の収支、定常流3格子の保存量セル平均L1誤差・細分化比を保存します。独立したBernoulli二分法のエネルギー一定・亜臨界枝を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/swashes-topography/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/swashes-topography/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "swashes-topography",
                "id": "lake-at-rest-bed",
                "name": {
                  "en": "Lake at rest: wet and emerged equilibrium over represented bed",
                  "ja": "静止湖：表現した床の上の湿潤・露出平衡"
                },
                "note": {
                  "en": "Analytic reference Use g9.81,[0,25]m and200cells. Represent z=.2−.05(x−10)² on8<x<12 by split Gauss8 cell means, initializing h_i=max(eta0−z_i,0),q_i0 with eta0=.5/.1m. Hydrostatic reconstruction preserves equilibrium over this represented piecewise-constant bed; this differs from directly averaging depth over the continuous bed. Exact lake balance concerns the represented cell bed. Moving steady states retain finite-time numerical error. Transcritical flows, jumps, friction, rain, infiltration, 2D flow and fully discrete entropy stability are outside scope.",
                  "ja": "解析解 g9.81、[0,25]m、200セル。8<x<12の放物線床z=.2−.05(x−10)²をセルごとにGauss8で平均し、h_i=max(η₀−z_i,0)、q_i=0、η₀=.5/.1mを初期化します。静水再構成が保つのはこの表現した区分定数床の平衡であり、連続床上の水深平均をそのまま使う別問題ではありません。 静水の厳密釣合いは表現したセル地形に対する性質です。非零流量の定常解は厳密には保存されず、有限時刻の誤差を測ります。遷移流・跳水・摩擦・降雨・浸透・2次元流や完全離散エントロピー安定性は検証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lake-at-rest-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lake-at-rest-bed-ja"
                }
              },
              {
                "context_problem_id": "swashes-topography",
                "id": "swashes-bernoulli",
                "name": {
                  "en": "SWASHES steady flow: subcritical Bernoulli root",
                  "ja": "SWASHES定常流：非射流Bernoulli根"
                },
                "note": {
                  "en": "Semi-analytic reference Use g9.81,[0,25]m, the parabolic bed, discharge q4.42m²/s and downstream depth2m. Independently bisect the subcritical root of h+z+q²/(2gh²)=2+q²/(8g) and qualify cell quadrature. PDE runs on100/200/400cells start from the steady reference and advance to t2; they do not reproduce the original rest-to-steady transient. Exact lake balance concerns the represented cell bed. Moving steady states retain finite-time numerical error. Transcritical flows, jumps, friction, rain, infiltration, 2D flow and fully discrete entropy stability are outside scope.",
                  "ja": "半解析解 g9.81、[0,25]m、同じ放物線床、流量q4.42m²/s、下流h2m。h+z+q²/(2gh²)=2+q²/(8g)の非射流根を別の二分法で求め、セル平均求積を比較します。100/200/400セルのPDE計算は定常参照から初期化してt2まで進め、SWASHESの静止状態からの過渡計算そのものは再現しません。 静水の厳密釣合いは表現したセル地形に対する性質です。非零流量の定常解は厳密には保存されず、有限時刻の誤差を測ります。遷移流・跳水・摩擦・降雨・浸透・2次元流や完全離散エントロピー安定性は検証しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-swashes-bernoulli-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-swashes-bernoulli-ja"
                }
              },
              {
                "id": "problem-dry-bed-dam-break",
                "name": {
                  "en": "Ritter dam break onto a dry bed — references and comparison conditions",
                  "ja": "乾燥床へのRitter破堤流：参照・比較条件"
                },
                "note": {
                  "en": "Record all FE minima, newly wetted and remaining dry cells, boundary-aware mass/momentum budgets, and L1 refinement. Split Gauss8 h/hu references are qualified by Gauss16, mass and PDE identities. Diagnose the rightmost cell center with mean h>=.001m.",
                  "ja": "全段の水深min、新たに濡れた初期乾セル数、残る乾セル数、境界流束を含む質量・運動量収支を保存します。Ritterのhとhuをファン端で分割したGauss8セル平均と比較し、Gauss16・全質量・PDE残差で参照を確認。3格子L1細分化とh≥.001mの最右セル中心を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dry-bed-dam-break/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dry-bed-dam-break/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "dry-bed-dam-break",
                "id": "ritter-dry-bed",
                "name": {
                  "en": "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
                  "ja": "Ritter乾燥床破堤：g9.81の専用セル平均参照"
                },
                "note": {
                  "en": "Analytic reference Flat frictionless[-10,10]m, dam x00,hL1m/hR0,zero initial velocity,g9.81,t.5s. Split conserved(h,hu) cell means at the rarefaction head−sqrt(g)t and genuine dry front2sqrt(g)t. Separately track the fixed depth.001m contour. These dedicated gravity/domain/time inputs differ from the historical card, whose values remain unchanged. The .001m mean-depth contour differs from the analytic support edge, which is reported separately. These fixed runs test wetting of initially dry cells. Retreating shorelines, re-drying cycles, real floods, friction and moving fronts over topography are outside scope. The initial100/200/400-cell [-5,5]m attempt passed28 tests and105/109 gates; three retained-dry-cell gates and the .3960m>.25m contour error failed. All original records remain archived; revision2 enlarges/refines the input without changing acceptance. Revision2 then stopped on a binary64 subnormal-tail dry-momentum artifact. Revision3 factors the same HLL update into water packets and adds three regression/equivalence tests; the original28 remain unchanged.",
                  "ja": "解析解 平坦・摩擦なしの[-10,10]m、堰x0=0、hL1m/hR0、初速0、g9.81、t.5s。左波頭−sqrt(g)tと真の乾燥前縁2sqrt(g)tで分割して保存量(h,hu)をセル平均します。固定水深.001mの等値線も区別します。旧参照カードと重力・領域・時刻の異なる専用入力で、旧値は変更しません。 前線診断はセル平均の.001m等深線で、厳密な支持端を別に保存します。非負性は固定実行の実測です。初期乾セルの濡れを検査し、後退汀線・周期的な再乾燥、実地洪水、摩擦や地形上の移動前線は検証しません。 初回100/200/400セル・[−5,5]mでは28検査と105/109判定が合格し、乾セル残存3判定と前線誤差.3960>.25mが不合格でした。元の全記録を保持し、許容条件を変えず領域・格子を細分化しました。 領域・格子だけを変えた第2回は微小な裾のbinary64 underflowで停止しました。第3回は同じHLL更新の水量packetによる代数的評価を導入し、元の28検査に3検査を追加します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ritter-dry-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ritter-dry-bed-ja"
                }
              },
              {
                "context_problem_id": "dry-bed-dam-break",
                "id": "swe-dry-bed",
                "name": {
                  "en": "Shallow water / dry-bed fan",
                  "ja": "浅水／乾床への膨張波"
                },
                "note": {
                  "en": "Analytic reference Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Retain the historical dry-bed reference gravity/domain/time unchanged. The new g9.81,[-10,10],t.5 computation uses its dedicated Ritter reference.",
                  "ja": "解析解 平坦な底面と一定の重力g。乾床は参照解のみの対応で、既存の有限体積ソルバーでは扱えません。 既存の乾燥床浅水参照は元の重力・領域・時刻を保持します。今回のg9.81・[-10,10]・t.5は専用Ritter参照で照合します。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-swe-dry-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-swe-dry-bed-ja"
                }
              },
              {
                "id": "lake-at-rest-bed",
                "name": {
                  "en": "Lake at rest: wet and emerged equilibrium over represented bed",
                  "ja": "静止湖：表現した床の上の湿潤・露出平衡"
                },
                "note": {
                  "en": "Analytic reference Use g9.81,[0,25]m and200cells. Represent z=.2−.05(x−10)² on8<x<12 by split Gauss8 cell means, initializing h_i=max(eta0−z_i,0),q_i0 with eta0=.5/.1m. Hydrostatic reconstruction preserves equilibrium over this represented piecewise-constant bed; this differs from directly averaging depth over the continuous bed.",
                  "ja": "解析解 g9.81、[0,25]m、200セル。8<x<12の放物線床z=.2−.05(x−10)²をセルごとにGauss8で平均し、h_i=max(η₀−z_i,0)、q_i=0、η₀=.5/.1mを初期化します。静水再構成が保つのはこの表現した区分定数床の平衡であり、連続床上の水深平均をそのまま使う別問題ではありません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lake-at-rest-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lake-at-rest-bed-ja"
                }
              },
              {
                "id": "swashes-bernoulli",
                "name": {
                  "en": "SWASHES steady flow: subcritical Bernoulli root",
                  "ja": "SWASHES定常流：非射流Bernoulli根"
                },
                "note": {
                  "en": "Semi-analytic reference Use g9.81,[0,25]m, the parabolic bed, discharge q4.42m²/s and downstream depth2m. Independently bisect the subcritical root of h+z+q²/(2gh²)=2+q²/(8g) and qualify cell quadrature. PDE runs on100/200/400cells start from the steady reference and advance to t2; they do not reproduce the original rest-to-steady transient.",
                  "ja": "半解析解 g9.81、[0,25]m、同じ放物線床、流量q4.42m²/s、下流h2m。h+z+q²/(2gh²)=2+q²/(8g)の非射流根を別の二分法で求め、セル平均求積を比較します。100/200/400セルのPDE計算は定常参照から初期化してt2まで進め、SWASHESの静止状態からの過渡計算そのものは再現しません。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-swashes-bernoulli-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-swashes-bernoulli-ja"
                }
              },
              {
                "id": "ritter-dry-bed",
                "name": {
                  "en": "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
                  "ja": "Ritter乾燥床破堤：g9.81の専用セル平均参照"
                },
                "note": {
                  "en": "Analytic reference Flat frictionless[-10,10]m, dam x00,hL1m/hR0,zero initial velocity,g9.81,t.5s. Split conserved(h,hu) cell means at the rarefaction head−sqrt(g)t and genuine dry front2sqrt(g)t. Separately track the fixed depth.001m contour. These dedicated gravity/domain/time inputs differ from the historical card, whose values remain unchanged.",
                  "ja": "解析解 平坦・摩擦なしの[-10,10]m、堰x0=0、hL1m/hR0、初速0、g9.81、t.5s。左波頭−sqrt(g)tと真の乾燥前縁2sqrt(g)tで分割して保存量(h,hu)をセル平均します。固定水深.001mの等値線も区別します。旧参照カードと重力・領域・時刻の異なる専用入力で、旧値は変更しません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ritter-dry-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ritter-dry-bed-ja"
                }
              },
              {
                "id": "validation-swashes-topography",
                "name": {
                  "en": "SWASHES topographic flow: lakes and nonzero steady discharge — references and checks",
                  "ja": "SWASHES地形流：静水と非零流量の定常解：参照・検証"
                },
                "note": {
                  "en": "Freeze31 unit checks and eight group runs. Record lake drift, every FE minimum depth, shared-flux/bed-impulse budgets, conservative-mean L1 errors and three-grid ratios. Qualify an independent Bernoulli bisection by energy and branch checks.",
                  "ja": "31単体検査と8固定計算を事前固定。静水の水深・流量の最大変化、全FE段の非負水深、共有流束と地形運動量の収支、定常流3格子の保存量セル平均L1誤差・細分化比を保存します。独立したBernoulli二分法のエネルギー一定・亜臨界枝を照合します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=en#swashes-topography-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/swashes-topography/?lang=ja#swashes-topography-ja-validation"
                }
              },
              {
                "context_execution_id": "swashes-topography",
                "id": "lake-at-rest-bed",
                "name": {
                  "en": "Lake at rest: wet and emerged equilibrium over represented bed",
                  "ja": "静止湖：表現した床の上の湿潤・露出平衡"
                },
                "note": {
                  "en": "Analytic reference Use g9.81,[0,25]m and200cells. Represent z=.2−.05(x−10)² on8<x<12 by split Gauss8 cell means, initializing h_i=max(eta0−z_i,0),q_i0 with eta0=.5/.1m. Hydrostatic reconstruction preserves equilibrium over this represented piecewise-constant bed; this differs from directly averaging depth over the continuous bed. Exact lake balance concerns the represented cell bed. Moving steady states retain finite-time numerical error. Transcritical flows, jumps, friction, rain, infiltration, 2D flow and fully discrete entropy stability are outside scope.",
                  "ja": "解析解 g9.81、[0,25]m、200セル。8<x<12の放物線床z=.2−.05(x−10)²をセルごとにGauss8で平均し、h_i=max(η₀−z_i,0)、q_i=0、η₀=.5/.1mを初期化します。静水再構成が保つのはこの表現した区分定数床の平衡であり、連続床上の水深平均をそのまま使う別問題ではありません。 静水の厳密釣合いは表現したセル地形に対する性質です。非零流量の定常解は厳密には保存されず、有限時刻の誤差を測ります。遷移流・跳水・摩擦・降雨・浸透・2次元流や完全離散エントロピー安定性は検証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lake-at-rest-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lake-at-rest-bed-ja"
                }
              },
              {
                "context_execution_id": "swashes-topography",
                "id": "swashes-bernoulli",
                "name": {
                  "en": "SWASHES steady flow: subcritical Bernoulli root",
                  "ja": "SWASHES定常流：非射流Bernoulli根"
                },
                "note": {
                  "en": "Semi-analytic reference Use g9.81,[0,25]m, the parabolic bed, discharge q4.42m²/s and downstream depth2m. Independently bisect the subcritical root of h+z+q²/(2gh²)=2+q²/(8g) and qualify cell quadrature. PDE runs on100/200/400cells start from the steady reference and advance to t2; they do not reproduce the original rest-to-steady transient. Exact lake balance concerns the represented cell bed. Moving steady states retain finite-time numerical error. Transcritical flows, jumps, friction, rain, infiltration, 2D flow and fully discrete entropy stability are outside scope.",
                  "ja": "半解析解 g9.81、[0,25]m、同じ放物線床、流量q4.42m²/s、下流h2m。h+z+q²/(2gh²)=2+q²/(8g)の非射流根を別の二分法で求め、セル平均求積を比較します。100/200/400セルのPDE計算は定常参照から初期化してt2まで進め、SWASHESの静止状態からの過渡計算そのものは再現しません。 静水の厳密釣合いは表現したセル地形に対する性質です。非零流量の定常解は厳密には保存されず、有限時刻の誤差を測ります。遷移流・跳水・摩擦・降雨・浸透・2次元流や完全離散エントロピー安定性は検証しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-swashes-bernoulli-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-swashes-bernoulli-ja"
                }
              },
              {
                "id": "validation-dry-bed-dam-break",
                "name": {
                  "en": "Dry-bed dam break: actual wetting and dry states — references and checks",
                  "ja": "乾いた河床のダム破壊：実際のwetting/drying：参照・検証"
                },
                "note": {
                  "en": "Record all FE minima, newly wetted and remaining dry cells, boundary-aware mass/momentum budgets, and L1 refinement. Split Gauss8 h/hu references are qualified by Gauss16, mass and PDE identities. Diagnose the rightmost cell center with mean h>=.001m. Depth acceptance uses the original fixed5m2 reference mass, preventing domain extension from weakening the criterion; full-domain relativeL1 remains a separate diagnostic.",
                  "ja": "全段の水深min、新たに濡れた初期乾セル数、残る乾セル数、境界流束を含む質量・運動量収支を保存します。Ritterのhとhuをファン端で分割したGauss8セル平均と比較し、Gauss16・全質量・PDE残差で参照を確認。3格子L1細分化とh≥.001mの最右セル中心を検査します。 水深L1の合否は初回と同じ固定参照質量5m²で正規化し、領域を広げたことによる基準の緩和を防ぎます。領域全体の相対L1は別の診断です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=en#dry-bed-dam-break-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=ja#dry-bed-dam-break-ja-validation"
                }
              },
              {
                "context_execution_id": "dry-bed-dam-break",
                "id": "ritter-dry-bed",
                "name": {
                  "en": "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
                  "ja": "Ritter乾燥床破堤：g9.81の専用セル平均参照"
                },
                "note": {
                  "en": "Analytic reference Flat frictionless[-10,10]m, dam x00,hL1m/hR0,zero initial velocity,g9.81,t.5s. Split conserved(h,hu) cell means at the rarefaction head−sqrt(g)t and genuine dry front2sqrt(g)t. Separately track the fixed depth.001m contour. These dedicated gravity/domain/time inputs differ from the historical card, whose values remain unchanged. The .001m mean-depth contour differs from the analytic support edge, which is reported separately. These fixed runs test wetting of initially dry cells. Retreating shorelines, re-drying cycles, real floods, friction and moving fronts over topography are outside scope. The initial100/200/400-cell [-5,5]m attempt passed28 tests and105/109 gates; three retained-dry-cell gates and the .3960m>.25m contour error failed. All original records remain archived; revision2 enlarges/refines the input without changing acceptance. Revision2 then stopped on a binary64 subnormal-tail dry-momentum artifact. Revision3 factors the same HLL update into water packets and adds three regression/equivalence tests; the original28 remain unchanged.",
                  "ja": "解析解 平坦・摩擦なしの[-10,10]m、堰x0=0、hL1m/hR0、初速0、g9.81、t.5s。左波頭−sqrt(g)tと真の乾燥前縁2sqrt(g)tで分割して保存量(h,hu)をセル平均します。固定水深.001mの等値線も区別します。旧参照カードと重力・領域・時刻の異なる専用入力で、旧値は変更しません。 前線診断はセル平均の.001m等深線で、厳密な支持端を別に保存します。非負性は固定実行の実測です。初期乾セルの濡れを検査し、後退汀線・周期的な再乾燥、実地洪水、摩擦や地形上の移動前線は検証しません。 初回100/200/400セル・[−5,5]mでは28検査と105/109判定が合格し、乾セル残存3判定と前線誤差.3960>.25mが不合格でした。元の全記録を保持し、許容条件を変えず領域・格子を細分化しました。 領域・格子だけを変えた第2回は微小な裾のbinary64 underflowで停止しました。第3回は同じHLL更新の水量packetによる代数的評価を導入し、元の28検査に3検査を追加します。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ritter-dry-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ritter-dry-bed-ja"
                }
              },
              {
                "context_execution_id": "dry-bed-dam-break",
                "id": "swe-dry-bed",
                "name": {
                  "en": "Shallow water / dry-bed fan",
                  "ja": "浅水／乾床への膨張波"
                },
                "note": {
                  "en": "Analytic reference Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Retain the historical dry-bed reference gravity/domain/time unchanged. The new g9.81,[-10,10],t.5 computation uses its dedicated Ritter reference.",
                  "ja": "解析解 平坦な底面と一定の重力g。乾床は参照解のみの対応で、既存の有限体積ソルバーでは扱えません。 既存の乾燥床浅水参照は元の重力・領域・時刻を保持します。今回のg9.81・[-10,10]・t.5は専用Ritter参照で照合します。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-swe-dry-bed-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-swe-dry-bed-ja"
                }
              }
            ]
          },
          "id": "validation-shallow-water",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-shallow-water/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-shallow-water/"
        },
        "title": {
          "en": "Shallow water: topography, lakes and dry beds",
          "ja": "浅水流：地形・静止湖・乾燥床"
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
        "pointer": "/chapters/validation-shallow-water",
        "record_sha256": "715be2e6eb6bee1e93b8ffc895d1bb638c39140e2fc053ac578f00a9b8c6e370",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-shallow-water/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-shallow-water/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Shallow water: topography, lakes and dry beds\". Linked methods: Godunov-type finite volumes; HLL; Forward Euler; Godunov-type finite volumes; HLL; Forward Euler; Godunov-type finite volumes; HLL; Forward Euler. Scope of linked resources: Hydrostatic reconstruction, shared HLL flux and left/right pressure corrections discretize the bed source; forward Euler and face CFL .4. Lakes use reflecting walls. Moving subcritical boundaries impose upstream q and downstream h, extrapolating the other datum. No state floors, clipping or retries. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair. Linked equations: Shallow-water equations with bed source; Shallow-water equations; Shallow-water equations with bed source; This execution’s formulation and conditions; This execution’s formulation and conditions; Shallow-water equations. Scope of linked resources: One-dimensional frictionless Saint–Venant flow without rainfall. Distinguish the continuous topography from represented piecewise-constant bed means when checking hydrostatic balance. At a genuinely dry state h=q=0, define the advective momentum flux q²/h as0. 1D, g=9.81, L=25m, compact parabolic bed z=.2-.05(x-10)^2 on8<x<12. Lakes at surface .5/.1m use200 cells. Moving flow q=4.42m2/s, downstream h=2m uses100/200/400 cells to2s. Initialize the steady branch, not the published rest-to-steady transient. Linked references: SWASHES lakes and steady shallow flow over topography — references and comparison conditions; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Ritter dam break onto a dry bed — references and comparison conditions; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; Shallow water / dry-bed fan; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; SWASHES topographic flow: lakes and nonzero steady discharge — references and checks; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Dry-bed dam break: actual wetting and dry states — references and checks; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; Shallow water / dry-bed fan. Scope of linked resources: Freeze31 unit checks and eight group runs. Record lake drift, every FE minimum depth, shared-flux/bed-impulse budgets, conservative-mean L1 errors and three-grid ratios. Qualify an independent Bernoulli bisection by energy and branch checks. Linked code: SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states. Scope of linked resources: Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error. Linked figures: SWASHES lakes and steady shallow flow over topography; Ritter dam break onto a dry bed; SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Shallow water: topography, lakes and dry beds",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-shallow-water"
    },
    "coverage": "Resource metadata for chapter validation-shallow-water. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_shallow_water.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-shallow-water-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Shallow water: topography, lakes and dry beds\". Linked methods: Godunov-type finite volumes; HLL; Forward Euler; Godunov-type finite volumes; HLL; Forward Euler; Godunov-type finite volumes; HLL; Forward Euler. Scope of linked resources: Hydrostatic reconstruction, shared HLL flux and left/right pressure corrections discretize the bed source; forward Euler and face CFL .4. Lakes use reflecting walls. Moving subcritical boundaries impose upstream q and downstream h, extrapolating the other datum. No state floors, clipping or retries. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair. Linked equations: Shallow-water equations with bed source; Shallow-water equations; Shallow-water equations with bed source; This execution’s formulation and conditions; This execution’s formulation and conditions; Shallow-water equations. Scope of linked resources: One-dimensional frictionless Saint–Venant flow without rainfall. Distinguish the continuous topography from represented piecewise-constant bed means when checking hydrostatic balance. At a genuinely dry state h=q=0, define the advective momentum flux q²/h as0. 1D, g=9.81, L=25m, compact parabolic bed z=.2-.05(x-10)^2 on8<x<12. Lakes at surface .5/.1m use200 cells. Moving flow q=4.42m2/s, downstream h=2m uses100/200/400 cells to2s. Initialize the steady branch, not the published rest-to-steady transient. Linked references: SWASHES lakes and steady shallow flow over topography — references and comparison conditions; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Ritter dam break onto a dry bed — references and comparison conditions; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; Shallow water / dry-bed fan; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; SWASHES topographic flow: lakes and nonzero steady discharge — references and checks; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Dry-bed dam break: actual wetting and dry states — references and checks; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; Shallow water / dry-bed fan. Scope of linked resources: Freeze31 unit checks and eight group runs. Record lake drift, every FE minimum depth, shared-flux/bed-impulse budgets, conservative-mean L1 errors and three-grid ratios. Qualify an independent Bernoulli bisection by energy and branch checks. Linked code: SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states. Scope of linked resources: Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error. Linked figures: SWASHES lakes and steady shallow flow over topography; Ritter dam break onto a dry bed; SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-shallow-water",
          "浅水流：地形・静止湖・乾燥床",
          "Shallow water: topography, lakes and dry beds",
          "nma-chapter-validation-shallow-water"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Shallow water: topography, lakes and dry beds",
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
  "id": "nma-chapter-validation-shallow-water",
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
    "validation-shallow-water",
    "浅水流：地形・静止湖・乾燥床",
    "Shallow water: topography, lakes and dry beds",
    "nma-chapter-validation-shallow-water"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Shallow water: topography, lakes and dry beds",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-shallow-water",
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

# Shallow water: topography, lakes and dry beds

NaN metadata entry for the chapter "Shallow water: topography, lakes and dry beds". Linked methods: Godunov-type finite volumes; HLL; Forward Euler; Godunov-type finite volumes; HLL; Forward Euler; Godunov-type finite volumes; HLL; Forward Euler. Scope of linked resources: Hydrostatic reconstruction, shared HLL flux and left/right pressure corrections discretize the bed source; forward Euler and face CFL .4. Lakes use reflecting walls. Moving subcritical boundaries impose upstream q and downstream h, extrapolating the other datum. No state floors, clipping or retries. Algebraically factor HLL updates into nonnegative water packets; advected momentum uses those same rounded masses, without a small-depth threshold or subsequent repair. Linked equations: Shallow-water equations with bed source; Shallow-water equations; Shallow-water equations with bed source; This execution’s formulation and conditions; This execution’s formulation and conditions; Shallow-water equations. Scope of linked resources: One-dimensional frictionless Saint–Venant flow without rainfall. Distinguish the continuous topography from represented piecewise-constant bed means when checking hydrostatic balance. At a genuinely dry state h=q=0, define the advective momentum flux q²/h as0. 1D, g=9.81, L=25m, compact parabolic bed z=.2-.05(x-10)^2 on8<x<12. Lakes at surface .5/.1m use200 cells. Moving flow q=4.42m2/s, downstream h=2m uses100/200/400 cells to2s. Initialize the steady branch, not the published rest-to-steady transient. Linked references: SWASHES lakes and steady shallow flow over topography — references and comparison conditions; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Ritter dam break onto a dry bed — references and comparison conditions; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; Shallow water / dry-bed fan; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; SWASHES topographic flow: lakes and nonzero steady discharge — references and checks; Lake at rest: wet and emerged equilibrium over represented bed; SWASHES steady flow: subcritical Bernoulli root; Dry-bed dam break: actual wetting and dry states — references and checks; Ritter dry-bed dam break: dedicated g9.81 cell-mean reference; Shallow water / dry-bed fan. Scope of linked resources: Freeze31 unit checks and eight group runs. Record lake drift, every FE minimum depth, shared-flux/bed-impulse budgets, conservative-mean L1 errors and three-grid ratios. Qualify an independent Bernoulli bisection by energy and branch checks. Linked code: SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states. Scope of linked resources: Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error. Linked figures: SWASHES lakes and steady shallow flow over topography; Ritter dam break onto a dry bed; SWASHES topographic flow: lakes and nonzero steady discharge; Dry-bed dam break: actual wetting and dry states. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-shallow-water
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-shallow-water
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

浅水流：地形・静止湖・乾燥床



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
