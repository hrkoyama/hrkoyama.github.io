---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Classical four-stage Runge–Kutta advances smooth nonstiff ODEs with fourth-order accuracy. Released examples compare order conditions, stability functions and nonlinear/time-dependent problems while distinguishing accuracy from SSP and symplectic properties. Additional fixed examples: Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA, Lotka–Volterra invariant and positivity, SEIR conservation and initial linearization. Explicit RK4 is neither A-stable nor L-stable and may require small steps for stiff decay. It has no positive general nonlinear SSP coefficient; fourth-order accuracy implies neither positivity, TVD, energy conservation nor symplecticity. The released rk_step is a fixed-step component without an embedded error estimator or adaptive controller. The preceding limitations describe earlier editions. This additional release: No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
      "ja": "滑らかな非硬い常微分方程式を4回の右辺評価で4次精度に進める古典Runge–Kutta法。公開例では次数条件、安定関数、非線形・時刻依存問題を比較し、SSP性やシンプレクティック性とは区別する。 追加固定例：振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。 固定した教育用実行例：酵素反応の保存と準定常近似、Lotka–Volterra不変量と正値性、SEIR保存則と初期線形化。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "rk4",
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
      "en": "Classical RK4",
      "ja": "古典的RK4"
    },
    "original_metadata_description": {
      "en": "Classical four-stage Runge–Kutta advances smooth nonstiff ODEs with fourth-order accuracy. Released examples compare order conditions, stability functions and nonlinear/time-dependent problems while distinguishing accuracy from SSP and symplectic properties. Additional fixed examples: Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA, Lotka–Volterra invariant and positivity, SEIR conservation and initial linearization.",
      "ja": "滑らかな非硬い常微分方程式を4回の右辺評価で4次精度に進める古典Runge–Kutta法。公開例では次数条件、安定関数、非線形・時刻依存問題を比較し、SSP性やシンプレクティック性とは区別する。 追加固定例：振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。 固定した教育用実行例：酵素反応の保存と準定常近似、Lotka–Volterra不変量と正値性、SEIR保存則と初期線形化。"
    },
    "records": [
      {
        "aliases": [
          "RK4法",
          "古典的Runge-Kutta法",
          "classical Runge-Kutta",
          "classical fourth-order Runge-Kutta",
          "4次ルンゲクッタ法"
        ],
        "assumptions": [
          "The target is the initial-value problem y'=f(t,y), with sufficient smoothness of f and y for fourth-order convergence.",
          "The adopted classical tableau has c=(0,1/2,1/2,1), a21=1/2, a32=1/2, a43=1 and b=(1,2,2,1)/6.",
          "The caller selects the step. A semidiscrete PDE also imposes spatial spectral/CFL restrictions; linear modes require |R(hλ)|≤1."
        ],
        "assumptions_ja": [
          "対象は初期値問題y'=f(t,y)で、4次収束を期待する区間では右辺と解に十分な滑らかさがある。",
          "採用係数はc=(0,1/2,1/2,1)、a21=1/2、a32=1/2、a43=1、b=(1,2,2,1)/6の古典4段4次。",
          "時間刻みは呼び出し側が選び、空間離散したPDEではそのスペクトル・CFL制約にも従う。線形モードでは|R(hλ)|≤1を確認する。"
        ],
        "boundary_conditions": "Spatial boundary conditions do not apply to the ODE step itself. For a PDE, each stage's RHS evaluation must supply the appropriate boundary values or ghost states.",
        "boundary_conditions_ja": "時間ステップ単体に空間境界条件は該当しない。PDEを進める場合、境界値やゴースト状態は各段階の右辺評価が正しく供給する必要がある。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "time_integration",
          "runge_kutta",
          "hamiltonian"
        ],
        "depth_additional_releases": [
          {
            "case_ids": [
              "weno-critical-epsilon"
            ],
            "edition": "2026-11-23",
            "group": "weno-critical"
          },
          {
            "case_ids": [
              "cgrid-rotating-wave"
            ],
            "edition": "2026-11-23",
            "group": "moving-waves"
          },
          {
            "case_ids": [
              "high-index-pendulum"
            ],
            "edition": "2026-11-24",
            "group": "dae-controls"
          },
          {
            "case_ids": [
              "enzyme-qssa",
              "lotka-volterra",
              "seir-linearization"
            ],
            "edition": "2026-11-25",
            "group": "small-models"
          },
          {
            "case_ids": [
              "hodgkin-huxley-controls"
            ],
            "edition": "2026-11-25",
            "group": "biology-ode-controls"
          },
          {
            "case_ids": [
              "sphere-zonal-balance"
            ],
            "edition": "2026-12-18",
            "group": "continuum-particle-controls"
          }
        ],
        "depth_previous_status": "educational-example",
        "depth_release": {
          "case_ids": [
            "reaction-diffusion-fourier",
            "turing-schnakenberg",
            "fitzhugh-nagumo"
          ],
          "edition": "2026-11-22",
          "group": "models"
        },
        "depth_scope": {
          "en": "Reaction-diffusion: separate second-order space and fourth-order time: Validate a small linear diffusion-reaction operator against continuous and semidiscrete Fourier solutions. Turing instability: linear growth and small-amplitude patterns: Use a matrix exponential to validate stable homogeneous kinetics and diffusion-driven growth of a selected Schnakenberg mode. FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference: Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853. Compare critical-point reconstruction from cell means using WENO-JS/Z power-two weights and actual periodic scalar transport. Separate epsilon choices, analytic cell means versus point values, and spatial error versus time-step effects. Additional actual2D C-grid linear rotating-SWE fields use RK4. A matrix exponential of the same semidiscrete operator is reference-only; separate continuous spatial and fixed-N temporal errors.",
          "ja": "反応拡散：空間2次と時間4次を分けて測る: 線形の拡散・反応演算子を、連続と半離散のFourier厳密解を用いて小規模に検証します。 Turing不安定性：線形成長率と小振幅パターン: Schnakenberg型反応拡散で、一様平衡の安定性と拡散による選択モードの成長を行列指数で検証します。 FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照: 2変数の膜興奮縮約ODEを電流パルスで励起し、DOP853との全出力時刻の誤差・時間収束・回復を確認します。 セル平均からのWENO-JS／Z二乗重みの臨界点再構成と、実際の周期スカラー輸送を比較します。εの違い、解析セル平均と点値、空間誤差と時間刻みの影響を分けます。 追加は実際の2D C-grid線形回転浅水場をRK4で時間発展。同じ離散作用素の行列指数を参照にし、連続波の空間誤差と固定N時間細分化を区別します。"
        },
        "group": {
          "en": "Time integration",
          "id": "time",
          "ja": "時間積分"
        },
        "id": "rk4",
        "limitations": {
          "en": "Explicit RK4 is neither A-stable nor L-stable and may require small steps for stiff decay. It has no positive general nonlinear SSP coefficient; fourth-order accuracy implies neither positivity, TVD, energy conservation nor symplecticity. The released rk_step is a fixed-step component without an embedded error estimator or adaptive controller. The preceding limitations describe earlier editions. This additional release: No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
          "ja": "陽解法でA安定・L安定ではなく、硬い減衰では小さい刻みを要する。一般の非線形問題に正のSSP係数を持たず、正値性・TVD性・エネルギー保存・シンプレクティック性を4次精度から導くことはできない。このrk_stepは固定刻みの部品で、埋込み誤差推定や自動刻み調整を持たない。 上記の制限は既存配布版の範囲です。今回の追加配布版：投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
        },
        "metadata_review": {
          "level": "method-specific source-and-code inspection; no numerical rerun; reference access recorded individually",
          "on": "2026-11-22",
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Very stiff decay or general DAEs must be handled.",
              "SSP/positivity guarantees or long-time Hamiltonian structure preservation are essential."
            ],
            "ja": [
              "非常に硬い減衰やDAEを汎用に解く。",
              "SSP性・正値性や長時間のHamilton構造保存が必須。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected the released tableau and nonautonomous stage times.",
                "ja": "公開tableauと非自律段階時刻を確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "rk_step is a time integrator that receives an RHS function.",
                "ja": "rk_stepは右辺関数を受け取る時間積分部品。"
              },
              "state": "not-applicable"
            },
            "limitations": {
              "reason": {
                "en": "Separates linear stability from nonlinear SSP and geometric properties.",
                "ja": "線形安定性と非線形SSP性・幾何学的性質を区別。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified componentwise from stage updates of the form y+h f.",
                "ja": "y+h fという段階式から成分ごとに定義。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Initial-value problems for smooth ODEs or semidiscrete systems.",
            "ja": "滑らかな常微分方程式・空間離散後の系の初期値問題。"
          },
          "use_when": {
            "en": [
              "A smooth nonstiff problem needs a clear accuracy/step-size baseline.",
              "Four RHS evaluations per step are affordable, with fixed-step or external step control."
            ],
            "ja": [
              "非硬い滑らかな問題で、誤差と刻み幅の関係を明快に調べたい。",
              "4回の右辺評価を許容でき、固定刻みや別の刻み制御を管理できる。"
            ]
          },
          "variant": {
            "en": "Classical four-stage fourth-order TABLEAUS['rk4'] and rk_step in runge_kutta.py; the Hamiltonian comparison also uses classical RK4 coefficients.",
            "ja": "runge_kutta.TABLEAUS['rk4']の古典4段4次とrk_step。Hamiltonian比較にも同じ古典係数のRK4がある。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "TABLEAUS['rk4']; rk_step; stability_polynomial; stability_function",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/runge_kutta.py"
              },
              {
                "kind": "implementation",
                "label": "classical RK4 comparison; canonical_step",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/hamiltonian.py"
              },
              {
                "kind": "test",
                "label": "test_rk_order_conditions_and_manufactured_nonlinear_time_dependence; test_linear_stability_matches_actual_stages_and_refinement; test_rk2_same_linear_factor_different_nonlinear_stages_and_ssp",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_runge_kutta.py"
              },
              {
                "kind": "test",
                "label": "test_map_jacobians_against_independent_differences_and_symplectic_form",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_hamiltonian.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "Historical Kutta full text and priority claims.",
                "New numerical runs or validation for arbitrary RHS functions, time discontinuities or stiff PDEs."
              ],
              "ja": [
                "Kuttaの歴史的原報の本文・優先権の調査。",
                "新しい数値実行、任意の右辺・不連続時刻・硬いPDEへの検証。"
              ]
            },
            "summary": {
              "en": "Read the RK4 tableau, rk_step and stability functions in runge_kutta.py. Inspected tests for fourth-order conditions, a manufactured nonautonomous nonlinear solution, stability functions, failure of general SSP conditions, and the Hamiltonian comparison. No rerun was performed.",
              "ja": "runge_kutta.pyのrk4係数・rk_step・安定関数を読んだ。test_runge_kutta.pyの4次条件、非自律非線形製造解、安定関数とSSP非成立の検査、およびHamiltonian比較の既存テストを確認。今回の再実行なし。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Classical RK4",
          "ja": "古典的RK4"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/time-step-updates/#rk4",
          "ja": "/numerical-methods-atlas/ja/read/time-step-updates/#rk4"
        },
        "references": [
          {
            "bibliography_id": "butcher1963-a03cee",
            "kind": "primary-research",
            "label": "Butcher (1963). Coefficients for the study of Runge-Kutta integration processes.",
            "role": "formulation",
            "scope": "Primary formulation of Runge–Kutta order conditions, including fourth-order conditions; not attributed as the historical invention of classical RK4.",
            "supports": {
              "en": "Primary order-condition formulation, with the fourth-order discussion inspected. This is not presented as the historical invention paper for classical RK4.",
              "ja": "Runge–Kutta法の次数条件を定式化した一次文献。4次条件を扱う本文を確認したが、古典RK4の発明論文という意味では引用しない。"
            },
            "url": "https://doi.org/10.1017/S1446788700027932",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "full-text",
              "locator": "Runge–Kutta definitions and p. 196 fourth-order conditions; relevant portions read, not every proof.",
              "url": "https://www.cambridge.org/core/services/aop-cambridge-core/content/view/457E8B0413C29B9D7BBCD7D2A45A23D5/S1446788700027932a.pdf/div-class-title-coefficients-for-the-study-of-runge-kutta-integration-processes-div.pdf"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Classical four-stage Runge–Kutta advances smooth nonstiff ODEs with fourth-order accuracy. Released examples compare order conditions, stability functions and nonlinear/time-dependent problems while distinguishing accuracy from SSP and symplectic properties. Additional fixed examples: Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA, Lotka–Volterra invariant and positivity, SEIR conservation and initial linearization.",
          "ja": "滑らかな非硬い常微分方程式を4回の右辺評価で4次精度に進める古典Runge–Kutta法。公開例では次数条件、安定関数、非線形・時刻依存問題を比較し、SSP性やシンプレクティック性とは区別する。 追加固定例：振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。 固定した教育用実行例：酵素反応の保存と準定常近似、Lotka–Volterra不変量と正値性、SEIR保存則と初期線形化。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
                "ja": "投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "high-index-pendulum"
              ],
              "edition": "2026-11-24",
              "group": "dae-controls"
            },
            "scope": {
              "en": "Additional fixed examples: Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope.",
              "ja": "追加固定例：振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction.",
                "ja": "2つの小εと固定反応定数だけの教育例です。εは尺度比であり、その値だけを厳密なQSSA誤差上界とはしません。θ≥0.02を初期層終了の証明とは呼ばず、生体内の反応・観測値へ外挿しません。"
              },
              {
                "en": "This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity.",
                "ja": "1初期値・有限時間の固定比較です。連続系の閉軌道を引き込み極限周期とは呼びません。RK4の厳密な不変量保存、任意刻みでの正値性、長時間の構造保存は保証しません。"
              },
              {
                "en": "These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed.",
                "ja": "2つの小初期感染量による固定係数の整合性比較です。早期線形化をt=20全体の厳密解と見なさず、単一の優勢モードで両モードを置き換えません。実流行の予測・統計的被覆・任意人口への一般保証は行いません。"
              }
            ],
            "release": {
              "case_ids": [
                "enzyme-qssa",
                "lotka-volterra",
                "seir-linearization"
              ],
              "edition": "2026-11-25",
              "group": "small-models"
            },
            "scope": {
              "en": "Fixed educational executions: Enzyme conservation and QSSA, Lotka–Volterra invariant and positivity, SEIR conservation and initial linearization.",
              "ja": "固定した教育用実行例：酵素反応の保存と準定常近似、Lotka–Volterra不変量と正値性、SEIR保存則と初期線形化。"
            }
          },
          {
            "limits": [
              {
                "en": "This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed.",
                "ja": "1細胞膜の教育例です。元論文の電位規約、TABLE/cnexp実装、ケーブル伝播や生体実測の再現とは呼びません。区間内に括れない発火は捏造せず、静止根の一意性・区間Hurwitz安定性は主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "hodgkin-huxley-controls"
              ],
              "edition": "2026-11-25",
              "group": "biology-ode-controls"
            },
            "scope": {
              "en": "Compare analytic clamp gates and a four-state system with segment-owned current.",
              "ja": "固定電位の解析ゲート解と、区分電流下の4状態系を照合します。"
            }
          },
          {
            "limits": [
              {
                "en": "Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                "ja": "a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "sphere-zonal-balance"
              ],
              "edition": "2026-12-18",
              "group": "continuum-particle-controls"
            },
            "scope": {
              "en": "Only the named fixed examples in this five-case protocol.",
              "ja": "固定された5ケース群のうち当該手法に対応する限定例です。"
            }
          }
        ],
        "test_files": [
          "test_time_geometry",
          "test_runge_kutta",
          "test_hamiltonian"
        ],
        "units": "h and t have the same time unit, and f_i has units y_i/time. State-component units belong to the problem; RK4 imposes no intrinsic physical unit. hλ is dimensionless.",
        "units_ja": "時間hとtは同じ単位、f_iはy_i/時間の単位。状態成分の単位は問題が定め、RK4自体は固有の物理単位を持たない。hλは無次元。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/35",
        "record_sha256": "e9e529f892b88ab578a65b01ff8570da6f50ce6e5053a00ac8e5602b54aed9e0",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/time-step-updates/#rk4",
      "ja": "/numerical-methods-atlas/ja/read/time-step-updates/#rk4"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Classical four-stage Runge–Kutta advances smooth nonstiff ODEs with fourth-order accuracy. Released examples compare order conditions, stability functions and nonlinear/time-dependent problems while distinguishing accuracy from SSP and symplectic properties. Additional fixed examples: Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA, Lotka–Volterra invariant and positivity, SEIR conservation and initial linearization. Explicit RK4 is neither A-stable nor L-stable and may require small steps for stiff decay. It has no positive general nonlinear SSP coefficient; fourth-order accuracy implies neither positivity, TVD, energy conservation nor symplecticity. The released rk_step is a fixed-step component without an embedded error estimator or adaptive controller. The preceding limitations describe earlier editions. This additional release: No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Classical RK4",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-rk4"
    },
    "coverage": "Resource metadata for method rk4. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_rk4.md",
        "id": {
          "type": "local",
          "value": "nma-method-rk4-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Classical four-stage Runge–Kutta advances smooth nonstiff ODEs with fourth-order accuracy. Released examples compare order conditions, stability functions and nonlinear/time-dependent problems while distinguishing accuracy from SSP and symplectic properties. Additional fixed examples: Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA, Lotka–Volterra invariant and positivity, SEIR conservation and initial linearization. Explicit RK4 is neither A-stable nor L-stable and may require small steps for stiff decay. It has no positive general nonlinear SSP coefficient; fourth-order accuracy implies neither positivity, TVD, energy conservation nor symplecticity. The released rk_step is a fixed-step component without an embedded error estimator or adaptive controller. The preceding limitations describe earlier editions. This additional release: No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
        "keywords": [
          "method",
          "rk4",
          "古典的RK4",
          "Classical RK4",
          "RK4法",
          "古典的Runge-Kutta法",
          "classical Runge-Kutta",
          "classical fourth-order Runge-Kutta",
          "4次ルンゲクッタ法",
          "nma-method-rk4"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Classical RK4",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-rk4",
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
    "method",
    "rk4",
    "古典的RK4",
    "Classical RK4",
    "RK4法",
    "古典的Runge-Kutta法",
    "classical Runge-Kutta",
    "classical fourth-order Runge-Kutta",
    "4次ルンゲクッタ法",
    "nma-method-rk4"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Classical RK4",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-rk4",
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

# Classical RK4

Metadata record describing an atlas method resource. Classical four-stage Runge–Kutta advances smooth nonstiff ODEs with fourth-order accuracy. Released examples compare order conditions, stability functions and nonlinear/time-dependent problems while distinguishing accuracy from SSP and symplectic properties. Additional fixed examples: Index reduction, constraint drift and explicit stabilization for a pendulum. See each release for assumptions and checked scope. Fixed educational executions: Enzyme conservation and QSSA, Lotka–Volterra invariant and positivity, SEIR conservation and initial linearization. Explicit RK4 is neither A-stable nor L-stable and may require small steps for stiff decay. It has no positive general nonlinear SSP coefficient; fourth-order accuracy implies neither positivity, TVD, energy conservation nor symplecticity. The released rk_step is a fixed-step component without an embedded error estimator or adaptive controller. The preceding limitations describe earlier editions. This additional release: No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.

## Identity and scope

- Card ID: nma-method-rk4
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/35
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

古典的RK4

滑らかな非硬い常微分方程式を4回の右辺評価で4次精度に進める古典Runge–Kutta法。公開例では次数条件、安定関数、非線形・時刻依存問題を比較し、SSP性やシンプレクティック性とは区別する。 追加固定例：振り子の指数低減・拘束ドリフト・明示安定化。条件と検証範囲は各配布版で確認してください。 固定した教育用実行例：酵素反応の保存と準定常近似、Lotka–Volterra不変量と正値性、SEIR保存則と初期線形化。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
