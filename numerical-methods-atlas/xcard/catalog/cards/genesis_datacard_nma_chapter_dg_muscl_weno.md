---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"DG, MUSCL and WENO from one conservation law: unknowns, traces and updates\". Linked methods: MUSCL reconstruction; WENO5-JS; Discontinuous Galerkin / Legendre; Rusanov / local Lax–Friedrichs flux; FD WENO5-Z. Linked code: Shu–Osher: independent reference and mesh refinement; Euler double rarefaction: positivity at every stage; Low-Mach isentropic vortex: preconditioned Roe flux verification; Late Orszag-Tang: independent reference and compression structure; Brio–Wu: HLLD and a conservatively restricted numerical reference; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Noh shocks: zero-pressure planar, cylindrical and spherical flow; Zalesak-type 2D rotation: conservation, bounds and shape error; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; MUSCL reconstruction — code and checks; WENO-JS/Z: fixed critical-point and epsilon comparison; WENO5-JS — code and checks; 1D periodic FR advection: Radau correction and published DG comparison; Discontinuous Galerkin / Legendre — code and checks; Noh problem: an actual 2D Cartesian Euler calculation; Sedov–Taylor point blast: lightweight spherical-radial validation; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Saltzman-type skew-grid piston: 2D Euler and ALE; Rusanov / local Lax–Friedrichs flux — code and checks; Shu–Osher: characteristic WENO-Z and a numerical reference; FD WENO5-Z — code and checks. Scope of linked resources: Compare shock–density-wave interaction against separately executed Athena++ reference data rather than a finer grid of the same Python code."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "dg-muscl-weno",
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
      "en": "DG, MUSCL and WENO from one conservation law: unknowns, traces and updates",
      "ja": "同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter dg-muscl-weno. See the original record for evidence and limitations."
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
        "id": "dg-muscl-weno",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "shu-independent",
                "method_ids": [
                  "muscl"
                ],
                "name": {
                  "en": "Shu–Osher: independent reference and mesh refinement",
                  "ja": "Shu–Osher：独立参照と格子収束"
                },
                "note": {
                  "en": "Compare shock–density-wave interaction against separately executed Athena++ reference data rather than a finer grid of the same Python code.",
                  "ja": "衝撃波と密度正弦波の相互作用を、同じPython実装の細格子ではなく、別に実行したAthena++の参照と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shu-independent/?lang=ja"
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
                "id": "postshock-orszag-tang",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun",
                  "ct"
                ],
                "name": {
                  "en": "Late Orszag-Tang: independent reference and compression structure",
                  "ja": "後期Orszag–Tang：独立参照と圧縮構造"
                },
                "note": {
                  "en": "Evolve compressible ideal-MHD Orszag-Tang to T.2 and check density/pressure in interacting compression/shock structure against an independent finite-grid reference.",
                  "ja": "圧縮性理想MHDのOrszag–TangをT=.2まで進め、相互作用する圧縮・衝撃波構造の密度と圧力を独立有限格子参照で検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/postshock-orszag-tang/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "brio-wu",
                "method_ids": [
                  "hlld",
                  "muscl"
                ],
                "name": {
                  "en": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
                  "ja": "Brio–Wu：HLLDと保存的に粗視化した数値参照"
                },
                "note": {
                  "en": "Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts.",
                  "ja": "γ=2、Bx=0.75の1次元理想MHD衝撃波管をt=0.1まで計算。HLLD＋MC＋SSPRK2の64/128セルを512セルの数値参照と比較し、密度・圧力・縦磁場・保存収支・切替回数を記録する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/brio-wu/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/brio-wu/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "circular-alfven-refinement",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun"
                ],
                "name": {
                  "en": "Circular Alfven wave: full-state refinement",
                  "ja": "円偏波Alfvén波：全成分の格子収束"
                },
                "note": {
                  "en": "Evolve all eight conserved variables and compare circular polarization, including nonzero Bz/vz, against analytic cell means.",
                  "ja": "全8保存変数を進め、非零のBz・vzを含む円偏波を解析セル平均と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "magnetic-loop-independent",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun",
                  "ct"
                ],
                "name": {
                  "en": "Magnetic loop: independent 2D reference and refinement",
                  "ja": "磁場ループ：独立2次元参照と細分化"
                },
                "note": {
                  "en": "Compare genuine 2D magnetic-loop transport with final conserved fields from independent Athena++, qualified in space and time.",
                  "ja": "実際の2次元磁場ループ輸送を、別実装Athena++の空間・時間感度を検査した終端保存場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/magnetic-loop-independent/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "noh-shock",
                "method_ids": [
                  "rusanov",
                  "heun",
                  "muscl",
                  "minmod"
                ],
                "name": {
                  "en": "Noh shocks: zero-pressure planar, cylindrical and spherical flow",
                  "ja": "Noh衝撃波：初期圧力ゼロの平面・円筒・球対称計算"
                },
                "note": {
                  "en": "An original small 1D finite-volume code solves zero-pressure Noh flow in planar, cylindrical and spherical symmetry. Grids 64/128/256/512 measure full-domain error, origin heating, shock location and budgets, and compare spherical boundary-inflow time-quadrature error with its analytic identity.",
                  "ja": "初期圧力ゼロのNoh問題を、独自の小型1D有限体積コードで平面・円筒・球対称に計算します。64/128/256/512格子の全域誤差、原点過熱、衝撃位置、保存収支を測り、球で現れる境界流入の時間積分誤差を解析式と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-shock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-shock/?lang=ja"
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
                "availability": "source",
                "id": "method-muscl",
                "method_ids": [
                  "muscl"
                ],
                "name": {
                  "en": "MUSCL reconstruction — code and checks",
                  "ja": "MUSCL再構成：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja#method-execution-ja"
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
                "availability": "source",
                "id": "method-weno-js",
                "method_ids": [
                  "weno-js"
                ],
                "name": {
                  "en": "WENO5-JS — code and checks",
                  "ja": "WENO5-JS：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-js/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-js/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "fr-periodic-advection",
                "method_ids": [
                  "flux-reconstruction",
                  "dg"
                ],
                "name": {
                  "en": "1D periodic FR advection: Radau correction and published DG comparison",
                  "ja": "FR法の1D周期移流：Radau補正と既存DGの比較"
                },
                "note": {
                  "en": "Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.",
                  "ja": "0.4+sin(2πx)をT=.25まで移流。Gauss点・Radau補正のFRと既存のmodal DGをp=1/2、8/16/32セルで実行し、誤差・質量・時間積分誤差を測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-dg",
                "method_ids": [
                  "dg"
                ],
                "name": {
                  "en": "Discontinuous Galerkin / Legendre — code and checks",
                  "ja": "不連続Galerkin法／Legendre：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dg/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dg/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "noh-cartesian-2d",
                "method_ids": [
                  "rusanov",
                  "heun"
                ],
                "name": {
                  "en": "Noh problem: an actual 2D Cartesian Euler calculation",
                  "ja": "Noh問題：実際の2次元Cartesian Euler計算"
                },
                "note": {
                  "en": "A small 2D Euler finite-volume calculation evolves density, both momenta and total energy over the full square. Three grids,32²/64²/128², measure Noh-reference errors, budgets and grid orientation effects. The picture shows the actual evolved 2D array.",
                  "ja": "正方形の全域で密度・2成分運動量・全エネルギーを更新する、小型の2次元Euler有限体積計算です。32²・64²・128²の3格子で厳密Noh状態からの誤差・保存収支・格子方向の影響を測ります。図は実際の2次元保存配列で、1D半径解の回転表示ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-cartesian-2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/noh-cartesian-2d/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "sedov-blast",
                "method_ids": [
                  "rusanov",
                  "heun"
                ],
                "name": {
                  "en": "Sedov–Taylor point blast: lightweight spherical-radial validation",
                  "ja": "Sedov–Taylor点爆発：球対称の軽量検証"
                },
                "note": {
                  "en": "A lightweight spherical-radial Euler finite-volume example deposits unit energy inside fixed radius0.03. Three grids of128/256/512 radial cells measure differences from a point-blast similarity reference and conservation budgets. The picture is a section display of1D spherical data, not a2D Cartesian calculation.",
                  "ja": "球対称Euler方程式を半径方向の有限体積法で解く軽量例です。固定した半径0.03の領域に総エネルギー1を与え、128・256・512セルで点爆発の相似参照からの差と保存収支を測ります。図は1次元球対称データの断面表示で、2次元Cartesian計算ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sedov-blast/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sedov-blast/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "shadow-absorber2d",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun",
                  "rusanov"
                ],
                "name": {
                  "en": "Two-dimensional absorber shadow and M1 transport",
                  "ja": "2D吸収影と保存的M1輸送"
                },
                "note": {
                  "en": "Compare the actual evolved circular-absorber shadow with characteristic chord attenuation, signed-angle transport and nonlinear M1.",
                  "ja": "実際の円形吸収体の影を、特性線の円弦減衰・角度輸送・M1で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "opposing-beams2d",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun",
                  "rusanov"
                ],
                "name": {
                  "en": "Opposing beams and information loss in the M1 closure",
                  "ja": "2D反向beamとM1閉包の情報損失"
                },
                "note": {
                  "en": "Show the M1 limitation in actual opposing-packet evolution; validate the same closed M1 solver independently with a manufactured solution.",
                  "ja": "保存した反向packetの実進行からM1の限界を示し、別の閉M1MMSで数値実装を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/opposing-beams2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/opposing-beams2d/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "saltzman-ale-piston",
                "method_ids": [
                  "ale",
                  "rusanov"
                ],
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "note": {
                  "en": "Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages.",
                  "ja": "2023年版の歪み格子と有限初期圧力を明示した、所与の格子移動による2次元Eulerピストン計算。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-rusanov",
                "method_ids": [
                  "rusanov"
                ],
                "name": {
                  "en": "Rusanov / local Lax–Friedrichs flux — code and checks",
                  "ja": "Rusanov／局所Lax–Friedrichs流束：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rusanov/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rusanov/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "shu-osher",
                "method_ids": [
                  "weno-z"
                ],
                "name": {
                  "en": "Shu–Osher: characteristic WENO-Z and a numerical reference",
                  "ja": "Shu–Osher：特性WENO-Zと高解像度参照"
                },
                "note": {
                  "en": "Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance.",
                  "ja": "[-5,5]で衝撃波と密度正弦波の干渉をt=1.8まで計算。100/200点の特性FD WENO-Zを800点の同じ実装と比較し、参照との差と近似境界収支を別々に記録する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/shu-osher/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/shu-osher/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-weno-z",
                "method_ids": [
                  "weno-z"
                ],
                "name": {
                  "en": "FD WENO5-Z — code and checks",
                  "ja": "有限差分WENO5-Z：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "id": "weno-js",
                "name": {
                  "en": "WENO5-JS",
                  "ja": "WENO5-JS"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-js/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-js/?lang=ja"
                }
              },
              {
                "id": "dg",
                "name": {
                  "en": "Discontinuous Galerkin / Legendre",
                  "ja": "不連続Galerkin法／Legendre"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dg/?lang=ja"
                }
              },
              {
                "id": "rusanov",
                "name": {
                  "en": "Rusanov / local Lax–Friedrichs flux",
                  "ja": "Rusanov／局所Lax–Friedrichs流束"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rusanov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rusanov/?lang=ja"
                }
              },
              {
                "id": "weno-z",
                "name": {
                  "en": "FD WENO5-Z",
                  "ja": "有限差分WENO5-Z"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/weno-z/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "dg-muscl-weno",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/dg-muscl-weno/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/"
        },
        "title": {
          "en": "DG, MUSCL and WENO from one conservation law: unknowns, traces and updates",
          "ja": "同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式"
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
        "pointer": "/chapters/dg-muscl-weno",
        "record_sha256": "8da1ef2ff339d8458f3bf8c73bb8d1dff993bea42e8b2741d7b292fa31c53d1c",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/dg-muscl-weno/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dg-muscl-weno/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"DG, MUSCL and WENO from one conservation law: unknowns, traces and updates\". Linked methods: MUSCL reconstruction; WENO5-JS; Discontinuous Galerkin / Legendre; Rusanov / local Lax–Friedrichs flux; FD WENO5-Z. Linked code: Shu–Osher: independent reference and mesh refinement; Euler double rarefaction: positivity at every stage; Low-Mach isentropic vortex: preconditioned Roe flux verification; Late Orszag-Tang: independent reference and compression structure; Brio–Wu: HLLD and a conservatively restricted numerical reference; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Noh shocks: zero-pressure planar, cylindrical and spherical flow; Zalesak-type 2D rotation: conservation, bounds and shape error; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; MUSCL reconstruction — code and checks; WENO-JS/Z: fixed critical-point and epsilon comparison; WENO5-JS — code and checks; 1D periodic FR advection: Radau correction and published DG comparison; Discontinuous Galerkin / Legendre — code and checks; Noh problem: an actual 2D Cartesian Euler calculation; Sedov–Taylor point blast: lightweight spherical-radial validation; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Saltzman-type skew-grid piston: 2D Euler and ALE; Rusanov / local Lax–Friedrichs flux — code and checks; Shu–Osher: characteristic WENO-Z and a numerical reference; FD WENO5-Z — code and checks. Scope of linked resources: Compare shock–density-wave interaction against separately executed Athena++ reference data rather than a finer grid of the same Python code.",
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
      "title": "DG, MUSCL and WENO from one conservation law: unknowns, traces and updates",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-dg-muscl-weno"
    },
    "coverage": "Resource metadata for chapter dg-muscl-weno. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_dg_muscl_weno.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-dg-muscl-weno-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"DG, MUSCL and WENO from one conservation law: unknowns, traces and updates\". Linked methods: MUSCL reconstruction; WENO5-JS; Discontinuous Galerkin / Legendre; Rusanov / local Lax–Friedrichs flux; FD WENO5-Z. Linked code: Shu–Osher: independent reference and mesh refinement; Euler double rarefaction: positivity at every stage; Low-Mach isentropic vortex: preconditioned Roe flux verification; Late Orszag-Tang: independent reference and compression structure; Brio–Wu: HLLD and a conservatively restricted numerical reference; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Noh shocks: zero-pressure planar, cylindrical and spherical flow; Zalesak-type 2D rotation: conservation, bounds and shape error; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; MUSCL reconstruction — code and checks; WENO-JS/Z: fixed critical-point and epsilon comparison; WENO5-JS — code and checks; 1D periodic FR advection: Radau correction and published DG comparison; Discontinuous Galerkin / Legendre — code and checks; Noh problem: an actual 2D Cartesian Euler calculation; Sedov–Taylor point blast: lightweight spherical-radial validation; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Saltzman-type skew-grid piston: 2D Euler and ALE; Rusanov / local Lax–Friedrichs flux — code and checks; Shu–Osher: characteristic WENO-Z and a numerical reference; FD WENO5-Z — code and checks. Scope of linked resources: Compare shock–density-wave interaction against separately executed Athena++ reference data rather than a finer grid of the same Python code.",
        "keywords": [
          "chapter",
          "dg-muscl-weno",
          "同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式",
          "DG, MUSCL and WENO from one conservation law: unknowns, traces and updates",
          "nma-chapter-dg-muscl-weno"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "DG, MUSCL and WENO from one conservation law: unknowns, traces and updates",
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
  "id": "nma-chapter-dg-muscl-weno",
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
    "dg-muscl-weno",
    "同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式",
    "DG, MUSCL and WENO from one conservation law: unknowns, traces and updates",
    "nma-chapter-dg-muscl-weno"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "DG, MUSCL and WENO from one conservation law: unknowns, traces and updates",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-dg-muscl-weno",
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

# DG, MUSCL and WENO from one conservation law: unknowns, traces and updates

NaN metadata entry for the chapter "DG, MUSCL and WENO from one conservation law: unknowns, traces and updates". Linked methods: MUSCL reconstruction; WENO5-JS; Discontinuous Galerkin / Legendre; Rusanov / local Lax–Friedrichs flux; FD WENO5-Z. Linked code: Shu–Osher: independent reference and mesh refinement; Euler double rarefaction: positivity at every stage; Low-Mach isentropic vortex: preconditioned Roe flux verification; Late Orszag-Tang: independent reference and compression structure; Brio–Wu: HLLD and a conservatively restricted numerical reference; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Noh shocks: zero-pressure planar, cylindrical and spherical flow; Zalesak-type 2D rotation: conservation, bounds and shape error; SRHD symmetric two-shock collision; SRMHD finite-amplitude circularly polarized Alfvén wave; MUSCL reconstruction — code and checks; WENO-JS/Z: fixed critical-point and epsilon comparison; WENO5-JS — code and checks; 1D periodic FR advection: Radau correction and published DG comparison; Discontinuous Galerkin / Legendre — code and checks; Noh problem: an actual 2D Cartesian Euler calculation; Sedov–Taylor point blast: lightweight spherical-radial validation; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Saltzman-type skew-grid piston: 2D Euler and ALE; Rusanov / local Lax–Friedrichs flux — code and checks; Shu–Osher: characteristic WENO-Z and a numerical reference; FD WENO5-Z — code and checks. Scope of linked resources: Compare shock–density-wave interaction against separately executed Athena++ reference data rather than a finer grid of the same Python code.

## Identity and scope

- Card ID: nma-chapter-dg-muscl-weno
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/dg-muscl-weno
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

同じ保存則から比べるDG・MUSCL・WENO：未知数・界面値・更新式



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
