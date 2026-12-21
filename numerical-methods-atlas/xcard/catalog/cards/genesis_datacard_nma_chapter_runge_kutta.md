---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Runge–Kutta families: stages, order, stability, and SSP\". Linked methods: Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Forward Euler; Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4); Forward Euler; Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4). Scope of linked resources: Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4. Linked references: Nonlinear nonautonomous ODE with exponential exact solution — references and comparison conditions; Rational-decay ODE (y′ = −y²) — references and comparison conditions. Scope of linked resources: Check temporal refinement against the manufactured exact solution y=exp(t) for y′=-y²+exp(2t)+exp(t), y(0)=1. Linked code: Double Mach reflection: lightweight grid verification; Mach3 forward step: wall budgets and grid verification; Late Orszag-Tang: independent reference and compression structure; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Noh shocks: zero-pressure planar, cylindrical and spherical flow; Noh problem: an actual 2D Cartesian Euler calculation; Sedov–Taylor point blast: lightweight spherical-radial validation; Guderley converging shock: lightweight spherical-radial verification; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator; KH initial growth in a smooth periodic shear layer; RT initial growth in smooth Boussinesq double layers; ALE scalar transport on genuinely nonuniform moving cells; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Heun / SSPRK(2,2) — code and checks; Explicit midpoint RK2 — code and checks; Ralston RK2 — code and checks; Nonlinear nonautonomous ODE with exponential exact solution — code and validation status. Scope of linked resources: Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region. Linked figures: Nonlinear nonautonomous ODE with exponential exact solution; Rational-decay ODE (y′ = −y²). Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "runge-kutta",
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
      "en": "Runge–Kutta families: stages, order, stability, and SSP",
      "ja": "Runge–Kutta法：段数、次数、安定性、SSP"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter runge-kutta. See the original record for evidence and limitations."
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
        "id": "runge-kutta",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "double-mach-reflection",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Double Mach reflection: lightweight grid verification",
                  "ja": "Double Mach反射：多格子の軽量検証"
                },
                "note": {
                  "en": "Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region.",
                  "ja": "既存のDouble Mach反射と同じ初期値・境界を使い、64×16・128×32・256×64の実2D Euler有限体積計算をT=.2まで実行します。別実装の有限格子参照との差、実際の境界流束収支、上部の入射衝撃位置と壁近傍を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/double-mach-reflection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/double-mach-reflection/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "forward-step-m3",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Mach3 forward step: wall budgets and grid verification",
                  "ja": "Mach 3前向きステップ：壁面収支と多格子検証"
                },
                "note": {
                  "en": "Actual2D Euler finite volumes evolve60x20,120x40 and240x80 meshes toT4, comparing separately implemented MUSCL finite-grid references. Actual numerical wall fluxes, including the vertical and horizontal step faces, close all four conserved budgets. Figures and code explicitly use the variant without corner entropy correction.",
                  "ja": "実際の2次元Euler有限体積計算を60×20・120×40・240×80でT=4まで行い、別実装のMUSCL有限格子参照と比較します。段差の垂直面・上面を含む実際の数値流束から4保存量の収支を評価し、角のエントロピー補正を加えない変種として図とコードを公開します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/forward-step-m3/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/forward-step-m3/?lang=ja"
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
                "id": "guderley-implosion",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Guderley converging shock: lightweight spherical-radial verification",
                  "ja": "Guderley収束衝撃波：球対称の軽量検証"
                },
                "note": {
                  "en": "An inward spherical Guderley shock in cold stationary gas is evolved from t=-1 to -0.85 on 128/256/512 radial shells. HLL fluxes and Heun steps are checked against a similarity eigenvalue/field, shock trajectory and discrete conservation budgets.",
                  "ja": "冷たい静止気体へ内向きに進む球対称Guderley衝撃波を、128/256/512個の球殻でt=−1から−.85まで計算します。HLL流束とHeun法を、相似指数の固有値・半解析場・衝撃位置・保存収支と照合する軽量例です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "cavity-ghia-re100",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "Re100 lid-driven cavity: Ghia centerline comparison",
                  "ja": "Re=100蓋駆動キャビティ：Ghia中心線との比較"
                },
                "note": {
                  "en": "March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence.",
                  "ja": "非周期・粘性非圧縮の実際の2D計算を17/33/65点格子で定常化し、Ghia原著の速度中心線と比較します。流線・渦中心・真の残差と発散を同時に保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "wall-manufactured",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "Nonperiodic wall MMS: velocity, shear and pressure operator",
                  "ja": "非周期壁面の製造解：速度・剪断・圧力演算子"
                },
                "note": {
                  "en": "Apply analytic forcing to the same wall-bounded2D solver, measuring grid convergence of velocity/streamfunction and actual wall-vorticity/shear errors. A separate nonzero-Dirichlet manufactured pressure verifies Poisson and boundary-gradient operators.",
                  "ja": "キャビティと同じ壁条件付き2Dソルバーに解析外力を与え、速度と流れ関数の格子収束、壁渦度・壁剪断の誤差を測ります。別の非零Dirichlet圧力製造解でPoisson・勾配の境界演算子も検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "kh-initial-growth",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "KH initial growth in a smooth periodic shear layer",
                  "ja": "KHの初期成長：滑らかな周期せん断層"
                },
                "note": {
                  "en": "Evolve the actual nonlinear2D vorticity PDE and compare finite-time growth and spatial errors with an independent continuous Fourier–Galerkin linear IVP.",
                  "ja": "実際の非線形2D渦度方程式を解き、独立Fourier–Galerkin線形初期値問題と有限時間の成長・格子誤差を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kh-initial-growth/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kh-initial-growth/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "rt-initial-growth",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "RT initial growth in smooth Boussinesq double layers",
                  "ja": "RTの初期成長：滑らかなBoussinesq二層"
                },
                "note": {
                  "en": "Advance the actual2D Boussinesq vorticity/active-buoyancy system and compare smooth unstable-layer growth with a separately derived linear IVP.",
                  "ja": "密度差を浮力だけに残す2D Boussinesq系を時間発展し、不安定な滑らかな層の初期成長を独立線形参照で調べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rt-initial-growth/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rt-initial-growth/?lang=ja"
                }
              },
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
                "id": "su-olson-transport1997",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun"
                ],
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較"
                },
                "note": {
                  "en": "Evolve actual signed-angle transport/material exchange and compare with pinned analytical benchmark tables provided by the2023primary author.",
                  "ja": "物質交換を含む実際の正負角度輸送を進め、2023原著者公開の解析benchmark表と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja"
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
                "availability": "source",
                "id": "method-heun",
                "method_ids": [
                  "heun"
                ],
                "name": {
                  "en": "Heun / SSPRK(2,2) — code and checks",
                  "ja": "Heun法／SSPRK(2,2)：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-explicit-midpoint",
                "method_ids": [
                  "explicit-midpoint"
                ],
                "name": {
                  "en": "Explicit midpoint RK2 — code and checks",
                  "ja": "陽的中点RK2：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/explicit-midpoint/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/explicit-midpoint/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ralston",
                "method_ids": [
                  "ralston"
                ],
                "name": {
                  "en": "Ralston RK2 — code and checks",
                  "ja": "Ralston RK2：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ralston/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ralston/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-nonlinear-exp-ode",
                "name": {
                  "en": "Nonlinear nonautonomous ODE with exponential exact solution — code and validation status",
                  "ja": "指数関数を厳密解に持つ非線形・非自律ODE：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-exp-ode/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-exp-ode/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [],
            "figures": [
              {
                "id": "nonlinear-exp-ode",
                "image": {
                  "caption": {
                    "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                    "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
                  },
                  "height": 494,
                  "sha256": "f89732699d3bcecfd4698344401428d1d77b045628ed224e0a13da7eea09ebc8",
                  "source_kind": "computed-preview",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/nonlinear-exp-ode.png",
                  "width": 832
                },
                "name": {
                  "en": "Nonlinear nonautonomous ODE with exponential exact solution",
                  "ja": "指数関数を厳密解に持つ非線形・非自律ODE"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-exp-ode/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-exp-ode/?lang=ja"
                }
              },
              {
                "id": "nonlinear-rational-decay",
                "image": {
                  "caption": {
                    "en": "Stored time-refinement errors for rational decay, showing three methods.",
                    "ja": "保存済み有理減衰ODEの時間刻み収束（代表3手法）。"
                  },
                  "height": 494,
                  "sha256": "56f8efda8e60babc21a818fa91bce6ff95b6d5f3baf3450caa09cf58178421bf",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/nonlinear-rational-decay.png",
                  "width": 832
                },
                "name": {
                  "en": "Rational-decay ODE (y′ = −y²)",
                  "ja": "有理減衰ODE（y′ = −y²）"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-decay/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-decay/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "id": "explicit-midpoint",
                "name": {
                  "en": "Explicit midpoint RK2",
                  "ja": "陽的中点RK2"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/explicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/explicit-midpoint/?lang=ja"
                }
              },
              {
                "id": "ralston",
                "name": {
                  "en": "Ralston RK2",
                  "ja": "Ralston RK2"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ralston/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ralston/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "forward-euler",
                "name": {
                  "en": "Forward Euler",
                  "ja": "前進Euler法"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "explicit-midpoint",
                "name": {
                  "en": "Explicit midpoint RK2",
                  "ja": "陽的中点RK2"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/explicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/explicit-midpoint/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "ralston",
                "name": {
                  "en": "Ralston RK2",
                  "ja": "Ralston RK2"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ralston/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ralston/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "kutta3",
                "name": {
                  "en": "Kutta RK3",
                  "ja": "Kutta RK3"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kutta3/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kutta3/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "ssprk43",
                "name": {
                  "en": "SSPRK(4,3)",
                  "ja": "SSPRK(4,3)"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk43/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk43/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-exp-ode",
                "id": "ssprk54",
                "name": {
                  "en": "SSPRK(5,4)",
                  "ja": "SSPRK(5,4)"
                },
                "note": {
                  "en": "Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4.",
                  "ja": "公開の全陽的RK tableauに対する非自律・非線形製造解の検査です。保存プレビューはRK4を使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk54/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk54/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "forward-euler",
                "name": {
                  "en": "Forward Euler",
                  "ja": "前進Euler法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "explicit-midpoint",
                "name": {
                  "en": "Explicit midpoint RK2",
                  "ja": "陽的中点RK2"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/explicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/explicit-midpoint/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "ralston",
                "name": {
                  "en": "Ralston RK2",
                  "ja": "Ralston RK2"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ralston/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ralston/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "kutta3",
                "name": {
                  "en": "Kutta RK3",
                  "ja": "Kutta RK3"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kutta3/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/kutta3/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "ssprk33",
                "name": {
                  "en": "SSPRK(3,3)",
                  "ja": "SSPRK(3,3)"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk33/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "ssprk43",
                "name": {
                  "en": "SSPRK(4,3)",
                  "ja": "SSPRK(4,3)"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk43/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk43/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "nonlinear-rational-decay",
                "id": "ssprk54",
                "name": {
                  "en": "SSPRK(5,4)",
                  "ja": "SSPRK(5,4)"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk54/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ssprk54/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-nonlinear-exp-ode",
                "name": {
                  "en": "Nonlinear nonautonomous ODE with exponential exact solution — references and comparison conditions",
                  "ja": "指数関数を厳密解に持つ非線形・非自律ODE：参照・比較条件"
                },
                "note": {
                  "en": "Check temporal refinement against the manufactured exact solution y=exp(t) for y′=-y²+exp(2t)+exp(t), y(0)=1.",
                  "ja": "非自律非線形方程式y′=-y²+exp(2t)+exp(t)、y(0)=1の製造厳密解y=exp(t)と時間収束を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-exp-ode/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-exp-ode/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-nonlinear-rational-decay",
                "name": {
                  "en": "Rational-decay ODE (y′ = −y²) — references and comparison conditions",
                  "ja": "有理減衰ODE（y′ = −y²）：参照・比較条件"
                },
                "note": {
                  "en": "Use the exact solution 1/(1+t) for y′=-y², y(0)=1, to check nonlinear errors and orders of several explicit Runge–Kutta methods.",
                  "ja": "y′=-y²、y(0)=1の厳密解1/(1+t)を使い、複数の陽的Runge–Kutta法の非線形誤差と次数を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-decay/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nonlinear-rational-decay/?lang=ja#references-ja"
                }
              }
            ]
          },
          "id": "runge-kutta",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/runge-kutta/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/runge-kutta/"
        },
        "title": {
          "en": "Runge–Kutta families: stages, order, stability, and SSP",
          "ja": "Runge–Kutta法：段数、次数、安定性、SSP"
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
        "pointer": "/chapters/runge-kutta",
        "record_sha256": "69f83983716d81ce25b5f8697c66b59050c49b840e1e263686f51b4846791c3c",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/runge-kutta/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/runge-kutta/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Runge–Kutta families: stages, order, stability, and SSP\". Linked methods: Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Forward Euler; Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4); Forward Euler; Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4). Scope of linked resources: Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4. Linked references: Nonlinear nonautonomous ODE with exponential exact solution — references and comparison conditions; Rational-decay ODE (y′ = −y²) — references and comparison conditions. Scope of linked resources: Check temporal refinement against the manufactured exact solution y=exp(t) for y′=-y²+exp(2t)+exp(t), y(0)=1. Linked code: Double Mach reflection: lightweight grid verification; Mach3 forward step: wall budgets and grid verification; Late Orszag-Tang: independent reference and compression structure; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Noh shocks: zero-pressure planar, cylindrical and spherical flow; Noh problem: an actual 2D Cartesian Euler calculation; Sedov–Taylor point blast: lightweight spherical-radial validation; Guderley converging shock: lightweight spherical-radial verification; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator; KH initial growth in a smooth periodic shear layer; RT initial growth in smooth Boussinesq double layers; ALE scalar transport on genuinely nonuniform moving cells; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Heun / SSPRK(2,2) — code and checks; Explicit midpoint RK2 — code and checks; Ralston RK2 — code and checks; Nonlinear nonautonomous ODE with exponential exact solution — code and validation status. Scope of linked resources: Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region. Linked figures: Nonlinear nonautonomous ODE with exponential exact solution; Rational-decay ODE (y′ = −y²). Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Runge–Kutta families: stages, order, stability, and SSP",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-runge-kutta"
    },
    "coverage": "Resource metadata for chapter runge-kutta. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_runge_kutta.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-runge-kutta-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Runge–Kutta families: stages, order, stability, and SSP\". Linked methods: Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Forward Euler; Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4); Forward Euler; Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4). Scope of linked resources: Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4. Linked references: Nonlinear nonautonomous ODE with exponential exact solution — references and comparison conditions; Rational-decay ODE (y′ = −y²) — references and comparison conditions. Scope of linked resources: Check temporal refinement against the manufactured exact solution y=exp(t) for y′=-y²+exp(2t)+exp(t), y(0)=1. Linked code: Double Mach reflection: lightweight grid verification; Mach3 forward step: wall budgets and grid verification; Late Orszag-Tang: independent reference and compression structure; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Noh shocks: zero-pressure planar, cylindrical and spherical flow; Noh problem: an actual 2D Cartesian Euler calculation; Sedov–Taylor point blast: lightweight spherical-radial validation; Guderley converging shock: lightweight spherical-radial verification; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator; KH initial growth in a smooth periodic shear layer; RT initial growth in smooth Boussinesq double layers; ALE scalar transport on genuinely nonuniform moving cells; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Heun / SSPRK(2,2) — code and checks; Explicit midpoint RK2 — code and checks; Ralston RK2 — code and checks; Nonlinear nonautonomous ODE with exponential exact solution — code and validation status. Scope of linked resources: Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region. Linked figures: Nonlinear nonautonomous ODE with exponential exact solution; Rational-decay ODE (y′ = −y²). Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "runge-kutta",
          "Runge–Kutta法：段数、次数、安定性、SSP",
          "Runge–Kutta families: stages, order, stability, and SSP",
          "nma-chapter-runge-kutta"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Runge–Kutta families: stages, order, stability, and SSP",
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
  "id": "nma-chapter-runge-kutta",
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
    "runge-kutta",
    "Runge–Kutta法：段数、次数、安定性、SSP",
    "Runge–Kutta families: stages, order, stability, and SSP",
    "nma-chapter-runge-kutta"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Runge–Kutta families: stages, order, stability, and SSP",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-runge-kutta",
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

# Runge–Kutta families: stages, order, stability, and SSP

NaN metadata entry for the chapter "Runge–Kutta families: stages, order, stability, and SSP". Linked methods: Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Forward Euler; Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4); Forward Euler; Heun / SSPRK(2,2); Explicit midpoint RK2; Ralston RK2; Kutta RK3; SSPRK(3,3); SSPRK(4,3); Classical RK4; SSPRK(5,4). Scope of linked resources: Public nonautonomous/nonlinear manufactured-solution checks exercise every explicit RK tableau; the saved preview uses RK4. Linked references: Nonlinear nonautonomous ODE with exponential exact solution — references and comparison conditions; Rational-decay ODE (y′ = −y²) — references and comparison conditions. Scope of linked resources: Check temporal refinement against the manufactured exact solution y=exp(t) for y′=-y²+exp(2t)+exp(t), y(0)=1. Linked code: Double Mach reflection: lightweight grid verification; Mach3 forward step: wall budgets and grid verification; Late Orszag-Tang: independent reference and compression structure; Circular Alfven wave: full-state refinement; Magnetic loop: independent 2D reference and refinement; Noh shocks: zero-pressure planar, cylindrical and spherical flow; Noh problem: an actual 2D Cartesian Euler calculation; Sedov–Taylor point blast: lightweight spherical-radial validation; Guderley converging shock: lightweight spherical-radial verification; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator; KH initial growth in a smooth periodic shear layer; RT initial growth in smooth Boussinesq double layers; ALE scalar transport on genuinely nonuniform moving cells; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Heun / SSPRK(2,2) — code and checks; Explicit midpoint RK2 — code and checks; Ralston RK2 — code and checks; Nonlinear nonautonomous ODE with exponential exact solution — code and validation status. Scope of linked resources: Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region. Linked figures: Nonlinear nonautonomous ODE with exponential exact solution; Rational-decay ODE (y′ = −y²). Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-runge-kutta
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/runge-kutta
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Runge–Kutta法：段数、次数、安定性、SSP



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
