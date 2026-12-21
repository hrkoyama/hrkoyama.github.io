---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Small learned models and independently checked biological ODEs\". Linked methods: L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Classical RK4; Classical RK4; Classical RK4; PINNs and neural operators; Thomas tridiagonal elimination; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Classical RK4. Scope of linked resources: Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error. Linked equations: Michaelis–Menten and full enzyme kinetics; Lotka–Volterra predator–prey; Closed SEIR compartment model; Closed SEIR compartment model; This execution’s formulation and conditions; Poisson / Laplace equations; This execution’s formulation and conditions; Heat / diffusion equation; This execution’s formulation and conditions; Michaelis–Menten and full enzyme kinetics; This execution’s formulation and conditions; Lotka–Volterra predator–prey; This execution’s formulation and conditions. Scope of linked resources: Enzyme saturation; the full mass-action system resolves the transient complex C, while the rate law eliminates a fast variable. The 1913 rapid-equilibrium interpretation and the 1925 quasi-steady-state derivation must remain distinct. Scoped executed example: These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction. Use the closed dimensionless reaction E+S⇌C→E+P with k₁=10, k₋₁=k₂=1, S₀=1, C₀=P₀=0 and E₀=0.01 or 0.002. Then Kₘ=0.2, ε=E₀/(Kₘ+S₀)=1/120 or 1/600, and θ=E₀t ranges from 0 to 0.5. Linked references: Enzyme conservation and QSSA — references and comparison conditions; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity — references and comparison conditions; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization — references and comparison conditions; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error — references and checks; Poisson / manufactured sine; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems — references and checks; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA — references and checks; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity — references and checks; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization — references and checks; SEIR conservation and initial linearization; 1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions; Poisson / manufactured sine; Poisson PINN: independent grid error; Periodic Fourier-mode heat decay — references and comparison conditions; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems. Scope of linked resources: Compare with independent full-system Radau/BDF references and an implicit scalar identity for the reduced equation. Check E+C=E₀, S+C+P=1, positivity and actual acceptance, rejection and Newton work. Retain both all-time errors including the initial layer and errors on the declared θ≥0.02 window. Linked code: Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; 1D Poisson / smooth Dirichlet manufactured solutions — code and validation status; Periodic Fourier-mode heat decay — code and validation status. Scope of linked resources: Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism. Linked figures: Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; 1D Poisson / smooth Dirichlet manufactured solutions; Periodic Fourier-mode heat decay. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-small-models",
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
      "en": "Small learned models and independently checked biological ODEs",
      "ja": "小型学習モデルと生物ODEの独立検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-small-models. See the original record for evidence and limitations."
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
        "id": "validation-small-models",
        "resource_navigation": {
          "groups": {
            "code": [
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
                "id": "pinn-poisson",
                "method_ids": [
                  "pinn-operators",
                  "thomas"
                ],
                "name": {
                  "en": "Poisson PINN: independent grid error",
                  "ja": "1D Poisson PINNと独立格子誤差"
                },
                "note": {
                  "en": "Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions.",
                  "ja": "3固定seedの49パラメータPINNを解析解・FDと比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "fno-periodic-heat",
                "method_ids": [
                  "pinn-operators"
                ],
                "name": {
                  "en": "Tiny FNO on held-out heat problems",
                  "ja": "小型FNOの問題単位検証"
                },
                "note": {
                  "en": "Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.",
                  "ja": "同じ重みで32/64点・未見関数・OODを分けて評価します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=ja"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "validation-small-models",
                "id": "problem-poisson-1d-dirichlet",
                "name": {
                  "en": "1D Poisson / smooth Dirichlet manufactured solutions — code and validation status",
                  "ja": "1次元Poisson・Dirichlet製造解：コード・検証状況"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Inspect the corresponding public checks and distribution conditions.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 対応する公開検査と配布版の条件を確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "validation-small-models",
                "id": "problem-heat-periodic",
                "name": {
                  "en": "Periodic Fourier-mode heat decay — code and validation status",
                  "ja": "周期Fourierモードの熱拡散：コード・検証状況"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Inspect the corresponding public checks and distribution conditions.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 対応する公開検査と配布版の条件を確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "enzyme-qssa",
                "id": "bio-enzyme",
                "name": {
                  "en": "Michaelis–Menten and full enzyme kinetics",
                  "ja": "Michaelis–Mentenと完全酵素反応系"
                },
                "note": {
                  "en": "Enzyme saturation; the full mass-action system resolves the transient complex C, while the rate law eliminates a fast variable. The 1913 rapid-equilibrium interpretation and the 1925 quasi-steady-state derivation must remain distinct. Scoped executed example: These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction. Use the closed dimensionless reaction E+S⇌C→E+P with k₁=10, k₋₁=k₂=1, S₀=1, C₀=P₀=0 and E₀=0.01 or 0.002. Then Kₘ=0.2, ε=E₀/(Kₘ+S₀)=1/120 or 1/600, and θ=E₀t ranges from 0 to 0.5.",
                  "ja": "酵素・基質・複合体の反応と飽和速度則。完全反応系、迅速平衡近似、準定常近似の違いは解説先へ。 限定した実行例：2つの小εと固定反応定数だけの教育例です。εは尺度比であり、その値だけを厳密なQSSA誤差上界とはしません。θ≥0.02を初期層終了の証明とは呼ばず、生体内の反応・観測値へ外挿しません。 閉鎖反応E+S⇌C→E+Pを無次元化し、k₁=10、k₋₁=k₂=1、S₀=1、C₀=P₀=0、E₀=0.01/0.002。Kₘ=0.2、ε=E₀/(Kₘ+S₀)=1/120,1/600、θ=E₀t∈[0,0.5]です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-enzyme-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-enzyme-ja"
                }
              },
              {
                "context_problem_id": "lotka-volterra",
                "id": "bio-lotka-volterra",
                "name": {
                  "en": "Lotka–Volterra predator–prey",
                  "ja": "Lotka–Volterra捕食・被食"
                },
                "note": {
                  "en": "Coupled prey growth and predation; a phase-plane and long-time integration test. Scoped executed example: This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity. Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant.",
                  "ja": "捕食・被食の結合ODE。位相平面と長時間積分を考えるためのモデルです。 限定した実行例：1初期値・有限時間の固定比較です。連続系の閉軌道を引き込み極限周期とは呼びません。RK4の厳密な不変量保存、任意刻みでの正値性、長時間の構造保存は保証しません。 無次元の捕食者・被食者系x′=x(1−y)、y′=y(x−1)、初期値(1.2,0.8)、0≤t≤20。正の象限で不変量H=x−log x+y−log yを評価します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-lotka-volterra-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-lotka-volterra-ja"
                }
              },
              {
                "context_problem_id": "seir-linearization",
                "id": "seir-compartment",
                "name": {
                  "en": "Closed SEIR compartment model",
                  "ja": "閉鎖SEIR区画モデル"
                },
                "note": {
                  "en": "Educational rates with no births or deaths and constant population. Compare the early transient with a full two-by-two matrix exponential; no disease forecast is made. Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows.",
                  "ja": "出生死亡なし・全人口一定の教育用率です。初期過渡は2×2行列指数に比較し、感染症予測には使いません。 閉鎖人口S+E+I+R=1、β=0.6、σ=0.3、γ=0.2。η=10⁻⁴/5×10⁻⁵に対し(S,E,I,R)(0)=(1−2η,η,η,0)、0≤t≤20。出生・死亡・外部流入はありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#seir-compartment-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#seir-compartment-ja"
                }
              },
              {
                "id": "seir-compartment",
                "name": {
                  "en": "Closed SEIR compartment model",
                  "ja": "閉鎖SEIR区画モデル"
                },
                "note": {
                  "en": "Educational rates with no births or deaths and constant population. Compare the early transient with a full two-by-two matrix exponential; no disease forecast is made.",
                  "ja": "出生死亡なし・全人口一定の教育用率です。初期過渡は2×2行列指数に比較し、感染症予測には使いません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#seir-compartment-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#seir-compartment-ja"
                }
              },
              {
                "id": "formulation-pinn-poisson",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Train a hard-boundary tanh ansatz with trust-region reflective least squares and an analytic parameter Jacobian. Retain every returned model under the fixed budget. Also solve second-order finite differences with 31, 63 and 127 unknowns using the Thomas algorithm.",
                  "ja": "x(1−x)を掛けて境界値を厳密に組み込むtanhネットワークを、解析的な全パラメータJacobian付きTRF最小二乗法で学習します。固定予算後の全モデルを保存し、31/63/127未知数の2次中心差分とThomas法も計算します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=en#pinn-poisson-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=ja#pinn-poisson-ja-algorithm"
                }
              },
              {
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "id": "formulation-fno-periodic-heat",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Lift (u₀,ν) to width two and apply two blocks containing a local linear map, real DC and complex Fourier modes 1–4, then tanh. Train with a fixed L-BFGS-B budget and evaluate the same weights at N=32 and 64. Nonlinear terms are evaluated on each native grid without dealiasing.",
                  "ja": "入力(u₀,ν)を幅2へ写し、局所線形項・DCと1–4モードの複素Fourier項・tanhからなる2ブロックを適用します。L-BFGS-Bの固定予算で学習し、同じ重みをN=32/64へ転送。非線形項は各格子上で評価しdealiasingしません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=en#fno-periodic-heat-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=ja#fno-periodic-heat-ja-algorithm"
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
              },
              {
                "id": "formulation-enzyme-qssa",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error.",
                  "ja": "全4状態をSDIRK2のstep doublingで積分し、各段のNewton法では同じ重み付きL∞残差とArmijo条件を使います。縮約Michaelis–Menten式はθ上の別RK4計算で求め、全系の積分誤差と近似モデル誤差を混同しません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=en#enzyme-qssa-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=ja#enzyme-qssa-ja-algorithm"
                }
              },
              {
                "id": "bio-enzyme",
                "name": {
                  "en": "Michaelis–Menten and full enzyme kinetics",
                  "ja": "Michaelis–Mentenと完全酵素反応系"
                },
                "note": {
                  "en": "Enzyme saturation; the full mass-action system resolves the transient complex C, while the rate law eliminates a fast variable. The 1913 rapid-equilibrium interpretation and the 1925 quasi-steady-state derivation must remain distinct. Scoped executed example: These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction.",
                  "ja": "酵素・基質・複合体の反応と飽和速度則。完全反応系、迅速平衡近似、準定常近似の違いは解説先へ。 限定した実行例：2つの小εと固定反応定数だけの教育例です。εは尺度比であり、その値だけを厳密なQSSA誤差上界とはしません。θ≥0.02を初期層終了の証明とは呼ばず、生体内の反応・観測値へ外挿しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-enzyme-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-enzyme-ja"
                }
              },
              {
                "id": "formulation-lotka-volterra",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Integrate physical populations with classical RK4 at 400, 800 and 1600 fixed steps. Independent Radau/BDF references evolve log x and log y; the primary method uses neither a log-coordinate update nor invariant projection.",
                  "ja": "固定400/800/1600ステップの古典RK4で物理状態を積分します。独立参照はlog x・log yの変数でRadau/BDFを実行し、主計算には対数変数や保存量の射影を導入しません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lotka-volterra/?lang=en#lotka-volterra-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lotka-volterra/?lang=ja#lotka-volterra-ja-algorithm"
                }
              },
              {
                "id": "bio-lotka-volterra",
                "name": {
                  "en": "Lotka–Volterra predator–prey",
                  "ja": "Lotka–Volterra捕食・被食"
                },
                "note": {
                  "en": "Coupled prey growth and predation; a phase-plane and long-time integration test. Scoped executed example: This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity.",
                  "ja": "捕食・被食の結合ODE。位相平面と長時間積分を考えるためのモデルです。 限定した実行例：1初期値・有限時間の固定比較です。連続系の閉軌道を引き込み極限周期とは呼びません。RK4の厳密な不変量保存、任意刻みでの正値性、長時間の構造保存は保証しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bio-lotka-volterra-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bio-lotka-volterra-ja"
                }
              },
              {
                "id": "formulation-seir-linearization",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Evolve all four physical states with RK4 at 400, 800 and 1600 fixed steps. Independently compute the nonlinear reference with scaled-deviation Radau/BDF and the early E/I linearization with both modes of the full 2×2 matrix exponential.",
                  "ja": "全4状態を固定400/800/1600ステップのRK4で積分。独立非線形参照は偏差をηで尺度化してRadau/BDFで求め、早期のE・I線形化は2×2行列指数の両モードを使います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/seir-linearization/?lang=en#seir-linearization-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/seir-linearization/?lang=ja#seir-linearization-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "enzyme-qssa",
                "image": {
                  "caption": {
                    "en": "Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism. This figure reads saved data only. Time, concentrations and populations do not define a spatial dimension. The rates are educational, not disease or experimental predictions.",
                    "ja": "全4状態と準定常近似を比較し、初期層と積分誤差を分けます。 保存値だけを描画します。 時間・濃度・個体数の軸は空間次元ではありません。率は教育用で疾病・実験予測ではありません。"
                  },
                  "height": 1057,
                  "sha256": "9f8ee2648321815e570a9415a71d42e1b7f8228ece70e9ff797860f23f7eea8c",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/enzyme-qssa-preview.png",
                  "width": 1634
                },
                "name": {
                  "en": "Enzyme conservation and QSSA",
                  "ja": "酵素反応の保存と準定常近似"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/enzyme-qssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/enzyme-qssa/?lang=ja"
                }
              },
              {
                "id": "lotka-volterra",
                "image": {
                  "caption": {
                    "en": "Compare a positive orbit against an independently integrated log-coordinate reference. This figure reads saved data only. Time, concentrations and populations do not define a spatial dimension. The rates are educational, not disease or experimental predictions.",
                    "ja": "正の軌道を独立な対数座標参照と比較します。 保存値だけを描画します。 時間・濃度・個体数の軸は空間次元ではありません。率は教育用で疾病・実験予測ではありません。"
                  },
                  "height": 1057,
                  "sha256": "2b0fbc061793a1f77310488f6351e2b8315fc2bc4da8c2f5946024d5f4e8d029",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/lotka-volterra-preview.png",
                  "width": 1634
                },
                "name": {
                  "en": "Lotka–Volterra invariant and positivity",
                  "ja": "Lotka–Volterra不変量と正値性"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lotka-volterra/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lotka-volterra/?lang=ja"
                }
              },
              {
                "id": "seir-linearization",
                "image": {
                  "caption": {
                    "en": "Check population conservation and the full two-mode initial linearization separately. This figure reads saved data only. Time, concentrations and populations do not define a spatial dimension. The rates are educational, not disease or experimental predictions.",
                    "ja": "人口保存と2モードの初期線形化を別々に検査します。 保存値だけを描画します。 時間・濃度・個体数の軸は空間次元ではありません。率は教育用で疾病・実験予測ではありません。"
                  },
                  "height": 1057,
                  "sha256": "3ee8e7e8fdab4934bfc1ef679ccc39722c2412e95331bfb26800ae1c4fe80e04",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/seir-linearization-preview.png",
                  "width": 1630
                },
                "name": {
                  "en": "SEIR conservation and initial linearization",
                  "ja": "SEIR保存則と初期線形化"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/seir-linearization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/seir-linearization/?lang=ja"
                }
              },
              {
                "id": "pinn-poisson",
                "image": {
                  "caption": {
                    "en": "Poisson PINN: independent grid error: saved validation figure for this execution.",
                    "ja": "1D Poisson PINNと独立格子誤差：この実行例の保存済み検証図。"
                  },
                  "height": 1057,
                  "kind": "case-validation",
                  "sha256": "bd65a9cb67aa5e92d5c81903ad94d2e6afae9eb3c9df85b7930c3e1b9231dad3",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png",
                  "width": 1634
                },
                "name": {
                  "en": "Poisson PINN: independent grid error",
                  "ja": "1D Poisson PINNと独立格子誤差"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "poisson-1d-dirichlet",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png"
                }
              },
              {
                "id": "fno-periodic-heat",
                "image": {
                  "caption": {
                    "en": "Tiny FNO on held-out heat problems: saved validation figure for this execution.",
                    "ja": "小型FNOの問題単位検証：この実行例の保存済み検証図。"
                  },
                  "height": 1057,
                  "kind": "case-validation",
                  "sha256": "ea28a5f74ffda13ea9bc3261d83e8085994e36345dfab622690ac706ca2c3312",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png",
                  "width": 1634
                },
                "name": {
                  "en": "Tiny FNO on held-out heat problems",
                  "ja": "小型FNOの問題単位検証"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "heat-periodic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png"
                }
              },
              {
                "id": "enzyme-qssa",
                "image": {
                  "caption": {
                    "en": "Enzyme conservation and QSSA: saved validation figure for this execution.",
                    "ja": "酵素反応の保存と準定常近似：この実行例の保存済み検証図。"
                  },
                  "height": 1057,
                  "kind": "case-validation",
                  "sha256": "9f8ee2648321815e570a9415a71d42e1b7f8228ece70e9ff797860f23f7eea8c",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png",
                  "width": 1634
                },
                "name": {
                  "en": "Enzyme conservation and QSSA",
                  "ja": "酵素反応の保存と準定常近似"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "enzyme-qssa",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png"
                }
              },
              {
                "id": "lotka-volterra",
                "image": {
                  "caption": {
                    "en": "Lotka–Volterra invariant and positivity: saved validation figure for this execution.",
                    "ja": "Lotka–Volterra不変量と正値性：この実行例の保存済み検証図。"
                  },
                  "height": 1057,
                  "kind": "case-validation",
                  "sha256": "2b0fbc061793a1f77310488f6351e2b8315fc2bc4da8c2f5946024d5f4e8d029",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png",
                  "width": 1634
                },
                "name": {
                  "en": "Lotka–Volterra invariant and positivity",
                  "ja": "Lotka–Volterra不変量と正値性"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "lotka-volterra",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png"
                }
              },
              {
                "id": "seir-linearization",
                "image": {
                  "caption": {
                    "en": "SEIR conservation and initial linearization: saved validation figure for this execution.",
                    "ja": "SEIR保存則と初期線形化：この実行例の保存済み検証図。"
                  },
                  "height": 1057,
                  "kind": "case-validation",
                  "sha256": "3ee8e7e8fdab4934bfc1ef679ccc39722c2412e95331bfb26800ae1c4fe80e04",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/seir-linearization.png",
                  "width": 1630
                },
                "name": {
                  "en": "SEIR conservation and initial linearization",
                  "ja": "SEIR保存則と初期線形化"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "seir-linearization",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/seir-linearization.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/seir-linearization.png"
                }
              },
              {
                "context_chapter_id": "validation-small-models",
                "id": "poisson-1d-dirichlet",
                "image": {
                  "caption": {
                    "en": "Stored error versus resolution for the 1D Dirichlet manufactured solution.",
                    "ja": "保存済み1次元Dirichlet製造解の誤差と格子数。"
                  },
                  "height": 494,
                  "sha256": "981d432e8b2d984d5716570f9ecb747e06d92e9a1d2e68577e3f051846930d89",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-dirichlet.png",
                  "width": 832
                },
                "name": {
                  "en": "1D Poisson / smooth Dirichlet manufactured solutions",
                  "ja": "1次元Poisson・Dirichlet製造解"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-small-models",
                "id": "heat-periodic",
                "image": {
                  "caption": {
                    "en": "Stored final-time numerical profile and reference.",
                    "ja": "保存した最終時刻の数値波形と参照解。"
                  },
                  "height": 494,
                  "sha256": "0b8eb0c0163f02b3ae8d990ecc64545d142ac6f448f0e16571cff4e48ccd2913",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/heat-periodic.png",
                  "width": 832
                },
                "name": {
                  "en": "Periodic Fourier-mode heat decay",
                  "ja": "周期Fourierモードの熱拡散"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "enzyme-qssa",
                "id": "sdirk2",
                "name": {
                  "en": "L-stable SDIRK2",
                  "ja": "L安定なSDIRK2"
                },
                "note": {
                  "en": "Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error.",
                  "ja": "全4状態をSDIRK2のstep doublingで積分し、各段のNewton法では同じ重み付きL∞残差とArmijo条件を使います。縮約Michaelis–Menten式はθ上の別RK4計算で求め、全系の積分誤差と近似モデル誤差を混同しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sdirk2/?lang=ja"
                }
              },
              {
                "context_problem_id": "enzyme-qssa",
                "id": "step-doubling",
                "name": {
                  "en": "Adaptive SDIRK2 / step doubling",
                  "ja": "適応SDIRK2／ステップ倍分割"
                },
                "note": {
                  "en": "Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error.",
                  "ja": "全4状態をSDIRK2のstep doublingで積分し、各段のNewton法では同じ重み付きL∞残差とArmijo条件を使います。縮約Michaelis–Menten式はθ上の別RK4計算で求め、全系の積分誤差と近似モデル誤差を混同しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/step-doubling/?lang=ja"
                }
              },
              {
                "context_problem_id": "enzyme-qssa",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error.",
                  "ja": "全4状態をSDIRK2のstep doublingで積分し、各段のNewton法では同じ重み付きL∞残差とArmijo条件を使います。縮約Michaelis–Menten式はθ上の別RK4計算で求め、全系の積分誤差と近似モデル誤差を混同しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "context_problem_id": "enzyme-qssa",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error.",
                  "ja": "全4状態をSDIRK2のstep doublingで積分し、各段のNewton法では同じ重み付きL∞残差とArmijo条件を使います。縮約Michaelis–Menten式はθ上の別RK4計算で求め、全系の積分誤差と近似モデル誤差を混同しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "lotka-volterra",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Integrate physical populations with classical RK4 at 400, 800 and 1600 fixed steps. Independent Radau/BDF references evolve log x and log y; the primary method uses neither a log-coordinate update nor invariant projection.",
                  "ja": "固定400/800/1600ステップの古典RK4で物理状態を積分します。独立参照はlog x・log yの変数でRadau/BDFを実行し、主計算には対数変数や保存量の射影を導入しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "seir-linearization",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Evolve all four physical states with RK4 at 400, 800 and 1600 fixed steps. Independently compute the nonlinear reference with scaled-deviation Radau/BDF and the early E/I linearization with both modes of the full 2×2 matrix exponential.",
                  "ja": "全4状態を固定400/800/1600ステップのRK4で積分。独立非線形参照は偏差をηで尺度化してRadau/BDFで求め、早期のE・I線形化は2×2行列指数の両モードを使います。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "id": "pinn-operators",
                "name": {
                  "en": "PINNs and neural operators",
                  "ja": "PINN・ニューラル演算子"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=ja"
                }
              },
              {
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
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
                "id": "problem-enzyme-qssa",
                "name": {
                  "en": "Enzyme conservation and QSSA — references and comparison conditions",
                  "ja": "酵素反応の保存と準定常近似：参照・比較条件"
                },
                "note": {
                  "en": "Compare with independent full-system Radau/BDF references and an implicit scalar identity for the reduced equation. Check E+C=E₀, S+C+P=1, positivity and actual acceptance, rejection and Newton work. Retain both all-time errors including the initial layer and errors on the declared θ≥0.02 window.",
                  "ja": "独立な全系Radau/BDF参照、縮約式の陰的スカラー恒等式、E+C=E₀とS+C+P=1、正値性、実際の採用・棄却・Newton作業を照合。初期層を含む全時間と、事前指定θ≥0.02の近似誤差を別保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/enzyme-qssa/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/enzyme-qssa/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "enzyme-qssa",
                "id": "enzyme-qssa",
                "name": {
                  "en": "Enzyme conservation and QSSA",
                  "ja": "酵素反応の保存と準定常近似"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use the closed dimensionless reaction E+S⇌C→E+P with k₁=10, k₋₁=k₂=1, S₀=1, C₀=P₀=0 and E₀=0.01 or 0.002. Then Kₘ=0.2, ε=E₀/(Kₘ+S₀)=1/120 or 1/600, and θ=E₀t ranges from 0 to 0.5. These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction.",
                  "ja": "有限格子の数値参照 閉鎖反応E+S⇌C→E+Pを無次元化し、k₁=10、k₋₁=k₂=1、S₀=1、C₀=P₀=0、E₀=0.01/0.002。Kₘ=0.2、ε=E₀/(Kₘ+S₀)=1/120,1/600、θ=E₀t∈[0,0.5]です。 2つの小εと固定反応定数だけの教育例です。εは尺度比であり、その値だけを厳密なQSSA誤差上界とはしません。θ≥0.02を初期層終了の証明とは呼ばず、生体内の反応・観測値へ外挿しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-enzyme-qssa-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-enzyme-qssa-ja"
                }
              },
              {
                "id": "problem-lotka-volterra",
                "name": {
                  "en": "Lotka–Volterra invariant and positivity — references and comparison conditions",
                  "ja": "Lotka–Volterra不変量と正値性：参照・比較条件"
                },
                "note": {
                  "en": "Measure state error against the independent reference, drift of H and the minimum saved population separately. The reference stage qualifies analytic Jacobians, Radau/BDF agreement, tolerance refinement and the identity dH/dt=0.",
                  "ja": "独立参照との状態誤差、Hのドリフト、保存された軌道の最小値を別々に測定。参照側では解析Jacobian、Radau/BDF差、刻み精度、Hの時間微分の恒等式を事前資格しています。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lotka-volterra/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lotka-volterra/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "lotka-volterra",
                "id": "lotka-volterra",
                "name": {
                  "en": "Lotka–Volterra invariant and positivity",
                  "ja": "Lotka–Volterra不変量と正値性"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant. This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity.",
                  "ja": "有限格子の数値参照 無次元の捕食者・被食者系x′=x(1−y)、y′=y(x−1)、初期値(1.2,0.8)、0≤t≤20。正の象限で不変量H=x−log x+y−log yを評価します。 1初期値・有限時間の固定比較です。連続系の閉軌道を引き込み極限周期とは呼びません。RK4の厳密な不変量保存、任意刻みでの正値性、長時間の構造保存は保証しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lotka-volterra-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lotka-volterra-ja"
                }
              },
              {
                "id": "problem-seir-linearization",
                "name": {
                  "en": "SEIR conservation and initial linearization — references and comparison conditions",
                  "ja": "SEIR保存則と初期線形化：参照・比較条件"
                },
                "note": {
                  "en": "Separate full-ODE integration error, population conservation and nonnegativity through t=20 from linearization-model error at 201 reference points on 0≤t≤1. Qualify scaled Jacobians, Radau/BDF agreement with an η² margin and the analytic full matrix exponential independently.",
                  "ja": "t≤20の全ODE積分誤差・人口保存・非負性と、0≤t≤1の201参照点での線形化モデル誤差を分けます。参照では両ηの尺度付きJacobian、Radau/BDF差とη²に対する余裕、解析的な全行列指数を別資格しています。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/seir-linearization/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/seir-linearization/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "seir-linearization",
                "id": "seir-linearization",
                "name": {
                  "en": "SEIR conservation and initial linearization",
                  "ja": "SEIR保存則と初期線形化"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows. These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed.",
                  "ja": "有限格子の数値参照 閉鎖人口S+E+I+R=1、β=0.6、σ=0.3、γ=0.2。η=10⁻⁴/5×10⁻⁵に対し(S,E,I,R)(0)=(1−2η,η,η,0)、0≤t≤20。出生・死亡・外部流入はありません。 2つの小初期感染量による固定係数の整合性比較です。早期線形化をt=20全体の厳密解と見なさず、単一の優勢モードで両モードを置き換えません。実流行の予測・統計的被覆・任意人口への一般保証は行いません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-seir-linearization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-seir-linearization-ja"
                }
              },
              {
                "id": "pinn-poisson",
                "name": {
                  "en": "Poisson PINN: independent grid error",
                  "ja": "1D Poisson PINNと独立格子誤差"
                },
                "note": {
                  "en": "Manufactured solution Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points.",
                  "ja": "製造解 無次元区間[0,1]で −uₓₓ=π²sin(πx)、u(0)=u(1)=0。中間層16素子・49実パラメータ、固定seed 8401–8403、学習64点と独立評価257点を用います。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pinn-poisson-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pinn-poisson-ja"
                }
              },
              {
                "id": "fno-periodic-heat",
                "name": {
                  "en": "Tiny FNO on held-out heat problems",
                  "ja": "小型FNOの問題単位検証"
                },
                "note": {
                  "en": "Analytic reference Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters.",
                  "ja": "解析解 周期区間[0,2π)、uₜ=νuₓₓ、T=0.25。同じ関数の点を分散させず、全46問題を学習24・検証6・未見ID8・νのOOD4・周波数のOOD4に分けます。2固定seed、93実パラメータです。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fno-periodic-heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fno-periodic-heat-ja"
                }
              },
              {
                "id": "enzyme-qssa",
                "name": {
                  "en": "Enzyme conservation and QSSA",
                  "ja": "酵素反応の保存と準定常近似"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use the closed dimensionless reaction E+S⇌C→E+P with k₁=10, k₋₁=k₂=1, S₀=1, C₀=P₀=0 and E₀=0.01 or 0.002. Then Kₘ=0.2, ε=E₀/(Kₘ+S₀)=1/120 or 1/600, and θ=E₀t ranges from 0 to 0.5.",
                  "ja": "有限格子の数値参照 閉鎖反応E+S⇌C→E+Pを無次元化し、k₁=10、k₋₁=k₂=1、S₀=1、C₀=P₀=0、E₀=0.01/0.002。Kₘ=0.2、ε=E₀/(Kₘ+S₀)=1/120,1/600、θ=E₀t∈[0,0.5]です。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-enzyme-qssa-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-enzyme-qssa-ja"
                }
              },
              {
                "id": "lotka-volterra",
                "name": {
                  "en": "Lotka–Volterra invariant and positivity",
                  "ja": "Lotka–Volterra不変量と正値性"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant.",
                  "ja": "有限格子の数値参照 無次元の捕食者・被食者系x′=x(1−y)、y′=y(x−1)、初期値(1.2,0.8)、0≤t≤20。正の象限で不変量H=x−log x+y−log yを評価します。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lotka-volterra-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lotka-volterra-ja"
                }
              },
              {
                "id": "seir-linearization",
                "name": {
                  "en": "SEIR conservation and initial linearization",
                  "ja": "SEIR保存則と初期線形化"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows.",
                  "ja": "有限格子の数値参照 閉鎖人口S+E+I+R=1、β=0.6、σ=0.3、γ=0.2。η=10⁻⁴/5×10⁻⁵に対し(S,E,I,R)(0)=(1−2η,η,η,0)、0≤t≤20。出生・死亡・外部流入はありません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-seir-linearization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-seir-linearization-ja"
                }
              },
              {
                "id": "validation-pinn-poisson",
                "name": {
                  "en": "Poisson PINN: independent grid error — references and checks",
                  "ja": "1D Poisson PINNと独立格子誤差：参照・検証"
                },
                "note": {
                  "en": "Independently qualify all 49 residual-Jacobian columns, loss-gradient coordinates and spatial derivatives. Save off-training solution error against sin(πx), PDE residual, boundary error and finite-difference error separately. Preserve actual convergence and accuracy decisions; a normal budget return is not convergence.",
                  "ja": "全49列の残差Jacobianと損失勾配、空間微分を別資格段階で独立照合。解析解sin(πx)に対する独立点誤差、PDE残差、境界値、FD誤差を別に保存します。収束・精度目標の実際の真偽を残し、正常な予算終了を収束と呼びません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=en#pinn-poisson-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=ja#pinn-poisson-ja-validation"
                }
              },
              {
                "context_execution_id": "pinn-poisson",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. It matches the single-sine common fixed input, but saved comparisons also contain composite-sine manufactured forcing. Zero Dirichlet boundaries do not make all sources identical.",
                  "ja": "製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 単一sin(πx)の共通固定入力とは一致しますが、保存比較図は複合正弦製造解も含みます。同じ零Dirichletでも全ソースが同一ではありません。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "context_execution_id": "pinn-poisson",
                "id": "pinn-poisson",
                "name": {
                  "en": "Poisson PINN: independent grid error",
                  "ja": "1D Poisson PINNと独立格子誤差"
                },
                "note": {
                  "en": "Manufactured solution Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible.",
                  "ja": "製造解 無次元区間[0,1]で −uₓₓ=π²sin(πx)、u(0)=u(1)=0。中間層16素子・49実パラメータ、固定seed 8401–8403、学習64点と独立評価257点を用います。 1つの滑らかなPoisson問題と3seedの固定予算実験です。小さい学習損失だけで独立点精度の達成や一般的なPINN学習成功を保証しません。未達目標も表示します。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pinn-poisson-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pinn-poisson-ja"
                }
              },
              {
                "id": "validation-fno-periodic-heat",
                "name": {
                  "en": "Tiny FNO on held-out heat problems — references and checks",
                  "ja": "小型FNOの問題単位検証：参照・検証"
                },
                "note": {
                  "en": "Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors.",
                  "ja": "全93実座標の損失勾配を2つの固定差分幅で照合し、Fourierブロックを直接DFTと比較。解析的な熱モード減衰に対する絶対・相対誤差、格子制限差、ID/OODを分離します。参照RMS≤10⁻¹²では相対誤差をNAとし、ゼロ・微小振幅では絶対誤差を保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=en#fno-periodic-heat-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=ja#fno-periodic-heat-ja-validation"
                }
              },
              {
                "context_execution_id": "fno-periodic-heat",
                "id": "sine-heat",
                "name": {
                  "en": "Heat / Fourier-mode decay",
                  "ja": "熱拡散／Fourierモードの減衰"
                },
                "note": {
                  "en": "Analytic reference Periodic unit interval; viscosity 0.02. The saved gallery matches periodic [0,1], 1+0.25sin(2πx), ν=0.02 and final time one; this does not assert a match to separate-frequency code checks. Physical inputs match, but the card’s point samples and the saved computation’s finite-volume cell averages/discrete grid are different representations.",
                  "ja": "解析解 単位区間の周期境界、拡散係数0.02。 保存ギャラリーの周期[0,1]、1+0.25sin(2πx)、ν=0.02、最終時刻1が一致します。別周波数のコード検査への一致は意味しません。 物理的な入力は一致しますが、参照カードの点値標本と保存計算の有限体積セル平均・離散格子は別表現です。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sine-heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sine-heat-ja"
                }
              },
              {
                "context_execution_id": "fno-periodic-heat",
                "id": "fno-periodic-heat",
                "name": {
                  "en": "Tiny FNO on held-out heat problems",
                  "ja": "小型FNOの問題単位検証"
                },
                "note": {
                  "en": "Analytic reference Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
                  "ja": "解析解 周期区間[0,2π)、uₜ=νuₓₓ、T=0.25。同じ関数の点を分散させず、全46問題を学習24・検証6・未見ID8・νのOOD4・周波数のOOD4に分けます。2固定seed、93実パラメータです。 固定された小型離散作用素の比較で、任意の解像度・分布に対する一般化やOOD精度を保証しません。N=64から32への差には非線形aliasingが含まれ、連続体離散化誤差とは呼びません。最適化収束と固定予算終了は別です。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fno-periodic-heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fno-periodic-heat-ja"
                }
              },
              {
                "id": "validation-enzyme-qssa",
                "name": {
                  "en": "Enzyme conservation and QSSA — references and checks",
                  "ja": "酵素反応の保存と準定常近似：参照・検証"
                },
                "note": {
                  "en": "Compare with independent full-system Radau/BDF references and an implicit scalar identity for the reduced equation. Check E+C=E₀, S+C+P=1, positivity and actual acceptance, rejection and Newton work. Retain both all-time errors including the initial layer and errors on the declared θ≥0.02 window.",
                  "ja": "独立な全系Radau/BDF参照、縮約式の陰的スカラー恒等式、E+C=E₀とS+C+P=1、正値性、実際の採用・棄却・Newton作業を照合。初期層を含む全時間と、事前指定θ≥0.02の近似誤差を別保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=en#enzyme-qssa-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/enzyme-qssa/?lang=ja#enzyme-qssa-ja-validation"
                }
              },
              {
                "context_execution_id": "enzyme-qssa",
                "id": "enzyme-qssa",
                "name": {
                  "en": "Enzyme conservation and QSSA",
                  "ja": "酵素反応の保存と準定常近似"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use the closed dimensionless reaction E+S⇌C→E+P with k₁=10, k₋₁=k₂=1, S₀=1, C₀=P₀=0 and E₀=0.01 or 0.002. Then Kₘ=0.2, ε=E₀/(Kₘ+S₀)=1/120 or 1/600, and θ=E₀t ranges from 0 to 0.5. These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction.",
                  "ja": "有限格子の数値参照 閉鎖反応E+S⇌C→E+Pを無次元化し、k₁=10、k₋₁=k₂=1、S₀=1、C₀=P₀=0、E₀=0.01/0.002。Kₘ=0.2、ε=E₀/(Kₘ+S₀)=1/120,1/600、θ=E₀t∈[0,0.5]です。 2つの小εと固定反応定数だけの教育例です。εは尺度比であり、その値だけを厳密なQSSA誤差上界とはしません。θ≥0.02を初期層終了の証明とは呼ばず、生体内の反応・観測値へ外挿しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-enzyme-qssa-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-enzyme-qssa-ja"
                }
              },
              {
                "id": "validation-lotka-volterra",
                "name": {
                  "en": "Lotka–Volterra invariant and positivity — references and checks",
                  "ja": "Lotka–Volterra不変量と正値性：参照・検証"
                },
                "note": {
                  "en": "Measure state error against the independent reference, drift of H and the minimum saved population separately. The reference stage qualifies analytic Jacobians, Radau/BDF agreement, tolerance refinement and the identity dH/dt=0.",
                  "ja": "独立参照との状態誤差、Hのドリフト、保存された軌道の最小値を別々に測定。参照側では解析Jacobian、Radau/BDF差、刻み精度、Hの時間微分の恒等式を事前資格しています。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lotka-volterra/?lang=en#lotka-volterra-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lotka-volterra/?lang=ja#lotka-volterra-ja-validation"
                }
              },
              {
                "context_execution_id": "lotka-volterra",
                "id": "lotka-volterra",
                "name": {
                  "en": "Lotka–Volterra invariant and positivity",
                  "ja": "Lotka–Volterra不変量と正値性"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use the dimensionless predator–prey equations x′=x(1−y), y′=y(x−1), initial state (1.2,0.8) and 0≤t≤20. Evaluate H=x−log x+y−log y only in the positive quadrant. This is a finite-time comparison for one initial state. The continuum closed orbit is not an attracting limit cycle. RK4 is not claimed to preserve H exactly, maintain positivity at arbitrary steps or guarantee long-time geometric fidelity.",
                  "ja": "有限格子の数値参照 無次元の捕食者・被食者系x′=x(1−y)、y′=y(x−1)、初期値(1.2,0.8)、0≤t≤20。正の象限で不変量H=x−log x+y−log yを評価します。 1初期値・有限時間の固定比較です。連続系の閉軌道を引き込み極限周期とは呼びません。RK4の厳密な不変量保存、任意刻みでの正値性、長時間の構造保存は保証しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lotka-volterra-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lotka-volterra-ja"
                }
              },
              {
                "id": "validation-seir-linearization",
                "name": {
                  "en": "SEIR conservation and initial linearization — references and checks",
                  "ja": "SEIR保存則と初期線形化：参照・検証"
                },
                "note": {
                  "en": "Separate full-ODE integration error, population conservation and nonnegativity through t=20 from linearization-model error at 201 reference points on 0≤t≤1. Qualify scaled Jacobians, Radau/BDF agreement with an η² margin and the analytic full matrix exponential independently.",
                  "ja": "t≤20の全ODE積分誤差・人口保存・非負性と、0≤t≤1の201参照点での線形化モデル誤差を分けます。参照では両ηの尺度付きJacobian、Radau/BDF差とη²に対する余裕、解析的な全行列指数を別資格しています。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/seir-linearization/?lang=en#seir-linearization-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/seir-linearization/?lang=ja#seir-linearization-ja-validation"
                }
              },
              {
                "context_execution_id": "seir-linearization",
                "id": "seir-linearization",
                "name": {
                  "en": "SEIR conservation and initial linearization",
                  "ja": "SEIR保存則と初期線形化"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows. These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed.",
                  "ja": "有限格子の数値参照 閉鎖人口S+E+I+R=1、β=0.6、σ=0.3、γ=0.2。η=10⁻⁴/5×10⁻⁵に対し(S,E,I,R)(0)=(1−2η,η,η,0)、0≤t≤20。出生・死亡・外部流入はありません。 2つの小初期感染量による固定係数の整合性比較です。早期線形化をt=20全体の厳密解と見なさず、単一の優勢モードで両モードを置き換えません。実流行の予測・統計的被覆・任意人口への一般保証は行いません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-seir-linearization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-seir-linearization-ja"
                }
              },
              {
                "context_chapter_id": "validation-small-models",
                "id": "problem-poisson-1d-dirichlet",
                "name": {
                  "en": "1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions",
                  "ja": "1次元Poisson・Dirichlet製造解：参照・比較条件"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Use manufactured sine solutions, the composite-sine comparison and discrete residuals with zero Dirichlet endpoints. The single sin(πx) reference does not represent every forcing variant. Independently qualify all 49 residual-Jacobian columns, loss-gradient coordinates and spatial derivatives. Save off-training solution error against sin(πx), PDE residual, boundary error and finite-difference error separately. Preserve actual convergence and accuracy decisions; a normal budget return is not convergence.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 零Dirichlet境界の製造正弦解、複合正弦の比較例、および離散残差で確認します。単一sin(πx)の参照カードが全ソース条件を表すわけではありません。 全49列の残差Jacobianと損失勾配、空間微分を別資格段階で独立照合。解析解sin(πx)に対する独立点誤差、PDE残差、境界値、FD誤差を別に保存します。収束・精度目標の実際の真偽を残し、正常な予算終了を収束と呼びません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-small-models",
                "context_problem_id": "poisson-1d-dirichlet",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. It matches the single-sine common fixed input, but saved comparisons also contain composite-sine manufactured forcing. Zero Dirichlet boundaries do not make all sources identical.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 単一sin(πx)の共通固定入力とは一致しますが、保存比較図は複合正弦製造解も含みます。同じ零Dirichletでも全ソースが同一ではありません。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "context_chapter_id": "validation-small-models",
                "context_problem_id": "poisson-1d-dirichlet",
                "id": "pinn-poisson",
                "name": {
                  "en": "Poisson PINN: independent grid error",
                  "ja": "1D Poisson PINNと独立格子誤差"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Manufactured solution Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 製造解 無次元区間[0,1]で −uₓₓ=π²sin(πx)、u(0)=u(1)=0。中間層16素子・49実パラメータ、固定seed 8401–8403、学習64点と独立評価257点を用います。 1つの滑らかなPoisson問題と3seedの固定予算実験です。小さい学習損失だけで独立点精度の達成や一般的なPINN学習成功を保証しません。未達目標も表示します。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pinn-poisson-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pinn-poisson-ja"
                }
              },
              {
                "context_chapter_id": "validation-small-models",
                "id": "problem-heat-periodic",
                "name": {
                  "en": "Periodic Fourier-mode heat decay — references and comparison conditions",
                  "ja": "周期Fourierモードの熱拡散：参照・比較条件"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Analytic exponential decay of a periodic Fourier mode is the standard. Distinguish the saved figure's amplitude 0.25 and viscosity 0.02 from code checks using other frequencies. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 周期区間の単一Fourierモードの指数減衰が解析基準です。保存図の振幅0.25・粘性0.02の条件を、別周波数のコード検査と区別します。 全93実座標の損失勾配を2つの固定差分幅で照合し、Fourierブロックを直接DFTと比較。解析的な熱モード減衰に対する絶対・相対誤差、格子制限差、ID/OODを分離します。参照RMS≤10⁻¹²では相対誤差をNAとし、ゼロ・微小振幅では絶対誤差を保存します。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-small-models",
                "context_problem_id": "heat-periodic",
                "id": "sine-heat",
                "name": {
                  "en": "Heat / Fourier-mode decay",
                  "ja": "熱拡散／Fourierモードの減衰"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Analytic reference Periodic unit interval; viscosity 0.02. The saved gallery matches periodic [0,1], 1+0.25sin(2πx), ν=0.02 and final time one; this does not assert a match to separate-frequency code checks. Physical inputs match, but the card’s point samples and the saved computation’s finite-volume cell averages/discrete grid are different representations.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 解析解 単位区間の周期境界、拡散係数0.02。 保存ギャラリーの周期[0,1]、1+0.25sin(2πx)、ν=0.02、最終時刻1が一致します。別周波数のコード検査への一致は意味しません。 物理的な入力は一致しますが、参照カードの点値標本と保存計算の有限体積セル平均・離散格子は別表現です。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sine-heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sine-heat-ja"
                }
              },
              {
                "context_chapter_id": "validation-small-models",
                "context_problem_id": "heat-periodic",
                "id": "fno-periodic-heat",
                "name": {
                  "en": "Tiny FNO on held-out heat problems",
                  "ja": "小型FNOの問題単位検証"
                },
                "note": {
                  "en": "Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks. Analytic reference Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
                  "ja": "Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。 解析解 周期区間[0,2π)、uₜ=νuₓₓ、T=0.25。同じ関数の点を分散させず、全46問題を学習24・検証6・未見ID8・νのOOD4・周波数のOOD4に分けます。2固定seed、93実パラメータです。 固定された小型離散作用素の比較で、任意の解像度・分布に対する一般化やOOD精度を保証しません。N=64から32への差には非線形aliasingが含まれ、連続体離散化誤差とは呼びません。最適化収束と固定予算終了は別です。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fno-periodic-heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fno-periodic-heat-ja"
                }
              }
            ]
          },
          "id": "validation-small-models",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Study a Poisson PINN, periodic-heat FNO and enzyme, predator–prey and SEIR systems under fixed budgets. Original learning and approximation goals remain separate from reproduction checks.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 Poisson PINN・周期熱FNOと、酵素・捕食被食・SEIRを固定予算で調べます。学習/近似の元精度目標と再現検査を区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-small-models/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-small-models/"
        },
        "title": {
          "en": "Small learned models and independently checked biological ODEs",
          "ja": "小型学習モデルと生物ODEの独立検証"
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
        "pointer": "/chapters/validation-small-models",
        "record_sha256": "0775a27dc1f09a9f234db630d67859e46bb0e9d7bd1218e6a36a97d1067f7027",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-small-models/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-small-models/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Small learned models and independently checked biological ODEs\". Linked methods: L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Classical RK4; Classical RK4; Classical RK4; PINNs and neural operators; Thomas tridiagonal elimination; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Classical RK4. Scope of linked resources: Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error. Linked equations: Michaelis–Menten and full enzyme kinetics; Lotka–Volterra predator–prey; Closed SEIR compartment model; Closed SEIR compartment model; This execution’s formulation and conditions; Poisson / Laplace equations; This execution’s formulation and conditions; Heat / diffusion equation; This execution’s formulation and conditions; Michaelis–Menten and full enzyme kinetics; This execution’s formulation and conditions; Lotka–Volterra predator–prey; This execution’s formulation and conditions. Scope of linked resources: Enzyme saturation; the full mass-action system resolves the transient complex C, while the rate law eliminates a fast variable. The 1913 rapid-equilibrium interpretation and the 1925 quasi-steady-state derivation must remain distinct. Scoped executed example: These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction. Use the closed dimensionless reaction E+S⇌C→E+P with k₁=10, k₋₁=k₂=1, S₀=1, C₀=P₀=0 and E₀=0.01 or 0.002. Then Kₘ=0.2, ε=E₀/(Kₘ+S₀)=1/120 or 1/600, and θ=E₀t ranges from 0 to 0.5. Linked references: Enzyme conservation and QSSA — references and comparison conditions; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity — references and comparison conditions; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization — references and comparison conditions; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error — references and checks; Poisson / manufactured sine; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems — references and checks; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA — references and checks; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity — references and checks; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization — references and checks; SEIR conservation and initial linearization; 1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions; Poisson / manufactured sine; Poisson PINN: independent grid error; Periodic Fourier-mode heat decay — references and comparison conditions; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems. Scope of linked resources: Compare with independent full-system Radau/BDF references and an implicit scalar identity for the reduced equation. Check E+C=E₀, S+C+P=1, positivity and actual acceptance, rejection and Newton work. Retain both all-time errors including the initial layer and errors on the declared θ≥0.02 window. Linked code: Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; 1D Poisson / smooth Dirichlet manufactured solutions — code and validation status; Periodic Fourier-mode heat decay — code and validation status. Scope of linked resources: Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism. Linked figures: Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; 1D Poisson / smooth Dirichlet manufactured solutions; Periodic Fourier-mode heat decay. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Small learned models and independently checked biological ODEs",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-small-models"
    },
    "coverage": "Resource metadata for chapter validation-small-models. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_small_models.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-small-models-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Small learned models and independently checked biological ODEs\". Linked methods: L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Classical RK4; Classical RK4; Classical RK4; PINNs and neural operators; Thomas tridiagonal elimination; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Classical RK4. Scope of linked resources: Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error. Linked equations: Michaelis–Menten and full enzyme kinetics; Lotka–Volterra predator–prey; Closed SEIR compartment model; Closed SEIR compartment model; This execution’s formulation and conditions; Poisson / Laplace equations; This execution’s formulation and conditions; Heat / diffusion equation; This execution’s formulation and conditions; Michaelis–Menten and full enzyme kinetics; This execution’s formulation and conditions; Lotka–Volterra predator–prey; This execution’s formulation and conditions. Scope of linked resources: Enzyme saturation; the full mass-action system resolves the transient complex C, while the rate law eliminates a fast variable. The 1913 rapid-equilibrium interpretation and the 1925 quasi-steady-state derivation must remain distinct. Scoped executed example: These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction. Use the closed dimensionless reaction E+S⇌C→E+P with k₁=10, k₋₁=k₂=1, S₀=1, C₀=P₀=0 and E₀=0.01 or 0.002. Then Kₘ=0.2, ε=E₀/(Kₘ+S₀)=1/120 or 1/600, and θ=E₀t ranges from 0 to 0.5. Linked references: Enzyme conservation and QSSA — references and comparison conditions; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity — references and comparison conditions; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization — references and comparison conditions; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error — references and checks; Poisson / manufactured sine; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems — references and checks; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA — references and checks; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity — references and checks; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization — references and checks; SEIR conservation and initial linearization; 1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions; Poisson / manufactured sine; Poisson PINN: independent grid error; Periodic Fourier-mode heat decay — references and comparison conditions; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems. Scope of linked resources: Compare with independent full-system Radau/BDF references and an implicit scalar identity for the reduced equation. Check E+C=E₀, S+C+P=1, positivity and actual acceptance, rejection and Newton work. Retain both all-time errors including the initial layer and errors on the declared θ≥0.02 window. Linked code: Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; 1D Poisson / smooth Dirichlet manufactured solutions — code and validation status; Periodic Fourier-mode heat decay — code and validation status. Scope of linked resources: Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism. Linked figures: Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; 1D Poisson / smooth Dirichlet manufactured solutions; Periodic Fourier-mode heat decay. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-small-models",
          "小型学習モデルと生物ODEの独立検証",
          "Small learned models and independently checked biological ODEs",
          "nma-chapter-validation-small-models"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Small learned models and independently checked biological ODEs",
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
  "id": "nma-chapter-validation-small-models",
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
    "validation-small-models",
    "小型学習モデルと生物ODEの独立検証",
    "Small learned models and independently checked biological ODEs",
    "nma-chapter-validation-small-models"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Small learned models and independently checked biological ODEs",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-small-models",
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

# Small learned models and independently checked biological ODEs

NaN metadata entry for the chapter "Small learned models and independently checked biological ODEs". Linked methods: L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Classical RK4; Classical RK4; Classical RK4; PINNs and neural operators; Thomas tridiagonal elimination; L-stable SDIRK2; Adaptive SDIRK2 / step doubling; Armijo-damped Newton; Classical RK4. Scope of linked resources: Integrate all four states with SDIRK2 step doubling, using the same weighted L∞ residual for Newton convergence and Armijo backtracking. Evolve the reduced Michaelis–Menten equation separately with RK4 in θ, keeping integration error distinct from model-reduction error. Linked equations: Michaelis–Menten and full enzyme kinetics; Lotka–Volterra predator–prey; Closed SEIR compartment model; Closed SEIR compartment model; This execution’s formulation and conditions; Poisson / Laplace equations; This execution’s formulation and conditions; Heat / diffusion equation; This execution’s formulation and conditions; Michaelis–Menten and full enzyme kinetics; This execution’s formulation and conditions; Lotka–Volterra predator–prey; This execution’s formulation and conditions. Scope of linked resources: Enzyme saturation; the full mass-action system resolves the transient complex C, while the rate law eliminates a fast variable. The 1913 rapid-equilibrium interpretation and the 1925 quasi-steady-state derivation must remain distinct. Scoped executed example: These two small-ε fixed-rate examples are educational. ε is a scale ratio, not itself a certified QSSA error bound. The θ≥0.02 window is not a proof that the initial layer has ended, and the calculation is not an in-vivo prediction. Use the closed dimensionless reaction E+S⇌C→E+P with k₁=10, k₋₁=k₂=1, S₀=1, C₀=P₀=0 and E₀=0.01 or 0.002. Then Kₘ=0.2, ε=E₀/(Kₘ+S₀)=1/120 or 1/600, and θ=E₀t ranges from 0 to 0.5. Linked references: Enzyme conservation and QSSA — references and comparison conditions; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity — references and comparison conditions; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization — references and comparison conditions; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error — references and checks; Poisson / manufactured sine; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems — references and checks; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA — references and checks; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity — references and checks; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization — references and checks; SEIR conservation and initial linearization; 1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions; Poisson / manufactured sine; Poisson PINN: independent grid error; Periodic Fourier-mode heat decay — references and comparison conditions; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems. Scope of linked resources: Compare with independent full-system Radau/BDF references and an implicit scalar identity for the reduced equation. Check E+C=E₀, S+C+P=1, positivity and actual acceptance, rejection and Newton work. Retain both all-time errors including the initial layer and errors on the declared θ≥0.02 window. Linked code: Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; 1D Poisson / smooth Dirichlet manufactured solutions — code and validation status; Periodic Fourier-mode heat decay — code and validation status. Scope of linked resources: Separate the initial layer, integration error and QSSA modeling error in a four-state enzyme mechanism. Linked figures: Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; Poisson PINN: independent grid error; Tiny FNO on held-out heat problems; Enzyme conservation and QSSA; Lotka–Volterra invariant and positivity; SEIR conservation and initial linearization; 1D Poisson / smooth Dirichlet manufactured solutions; Periodic Fourier-mode heat decay. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-small-models
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-small-models
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

小型学習モデルと生物ODEの独立検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
