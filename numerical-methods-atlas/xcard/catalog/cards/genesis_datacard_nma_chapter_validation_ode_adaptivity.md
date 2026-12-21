---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Stiff ODEs, RK45 and boundary splitting\". Linked methods: BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Differential-algebraic equations / DAE; Backward Euler; BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Dormand–Prince RK45; Strang splitting; Lie–Trotter splitting; Centered spatial difference; BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Dormand–Prince RK45; Strang splitting; Lie–Trotter splitting; Centered spatial difference. Scope of linked resources: BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping. Linked equations: Robertson chemical kinetics; Semi-explicit index-one DAE; Van der Pol oscillator; Finite-dimensional linear evolution systems; Linear reaction-diffusion with inhomogeneous boundaries; Heat / diffusion equation; This execution’s formulation and conditions; Robertson chemical kinetics; This execution’s formulation and conditions; Van der Pol oscillator; This execution’s formulation and conditions; Finite-dimensional linear evolution systems; This execution’s formulation and conditions; Linear reaction-diffusion with inhomogeneous boundaries; Heat / diffusion equation. Scope of linked resources: Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Linked references: Robertson kinetics: ODE and conservation DAE — references and comparison conditions; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition — references and comparison conditions; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events — references and comparison conditions; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction — references and comparison conditions; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error — references and checks; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition — references and checks; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events — references and checks; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction — references and checks; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Linked code: Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references. Linked figures: Robertson kinetics: ODE and conservation DAE; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-ode-adaptivity",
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
      "en": "Stiff ODEs, RK45 and boundary splitting",
      "ja": "硬いODE・RK45・境界分割"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-ode-adaptivity. See the original record for evidence and limitations."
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
        "id": "validation-ode-adaptivity",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "robertson-stiff-kinetics",
                "method_ids": [
                  "bdf2",
                  "sdirk2",
                  "step-doubling",
                  "newton"
                ],
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "note": {
                  "en": "Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references.",
                  "ja": "短い固定区間でBDF2・SDIRK2・倍分割適応法を、資格済みRadau/BDF参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=ja"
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
                "id": "van-der-pol-stiff-transition",
                "method_ids": [
                  "bdf2",
                  "sdirk2",
                  "step-doubling",
                  "newton"
                ],
                "name": {
                  "en": "Van der Pol: an early stiffness transition",
                  "ja": "van der Polの短時間剛性遷移"
                },
                "note": {
                  "en": "Separate local control from global error. The first study met 208 of 209 original targets; the mu = 1 tight adaptive run missed the 2e-5 global goal.",
                  "ja": "局所制御と大域誤差を分離します。初回は元209目標中208達成で、μ=1の厳しい適応設定は大域目標2e-5に未達でした。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "rk45-dense-events",
                "method_ids": [
                  "rk45"
                ],
                "name": {
                  "en": "RK45: embedded errors, dense output and events",
                  "ja": "RK45の埋込み推定・補間・イベント"
                },
                "note": {
                  "en": "Use analytic damped rotation to test acceptance, rejection, FSAL ownership, dense interpolation and directed event times separately.",
                  "ja": "減衰回転の解析解を使い、受理/棄却・FSAL・区間内補間・向き付き交差時刻を分けて検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=ja"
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
              }
            ],
            "equations": [
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "robertson-kinetics",
                "name": {
                  "en": "Robertson chemical kinetics",
                  "ja": "Robertson反応系"
                },
                "note": {
                  "en": "Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct.",
                  "ja": "3成分の硬い反応ODEと、保存則を代数式に置き換えたindex-1 DAEを区別して比較します。 無次元3成分、初期値(1,0,0)、T=.4。固定512/1024/2048刻みと2許容誤差の適応法で計8run。 モデル時間0から4。中間種と残差の尺度は1e-4。公式印字値の丸め幅と数値誤差を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#robertson-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#robertson-kinetics-ja"
                }
              },
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "index-one-dae",
                "name": {
                  "en": "Semi-explicit index-one DAE",
                  "ja": "半陽的index-1 DAE"
                },
                "note": {
                  "en": "Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver. A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct.",
                  "ja": "整合初期化と微分・代数残差を扱う小規模な固定例です。一般DAEソルバーの完成を意味しません。 無次元3成分、初期値(1,0,0)、T=.4。固定512/1024/2048刻みと2許容誤差の適応法で計8run。 モデル時間0から4。中間種と残差の尺度は1e-4。公式印字値の丸め幅と数値誤差を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#index-one-dae-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#index-one-dae-ja"
                }
              },
              {
                "context_problem_id": "van-der-pol-stiff-transition",
                "id": "van-der-pol",
                "name": {
                  "en": "Van der Pol oscillator",
                  "ja": "van der Pol振動子"
                },
                "note": {
                  "en": "Compare work and error for fixed mu values over a short interval; this does not validate a full relaxation cycle. The system is xprime = v and vprime = mu(1 - x squared)v - x, initially (2, 0), over T = 2. Two fixed methods, three step counts and two mu values plus four adaptive runs give 16 runs.",
                  "ja": "固定したμと短い時区間で硬さによる仕事量と誤差を比較します。完全な緩和振動周期の検証ではありません。 x′=v,v′=μ(1−x²)v−x、初期値(2,0)、T=2。2方式×3刻み×2μと適応4runで計16run。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#van-der-pol-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#van-der-pol-ja"
                }
              },
              {
                "context_problem_id": "rk45-dense-events",
                "id": "linear-evolution-system",
                "name": {
                  "en": "Finite-dimensional linear evolution systems",
                  "ja": "有限次元の線形発展系"
                },
                "note": {
                  "en": "Each example distinguishes physical time in damped rotation from pseudo-time used to reduce steady residuals. Use gamma = 0.2, omega = 3, initial state (1, 0), and T = 2. Three paired relative and absolute tolerances with two maximum steps, plus two terminal runs, give eight runs.",
                  "ja": "減衰回転の物理時刻と、定常残差を減衰させる擬似時間を例ごとに区別します。 γ=.2,ω=3、初期値(1,0)、T=2。3対のrtol/atol×2最大刻みと終端交差2runで計8run。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-evolution-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-evolution-system-ja"
                }
              },
              {
                "context_problem_id": "strang-boundary-order-reduction",
                "id": "inhomogeneous-reaction-diffusion",
                "name": {
                  "en": "Linear reaction-diffusion with inhomogeneous boundaries",
                  "ja": "非同次境界を持つ線形反応拡散"
                },
                "note": {
                  "en": "Separate temporal errors relative to the same nonperiodic finite-difference system from spatial errors relative to the continuous exact family. Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs.",
                  "ja": "同じ非周期有限差分系に対する時間誤差と、連続厳密解に対する空間誤差を分けます。 u_t=u_xx+u、[0,1]、両端u=1、解析定常解+.1正弦摂動、T=.1。内部31/63/127点・8/16/32/64刻みとLie対照4run、計28run。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#inhomogeneous-reaction-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#inhomogeneous-reaction-diffusion-ja"
                }
              },
              {
                "context_problem_id": "strang-boundary-order-reduction",
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries. Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。 u_t=u_xx+u、[0,1]、両端u=1、解析定常解+.1正弦摂動、T=.1。内部31/63/127点・8/16/32/64刻みとLie対照4run、計28run。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              },
              {
                "id": "formulation-robertson-stiff-kinetics",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result.",
                  "ja": "BDF2は同格子BE開始。SDIRK2の非線形段階は重み付き最大残差で判定し、同じ段階内だけJacobian因子を再利用。適応法はRMS倍分割誤差と2半刻みを採用。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=en#robertson-stiff-kinetics-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=ja#robertson-stiff-kinetics-ja-algorithm"
                }
              },
              {
                "id": "robertson-kinetics",
                "name": {
                  "en": "Robertson chemical kinetics",
                  "ja": "Robertson反応系"
                },
                "note": {
                  "en": "Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.",
                  "ja": "3成分の硬い反応ODEと、保存則を代数式に置き換えたindex-1 DAEを区別して比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#robertson-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#robertson-kinetics-ja"
                }
              },
              {
                "id": "formulation-van-der-pol-stiff-transition",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use actual BDF2, SDIRK2 and adaptive step doubling, analytic Jacobians, factor reuse within each implicit stage, and retained candidates on failure.",
                  "ja": "BDF2/SDIRK2と倍分割適応法。解析Jacobian・段階内だけの因子再利用・失敗時の候補保存を実装します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=en#van-der-pol-stiff-transition-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=ja#van-der-pol-stiff-transition-ja-algorithm"
                }
              },
              {
                "id": "van-der-pol",
                "name": {
                  "en": "Van der Pol oscillator",
                  "ja": "van der Pol振動子"
                },
                "note": {
                  "en": "Compare work and error for fixed mu values over a short interval; this does not validate a full relaxation cycle.",
                  "ja": "固定したμと短い時区間で硬さによる仕事量と誤差を比較します。完全な緩和振動周期の検証ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#van-der-pol-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#van-der-pol-ja"
                }
              },
              {
                "id": "formulation-rk45-dense-events",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use actual Dormand–Prince 5(4) stages, a quartic continuous extension, an accepted-state derivative cache and bracket bisection on retained interpolants. A rejected endpoint never replaces the accepted starting derivative.",
                  "ja": "実Dormand–Prince5(4)・quartic連続拡張・受理状態が所有するFSAL・保存補間上の符号区間二分法。拒否端点を昇格しません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=en#rk45-dense-events-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=ja#rk45-dense-events-ja-algorithm"
                }
              },
              {
                "id": "linear-evolution-system",
                "name": {
                  "en": "Finite-dimensional linear evolution systems",
                  "ja": "有限次元の線形発展系"
                },
                "note": {
                  "en": "Each example distinguishes physical time in damped rotation from pseudo-time used to reduce steady residuals.",
                  "ja": "減衰回転の物理時刻と、定常残差を減衰させる擬似時間を例ごとに区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-evolution-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-evolution-system-ja"
                }
              },
              {
                "id": "formulation-strang-boundary-order-reduction",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "For w = u - 1, use the unmodified split (Lw, w + 1) or the corrected split (Lw + 1, w). Compose actual Dirichlet DST-I flows and retain the reaction boundary mismatch.",
                  "ja": "w=u−1で未補正(Lw,w+1)、補正(Lw+1,w)に分割。実DirichletDST-I指数流を合成し、反応の境界不整合を保持します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=en#strang-boundary-order-reduction-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=ja#strang-boundary-order-reduction-ja-algorithm"
                }
              },
              {
                "id": "inhomogeneous-reaction-diffusion",
                "name": {
                  "en": "Linear reaction-diffusion with inhomogeneous boundaries",
                  "ja": "非同次境界を持つ線形反応拡散"
                },
                "note": {
                  "en": "Separate temporal errors relative to the same nonperiodic finite-difference system from spatial errors relative to the continuous exact family.",
                  "ja": "同じ非周期有限差分系に対する時間誤差と、連続厳密解に対する空間誤差を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#inhomogeneous-reaction-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#inhomogeneous-reaction-diffusion-ja"
                }
              },
              {
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "robertson-stiff-kinetics",
                "image": {
                  "caption": {
                    "en": "Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references. This preview reads saved numerical fields and references only. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "短い固定区間でBDF2・SDIRK2・倍分割適応法を、資格済みRadau/BDF参照と比較します。 保存済みの数値場と参照を用いた図です。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 564,
                  "sha256": "2bae45f251405e4aeb534a7bbc9bc52175dc62a9bf33d48e49a8a3a2105cab2a",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics-preview.png",
                  "width": 1377
                },
                "name": {
                  "en": "Robertson kinetics: ODE and conservation DAE",
                  "ja": "Robertson反応系：ODEと保存則DAE"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=ja"
                }
              },
              {
                "id": "van-der-pol-stiff-transition",
                "image": {
                  "caption": {
                    "en": "Saved fixed-step comparisons and the local/global error distinction. The first study met 208/209 targets; the unmet mu = 1 adaptive global goal of 2e-5 remains recorded. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "保存済みの固定刻み比較と局所/大域誤差の区別。初回208/209で、μ=1適応法の大域目標2e-5は未達のまま保持します。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 605,
                  "sha256": "e5b5b922e24c8dc44ac1b78c927f1698b42bdbc90eae114160f1899a9bf980e5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition-preview.png",
                  "width": 1355
                },
                "name": {
                  "en": "Van der Pol: an early stiffness transition",
                  "ja": "van der Polの短時間剛性遷移"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/van-der-pol-stiff-transition/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/van-der-pol-stiff-transition/?lang=ja"
                }
              },
              {
                "id": "rk45-dense-events",
                "image": {
                  "caption": {
                    "en": "Use analytic damped rotation to test acceptance, rejection, FSAL ownership, dense interpolation and directed event times separately. This preview reads saved numerical fields and references only. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "減衰回転の解析解を使い、受理/棄却・FSAL・区間内補間・向き付き交差時刻を分けて検査します。 保存済みの数値場と参照を用いた図です。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 566,
                  "sha256": "014ce3e765d29479456cd7f479ae26870061991856405a1b51e62da548a1067c",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events-preview.png",
                  "width": 1378
                },
                "name": {
                  "en": "RK45: embedded errors, dense output and events",
                  "ja": "RK45の埋込み推定・補間・イベント"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rk45-dense-events/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rk45-dense-events/?lang=ja"
                }
              },
              {
                "id": "strang-boundary-order-reduction",
                "image": {
                  "caption": {
                    "en": "Evolve actual one-dimensional nonperiodic fields and compare unmodified and boundary-corrected Strang splitting against the same spatial discretization. This preview reads saved numerical fields and references only.",
                    "ja": "実1D非周期場で、未補正/境界補正Strangを同じFD参照へ比較し、時間誤差と空間誤差を分けます。 保存済みの数値場と参照を用いた図です。"
                  },
                  "height": 566,
                  "sha256": "f6fc7c2def18c49db259548f9f0687a1dbff5fb88a29ec697392e320d160b6ae",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction-preview.png",
                  "width": 1375
                },
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction",
                  "ja": "Dirichlet境界でのStrang次数低下と補正"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strang-boundary-order-reduction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strang-boundary-order-reduction/?lang=ja"
                }
              },
              {
                "id": "robertson-stiff-kinetics",
                "image": {
                  "caption": {
                    "en": "Robertson kinetics: initial stiffness and actual error: saved validation figure for this execution.",
                    "ja": "Robertson反応系の初期剛性と実誤差：この実行例の保存済み検証図。"
                  },
                  "height": 1217,
                  "kind": "case-validation",
                  "sha256": "0928ef92d1b9c4ec2b502f7f56193f52849bb3e656076ad78dae15b34cdf1670",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png",
                  "width": 1841
                },
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "robertson-stiff-kinetics",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png"
                }
              },
              {
                "id": "van-der-pol-stiff-transition",
                "image": {
                  "caption": {
                    "en": "Van der Pol: an early stiffness transition: saved validation figure for this execution.",
                    "ja": "van der Polの短時間剛性遷移：この実行例の保存済み検証図。"
                  },
                  "height": 1268,
                  "kind": "case-validation",
                  "sha256": "9b15a3f5b80d23ad8b618411116389eb2057f7ad24a927abb6327e1a444b0f10",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png",
                  "width": 1843
                },
                "name": {
                  "en": "Van der Pol: an early stiffness transition",
                  "ja": "van der Polの短時間剛性遷移"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "van-der-pol-stiff-transition",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png"
                }
              },
              {
                "id": "rk45-dense-events",
                "image": {
                  "caption": {
                    "en": "RK45: embedded errors, dense output and events: saved validation figure for this execution.",
                    "ja": "RK45の埋込み推定・補間・イベント：この実行例の保存済み検証図。"
                  },
                  "height": 1217,
                  "kind": "case-validation",
                  "sha256": "6c0034b85c730a1ebc76032ddbc7b5369b2e0cc1dc8eaa80cdb0ac9a8b73898a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png",
                  "width": 1843
                },
                "name": {
                  "en": "RK45: embedded errors, dense output and events",
                  "ja": "RK45の埋込み推定・補間・イベント"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "rk45-dense-events",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png"
                }
              },
              {
                "id": "strang-boundary-order-reduction",
                "image": {
                  "caption": {
                    "en": "Strang splitting: Dirichlet boundary order reduction and correction: saved validation figure for this execution.",
                    "ja": "Dirichlet境界でのStrang次数低下と補正：この実行例の保存済み検証図。"
                  },
                  "height": 1217,
                  "kind": "case-validation",
                  "sha256": "08b59e9171944215a9a4329f4f2836ddb9bc16008f81bf4264df0ac4923bb14b",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png",
                  "width": 1841
                },
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction",
                  "ja": "Dirichlet境界でのStrang次数低下と補正"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "strang-boundary-order-reduction",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "bdf2",
                "name": {
                  "en": "BDF2",
                  "ja": "BDF2"
                },
                "note": {
                  "en": "BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping.",
                  "ja": "BDF2は同格子BE開始。SDIRK2の非線形段階は重み付き最大残差で判定し、同じ段階内だけJacobian因子を再利用。適応法はRMS倍分割誤差と2半刻みを採用。 解析Jacobian付き固定BE/Newtonを使い、質量の投影・濃度クリップはしません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja"
                }
              },
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "note": {
                  "en": "BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping.",
                  "ja": "BDF2は同格子BE開始。SDIRK2の非線形段階は重み付き最大残差で判定し、同じ段階内だけJacobian因子を再利用。適応法はRMS倍分割誤差と2半刻みを採用。 解析Jacobian付き固定BE/Newtonを使い、質量の投影・濃度クリップはしません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              },
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "step-doubling",
                "name": {
                  "en": "Adaptive SDIRK2 / step doubling",
                  "ja": "適応SDIRK2／ステップ倍分割"
                },
                "note": {
                  "en": "BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping.",
                  "ja": "BDF2は同格子BE開始。SDIRK2の非線形段階は重み付き最大残差で判定し、同じ段階内だけJacobian因子を再利用。適応法はRMS倍分割誤差と2半刻みを採用。 解析Jacobian付き固定BE/Newtonを使い、質量の投影・濃度クリップはしません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=ja"
                }
              },
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping.",
                  "ja": "BDF2は同格子BE開始。SDIRK2の非線形段階は重み付き最大残差で判定し、同じ段階内だけJacobian因子を再利用。適応法はRMS倍分割誤差と2半刻みを採用。 解析Jacobian付き固定BE/Newtonを使い、質量の投影・濃度クリップはしません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "dae",
                "name": {
                  "en": "Differential-algebraic equations / DAE",
                  "ja": "微分代数方程式（DAE）"
                },
                "note": {
                  "en": "BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping.",
                  "ja": "BDF2は同格子BE開始。SDIRK2の非線形段階は重み付き最大残差で判定し、同じ段階内だけJacobian因子を再利用。適応法はRMS倍分割誤差と2半刻みを採用。 解析Jacobian付き固定BE/Newtonを使い、質量の投影・濃度クリップはしません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=ja"
                }
              },
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "note": {
                  "en": "BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping.",
                  "ja": "BDF2は同格子BE開始。SDIRK2の非線形段階は重み付き最大残差で判定し、同じ段階内だけJacobian因子を再利用。適応法はRMS倍分割誤差と2半刻みを採用。 解析Jacobian付き固定BE/Newtonを使い、質量の投影・濃度クリップはしません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "van-der-pol-stiff-transition",
                "id": "bdf2",
                "name": {
                  "en": "BDF2",
                  "ja": "BDF2"
                },
                "note": {
                  "en": "Use actual BDF2, SDIRK2 and adaptive step doubling, analytic Jacobians, factor reuse within each implicit stage, and retained candidates on failure.",
                  "ja": "BDF2/SDIRK2と倍分割適応法。解析Jacobian・段階内だけの因子再利用・失敗時の候補保存を実装します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja"
                }
              },
              {
                "context_problem_id": "van-der-pol-stiff-transition",
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "note": {
                  "en": "Use actual BDF2, SDIRK2 and adaptive step doubling, analytic Jacobians, factor reuse within each implicit stage, and retained candidates on failure.",
                  "ja": "BDF2/SDIRK2と倍分割適応法。解析Jacobian・段階内だけの因子再利用・失敗時の候補保存を実装します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              },
              {
                "context_problem_id": "van-der-pol-stiff-transition",
                "id": "step-doubling",
                "name": {
                  "en": "Adaptive SDIRK2 / step doubling",
                  "ja": "適応SDIRK2／ステップ倍分割"
                },
                "note": {
                  "en": "Use actual BDF2, SDIRK2 and adaptive step doubling, analytic Jacobians, factor reuse within each implicit stage, and retained candidates on failure.",
                  "ja": "BDF2/SDIRK2と倍分割適応法。解析Jacobian・段階内だけの因子再利用・失敗時の候補保存を実装します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=ja"
                }
              },
              {
                "context_problem_id": "van-der-pol-stiff-transition",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "Use actual BDF2, SDIRK2 and adaptive step doubling, analytic Jacobians, factor reuse within each implicit stage, and retained candidates on failure.",
                  "ja": "BDF2/SDIRK2と倍分割適応法。解析Jacobian・段階内だけの因子再利用・失敗時の候補保存を実装します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "context_problem_id": "rk45-dense-events",
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "note": {
                  "en": "Use actual Dormand–Prince 5(4) stages, a quartic continuous extension, an accepted-state derivative cache and bracket bisection on retained interpolants. A rejected endpoint never replaces the accepted starting derivative.",
                  "ja": "実Dormand–Prince5(4)・quartic連続拡張・受理状態が所有するFSAL・保存補間上の符号区間二分法。拒否端点を昇格しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              },
              {
                "context_problem_id": "strang-boundary-order-reduction",
                "id": "strang-splitting",
                "name": {
                  "en": "Strang splitting",
                  "ja": "Strang分割"
                },
                "note": {
                  "en": "For w = u - 1, use the unmodified split (Lw, w + 1) or the corrected split (Lw + 1, w). Compose actual Dirichlet DST-I flows and retain the reaction boundary mismatch.",
                  "ja": "w=u−1で未補正(Lw,w+1)、補正(Lw+1,w)に分割。実DirichletDST-I指数流を合成し、反応の境界不整合を保持します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja"
                }
              },
              {
                "context_problem_id": "strang-boundary-order-reduction",
                "id": "lie-trotter",
                "name": {
                  "en": "Lie–Trotter splitting",
                  "ja": "Lie–Trotter分割"
                },
                "note": {
                  "en": "For w = u - 1, use the unmodified split (Lw, w + 1) or the corrected split (Lw + 1, w). Compose actual Dirichlet DST-I flows and retain the reaction boundary mismatch.",
                  "ja": "w=u−1で未補正(Lw,w+1)、補正(Lw+1,w)に分割。実DirichletDST-I指数流を合成し、反応の境界不整合を保持します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=ja"
                }
              },
              {
                "context_problem_id": "strang-boundary-order-reduction",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "For w = u - 1, use the unmodified split (Lw, w + 1) or the corrected split (Lw + 1, w). Compose actual Dirichlet DST-I flows and retain the reaction boundary mismatch.",
                  "ja": "w=u−1で未補正(Lw,w+1)、補正(Lw+1,w)に分割。実DirichletDST-I指数流を合成し、反応の境界不整合を保持します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "id": "bdf2",
                "name": {
                  "en": "BDF2",
                  "ja": "BDF2"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bdf2/?lang=ja"
                }
              },
              {
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              },
              {
                "id": "step-doubling",
                "name": {
                  "en": "Adaptive SDIRK2 / step doubling",
                  "ja": "適応SDIRK2／ステップ倍分割"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=ja"
                }
              },
              {
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "id": "rk45",
                "name": {
                  "en": "Dormand–Prince RK45",
                  "ja": "Dormand–Prince RK45"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk45/?lang=ja"
                }
              },
              {
                "id": "strang-splitting",
                "name": {
                  "en": "Strang splitting",
                  "ja": "Strang分割"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja"
                }
              },
              {
                "id": "lie-trotter",
                "name": {
                  "en": "Lie–Trotter splitting",
                  "ja": "Lie–Trotter分割"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=ja"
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
              }
            ],
            "references": [
              {
                "id": "problem-robertson-stiff-kinetics",
                "name": {
                  "en": "Robertson kinetics: ODE and conservation DAE — references and comparison conditions",
                  "ja": "Robertson反応系：ODEと保存則DAE：参照・比較条件"
                },
                "note": {
                  "en": "Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory.",
                  "ja": "22共通時刻の実誤差、全受理時刻の質量/最小値、真の段階残差、実RHS/Jacobian/因子/solve数を別判定します。 元39目標をすべて実測し、精度・細分化4目標の未達を変更せず研究結果として記録します。他35条件と独立参照・保存配列からの判定再計算は必須です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "robertson-stiff-kinetics",
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "note": {
                  "en": "Finite-grid numerical reference A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound.",
                  "ja": "有限格子の数値参照 無次元3成分、初期値(1,0,0)、T=.4。固定512/1024/2048刻みと2許容誤差の適応法で計8run。 保存/正値性は固定入力の観測で、一般的な保証ではありません。T=.4の短時間・標本時刻での精度であり、長時間化学精度や全時刻誤差上限は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-stiff-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-stiff-kinetics-ja"
                }
              },
              {
                "context_problem_id": "robertson-stiff-kinetics",
                "id": "robertson-conservation-dae",
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "Finite-grid numerical reference Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule.",
                  "ja": "有限格子の数値参照 モデル時間0から4。中間種と残差の尺度は1e-4。公式印字値の丸め幅と数値誤差を区別します。 公式SUNDIALS v7.1.1の2印字行のみ。IDAの新規実行0、長時間の化学精度や一般DAE性能は扱いません。 この固定時間格子の漸近収束や元精度目標の全合格は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-conservation-dae-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-conservation-dae-ja"
                }
              },
              {
                "id": "problem-van-der-pol-stiff-transition",
                "name": {
                  "en": "Van der Pol: an early stiffness transition — references and comparison conditions",
                  "ja": "van der Polの短時間剛性遷移：参照・比較条件"
                },
                "note": {
                  "en": "Compare 21 sampled times with qualified Radau and BDF references. Preserve every original decision, including false values. Require the other 208 conditions separately from three checks of faithful disclosure, actual local controls and retained original failure evidence.",
                  "ja": "資格済みRadau/BDFと21時刻で比較。元の全判定を偽値も含め保存し、他208条件と、結果の忠実な表示・実局所制御・元失敗保存の3検証を別に要求します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/van-der-pol-stiff-transition/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/van-der-pol-stiff-transition/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "van-der-pol-stiff-transition",
                "id": "van-der-pol-stiff-transition",
                "name": {
                  "en": "Van der Pol: an early stiffness transition",
                  "ja": "van der Polの短時間剛性遷移"
                },
                "note": {
                  "en": "Finite-grid numerical reference The system is xprime = v and vprime = mu(1 - x squared)v - x, initially (2, 0), over T = 2. Two fixed methods, three step counts and two mu values plus four adaptive runs give 16 runs. This post-measurement reporting revision is not a numerical repair. The first error, 4.535633779e-5, exceeded the original 2e-5 goal. Local tolerances do not guarantee global accuracy, and reporting PASS does not mean all original goals were met. Full large-mu cycles are outside scope.",
                  "ja": "有限格子の数値参照 x′=v,v′=μ(1−x²)v−x、初期値(2,0)、T=2。2方式×3刻み×2μと適応4runで計16run。 測定後の報告範囲変更で、数値的な修復ではありません。初回誤差4.535633779e-5は元目標2e-5を超えます。局所rtolは大域誤差を保証せず、報告検証の合格は全元目標の達成ではありません。大μ全周期は対象外です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-van-der-pol-stiff-transition-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-van-der-pol-stiff-transition-ja"
                }
              },
              {
                "id": "problem-rk45-dense-events",
                "name": {
                  "en": "RK45: embedded errors, dense output and events — references and comparison conditions",
                  "ja": "RK45の埋込み推定・補間・イベント：参照・比較条件"
                },
                "note": {
                  "en": "Analytic states and the simple crossings at pi/6 and pi/2 provide independent truth. Check endpoints, 97 off-mesh samples, event times and residuals, and the actual identity nfev = 1 + 6 times the attempted-step count.",
                  "ja": "解析状態とπ/6,π/2の単純交差を参照に、端点/97オフメッシュ点/イベント時刻・残差と実nfev=1+6試行数を判定。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rk45-dense-events/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rk45-dense-events/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "rk45-dense-events",
                "id": "rk45-dense-events",
                "name": {
                  "en": "RK45: embedded errors, dense output and events",
                  "ja": "RK45の埋込み推定・補間・イベント"
                },
                "note": {
                  "en": "Analytic reference Use gamma = 0.2, omega = 3, initial state (1, 0), and T = 2. Three paired relative and absolute tolerances with two maximum steps, plus two terminal runs, give eight runs. There is no general guarantee for tangential roots, multiple crossings within a step or systems with resets. Initial-zero and ownership controls are limited component tests; local tolerances and global accuracy remain distinct.",
                  "ja": "解析解 γ=.2,ω=3、初期値(1,0)、T=2。3対のrtol/atol×2最大刻みと終端交差2runで計8run。 接触根・1刻み内の多重交差・reset付き系の一般性は保証しません。初期零/所有権/resetは限定成分対照で、局所許容誤差と大域精度を同一視しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-rk45-dense-events-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-rk45-dense-events-ja"
                }
              },
              {
                "id": "problem-strang-boundary-order-reduction",
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction — references and comparison conditions",
                  "ja": "Dirichlet境界でのStrang次数低下と補正：参照・比較条件"
                },
                "note": {
                  "en": "First qualify an independent sparse affine exponential action against separately written sine sums. Then separate temporal error against the same finite-difference system, spatial error against the analytic continuum field, and observed order in the fixed regime.",
                  "ja": "独立疎affine指数作用と別記述の正弦和を先に資格。同FD時間誤差・解析連続解との差・固定格子/刻み領域の観測次数を判定。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strang-boundary-order-reduction/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strang-boundary-order-reduction/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "strang-boundary-order-reduction",
                "id": "strang-boundary-order-reduction",
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction",
                  "ja": "Dirichlet境界でのStrang次数低下と補正"
                },
                "note": {
                  "en": "Semi-analytic reference Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs. This is an authored linear specialization, not a reproduction of the original nonlinear tables. It makes no general claim for nonautonomous boundaries or universal order loss. The final reaction-trace mismatch of Lie splitting is disclosed separately.",
                  "ja": "半解析解 u_t=u_xx+u、[0,1]、両端u=1、解析定常解+.1正弦摂動、T=.1。内部31/63/127点・8/16/32/64刻みとLie対照4run、計28run。 原著の線形特殊例で非線形数値表の再現ではありません。非自律/一般境界や普遍的な次数低下は主張せず、Lie終端の反応trace不整合も別表示します。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-strang-boundary-order-reduction-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-strang-boundary-order-reduction-ja"
                }
              },
              {
                "id": "robertson-stiff-kinetics",
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "note": {
                  "en": "Finite-grid numerical reference A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs.",
                  "ja": "有限格子の数値参照 無次元3成分、初期値(1,0,0)、T=.4。固定512/1024/2048刻みと2許容誤差の適応法で計8run。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-stiff-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-stiff-kinetics-ja"
                }
              },
              {
                "id": "van-der-pol-stiff-transition",
                "name": {
                  "en": "Van der Pol: an early stiffness transition",
                  "ja": "van der Polの短時間剛性遷移"
                },
                "note": {
                  "en": "Finite-grid numerical reference The system is xprime = v and vprime = mu(1 - x squared)v - x, initially (2, 0), over T = 2. Two fixed methods, three step counts and two mu values plus four adaptive runs give 16 runs.",
                  "ja": "有限格子の数値参照 x′=v,v′=μ(1−x²)v−x、初期値(2,0)、T=2。2方式×3刻み×2μと適応4runで計16run。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-van-der-pol-stiff-transition-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-van-der-pol-stiff-transition-ja"
                }
              },
              {
                "id": "rk45-dense-events",
                "name": {
                  "en": "RK45: embedded errors, dense output and events",
                  "ja": "RK45の埋込み推定・補間・イベント"
                },
                "note": {
                  "en": "Analytic reference Use gamma = 0.2, omega = 3, initial state (1, 0), and T = 2. Three paired relative and absolute tolerances with two maximum steps, plus two terminal runs, give eight runs.",
                  "ja": "解析解 γ=.2,ω=3、初期値(1,0)、T=2。3対のrtol/atol×2最大刻みと終端交差2runで計8run。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-rk45-dense-events-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-rk45-dense-events-ja"
                }
              },
              {
                "id": "strang-boundary-order-reduction",
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction",
                  "ja": "Dirichlet境界でのStrang次数低下と補正"
                },
                "note": {
                  "en": "Semi-analytic reference Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs.",
                  "ja": "半解析解 u_t=u_xx+u、[0,1]、両端u=1、解析定常解+.1正弦摂動、T=.1。内部31/63/127点・8/16/32/64刻みとLie対照4run、計28run。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-strang-boundary-order-reduction-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-strang-boundary-order-reduction-ja"
                }
              },
              {
                "id": "validation-robertson-stiff-kinetics",
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error — references and checks",
                  "ja": "Robertson反応系の初期剛性と実誤差：参照・検証"
                },
                "note": {
                  "en": "Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately.",
                  "ja": "22共通時刻の実誤差、全受理時刻の質量/最小値、真の段階残差、実RHS/Jacobian/因子/solve数を別判定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=en#robertson-stiff-kinetics-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=ja#robertson-stiff-kinetics-ja-validation"
                }
              },
              {
                "context_execution_id": "robertson-stiff-kinetics",
                "id": "robertson-stiff-kinetics",
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "note": {
                  "en": "Finite-grid numerical reference A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound.",
                  "ja": "有限格子の数値参照 無次元3成分、初期値(1,0,0)、T=.4。固定512/1024/2048刻みと2許容誤差の適応法で計8run。 保存/正値性は固定入力の観測で、一般的な保証ではありません。T=.4の短時間・標本時刻での精度であり、長時間化学精度や全時刻誤差上限は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-stiff-kinetics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-stiff-kinetics-ja"
                }
              },
              {
                "context_execution_id": "robertson-stiff-kinetics",
                "id": "robertson-conservation-dae",
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "Finite-grid numerical reference Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule.",
                  "ja": "有限格子の数値参照 モデル時間0から4。中間種と残差の尺度は1e-4。公式印字値の丸め幅と数値誤差を区別します。 公式SUNDIALS v7.1.1の2印字行のみ。IDAの新規実行0、長時間の化学精度や一般DAE性能は扱いません。 この固定時間格子の漸近収束や元精度目標の全合格は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-robertson-conservation-dae-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-robertson-conservation-dae-ja"
                }
              },
              {
                "id": "validation-van-der-pol-stiff-transition",
                "name": {
                  "en": "Van der Pol: an early stiffness transition — references and checks",
                  "ja": "van der Polの短時間剛性遷移：参照・検証"
                },
                "note": {
                  "en": "Compare 21 sampled times with qualified Radau and BDF references. Preserve every original decision, including false values. Require the other 208 conditions separately from three checks of faithful disclosure, actual local controls and retained original failure evidence.",
                  "ja": "資格済みRadau/BDFと21時刻で比較。元の全判定を偽値も含め保存し、他208条件と、結果の忠実な表示・実局所制御・元失敗保存の3検証を別に要求します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=en#van-der-pol-stiff-transition-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/van-der-pol-stiff-transition/?lang=ja#van-der-pol-stiff-transition-ja-validation"
                }
              },
              {
                "context_execution_id": "van-der-pol-stiff-transition",
                "id": "van-der-pol-stiff-transition",
                "name": {
                  "en": "Van der Pol: an early stiffness transition",
                  "ja": "van der Polの短時間剛性遷移"
                },
                "note": {
                  "en": "Finite-grid numerical reference The system is xprime = v and vprime = mu(1 - x squared)v - x, initially (2, 0), over T = 2. Two fixed methods, three step counts and two mu values plus four adaptive runs give 16 runs. This post-measurement reporting revision is not a numerical repair. The first error, 4.535633779e-5, exceeded the original 2e-5 goal. Local tolerances do not guarantee global accuracy, and reporting PASS does not mean all original goals were met. Full large-mu cycles are outside scope.",
                  "ja": "有限格子の数値参照 x′=v,v′=μ(1−x²)v−x、初期値(2,0)、T=2。2方式×3刻み×2μと適応4runで計16run。 測定後の報告範囲変更で、数値的な修復ではありません。初回誤差4.535633779e-5は元目標2e-5を超えます。局所rtolは大域誤差を保証せず、報告検証の合格は全元目標の達成ではありません。大μ全周期は対象外です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-van-der-pol-stiff-transition-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-van-der-pol-stiff-transition-ja"
                }
              },
              {
                "id": "validation-rk45-dense-events",
                "name": {
                  "en": "RK45: embedded errors, dense output and events — references and checks",
                  "ja": "RK45の埋込み推定・補間・イベント：参照・検証"
                },
                "note": {
                  "en": "Analytic states and the simple crossings at pi/6 and pi/2 provide independent truth. Check endpoints, 97 off-mesh samples, event times and residuals, and the actual identity nfev = 1 + 6 times the attempted-step count.",
                  "ja": "解析状態とπ/6,π/2の単純交差を参照に、端点/97オフメッシュ点/イベント時刻・残差と実nfev=1+6試行数を判定。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=en#rk45-dense-events-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rk45-dense-events/?lang=ja#rk45-dense-events-ja-validation"
                }
              },
              {
                "context_execution_id": "rk45-dense-events",
                "id": "rk45-dense-events",
                "name": {
                  "en": "RK45: embedded errors, dense output and events",
                  "ja": "RK45の埋込み推定・補間・イベント"
                },
                "note": {
                  "en": "Analytic reference Use gamma = 0.2, omega = 3, initial state (1, 0), and T = 2. Three paired relative and absolute tolerances with two maximum steps, plus two terminal runs, give eight runs. There is no general guarantee for tangential roots, multiple crossings within a step or systems with resets. Initial-zero and ownership controls are limited component tests; local tolerances and global accuracy remain distinct.",
                  "ja": "解析解 γ=.2,ω=3、初期値(1,0)、T=2。3対のrtol/atol×2最大刻みと終端交差2runで計8run。 接触根・1刻み内の多重交差・reset付き系の一般性は保証しません。初期零/所有権/resetは限定成分対照で、局所許容誤差と大域精度を同一視しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-rk45-dense-events-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-rk45-dense-events-ja"
                }
              },
              {
                "id": "validation-strang-boundary-order-reduction",
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction — references and checks",
                  "ja": "Dirichlet境界でのStrang次数低下と補正：参照・検証"
                },
                "note": {
                  "en": "First qualify an independent sparse affine exponential action against separately written sine sums. Then separate temporal error against the same finite-difference system, spatial error against the analytic continuum field, and observed order in the fixed regime.",
                  "ja": "独立疎affine指数作用と別記述の正弦和を先に資格。同FD時間誤差・解析連続解との差・固定格子/刻み領域の観測次数を判定。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=en#strang-boundary-order-reduction-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=ja#strang-boundary-order-reduction-ja-validation"
                }
              },
              {
                "context_execution_id": "strang-boundary-order-reduction",
                "id": "strang-boundary-order-reduction",
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction",
                  "ja": "Dirichlet境界でのStrang次数低下と補正"
                },
                "note": {
                  "en": "Semi-analytic reference Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs. This is an authored linear specialization, not a reproduction of the original nonlinear tables. It makes no general claim for nonautonomous boundaries or universal order loss. The final reaction-trace mismatch of Lie splitting is disclosed separately.",
                  "ja": "半解析解 u_t=u_xx+u、[0,1]、両端u=1、解析定常解+.1正弦摂動、T=.1。内部31/63/127点・8/16/32/64刻みとLie対照4run、計28run。 原著の線形特殊例で非線形数値表の再現ではありません。非自律/一般境界や普遍的な次数低下は主張せず、Lie終端の反応trace不整合も別表示します。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-strang-boundary-order-reduction-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-strang-boundary-order-reduction-ja"
                }
              }
            ]
          },
          "id": "validation-ode-adaptivity",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Small fixed inputs validate Robertson and van der Pol, RK45 interpolation/events, and splitting with inhomogeneous boundaries. Independent references distinguish local estimates from actual errors and temporal from spatial errors.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 Robertsonとvan der Pol、RK45の補間・イベント、非同次境界の分割法を小さな固定入力で検証します。独立参照、局所推定と実誤差、時間誤差と空間誤差を区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-ode-adaptivity/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-ode-adaptivity/"
        },
        "title": {
          "en": "Stiff ODEs, RK45 and boundary splitting",
          "ja": "硬いODE・RK45・境界分割"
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
        "pointer": "/chapters/validation-ode-adaptivity",
        "record_sha256": "8eb88167b6074c21efa2d53aa0b646266fe1538e5fa43a9f4c82e523a08a4abc",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-ode-adaptivity/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-ode-adaptivity/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Stiff ODEs, RK45 and boundary splitting\". Linked methods: BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Differential-algebraic equations / DAE; Backward Euler; BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Dormand–Prince RK45; Strang splitting; Lie–Trotter splitting; Centered spatial difference; BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Dormand–Prince RK45; Strang splitting; Lie–Trotter splitting; Centered spatial difference. Scope of linked resources: BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping. Linked equations: Robertson chemical kinetics; Semi-explicit index-one DAE; Van der Pol oscillator; Finite-dimensional linear evolution systems; Linear reaction-diffusion with inhomogeneous boundaries; Heat / diffusion equation; This execution’s formulation and conditions; Robertson chemical kinetics; This execution’s formulation and conditions; Van der Pol oscillator; This execution’s formulation and conditions; Finite-dimensional linear evolution systems; This execution’s formulation and conditions; Linear reaction-diffusion with inhomogeneous boundaries; Heat / diffusion equation. Scope of linked resources: Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Linked references: Robertson kinetics: ODE and conservation DAE — references and comparison conditions; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition — references and comparison conditions; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events — references and comparison conditions; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction — references and comparison conditions; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error — references and checks; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition — references and checks; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events — references and checks; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction — references and checks; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Linked code: Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references. Linked figures: Robertson kinetics: ODE and conservation DAE; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Stiff ODEs, RK45 and boundary splitting",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-ode-adaptivity"
    },
    "coverage": "Resource metadata for chapter validation-ode-adaptivity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_ode_adaptivity.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-ode-adaptivity-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Stiff ODEs, RK45 and boundary splitting\". Linked methods: BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Differential-algebraic equations / DAE; Backward Euler; BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Dormand–Prince RK45; Strang splitting; Lie–Trotter splitting; Centered spatial difference; BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Dormand–Prince RK45; Strang splitting; Lie–Trotter splitting; Centered spatial difference. Scope of linked resources: BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping. Linked equations: Robertson chemical kinetics; Semi-explicit index-one DAE; Van der Pol oscillator; Finite-dimensional linear evolution systems; Linear reaction-diffusion with inhomogeneous boundaries; Heat / diffusion equation; This execution’s formulation and conditions; Robertson chemical kinetics; This execution’s formulation and conditions; Van der Pol oscillator; This execution’s formulation and conditions; Finite-dimensional linear evolution systems; This execution’s formulation and conditions; Linear reaction-diffusion with inhomogeneous boundaries; Heat / diffusion equation. Scope of linked resources: Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Linked references: Robertson kinetics: ODE and conservation DAE — references and comparison conditions; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition — references and comparison conditions; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events — references and comparison conditions; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction — references and comparison conditions; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error — references and checks; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition — references and checks; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events — references and checks; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction — references and checks; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Linked code: Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references. Linked figures: Robertson kinetics: ODE and conservation DAE; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-ode-adaptivity",
          "硬いODE・RK45・境界分割",
          "Stiff ODEs, RK45 and boundary splitting",
          "nma-chapter-validation-ode-adaptivity"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Stiff ODEs, RK45 and boundary splitting",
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
  "id": "nma-chapter-validation-ode-adaptivity",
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
    "validation-ode-adaptivity",
    "硬いODE・RK45・境界分割",
    "Stiff ODEs, RK45 and boundary splitting",
    "nma-chapter-validation-ode-adaptivity"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Stiff ODEs, RK45 and boundary splitting",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-ode-adaptivity",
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

# Stiff ODEs, RK45 and boundary splitting

NaN metadata entry for the chapter "Stiff ODEs, RK45 and boundary splitting". Linked methods: BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Differential-algebraic equations / DAE; Backward Euler; BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Dormand–Prince RK45; Strang splitting; Lie–Trotter splitting; Centered spatial difference; BDF2; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Dormand–Prince RK45; Strang splitting; Lie–Trotter splitting; Centered spatial difference. Scope of linked resources: BDF2 starts with backward Euler on the same grid. SDIRK2 stages use a weighted maximum residual and reuse Jacobian factors only within one stage. Adaptive steps use an RMS step-doubling estimate and accept the two-half-step result. Use fixed BE/Newton with analytic Jacobians and no mass projection or concentration clipping. Linked equations: Robertson chemical kinetics; Semi-explicit index-one DAE; Van der Pol oscillator; Finite-dimensional linear evolution systems; Linear reaction-diffusion with inhomogeneous boundaries; Heat / diffusion equation; This execution’s formulation and conditions; Robertson chemical kinetics; This execution’s formulation and conditions; Van der Pol oscillator; This execution’s formulation and conditions; Finite-dimensional linear evolution systems; This execution’s formulation and conditions; Linear reaction-diffusion with inhomogeneous boundaries; Heat / diffusion equation. Scope of linked resources: Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation. A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Linked references: Robertson kinetics: ODE and conservation DAE — references and comparison conditions; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition — references and comparison conditions; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events — references and comparison conditions; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction — references and comparison conditions; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error — references and checks; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition — references and checks; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events — references and checks; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction — references and checks; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Linked code: Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references. Linked figures: Robertson kinetics: ODE and conservation DAE; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction; Robertson kinetics: initial stiffness and actual error; Van der Pol: an early stiffness transition; RK45: embedded errors, dense output and events; Strang splitting: Dirichlet boundary order reduction and correction. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-ode-adaptivity
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-ode-adaptivity
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

硬いODE・RK45・境界分割



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
