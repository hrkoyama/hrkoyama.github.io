---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"MCMC, temperature control and biological models\". Linked methods: Markov-chain Monte Carlo / MCMC; Langevin thermostat; Stochastic velocity rescaling (CSVR); Stochastic differential equations; Centered spatial difference; Classical RK4; Centered spatial difference; Classical RK4; Implicit midpoint; Lie–Trotter splitting; Strang splitting; Classical RK4; Markov-chain Monte Carlo / MCMC; Langevin thermostat; Centered spatial difference; Classical RK4. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Hamiltonian systems and oscillators; Scalar Ito diffusion: GBM and OU; Heat / diffusion equation; Schnakenberg reaction–diffusion; Turing reaction–diffusion framework; FitzHugh–Nagumo excitation and recovery; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the harmonic mechanical part; the calculations add friction/noise or a CSVR heat bath. Linked references: Gaussian-target MCMC: distribution, autocorrelation and ESS — references and comparison conditions; Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time — references and comparison conditions; Turing instability: linear growth and small-amplitude patterns — references and comparison conditions; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and comparison conditions; Gaussian-target MCMC: distribution, autocorrelation and ESS — references and checks; Langevin thermostat: canonical distributions, timestep bias and correlation — references and checks; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time — references and checks; Turing instability: linear growth and small-amplitude patterns — references and checks; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and checks. Scope of linked resources: Use the known Gaussian target and moments to check sampled distributions, autocorrelation and ESS. The 18-case reference library has no exact MCMC-trajectory card. Linked code: Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; Finite-amplitude Schnakenberg transient: nonlinearity and independent reference; Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence; Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference. Scope of linked resources: Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence. Linked figures: Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference; Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-models",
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
      "en": "MCMC, temperature control and biological models",
      "ja": "MCMC・温度制御・生物モデル"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-models. See the original record for evidence and limitations."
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
        "id": "validation-models",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "gaussian-mcmc",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Gaussian-target MCMC: distribution, autocorrelation and ESS",
                  "ja": "Gaussian標的のMCMC：分布・自己相関・ESS"
                },
                "note": {
                  "en": "Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence.",
                  "ja": "32本のMetropolis連鎖を既知の標準正規分布へ照合し、平均・分散・CDF、自己相関時間、ESSと標本予算依存を記録します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gaussian-mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gaussian-mcmc/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "langevin-harmonic",
                "method_ids": [
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
                },
                "note": {
                  "en": "Compare harmonic BAOAB with canonical and discrete-Lyapunov stationary distributions, and with continuous/discrete time correlations.",
                  "ja": "調和振動子のBAOABを、正準分布と離散Lyapunov定常分布、連続・離散の時間相関へ照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "csvr-langevin-harmonic",
                "method_ids": [
                  "stochastic-velocity-rescaling",
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
                  "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
                },
                "note": {
                  "en": "Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
                  "ja": "異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "ou-weak-moments",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "note": {
                  "en": "Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE.",
                  "ja": "連続真値、離散EM期待値、同一経路差とMCSEを分離する固定入力です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=ja"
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
                "id": "reaction-diffusion-splitting",
                "method_ids": [
                  "lie-trotter",
                  "strang-splitting"
                ],
                "name": {
                  "en": "Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input",
                  "ja": "同じ非線形反応拡散でLie–TrotterとStrangを比較する"
                },
                "note": {
                  "en": "Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison.",
                  "ja": "32格子・終了時刻1のSchnakenberg反応拡散を、同じ入力・部分ソルバーでLie–TrotterとStrangにより進めます。4段階の時間刻みで1次／2次の収束、参照の感度、反応収支と未収束時の失敗を確かめる軽量な比較例です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-splitting/?lang=ja"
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
              }
            ],
            "equations": [
              {
                "context_problem_id": "langevin-harmonic",
                "id": "hamiltonian",
                "name": {
                  "en": "Hamiltonian systems and oscillators",
                  "ja": "Hamilton系・振動子"
                },
                "note": {
                  "en": "Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the harmonic mechanical part; the calculations add friction/noise or a CSVR heat bath.",
                  "ja": "正準方程式と分離可能なHamiltonianの代表形。調和・4次ポテンシャルの振動子で、エネルギー誤差とシンプレクティック性を比べます。 Hamilton系へのリンクは調和ポテンシャルの力学部分です。計算には摩擦・雑音またはCSVRの温度浴が追加されます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hamiltonian-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hamiltonian-ja"
                }
              },
              {
                "context_problem_id": "langevin-harmonic",
                "id": "scalar-ito-diffusion",
                "name": {
                  "en": "Scalar Ito diffusion: GBM and OU",
                  "ja": "スカラーItô拡散：GBMとOU"
                },
                "note": {
                  "en": "Scalar SDEs with deterministic initial states. Separate weak moment bias,strong errors on shared Brownian paths and finite-sample MCSE. OU is a related bath-component check,not the full harmonic Langevin system. The Hamiltonian link identifies the harmonic mechanical part; the calculations add friction/noise or a CSVR heat bath.",
                  "ja": "決定論的初期値のスカラーSDE。平均・二次モーメントの弱誤差、共有Brown運動での強誤差、有限標本のMCSEを分けます。OUは調和Langevin系の浴成分に関連する追加検査です。 Hamilton系へのリンクは調和ポテンシャルの力学部分です。計算には摩擦・雑音またはCSVRの温度浴が追加されます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#scalar-ito-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#scalar-ito-diffusion-ja"
                }
              },
              {
                "context_problem_id": "reaction-diffusion-fourier",
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries. Linear reaction-diffusion u_t=D u_xx+r u, with published D=0.1 and r=0.1. The heat link covers diffusion; compare using the eigenvalue r-Dk² including reaction.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。 線形反応拡散u_t=D u_xx+r u（公開入力はD=0.1、r=0.1）です。熱方程式へのリンクは拡散部分で、反応項を含む固有値r-Dk²で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              },
              {
                "context_problem_id": "turing-schnakenberg",
                "id": "bio-schnakenberg",
                "name": {
                  "en": "Schnakenberg reaction–diffusion",
                  "ja": "Schnakenberg反応拡散"
                },
                "note": {
                  "en": "A simple autocatalytic kinetic law extended in space, useful for reproducible Turing-onset tests. A mathematical chemical pattern model; matching a visual biological pattern does not calibrate it to a tissue. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. The earlier 1D case alone makes no general pattern-selection, biological-calibration or fluid-coupling claim. Not implementation of the entire model family. Fixed cases: Schnakenberg:2D boundaries and initial modes Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "自己触媒反応の空間拡張。反応平衡と分散関係から模様の発生を検証するための数理モデルです。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。この旧1次元例だけから一般の模様選択、生物実験への較正、流体連成へ広げません。 全モデル族の実装ではありません。今回の固定例：Schnakenberg：2D境界と初期モード この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-schnakenberg-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-schnakenberg-ja"
                }
              },
              {
                "context_problem_id": "turing-schnakenberg",
                "id": "bio-turing",
                "name": {
                  "en": "Turing reaction–diffusion framework",
                  "ja": "Turing反応拡散の枠組み"
                },
                "note": {
                  "en": "A framework for diffusion-driven pattern onset around a homogeneous reaction equilibrium, not a unique choice of f and g. A spot image or unequal diffusion coefficients alone do not establish a Turing mechanism. Boundary conditions determine the available modes. Scoped executed example: A 1D periodic Schnakenberg system of length 2pi, a=0.1, b=0.9 and diffusivities 0.01/1. Preserve the earlier linear-onset example and compare finite-amplitude nonlinear evolution and post-growth patterns from fixed reflection-symmetric data with independent Fourier–Galerkin/Radau references and separate spatial/temporal refinement. No general pattern selection, 2D, biological calibration or fluid-coupling claim. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "2成分反応拡散の枠組み。f・gは個別に指定する必要があり、模様の画像だけでTuring機構とは判定できません。 限定した実行例：a=0.1,b=0.9、拡散係数0.01/1、長さ2πの1次元周期Schnakenberg系。旧線形発現例を保持し、固定した反射対称の有限振幅初期値の非線形発展と成長後パターンを独立Fourier–Galerkin/Radau参照および空間・時間細分化で比較します。一般の模様選択、2次元、生物実験への較正、流体連成には広げません。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-turing-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-turing-ja"
                }
              },
              {
                "context_problem_id": "fitzhugh-nagumo",
                "id": "bio-fitzhugh-nagumo",
                "name": {
                  "en": "FitzHugh–Nagumo excitation and recovery",
                  "ja": "FitzHugh–Nagumoの興奮と回復"
                },
                "note": {
                  "en": "A normalized fast excitation/slow recovery model for pulses, refractoriness and spiral waves when extended in space. This is a common normalized variant; cubic coefficients, recovery signs and nondimensionalization differ between formulations. Scoped executed example: The executed case has D=0 and no spatial coordinate. Scoped verification of an FHN/BVP-style reduced ODE. It excludes full HH ion channels, spatial axons, patient data and experimental electrophysiology reproduction. The published fixed input is the two-variable ODE limit without spatial diffusion; it does not validate the general propagation PDE.",
                  "ja": "高速の興奮と低速の回復を結ぶ規格化した代表形。係数・符号・空間拡張には複数の規約があります。 限定した実行例：公開実行例はD=0の空間なしの縮約ODEです。FHN/BVP型の縮約ODEの限定検証です。HH全イオンチャネル、空間軸索、患者データ、実測電気生理の再現を含みません。 公開固定入力は空間拡散を含まない2変数ODEの極限です。一般の伝播PDEを検証したという意味ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-fitzhugh-nagumo-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-fitzhugh-nagumo-ja"
                }
              },
              {
                "id": "formulation-gaussian-mcmc",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use a log-acceptance Metropolis update. Pool FFT within-chain autocovariances and obtain mean-observable ESS from Geyer initial-positive pairs starting at gamma0+gamma1. Also report classical split-Rhat.",
                  "ja": "log受理比でMetropolis更新。FFTによる連鎖内自己共分散を平均し、Geyerのgamma0+gamma1から始まる初期正ペア和から平均観測量のESSを求めます。古典的split-Rhatも併記します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gaussian-mcmc/?lang=en#gaussian-mcmc-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gaussian-mcmc/?lang=ja#gaussian-mcmc-ja-algorithm"
                }
              },
              {
                "id": "formulation-langevin-harmonic",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Compose force B and drift A half steps with exact OU noise O in B-A-O-A-B order. Record covariance, three CDFs, energy mean/variance and position correlation.",
                  "ja": "力B・ドリフトAの半ステップと厳密OUノイズ更新OをB-A-O-A-Bで合成。サンプルの共分散・3種のCDF・エネルギー平均/分散・位置相関を記録します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=en#langevin-harmonic-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=ja#langevin-harmonic-ja-algorithm"
                }
              },
              {
                "id": "formulation-reaction-diffusion-fourier",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Advance original periodic second-centered differences with RK4. The spatial sequence uses one small time step; the temporal sequence fixes the spatial operator.",
                  "ja": "周期中心2階差分と独自RK4で進めます。空間系列は小さな同一時間刻み、時間系列は同じ空間演算子を用います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-fourier/?lang=en#reaction-diffusion-fourier-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-fourier/?lang=ja#reaction-diffusion-fourier-ja-algorithm"
                }
              },
              {
                "id": "formulation-turing-schnakenberg",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Advance the linearized and short nonlinear PDEs using original centered differences/RK4. Record mode amplitudes/growth on three grids, minimum concentrations and early-pattern amplification.",
                  "ja": "独自の中心差分・RK4で線形化PDEと短い非線形PDEを進めます。3格子でのモード振幅と成長率、非線形の濃度最小値・初期パターン増幅を記録します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/turing-schnakenberg/?lang=en#turing-schnakenberg-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/turing-schnakenberg/?lang=ja#turing-schnakenberg-ja-algorithm"
                }
              },
              {
                "id": "formulation-fitzhugh-nagumo",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use original RK4 with steps 0.1/0.05/0.025, splitting time intervals exactly at pulse discontinuities. At output spacing 0.1, measure the peak and distance from rest.",
                  "ja": "独自RK4を刻み0.1/0.05/0.025で使用し、パルスの不連続点で時間区間を厳密に分割します。出力刻み0.1でピークと休止状態からの距離も測定します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=en#fitzhugh-nagumo-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=ja#fitzhugh-nagumo-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "gaussian-mcmc",
                "image": {
                  "caption": {
                    "en": "Standard-normal target and 32 fixed-seed chains: stored CDF checkpoints, chain-mean RMSE and mean-observable ESS by sample budget. Not an every-seed guarantee.",
                    "ja": "標準正規標的・固定seedの32連鎖。保存したCDF検査点、標本予算ごとの連鎖平均RMSE・平均観測量のESSを表示。全seedの保証ではない。"
                  },
                  "height": 504,
                  "sha256": "a84e814bcce77c66f1886d01931a061b2317984e35e6e5fbf71dfa33a85e1c44",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png",
                  "width": 1680
                },
                "name": {
                  "en": "Gaussian-target MCMC: distribution, autocorrelation and ESS",
                  "ja": "Gaussian標的のMCMC：分布・自己相関・ESS"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gaussian-mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gaussian-mcmc/?lang=ja"
                }
              },
              {
                "id": "langevin-harmonic",
                "image": {
                  "caption": {
                    "en": "Stored harmonic-BAOAB steps 0.4/0.2/0.1 separate discrete stationary-covariance bias, sampling error, canonical-CDF errors and position correlation at lag 2.",
                    "ja": "調和振動子BAOABの刻み0.4/0.2/0.1。離散定常共分散の偏り、有限標本誤差、正準CDF誤差とlag2の位置相関を保存値から分離表示。"
                  },
                  "height": 504,
                  "sha256": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/langevin-harmonic.png",
                  "width": 1680
                },
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=ja"
                }
              },
              {
                "id": "reaction-diffusion-fourier",
                "image": {
                  "caption": {
                    "en": "Stored linear periodic Fourier reaction–diffusion refinement separates continuum errors on 16/32/64 grids from temporal errors against a fixed-grid semidiscrete exact solution.",
                    "ja": "周期Fourierモードの線形反応拡散。16/32/64格子の連続解誤差と、固定格子での半離散厳密解に対する時間誤差を分けた保存収束図。"
                  },
                  "height": 504,
                  "sha256": "ec48f7b2c2f4989b4bf98a5c5895062ea8bc1cfe95cfb40e2d077561758fd801",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png",
                  "width": 1680
                },
                "name": {
                  "en": "Reaction-diffusion: separate second-order space and fourth-order time",
                  "ja": "反応拡散：空間2次と時間4次を分けて測る"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reaction-diffusion-fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reaction-diffusion-fourier/?lang=ja"
                }
              },
              {
                "id": "turing-schnakenberg",
                "image": {
                  "caption": {
                    "en": "Schnakenberg-type a=0.1,b=0.9 and diffusivities 0.01/1: stored linear errors/growth against a matrix exponential and a small nonlinear onset pattern at t=4.",
                    "ja": "a=0.1,b=0.9、拡散係数0.01/1のSchnakenberg型。行列指数に対する線形誤差・成長率と、t=4の小振幅非線形初期パターンを保存値から表示。"
                  },
                  "height": 504,
                  "sha256": "d960e2701881dcd027d21d7d17f2a43c9e14157f1ab8a401e4cb69d95be88893",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png",
                  "width": 1680
                },
                "name": {
                  "en": "Turing instability: linear growth and small-amplitude patterns",
                  "ja": "Turing不安定性：線形成長率と小振幅パターン"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/turing-schnakenberg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/turing-schnakenberg/?lang=ja"
                }
              },
              {
                "id": "fitzhugh-nagumo",
                "image": {
                  "caption": {
                    "en": "A dimensionless two-variable FHN-type ODE with a t=10..20 current pulse: stored RK4/DOP853 excitation and recovery, steps 0.1/0.05/0.025 and all-output-time differences.",
                    "ja": "無次元の2変数FHN型ODEにt=10〜20の電流パルス。DOP853参照とRK4の興奮・回復、刻み0.1/0.05/0.025の収束と全出力点の差を保存結果から表示。"
                  },
                  "height": 504,
                  "sha256": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png",
                  "width": 1680
                },
                "name": {
                  "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
                  "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fitzhugh-nagumo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fitzhugh-nagumo/?lang=ja"
                }
              },
              {
                "id": "gaussian-mcmc",
                "image": {
                  "caption": {
                    "en": "Gaussian-target MCMC: distribution, autocorrelation and ESS: saved validation figure for this execution.",
                    "ja": "Gaussian標的のMCMC：分布・自己相関・ESS：この実行例の保存済み検証図。"
                  },
                  "height": 504,
                  "kind": "case-validation",
                  "sha256": "a84e814bcce77c66f1886d01931a061b2317984e35e6e5fbf71dfa33a85e1c44",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png",
                  "width": 1680
                },
                "name": {
                  "en": "Gaussian-target MCMC: distribution, autocorrelation and ESS",
                  "ja": "Gaussian標的のMCMC：分布・自己相関・ESS"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "gaussian-mcmc",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png"
                }
              },
              {
                "id": "langevin-harmonic",
                "image": {
                  "caption": {
                    "en": "Langevin thermostat: canonical distributions, timestep bias and correlation: saved validation figure for this execution.",
                    "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関：この実行例の保存済み検証図。"
                  },
                  "height": 504,
                  "kind": "case-validation",
                  "sha256": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/langevin-harmonic.png",
                  "width": 1680
                },
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "langevin-harmonic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/langevin-harmonic.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/langevin-harmonic.png"
                }
              },
              {
                "id": "reaction-diffusion-fourier",
                "image": {
                  "caption": {
                    "en": "Reaction-diffusion: separate second-order space and fourth-order time: saved validation figure for this execution.",
                    "ja": "反応拡散：空間2次と時間4次を分けて測る：この実行例の保存済み検証図。"
                  },
                  "height": 504,
                  "kind": "case-validation",
                  "sha256": "ec48f7b2c2f4989b4bf98a5c5895062ea8bc1cfe95cfb40e2d077561758fd801",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png",
                  "width": 1680
                },
                "name": {
                  "en": "Reaction-diffusion: separate second-order space and fourth-order time",
                  "ja": "反応拡散：空間2次と時間4次を分けて測る"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "reaction-diffusion-fourier",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png"
                }
              },
              {
                "id": "turing-schnakenberg",
                "image": {
                  "caption": {
                    "en": "Turing instability: linear growth and small-amplitude patterns: saved validation figure for this execution.",
                    "ja": "Turing不安定性：線形成長率と小振幅パターン：この実行例の保存済み検証図。"
                  },
                  "height": 504,
                  "kind": "case-validation",
                  "sha256": "d960e2701881dcd027d21d7d17f2a43c9e14157f1ab8a401e4cb69d95be88893",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png",
                  "width": 1680
                },
                "name": {
                  "en": "Turing instability: linear growth and small-amplitude patterns",
                  "ja": "Turing不安定性：線形成長率と小振幅パターン"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "turing-schnakenberg",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png"
                }
              },
              {
                "id": "fitzhugh-nagumo",
                "image": {
                  "caption": {
                    "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference: saved validation figure for this execution.",
                    "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照：この実行例の保存済み検証図。"
                  },
                  "height": 504,
                  "kind": "case-validation",
                  "sha256": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png",
                  "width": 1680
                },
                "name": {
                  "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
                  "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "fitzhugh-nagumo",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "gaussian-mcmc",
                "id": "mcmc",
                "name": {
                  "en": "Markov-chain Monte Carlo / MCMC",
                  "ja": "Markov連鎖Monte Carlo"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=ja"
                }
              },
              {
                "context_problem_id": "langevin-harmonic",
                "id": "langevin-thermostat",
                "name": {
                  "en": "Langevin thermostat",
                  "ja": "Langevinサーモスタット"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
                }
              },
              {
                "context_problem_id": "langevin-harmonic",
                "id": "stochastic-velocity-rescaling",
                "name": {
                  "en": "Stochastic velocity rescaling (CSVR)",
                  "ja": "確率的速度リスケーリング（CSVR）"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=ja"
                }
              },
              {
                "context_problem_id": "langevin-harmonic",
                "id": "sde",
                "name": {
                  "en": "Stochastic differential equations",
                  "ja": "確率微分方程式"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sde/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sde/?lang=ja"
                }
              },
              {
                "context_problem_id": "reaction-diffusion-fourier",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "reaction-diffusion-fourier",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "turing-schnakenberg",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "turing-schnakenberg",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "turing-schnakenberg",
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              },
              {
                "context_problem_id": "turing-schnakenberg",
                "id": "lie-trotter",
                "name": {
                  "en": "Lie–Trotter splitting",
                  "ja": "Lie–Trotter分割"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=ja"
                }
              },
              {
                "context_problem_id": "turing-schnakenberg",
                "id": "strang-splitting",
                "name": {
                  "en": "Strang splitting",
                  "ja": "Strang分割"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja"
                }
              },
              {
                "context_problem_id": "fitzhugh-nagumo",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "id": "mcmc",
                "name": {
                  "en": "Markov-chain Monte Carlo / MCMC",
                  "ja": "Markov連鎖Monte Carlo"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=ja"
                }
              },
              {
                "id": "langevin-thermostat",
                "name": {
                  "en": "Langevin thermostat",
                  "ja": "Langevinサーモスタット"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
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
                "id": "problem-gaussian-mcmc",
                "name": {
                  "en": "Gaussian-target MCMC: distribution, autocorrelation and ESS — references and comparison conditions",
                  "ja": "Gaussian標的のMCMC：分布・自己相関・ESS：参照・比較条件"
                },
                "note": {
                  "en": "Use the known Gaussian target and moments to check sampled distributions, autocorrelation and ESS. The 18-case reference library has no exact MCMC-trajectory card.",
                  "ja": "既知のGaussian標的分布・モーメントを基準に、標本分布・自己相関・ESSを確認します。18件の参照解一覧にMCMC軌道の厳密解カードはありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gaussian-mcmc/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gaussian-mcmc/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-langevin-harmonic",
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関：参照・比較条件"
                },
                "note": {
                  "en": "Use analytic canonical-distribution, moment and correlation standards for the harmonic potential to check timestep bias, separately from frictionless, noiseless harmonic trajectories.",
                  "ja": "調和ポテンシャルの正準分布・モーメントと相関の解析基準を使い、刻み幅バイアスを確認します。摩擦・雑音を持たない調和軌道とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "langevin-harmonic",
                "id": "ou-weak-moments",
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "note": {
                  "en": "Analytic reference dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析解 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ou-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ou-weak-moments-ja"
                }
              },
              {
                "id": "problem-reaction-diffusion-fourier",
                "name": {
                  "en": "Reaction-diffusion: separate second-order space and fourth-order time — references and comparison conditions",
                  "ja": "反応拡散：空間2次と時間4次を分けて測る：参照・比較条件"
                },
                "note": {
                  "en": "Separate continuous and semidiscrete Fourier solutions of linear reaction-diffusion to check second-order space/fourth-order time. Do not reuse the pure-diffusion card's decay rate unchanged.",
                  "ja": "線形反応拡散の連続Fourier解と半離散Fourier解を分け、空間2次・時間4次の収束を確認します。純拡散カードの指数率をそのまま使いません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reaction-diffusion-fourier/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reaction-diffusion-fourier/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-turing-schnakenberg",
                "name": {
                  "en": "Turing instability: linear growth and small-amplitude patterns — references and comparison conditions",
                  "ja": "Turing不安定性：線形成長率と小振幅パターン：参照・比較条件"
                },
                "note": {
                  "en": "Use matrix-exponential linear growth rates at small amplitude; nonlinear supplements check independent Radau references, positivity and refinement. A linearization is not an exact saturated nonlinear pattern.",
                  "ja": "小振幅では行列指数の線形成長率を使い、非線形追補では独立Radau参照と正値性・収束を確認します。線形近似を非線形飽和パターンの厳密解と呼びません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/turing-schnakenberg/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/turing-schnakenberg/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-fitzhugh-nagumo",
                "name": {
                  "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and comparison conditions",
                  "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照：参照・比較条件"
                },
                "note": {
                  "en": "Compare the two-variable reduced ODE under a current pulse with an independent DOP853 reference, checking all-output-time errors, temporal refinement and recovery.",
                  "ja": "電流パルスを与えた2変数縮約ODEを独立DOP853参照と比較し、全出力時刻の誤差・時間収束・回復を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fitzhugh-nagumo/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fitzhugh-nagumo/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-gaussian-mcmc",
                "name": {
                  "en": "Gaussian-target MCMC: distribution, autocorrelation and ESS — references and checks",
                  "ja": "Gaussian標的のMCMC：分布・自己相関・ESS：参照・検証"
                },
                "note": {
                  "en": "Use the normal CDF as an independent analytic reference and compare chain-mean RMSE at 1024/2048/8192 retained samples. A separate stationary AR(1) sequence and exact tau=(1+rho)/(1-rho) check the diagnostic. Acceptance is predeclared in fixed inputs.",
                  "ja": "正規CDFを独立参照とし、標本数1024/2048/8192の連鎖平均RMSEを比較。別の定常AR(1)系列と厳密tau=(1+rho)/(1-rho)で診断量を照合します。公差は固定入力で事前指定します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gaussian-mcmc/?lang=en#gaussian-mcmc-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gaussian-mcmc/?lang=ja#gaussian-mcmc-ja-validation"
                }
              },
              {
                "id": "validation-langevin-harmonic",
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation — references and checks",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関：参照・検証"
                },
                "note": {
                  "en": "Check against a SciPy discrete-Lyapunov solve and explicit harmonic covariance diag(T/omega²,T(1-h²omega²/4)). Separate second-order momentum bias from sampling error and evaluate burn transients from the map. A separate matrix exponential gives continuous correlation.",
                  "ja": "SciPy離散Lyapunov解および調和系の明示共分散diag(T/omega²,T(1-h²omega²/4))で照合。運動量の刻み2次偏りと有限標本誤差を分離し、burn過渡を写像で評価。連続相関は別の行列指数で算出します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=en#langevin-harmonic-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=ja#langevin-harmonic-ja-validation"
                }
              },
              {
                "context_execution_id": "langevin-harmonic",
                "id": "ou-weak-moments",
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "note": {
                  "en": "Analytic reference dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析解 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ou-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ou-weak-moments-ja"
                }
              },
              {
                "id": "validation-reaction-diffusion-fourier",
                "name": {
                  "en": "Reaction-diffusion: separate second-order space and fourth-order time — references and checks",
                  "ja": "反応拡散：空間2次と時間4次を分けて測る：参照・検証"
                },
                "note": {
                  "en": "Measure spatial order against r-Dk² and temporal order against r-4Dsin²(kdx/2)/dx². Both are independent analytic references, rather than a finer-grid run of the same solver.",
                  "ja": "連続固有値r-Dk²への最大誤差で空間次数、半離散固有値r-4Dsin²(kdx/2)/dx²への最大誤差で時間次数を測ります。独立した解析参照であり同じ実装の細格子値を参照にしません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-fourier/?lang=en#reaction-diffusion-fourier-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-fourier/?lang=ja#reaction-diffusion-fourier-ja-validation"
                }
              },
              {
                "id": "validation-turing-schnakenberg",
                "name": {
                  "en": "Turing instability: linear growth and small-amplitude patterns — references and checks",
                  "ja": "Turing不安定性：線形成長率と小振幅パターン：参照・検証"
                },
                "note": {
                  "en": "Compare linear numerical fields with SciPy expm of continuum J-k²D and measure spatial convergence. Quantify the nonlinear run against a semidiscrete linear matrix exponential as a small-amplitude check, not validation of mature morphology.",
                  "ja": "連続Fourier行列J-k²DのSciPy expmと線形数値解を比較し空間収束を測定。非線形計算は半離散線形行列指数との小振幅差を測り、成熟模様の参照照合とは区別します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/turing-schnakenberg/?lang=en#turing-schnakenberg-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/turing-schnakenberg/?lang=ja#turing-schnakenberg-ja-validation"
                }
              },
              {
                "id": "validation-fitzhugh-nagumo",
                "name": {
                  "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and checks",
                  "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照：参照・検証"
                },
                "note": {
                  "en": "Compare separate SciPy DOP853 at rtol=1e-11 and 1e-13 to check reference sensitivity; measure maximum solution error and time order against the tighter reference. Peak time is resolved only on the output grid.",
                  "ja": "別実装SciPy DOP853のrtol1e-11と1e-13を比較して参照の感度を確認し、厳しい参照への最大解誤差と時間次数を評価します。ピーク時刻は出力格子上の精度です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=en#fitzhugh-nagumo-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fitzhugh-nagumo/?lang=ja#fitzhugh-nagumo-ja-validation"
                }
              }
            ]
          },
          "id": "validation-models",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-models/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-models/"
        },
        "title": {
          "en": "MCMC, temperature control and biological models",
          "ja": "MCMC・温度制御・生物モデル"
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
        "pointer": "/chapters/validation-models",
        "record_sha256": "9d4d1b6cbc956f22deac3645f5841d9a2a653e886cb271beb06aecac8c987354",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-models/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-models/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"MCMC, temperature control and biological models\". Linked methods: Markov-chain Monte Carlo / MCMC; Langevin thermostat; Stochastic velocity rescaling (CSVR); Stochastic differential equations; Centered spatial difference; Classical RK4; Centered spatial difference; Classical RK4; Implicit midpoint; Lie–Trotter splitting; Strang splitting; Classical RK4; Markov-chain Monte Carlo / MCMC; Langevin thermostat; Centered spatial difference; Classical RK4. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Hamiltonian systems and oscillators; Scalar Ito diffusion: GBM and OU; Heat / diffusion equation; Schnakenberg reaction–diffusion; Turing reaction–diffusion framework; FitzHugh–Nagumo excitation and recovery; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the harmonic mechanical part; the calculations add friction/noise or a CSVR heat bath. Linked references: Gaussian-target MCMC: distribution, autocorrelation and ESS — references and comparison conditions; Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time — references and comparison conditions; Turing instability: linear growth and small-amplitude patterns — references and comparison conditions; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and comparison conditions; Gaussian-target MCMC: distribution, autocorrelation and ESS — references and checks; Langevin thermostat: canonical distributions, timestep bias and correlation — references and checks; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time — references and checks; Turing instability: linear growth and small-amplitude patterns — references and checks; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and checks. Scope of linked resources: Use the known Gaussian target and moments to check sampled distributions, autocorrelation and ESS. The 18-case reference library has no exact MCMC-trajectory card. Linked code: Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; Finite-amplitude Schnakenberg transient: nonlinearity and independent reference; Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence; Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference. Scope of linked resources: Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence. Linked figures: Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference; Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "MCMC, temperature control and biological models",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-models"
    },
    "coverage": "Resource metadata for chapter validation-models. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_models.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-models-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"MCMC, temperature control and biological models\". Linked methods: Markov-chain Monte Carlo / MCMC; Langevin thermostat; Stochastic velocity rescaling (CSVR); Stochastic differential equations; Centered spatial difference; Classical RK4; Centered spatial difference; Classical RK4; Implicit midpoint; Lie–Trotter splitting; Strang splitting; Classical RK4; Markov-chain Monte Carlo / MCMC; Langevin thermostat; Centered spatial difference; Classical RK4. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Hamiltonian systems and oscillators; Scalar Ito diffusion: GBM and OU; Heat / diffusion equation; Schnakenberg reaction–diffusion; Turing reaction–diffusion framework; FitzHugh–Nagumo excitation and recovery; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the harmonic mechanical part; the calculations add friction/noise or a CSVR heat bath. Linked references: Gaussian-target MCMC: distribution, autocorrelation and ESS — references and comparison conditions; Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time — references and comparison conditions; Turing instability: linear growth and small-amplitude patterns — references and comparison conditions; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and comparison conditions; Gaussian-target MCMC: distribution, autocorrelation and ESS — references and checks; Langevin thermostat: canonical distributions, timestep bias and correlation — references and checks; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time — references and checks; Turing instability: linear growth and small-amplitude patterns — references and checks; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and checks. Scope of linked resources: Use the known Gaussian target and moments to check sampled distributions, autocorrelation and ESS. The 18-case reference library has no exact MCMC-trajectory card. Linked code: Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; Finite-amplitude Schnakenberg transient: nonlinearity and independent reference; Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence; Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference. Scope of linked resources: Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence. Linked figures: Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference; Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-models",
          "MCMC・温度制御・生物モデル",
          "MCMC, temperature control and biological models",
          "nma-chapter-validation-models"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "MCMC, temperature control and biological models",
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
  "id": "nma-chapter-validation-models",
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
    "validation-models",
    "MCMC・温度制御・生物モデル",
    "MCMC, temperature control and biological models",
    "nma-chapter-validation-models"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "MCMC, temperature control and biological models",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-models",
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

# MCMC, temperature control and biological models

NaN metadata entry for the chapter "MCMC, temperature control and biological models". Linked methods: Markov-chain Monte Carlo / MCMC; Langevin thermostat; Stochastic velocity rescaling (CSVR); Stochastic differential equations; Centered spatial difference; Classical RK4; Centered spatial difference; Classical RK4; Implicit midpoint; Lie–Trotter splitting; Strang splitting; Classical RK4; Markov-chain Monte Carlo / MCMC; Langevin thermostat; Centered spatial difference; Classical RK4. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Hamiltonian systems and oscillators; Scalar Ito diffusion: GBM and OU; Heat / diffusion equation; Schnakenberg reaction–diffusion; Turing reaction–diffusion framework; FitzHugh–Nagumo excitation and recovery; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the harmonic mechanical part; the calculations add friction/noise or a CSVR heat bath. Linked references: Gaussian-target MCMC: distribution, autocorrelation and ESS — references and comparison conditions; Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time — references and comparison conditions; Turing instability: linear growth and small-amplitude patterns — references and comparison conditions; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and comparison conditions; Gaussian-target MCMC: distribution, autocorrelation and ESS — references and checks; Langevin thermostat: canonical distributions, timestep bias and correlation — references and checks; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time — references and checks; Turing instability: linear growth and small-amplitude patterns — references and checks; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference — references and checks. Scope of linked resources: Use the known Gaussian target and moments to check sampled distributions, autocorrelation and ESS. The 18-case reference library has no exact MCMC-trajectory card. Linked code: Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; OU weak moments with joint Brownian coupling; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; Finite-amplitude Schnakenberg transient: nonlinearity and independent reference; Near-saturated Schnakenberg pattern: near-stationarity and grid/time convergence; Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference. Scope of linked resources: Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence. Linked figures: Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference; Gaussian-target MCMC: distribution, autocorrelation and ESS; Langevin thermostat: canonical distributions, timestep bias and correlation; Reaction-diffusion: separate second-order space and fourth-order time; Turing instability: linear growth and small-amplitude patterns; FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-models
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-models
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

MCMC・温度制御・生物モデル



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
