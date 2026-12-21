---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Follow Euler, Runge–Kutta and implicit midpoint on one ODE\". Linked methods: Forward Euler; Backward Euler; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4); Implicit midpoint. Scope of linked resources: Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "time-step-updates",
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
      "en": "Follow Euler, Runge–Kutta and implicit midpoint on one ODE",
      "ja": "同じODEからEuler・Runge–Kutta・陰的中点の式を追う"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter time-step-updates. See the original record for evidence and limitations."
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
        "id": "time-step-updates",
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
              },
              {
                "availability": "source",
                "id": "method-forward-euler",
                "method_ids": [
                  "forward-euler"
                ],
                "name": {
                  "en": "Forward Euler — code and checks",
                  "ja": "前進Euler法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "su-olson-diffusion1996",
                "method_ids": [
                  "radiation-transport",
                  "backward-euler"
                ],
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion",
                  "ja": "Su–Olson1996非平衡拡散"
                },
                "note": {
                  "en": "Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals.",
                  "ja": "実際の輻射・物質2場とMarshak境界を進め、固定版ExactPackの独立積分参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "diffusion-discrete-adjoint",
                "method_ids": [
                  "adjoint",
                  "backward-euler",
                  "thomas"
                ],
                "name": {
                  "en": "Discrete diffusion adjoint and checkpoint replay",
                  "ja": "時間離散拡散の随伴とcheckpoint"
                },
                "note": {
                  "en": "Reverse the actual backward-Euler map and compare tangent derivatives, independent high-precision modes and block replay.",
                  "ja": "後退Eulerの離散写像を実際に逆伝播し、接線・独立高精度mode解・block replayと比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "robertson-conservation-dae",
                "method_ids": [
                  "dae",
                  "backward-euler",
                  "newton"
                ],
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals.",
                  "ja": "Robertsonの保存制約DAEと全ODEを同じ固定時間格子で比較し、公式IDA保存値を別に照合します。 初回は元の時間精度・細分化目標4件が未達でした。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "index1-dae-consistent-initialization",
                "method_ids": [
                  "dae",
                  "backward-euler",
                  "newton"
                ],
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "note": {
                  "en": "Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch.",
                  "ja": "既知の正枝を持つindex-1 DAEで初期化と後退Eulerの誤差・残差を分離します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-backward-euler",
                "method_ids": [
                  "backward-euler"
                ],
                "name": {
                  "en": "Backward Euler — code and checks",
                  "ja": "後退Euler法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-kutta3",
                "method_ids": [
                  "kutta3"
                ],
                "name": {
                  "en": "Kutta RK3 — code and checks",
                  "ja": "Kutta RK3：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kutta3/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kutta3/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "euler-double-rarefaction-positivity",
                "method_ids": [
                  "lax-friedrichs",
                  "muscl",
                  "positive-scaling",
                  "ssprk33"
                ],
                "name": {
                  "en": "Euler double rarefaction: positivity at every stage",
                  "ja": "Euler二重膨張波：段階ごとの正値性"
                },
                "note": {
                  "en": "Evolve the existing strong double rarefaction on 128/256/512 cells, connecting mean-preserving positivity scaling to MUSCL, global LF fluxes and SSPRK(3,3). Log density, pressure and boundary budgets for every FE substep and SSP convex combination.",
                  "ja": "既存の強い二重希薄波を128/256/512セルで計算し、平均保存型の正値性スケーリングをMUSCL・大域LF流束・SSPRK(3,3)へ接続します。各前進Euler段と各SSP凸結合の密度・圧力・境界保存収支を記録します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/euler-double-rarefaction-positivity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/euler-double-rarefaction-positivity/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "low-mach-vortex",
                "method_ids": [
                  "roe",
                  "low-mach-preconditioning",
                  "muscl",
                  "ssprk33"
                ],
                "name": {
                  "en": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
                  "ja": "低Mach等エントロピー渦：前処理Roe流束の軽量検証"
                },
                "note": {
                  "en": "The same nonlinear 2D Euler vortex is evolved to T=0.1 on N=16/32/64 at background Mach 0.1/0.01, comparing ordinary Roe with Miczek spatial flux preconditioning. Twelve fixed runs retain velocity and dynamically scaled pressure errors, conserved budgets, acoustic steps and actual stage states.",
                  "ja": "同じ非線形2次元Euler渦をN=16/32/64、背景Mach数.1/.01でT=.1まで進め、通常RoeとMiczek型の空間流束前処理を比較します。全12計算で、速度・動圧スケールの圧力誤差、保存収支、音響刻み、実段状態を調べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/low-mach-vortex/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/low-mach-vortex/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "zalesak-rotation",
                "method_ids": [
                  "upwind",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "Zalesak-type 2D rotation: conservation, bounds and shape error",
                  "ja": "Zalesak型2D回転輸送：保存・有界性・形状誤差"
                },
                "note": {
                  "en": "Rotate a slotted disk through one full turn with an actual 2D finite-volume solver, comparing donor-cell and minmod MUSCL. Eight runs combine three grids with half-cell-center and 45-degree-start probes; measure conservation, bounds at every SSP stage, shape error and slot filling.",
                  "ja": "スロット付き円盤を実際の2次元有限体積法で一回転させ、donor-cellとminmod MUSCLを比較します。3格子と、半セルの中心ずらし・45度の初期向きを含む8計算で、保存・各SSP段の有界性・形状誤差とスロットの埋まりを測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/zalesak-rotation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/zalesak-rotation/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "srhd-collision",
                "method_ids": [
                  "hll",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "SRHD symmetric two-shock collision",
                  "ja": "SRHDの対称二衝撃波衝突"
                },
                "note": {
                  "en": "Compare a relativistic symmetric collision with independent exact Taub-based conserved cell means; save actual1D x–t fields.",
                  "ja": "相対論的な対称衝突を、独立なTaub関係から得る厳密な保存量セル平均と比較し、実際の1D時空間場を保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "srmhd-alfven",
                "method_ids": [
                  "hll",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
                  "ja": "SRMHDの有限振幅円偏極Alfvén波"
                },
                "note": {
                  "en": "Evolve a nonlinear finite-amplitude wave for one period with full SRMHD magnetic stress and induction; check exact cell means,phase,amplitude and refinement.",
                  "ja": "完全な磁気応力と誘導を含むSRMHDで非線形有限振幅波を1周期進め、厳密セル平均、位相、振幅と細分化を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srmhd-alfven/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "fisher-kpp-special-front",
                "method_ids": [
                  "ssprk33",
                  "rk45"
                ],
                "name": {
                  "en": "Fisher–KPP: a special-speed exact front",
                  "ja": "Fisher–KPP：特殊波速の厳密前線"
                },
                "note": {
                  "en": "Separate profile, phase, grid, time and finite-boundary errors.",
                  "ja": "波形・位置・格子誤差・時間誤差・有限領域の影響を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fisher-kpp-special-front/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "keller-segel-forced-flux",
                "method_ids": [
                  "ssprk33",
                  "rk45"
                ],
                "name": {
                  "en": "Keller–Segel: a manufactured coupled-flux solution",
                  "ja": "Keller–Segel：連成流束の製造解"
                },
                "note": {
                  "en": "Use smooth exact2D fields to test cross fluxes, stage timing and mass ledgers.",
                  "ja": "滑らかな2D厳密場で、交差流束・段時刻・収支を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/keller-segel-forced-flux/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ssprk33",
                "method_ids": [
                  "ssprk33"
                ],
                "name": {
                  "en": "SSPRK(3,3) — code and checks",
                  "ja": "SSPRK(3,3)：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ssprk43",
                "method_ids": [
                  "ssprk43"
                ],
                "name": {
                  "en": "SSPRK(4,3) — code and checks",
                  "ja": "SSPRK(4,3)：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk43/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk43/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "weno-critical-epsilon",
                "method_ids": [
                  "weno-js",
                  "weno-z",
                  "rk4"
                ],
                "name": {
                  "en": "WENO-JS/Z: fixed critical-point and epsilon comparison",
                  "ja": "WENO-JS／Z：臨界点とεの固定比較"
                },
                "note": {
                  "en": "Compare WENO5 JS and Z power-two weights from the same cell means, then evolve actual periodic transport. Retain three regularity classes, three epsilon choices, fixed grids and separate halved-time-step diagnostics.",
                  "ja": "同じセル平均からのWENO5再構成と実際の周期輸送で、JS重みとZ二乗重みを比較します。3種類の臨界性、3種類のε、固定格子と時間刻み半減を分けて保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/weno-critical-epsilon/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/weno-critical-epsilon/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "logistic-growth",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "Logistic growth: analytic solution and time refinement",
                  "ja": "ロジスティック増殖：解析解と刻み幅の収束"
                },
                "note": {
                  "en": "One dimensionless population. Compare RK4 with the analytic solution at every output time; check nonnegativity and time refinement. Excludes reaction–diffusion and multispecies models.",
                  "ja": "無次元の単一個体群。RK4を全出力時刻で解析解と比較し、非負性と刻み幅の収束を確認。反応拡散・複数種は対象外。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/logistic-growth/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/logistic-growth/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "sir-epidemic",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "SIR: independent DOP853 reference, conservation and convergence",
                  "ja": "SIR：独立DOP853参照・人口保存・収束"
                },
                "note": {
                  "en": "Closed homogeneous population-fraction SIR. Compare RK4 with independently implemented SciPy DOP853; check conservation, nonnegativity and time convergence. Excludes SEIR, spatial spread and calibration to observations.",
                  "ja": "閉鎖・均質な人口割合SIR。RK4と別実装のSciPy DOP853を比較。人口保存・非負性・時間収束を確認。SEIR・空間伝播・実データ較正は対象外。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sir-epidemic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/sir-epidemic/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "reaction-diffusion-fourier",
                "method_ids": [
                  "centered-difference",
                  "rk4"
                ],
                "name": {
                  "en": "Reaction-diffusion: separate second-order space and fourth-order time",
                  "ja": "反応拡散：空間2次と時間4次を分けて測る"
                },
                "note": {
                  "en": "Validate a small linear diffusion-reaction operator against continuous and semidiscrete Fourier solutions.",
                  "ja": "線形の拡散・反応演算子を、連続と半離散のFourier厳密解を用いて小規模に検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-fourier/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "turing-schnakenberg",
                "method_ids": [
                  "centered-difference",
                  "rk4"
                ],
                "name": {
                  "en": "Turing instability: linear growth and small-amplitude patterns",
                  "ja": "Turing不安定性：線形成長率と小振幅パターン"
                },
                "note": {
                  "en": "Use a matrix exponential to validate stable homogeneous kinetics and diffusion-driven growth of a selected Schnakenberg mode.",
                  "ja": "Schnakenberg型反応拡散で、一様平衡の安定性と拡散による選択モードの成長を行列指数で検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/turing-schnakenberg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/turing-schnakenberg/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "fitzhugh-nagumo",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
                  "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
                },
                "note": {
                  "en": "Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853.",
                  "ja": "2変数の膜興奮縮約ODEを電流パルスで励起し、DOP853との全出力時刻の誤差・時間収束・回復を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=ja"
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
              },
              {
                "availability": "run",
                "id": "high-index-pendulum",
                "method_ids": [
                  "dae",
                  "rk4"
                ],
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts.",
                  "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "enzyme-qssa",
                "method_ids": [
                  "sdirk2",
                  "step-doubling",
                  "newton",
                  "rk4"
                ],
                "name": {
                  "en": "Enzyme conservation and QSSA",
                  "ja": "酵素反応の保存と準定常近似"
                },
                "note": {
                  "en": "Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism.",
                  "ja": "全4状態と準定常近似を比較し、初期層と積分誤差を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "lotka-volterra",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "Lotka–Volterra invariant and positivity",
                  "ja": "Lotka–Volterra不変量と正値性"
                },
                "note": {
                  "en": "Compare a positive orbit against an independently integrated log-coordinate reference.",
                  "ja": "正の軌道を独立な対数座標参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lotka-volterra/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lotka-volterra/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "seir-linearization",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "SEIR conservation and initial linearization",
                  "ja": "SEIR保存則と初期線形化"
                },
                "note": {
                  "en": "Check population conservation and the full two-mode initial linearization separately.",
                  "ja": "人口保存と2モードの初期線形化を別々に検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/seir-linearization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/seir-linearization/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "hodgkin-huxley-controls",
                "method_ids": [
                  "rk4",
                  "rk45"
                ],
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "note": {
                  "en": "Compare analytic clamp gates and a four-state system with segment-owned current.",
                  "ja": "固定電位の解析ゲート解と、区分電流下の4状態系を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "sphere-zonal-balance",
                "method_ids": [
                  "centered-difference",
                  "rk4"
                ],
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分"
                },
                "note": {
                  "en": "NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim.",
                  "ja": "球面浅水波の軸対称な無次元定常状態を実際に時間積分し、釣合い残差と格子依存を分ける。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-rk4",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "Classical RK4 — code and checks",
                  "ja": "古典的RK4：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ssprk54",
                "method_ids": [
                  "ssprk54"
                ],
                "name": {
                  "en": "SSPRK(5,4) — code and checks",
                  "ja": "SSPRK(5,4)：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk54/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk54/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "schnakenberg-nonlinear",
                "method_ids": [
                  "centered-difference",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Finite-amplitude Schnakenberg transient: nonlinearity and independent reference",
                  "ja": "Schnakenberg有限振幅過渡：非線形性と独立参照"
                },
                "note": {
                  "en": "Validate a finite-amplitude reaction-diffusion transient to t=8 with an independent Fourier–Galerkin reference, grid/time convergence and newly generated harmonics.",
                  "ja": "t=8までの有限振幅反応拡散を、独立なFourier–Galerkin参照・格子と時間刻み収束・新しい高調波で検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-nonlinear/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-nonlinear/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "schnakenberg-pattern",
                "method_ids": [
                  "centered-difference",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence",
                  "ja": "Schnakenberg飽和パターン：近定常性と格子・時間収束"
                },
                "note": {
                  "en": "Compare the selected1D pattern at t=100 with an independent reference. Separate reference90→100 change/full-PDE residual from the finite-step primary FD residual.",
                  "ja": "t=100の1D選択パターンを独立参照で照合。参照の90→100の変化・全PDE残差と、有限刻みprimaryのFD残差を分けて測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-pattern/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-pattern/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "lorentz-oblique-sp",
                "method_ids": [
                  "fdtd",
                  "leapfrog",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
                  "ja": "Lorentz分散板へのs/p斜め入射"
                },
                "note": {
                  "en": "Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references.",
                  "ja": "有限波束の実進行から複素r/t・R/T・直接散逸を求め、複素Fresnel参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dispersive-grazing-pml",
                "method_ids": [
                  "fdtd",
                  "leapfrog",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Long-time grazing PML in a dispersive medium",
                  "ja": "分散媒質の浅い入射角と長時間PML"
                },
                "note": {
                  "en": "Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid.",
                  "ja": "80度の中心位相角を持つ有限波束をT=700まで進め、境界誤差を同格子の無PML参照から分離します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-implicit-midpoint",
                "method_ids": [
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Implicit midpoint — code and checks",
                  "ja": "陰的中点則：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "forward-euler",
                "name": {
                  "en": "Forward Euler",
                  "ja": "前進Euler法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja"
                }
              },
              {
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "id": "kutta3",
                "name": {
                  "en": "Kutta RK3",
                  "ja": "Kutta RK3"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kutta3/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kutta3/?lang=ja"
                }
              },
              {
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              },
              {
                "id": "ssprk43",
                "name": {
                  "en": "SSPRK(4,3)",
                  "ja": "SSPRK(4,3)"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk43/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk43/?lang=ja"
                }
              },
              {
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "id": "ssprk54",
                "name": {
                  "en": "SSPRK(5,4)",
                  "ja": "SSPRK(5,4)"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk54/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk54/?lang=ja"
                }
              },
              {
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "time-step-updates",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/time-step-updates/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/"
        },
        "title": {
          "en": "Follow Euler, Runge–Kutta and implicit midpoint on one ODE",
          "ja": "同じODEからEuler・Runge–Kutta・陰的中点の式を追う"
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
        "pointer": "/chapters/time-step-updates",
        "record_sha256": "a27948facb9e91e709ce66d21188b49cbd585a7664067716c75f70b4b4a0b4ca",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/time-step-updates/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/time-step-updates/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Follow Euler, Runge–Kutta and implicit midpoint on one ODE\". Linked methods: Forward Euler; Backward Euler; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4); Implicit midpoint. Scope of linked resources: Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error.",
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
      "title": "Follow Euler, Runge–Kutta and implicit midpoint on one ODE",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-time-step-updates"
    },
    "coverage": "Resource metadata for chapter time-step-updates. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_time_step_updates.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-time-step-updates-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Follow Euler, Runge–Kutta and implicit midpoint on one ODE\". Linked methods: Forward Euler; Backward Euler; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4); Implicit midpoint. Scope of linked resources: Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error.",
        "keywords": [
          "chapter",
          "time-step-updates",
          "同じODEからEuler・Runge–Kutta・陰的中点の式を追う",
          "Follow Euler, Runge–Kutta and implicit midpoint on one ODE",
          "nma-chapter-time-step-updates"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Follow Euler, Runge–Kutta and implicit midpoint on one ODE",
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
  "id": "nma-chapter-time-step-updates",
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
    "time-step-updates",
    "同じODEからEuler・Runge–Kutta・陰的中点の式を追う",
    "Follow Euler, Runge–Kutta and implicit midpoint on one ODE",
    "nma-chapter-time-step-updates"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Follow Euler, Runge–Kutta and implicit midpoint on one ODE",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-time-step-updates",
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

# Follow Euler, Runge–Kutta and implicit midpoint on one ODE

NaN metadata entry for the chapter "Follow Euler, Runge–Kutta and implicit midpoint on one ODE". Linked methods: Forward Euler; Backward Euler; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4); Implicit midpoint. Scope of linked resources: Check two lake equilibria separately from nonzero subcritical flow, distinguishing lake preservation from moving-flow discretization error.

## Identity and scope

- Card ID: nma-chapter-time-step-updates
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/time-step-updates
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

同じODEからEuler・Runge–Kutta・陰的中点の式を追う



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
