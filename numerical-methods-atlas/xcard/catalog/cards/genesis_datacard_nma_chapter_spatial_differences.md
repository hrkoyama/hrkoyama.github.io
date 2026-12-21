---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW\". Linked methods: Forward spatial difference; Backward spatial difference; Centered spatial difference; Upwind finite differences; Lax–Friedrichs; Lax–Wendroff. Linked code: Forward spatial difference — code and checks; Backward spatial difference — code and checks; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; Finite-amplitude Schnakenberg transient: nonlinearity and independent reference; Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator; KH initial growth in a smooth periodic shear layer; RT initial growth in smooth Boussinesq double layers; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux; Actual2D C-grid rotating shallow-water time advance; Crossing the Bratu fold with pseudo-arclength continuation; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Strang splitting: Dirichlet boundary order reduction and correction; Time evolution of axisymmetric spherical shallow-water balance; Centered spatial difference — code and checks; Periodic sine advection: upwind and analytic transport; Zalesak-type 2D rotation: conservation, bounds and shape error; ALE scalar transport on genuinely nonuniform moving cells; Isotropic scattering in a finite slab; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Upwind finite differences — code and checks; Euler double rarefaction: positivity at every stage; Lax–Friedrichs — code and checks; Lax–Wendroff — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "spatial-differences",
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
      "en": "Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW",
      "ja": "同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter spatial-differences. See the original record for evidence and limitations."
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
        "id": "spatial-differences",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "id": "method-forward-difference",
                "method_ids": [
                  "forward-difference"
                ],
                "name": {
                  "en": "Forward spatial difference — code and checks",
                  "ja": "空間前進差分：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-difference/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-difference/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-backward-difference",
                "method_ids": [
                  "backward-difference"
                ],
                "name": {
                  "en": "Backward spatial difference — code and checks",
                  "ja": "空間後退差分：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-difference/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-difference/?lang=ja#method-execution-ja"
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
                "id": "poisson-neumann",
                "method_ids": [
                  "centered-difference",
                  "cg"
                ],
                "name": {
                  "en": "Pure Neumann compatibility and mean gauge",
                  "ja": "純Neumannの互換条件と平均値ゲージ"
                },
                "note": {
                  "en": "Solve singular2D Poisson with compatibility/gauge and reject incompatible source.",
                  "ja": "特異な2D Poissonを互換条件と指定平均込みで解き、不適合な外力を拒否します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "poisson-robin",
                "method_ids": [
                  "centered-difference"
                ],
                "name": {
                  "en": "2D mixed Robin MMS and boundary flux",
                  "ja": "2D混合Robinの製造解と境界流束"
                },
                "note": {
                  "en": "Assemble actual2D Neumann/Robin faces and compare the manufactured field and boundary flux.",
                  "ja": "2D PoissonのNeumann/Robin面を実際に組み、連続製造解と境界fluxを照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-robin/?lang=ja"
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
                "id": "bratu-fold-continuation",
                "method_ids": [
                  "pseudo-arclength-continuation",
                  "newton",
                  "centered-difference"
                ],
                "name": {
                  "en": "Crossing the Bratu fold with pseudo-arclength continuation",
                  "ja": "擬似弧長継続でBratuのfoldを越える"
                },
                "note": {
                  "en": "Follow the lower and upper branches of the same one-dimensional Bratu boundary-value problem; check tangents, the fold and spatial error against an independent analytic family.",
                  "ja": "同じ1次元Bratu境界値問題の下枝から上枝までを追跡し、接線・fold・独立解析族との空間誤差を調べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-continuation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-continuation/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bratu-matrix-free-jfnk",
                "method_ids": [
                  "jacobian-free-newton-krylov",
                  "gmres",
                  "thomas",
                  "automatic-differentiation",
                  "centered-difference"
                ],
                "name": {
                  "en": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
                  "ja": "解析・中央差分・方向ADによるJacobian不要Newton–Krylov"
                },
                "note": {
                  "en": "Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts.",
                  "ja": "非線形Jacobianを組み立てずにBratuの上下枝を3種類のJvで解き、forcingと実際の残差・評価回数を保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bratu-fold-sensitivity",
                "method_ids": [
                  "adjoint",
                  "gmres",
                  "centered-difference",
                  "newton"
                ],
                "name": {
                  "en": "Bratu sensitivity near the discrete fold",
                  "ja": "離散fold近傍のBratu感度"
                },
                "note": {
                  "en": "At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients.",
                  "ja": "離散Bratuのfoldへ近づく6固定点で、状態誤差と線形許容差の影響を分け、独立shooting勾配と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bratu-distributed-vjp",
                "method_ids": [
                  "adjoint",
                  "gmres",
                  "centered-difference",
                  "newton"
                ],
                "name": {
                  "en": "Matrix-free VJP for distributed Bratu coefficients",
                  "ja": "分布係数Bratuの行列非形成VJP"
                },
                "note": {
                  "en": "Represent8/16/32 spatial controls with two local hat weights per node; compare objective-wise adjoint VJPs with a separate full-sensitivity reference.",
                  "ja": "2重みだけの局所hat作用で8/16/32個の空間係数を表し、目的関数ごとの随伴VJPを全感度参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "strang-boundary-order-reduction",
                "method_ids": [
                  "strang-splitting",
                  "lie-trotter",
                  "centered-difference"
                ],
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction",
                  "ja": "Dirichlet境界でのStrang次数低下と補正"
                },
                "note": {
                  "en": "Evolve actual one-dimensional nonperiodic fields and compare unmodified and boundary-corrected Strang splitting against the same spatial discretization.",
                  "ja": "実1D非周期場で、未補正/境界補正Strangを同じFD参照へ比較し、時間誤差と空間誤差を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=ja"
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
                "id": "method-centered-difference",
                "method_ids": [
                  "centered-difference"
                ],
                "name": {
                  "en": "Centered spatial difference — code and checks",
                  "ja": "空間中心差分：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "advection-sine",
                "method_ids": [
                  "upwind"
                ],
                "name": {
                  "en": "Periodic sine advection: upwind and analytic transport",
                  "ja": "周期正弦波の線形移流：風上法と解析解"
                },
                "note": {
                  "en": "Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values.",
                  "ja": "長さ1の周期区間でq_t+a q_x=0を1周期進め、64/128点の1次風上法を平行移動した正弦波と比較する。計算値、解析値、誤差をCSVへ出す。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/advection-sine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/advection-sine/?lang=ja"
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
                "id": "isotropic-scattering-slab",
                "method_ids": [
                  "radiation-transport",
                  "upwind"
                ],
                "name": {
                  "en": "Isotropic scattering in a finite slab",
                  "ja": "等方散乱平板の反射・透過・吸収"
                },
                "note": {
                  "en": "Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference.",
                  "ja": "正負の角度を結合した実際の定常輸送を解き、独立な連続角Fredholm参照とR/T/Aを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja"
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
                "id": "method-upwind",
                "method_ids": [
                  "upwind"
                ],
                "name": {
                  "en": "Upwind finite differences — code and checks",
                  "ja": "風上差分（upwind）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja#method-execution-ja"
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
                "availability": "source",
                "id": "method-lax-friedrichs",
                "method_ids": [
                  "lax-friedrichs"
                ],
                "name": {
                  "en": "Lax–Friedrichs — code and checks",
                  "ja": "Lax–Friedrichs法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lax-friedrichs/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lax-friedrichs/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-lax-wendroff",
                "method_ids": [
                  "lax-wendroff"
                ],
                "name": {
                  "en": "Lax–Wendroff — code and checks",
                  "ja": "Lax–Wendroff法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lax-wendroff/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lax-wendroff/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "forward-difference",
                "name": {
                  "en": "Forward spatial difference",
                  "ja": "空間前進差分"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-difference/?lang=ja"
                }
              },
              {
                "id": "backward-difference",
                "name": {
                  "en": "Backward spatial difference",
                  "ja": "空間後退差分"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-difference/?lang=ja"
                }
              },
              {
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "id": "upwind",
                "name": {
                  "en": "Upwind finite differences",
                  "ja": "風上差分（upwind）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja"
                }
              },
              {
                "id": "lax-friedrichs",
                "name": {
                  "en": "Lax–Friedrichs",
                  "ja": "Lax–Friedrichs法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lax-friedrichs/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lax-friedrichs/?lang=ja"
                }
              },
              {
                "id": "lax-wendroff",
                "name": {
                  "en": "Lax–Wendroff",
                  "ja": "Lax–Wendroff法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lax-wendroff/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lax-wendroff/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "spatial-differences",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/spatial-differences/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/"
        },
        "title": {
          "en": "Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW",
          "ja": "同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW"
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
        "pointer": "/chapters/spatial-differences",
        "record_sha256": "6c71c59054e2a7da45cefcbf1b7d6386502fe79a5cf593bc7a9b828b926358b5",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/spatial-differences/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-differences/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW\". Linked methods: Forward spatial difference; Backward spatial difference; Centered spatial difference; Upwind finite differences; Lax–Friedrichs; Lax–Wendroff. Linked code: Forward spatial difference — code and checks; Backward spatial difference — code and checks; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; Finite-amplitude Schnakenberg transient: nonlinearity and independent reference; Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator; KH initial growth in a smooth periodic shear layer; RT initial growth in smooth Boussinesq double layers; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux; Actual2D C-grid rotating shallow-water time advance; Crossing the Bratu fold with pseudo-arclength continuation; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Strang splitting: Dirichlet boundary order reduction and correction; Time evolution of axisymmetric spherical shallow-water balance; Centered spatial difference — code and checks; Periodic sine advection: upwind and analytic transport; Zalesak-type 2D rotation: conservation, bounds and shape error; ALE scalar transport on genuinely nonuniform moving cells; Isotropic scattering in a finite slab; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Upwind finite differences — code and checks; Euler double rarefaction: positivity at every stage; Lax–Friedrichs — code and checks; Lax–Wendroff — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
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
      "title": "Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-spatial-differences"
    },
    "coverage": "Resource metadata for chapter spatial-differences. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_spatial_differences.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-spatial-differences-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW\". Linked methods: Forward spatial difference; Backward spatial difference; Centered spatial difference; Upwind finite differences; Lax–Friedrichs; Lax–Wendroff. Linked code: Forward spatial difference — code and checks; Backward spatial difference — code and checks; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; Finite-amplitude Schnakenberg transient: nonlinearity and independent reference; Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator; KH initial growth in a smooth periodic shear layer; RT initial growth in smooth Boussinesq double layers; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux; Actual2D C-grid rotating shallow-water time advance; Crossing the Bratu fold with pseudo-arclength continuation; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Strang splitting: Dirichlet boundary order reduction and correction; Time evolution of axisymmetric spherical shallow-water balance; Centered spatial difference — code and checks; Periodic sine advection: upwind and analytic transport; Zalesak-type 2D rotation: conservation, bounds and shape error; ALE scalar transport on genuinely nonuniform moving cells; Isotropic scattering in a finite slab; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Upwind finite differences — code and checks; Euler double rarefaction: positivity at every stage; Lax–Friedrichs — code and checks; Lax–Wendroff — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
        "keywords": [
          "chapter",
          "spatial-differences",
          "同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW",
          "Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW",
          "nma-chapter-spatial-differences"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW",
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
  "id": "nma-chapter-spatial-differences",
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
    "spatial-differences",
    "同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW",
    "Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW",
    "nma-chapter-spatial-differences"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-spatial-differences",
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

# Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW

NaN metadata entry for the chapter "Compare differences on one advection equation: Taylor expansion, upwinding, LF and LW". Linked methods: Forward spatial difference; Backward spatial difference; Centered spatial difference; Upwind finite differences; Lax–Friedrichs; Lax–Wendroff. Linked code: Forward spatial difference — code and checks; Backward spatial difference — code and checks; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; Finite-amplitude Schnakenberg transient: nonlinearity and independent reference; Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator; KH initial growth in a smooth periodic shear layer; RT initial growth in smooth Boussinesq double layers; Pure Neumann compatibility and mean gauge; 2D mixed Robin MMS and boundary flux; Actual2D C-grid rotating shallow-water time advance; Crossing the Bratu fold with pseudo-arclength continuation; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Strang splitting: Dirichlet boundary order reduction and correction; Time evolution of axisymmetric spherical shallow-water balance; Centered spatial difference — code and checks; Periodic sine advection: upwind and analytic transport; Zalesak-type 2D rotation: conservation, bounds and shape error; ALE scalar transport on genuinely nonuniform moving cells; Isotropic scattering in a finite slab; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Upwind finite differences — code and checks; Euler double rarefaction: positivity at every stage; Lax–Friedrichs — code and checks; Lax–Wendroff — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.

## Identity and scope

- Card ID: nma-chapter-spatial-differences
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/spatial-differences
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

同じ移流方程式から差分法を比べる：Taylor展開・風上性・LF・LW



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
