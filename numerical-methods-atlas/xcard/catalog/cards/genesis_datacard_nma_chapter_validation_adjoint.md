---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Adjoints through time steps, folds and distributed coefficients\". Linked methods: Implicit differentiation and adjoint methods; Backward Euler; Thomas tridiagonal elimination; Implicit differentiation and adjoint methods; Restarted GMRES; Centered spatial difference; Armijo-damped Newton; Implicit differentiation and adjoint methods; Restarted GMRES; Centered spatial difference; Armijo-damped Newton; Implicit differentiation and adjoint methods; Backward Euler; Thomas tridiagonal elimination; Restarted GMRES; Centered spatial difference; Armijo-damped Newton. Scope of linked resources: Thomas solves B u_next=u_current+dt theta b; reverse solves use B transpose. Save checkpoints every16steps and replay one block in the original order. Serialize and release the full trajectory before the separate checkpoint ownership window. Linked equations: Heat / diffusion equation; Bratu nonlinear boundary-value problem; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; Heat / diffusion equation; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions. Scope of linked resources: A representative constant-diffusivity form: mode decay, time integration and boundaries. Dimensionless x in [0,1], fixed zero Dirichlet endpoints, 7/15 interior nodes and 64/128/256 time steps to T=.1; kappa=.1 and theta=.2. Coordinate transposes include explicit objective h weights. Linked references: Discrete diffusion adjoint and checkpoint replay — references and comparison conditions; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Bratu sensitivity near the discrete fold — references and comparison conditions; Discrete Bratu shooting, tangent and adjoint references near a fold; Matrix-free VJP for distributed Bratu coefficients — references and comparison conditions; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Discrete Bratu shooting, tangent and adjoint references near a fold; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients; Discrete diffusion adjoint and checkpoint replay — references and checks; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Bratu sensitivity near the discrete fold — references and checks; Discrete Bratu shooting, tangent and adjoint references near a fold; Matrix-free VJP for distributed Bratu coefficients — references and checks; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients. Scope of linked resources: Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Linked code: Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients. Scope of linked resources: Reverse the actual backward-Euler map and compare tangent derivatives, independent high-precision modes and block replay. Linked figures: Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-adjoint",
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
      "en": "Adjoints through time steps, folds and distributed coefficients",
      "ja": "時間離散・fold近傍・分布係数の随伴"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-adjoint. See the original record for evidence and limitations."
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
        "id": "validation-adjoint",
        "resource_navigation": {
          "groups": {
            "code": [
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
              }
            ],
            "equations": [
              {
                "context_problem_id": "diffusion-discrete-adjoint",
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries. Dimensionless x in [0,1], fixed zero Dirichlet endpoints, 7/15 interior nodes and 64/128/256 time steps to T=.1; kappa=.1 and theta=.2. Coordinate transposes include explicit objective h weights.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。 無次元x∈[0,1]、u(0,t)=u(1,t)=0。内点7/15、時間step64/128/256、T=.1。κ=.1、θ=.2。目的関数のh重みを含む座標転置です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              },
              {
                "context_problem_id": "bratu-fold-sensitivity",
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. 31/63 interior nodes; gaps .1/.01/.001 below the discrete-fold anchor. Every state starts at zero on the lower branch. Parse each lambda string once to binary float; the Decimal oracle evaluates exactly that float.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。 内点31/63、離散fold anchorとの差.1/.01/.001。各状態は零初期値からの下枝。λの文字列を一度binary floatへ変換し、参照はその正確な値をDecimalで評価します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "context_problem_id": "bratu-distributed-vjp",
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. 63 interior nodes; a(x)=2+B theta with theta=.2sin(2pi xi)+.1cos(pi xi). State/sensitivity have fixed zero Dirichlet endpoints; endpoint coefficient controls are not fixed zero.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。 内点63、a(x)=2+Bθ、θ=.2sin(2πξ)+.1cos(πξ)。uと感度は固定零Dirichlet境界ですが、係数の両端controlは固定零ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "id": "formulation-diffusion-discrete-adjoint",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Thomas solves B u_next=u_current+dt theta b; reverse solves use B transpose. Save checkpoints every16steps and replay one block in the original order. Serialize and release the full trajectory before the separate checkpoint ownership window.",
                  "ja": "ThomasでB u次=u現在+dt θbを解き、Bの転置を逆順に解きます。16stepごとにcheckpointを保存し、1blockを同じ順で再計算します。full配列を保存・解放した後で別の所有期間を測ります。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=en#diffusion-discrete-adjoint-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=ja#diffusion-discrete-adjoint-ja-algorithm"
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
                "id": "formulation-bratu-fold-sensitivity",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Analytic Jv, Poisson-Thomas right preconditioning and the preserved GMRES body solve tangents/adjoints. Save every rtol, returned candidate, true residual, termination and roundoff scale. Qualify the discrete oracle through shooting and separate high-precision Thomas-Newton. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "解析Jv、Poisson-Thomas右前処理、固定GMRES本体で接線と随伴を解きます。全rtol・最終候補・true residual・終了状態・丸めscaleを保存します。shootingと別の高精度Thomas-Newtonで離散参照を資格します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en#bratu-fold-sensitivity-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja#bratu-fold-sensitivity-ja-algorithm"
                }
              },
              {
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "id": "formulation-bratu-distributed-vjp",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Bv uses local gather and B transpose scatter-add. Primary solves use Jv without an n-by-m matrix. One shared Poisson factor serves the one/three-objective runs on the same state. Dense hats and m tangent RHS are allowed only in the separate reference window. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "Bvは局所gather、B転置はscatter-add。一次実装はn×m行列を作らずJvで解き、同一状態の1/3目的関数で実際に1個のPoisson因子を共有します。別の参照期間のみdense hatとm本の接線RHSを許可します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=en#bratu-distributed-vjp-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=ja#bratu-distributed-vjp-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "diffusion-discrete-adjoint",
                "image": {
                  "caption": {
                    "en": "Discrete diffusion adjoint and checkpoint replay. Preview from actual saved numerical data for a one-dimensional problem.",
                    "ja": "時間離散拡散の随伴とcheckpoint。実際の保存数値データの縮小図で、1次元問題です。"
                  },
                  "height": 645,
                  "sha256": "509aa302e0f76569e3c506a680afd381593edc73f6cef82e07a829c467d2fc23",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint-preview.png",
                  "width": 1030
                },
                "name": {
                  "en": "Discrete diffusion adjoint and checkpoint replay",
                  "ja": "時間離散拡散の随伴とcheckpoint"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/diffusion-discrete-adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/diffusion-discrete-adjoint/?lang=ja"
                }
              },
              {
                "id": "bratu-fold-sensitivity",
                "image": {
                  "caption": {
                    "en": "Bratu sensitivity near the discrete fold. Preview from actual saved numerical data for a one-dimensional problem.",
                    "ja": "離散fold近傍のBratu感度。実際の保存数値データの縮小図で、1次元問題です。"
                  },
                  "height": 643,
                  "sha256": "99700121735f00cb3e4207a2e2d27236770b928d8cb547ff5893d81cda75fc28",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity-preview.png",
                  "width": 1067
                },
                "name": {
                  "en": "Bratu sensitivity near the discrete fold",
                  "ja": "離散fold近傍のBratu感度"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=ja"
                }
              },
              {
                "id": "bratu-distributed-vjp",
                "image": {
                  "caption": {
                    "en": "Matrix-free VJP for distributed Bratu coefficients. Preview from actual saved numerical data for a one-dimensional problem.",
                    "ja": "分布係数Bratuの行列非形成VJP。実際の保存数値データの縮小図で、1次元問題です。"
                  },
                  "height": 645,
                  "sha256": "35e108b2ceca8fca74577a9858ac1bda6a5a8cf04c1e68810b90308f39c77ad0",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp-preview.png",
                  "width": 1068
                },
                "name": {
                  "en": "Matrix-free VJP for distributed Bratu coefficients",
                  "ja": "分布係数Bratuの行列非形成VJP"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-distributed-vjp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-distributed-vjp/?lang=ja"
                }
              },
              {
                "id": "diffusion-discrete-adjoint",
                "image": {
                  "caption": {
                    "en": "Discrete diffusion adjoint and checkpoint replay: saved validation figure for this execution.",
                    "ja": "時間離散拡散の随伴とcheckpoint：この実行例の保存済み検証図。"
                  },
                  "height": 1109,
                  "kind": "case-validation",
                  "sha256": "acea428c2a5451bf7f9af8238c0fe3a41efa89178960bd8b97efee04f72d1f20",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png",
                  "width": 1562
                },
                "name": {
                  "en": "Discrete diffusion adjoint and checkpoint replay",
                  "ja": "時間離散拡散の随伴とcheckpoint"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "diffusion-discrete-adjoint",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png"
                }
              },
              {
                "id": "bratu-fold-sensitivity",
                "image": {
                  "caption": {
                    "en": "Bratu sensitivity near the discrete fold: saved validation figure for this execution.",
                    "ja": "離散fold近傍のBratu感度：この実行例の保存済み検証図。"
                  },
                  "height": 1109,
                  "kind": "case-validation",
                  "sha256": "3737963ef529d6e392bbbcd7b3a9cb4e0e50c85ee51bc996cab879d7a2d06678",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png",
                  "width": 1562
                },
                "name": {
                  "en": "Bratu sensitivity near the discrete fold",
                  "ja": "離散fold近傍のBratu感度"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "bratu-fold-sensitivity",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png"
                }
              },
              {
                "id": "bratu-distributed-vjp",
                "image": {
                  "caption": {
                    "en": "Matrix-free VJP for distributed Bratu coefficients: saved validation figure for this execution.",
                    "ja": "分布係数Bratuの行列非形成VJP：この実行例の保存済み検証図。"
                  },
                  "height": 1111,
                  "kind": "case-validation",
                  "sha256": "0ac69bd544a89a7f831f8b4f1a5a5beccd853d70523b5d99c96aab49f70acef3",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png",
                  "width": 1562
                },
                "name": {
                  "en": "Matrix-free VJP for distributed Bratu coefficients",
                  "ja": "分布係数Bratuの行列非形成VJP"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "bratu-distributed-vjp",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "diffusion-discrete-adjoint",
                "id": "adjoint",
                "name": {
                  "en": "Implicit differentiation and adjoint methods",
                  "ja": "陰関数微分・随伴法"
                },
                "note": {
                  "en": "Thomas solves B u_next=u_current+dt theta b; reverse solves use B transpose. Save checkpoints every16steps and replay one block in the original order. Serialize and release the full trajectory before the separate checkpoint ownership window.",
                  "ja": "ThomasでB u次=u現在+dt θbを解き、Bの転置を逆順に解きます。16stepごとにcheckpointを保存し、1blockを同じ順で再計算します。full配列を保存・解放した後で別の所有期間を測ります。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=ja"
                }
              },
              {
                "context_problem_id": "diffusion-discrete-adjoint",
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "note": {
                  "en": "Thomas solves B u_next=u_current+dt theta b; reverse solves use B transpose. Save checkpoints every16steps and replay one block in the original order. Serialize and release the full trajectory before the separate checkpoint ownership window.",
                  "ja": "ThomasでB u次=u現在+dt θbを解き、Bの転置を逆順に解きます。16stepごとにcheckpointを保存し、1blockを同じ順で再計算します。full配列を保存・解放した後で別の所有期間を測ります。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "diffusion-discrete-adjoint",
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "note": {
                  "en": "Thomas solves B u_next=u_current+dt theta b; reverse solves use B transpose. Save checkpoints every16steps and replay one block in the original order. Serialize and release the full trajectory before the separate checkpoint ownership window.",
                  "ja": "ThomasでB u次=u現在+dt θbを解き、Bの転置を逆順に解きます。16stepごとにcheckpointを保存し、1blockを同じ順で再計算します。full配列を保存・解放した後で別の所有期間を測ります。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-fold-sensitivity",
                "id": "adjoint",
                "name": {
                  "en": "Implicit differentiation and adjoint methods",
                  "ja": "陰関数微分・随伴法"
                },
                "note": {
                  "en": "Analytic Jv, Poisson-Thomas right preconditioning and the preserved GMRES body solve tangents/adjoints. Save every rtol, returned candidate, true residual, termination and roundoff scale. Qualify the discrete oracle through shooting and separate high-precision Thomas-Newton. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "解析Jv、Poisson-Thomas右前処理、固定GMRES本体で接線と随伴を解きます。全rtol・最終候補・true residual・終了状態・丸めscaleを保存します。shootingと別の高精度Thomas-Newtonで離散参照を資格します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-fold-sensitivity",
                "id": "gmres",
                "name": {
                  "en": "Restarted GMRES",
                  "ja": "再始動GMRES"
                },
                "note": {
                  "en": "Analytic Jv, Poisson-Thomas right preconditioning and the preserved GMRES body solve tangents/adjoints. Save every rtol, returned candidate, true residual, termination and roundoff scale. Qualify the discrete oracle through shooting and separate high-precision Thomas-Newton. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "解析Jv、Poisson-Thomas右前処理、固定GMRES本体で接線と随伴を解きます。全rtol・最終候補・true residual・終了状態・丸めscaleを保存します。shootingと別の高精度Thomas-Newtonで離散参照を資格します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-fold-sensitivity",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Analytic Jv, Poisson-Thomas right preconditioning and the preserved GMRES body solve tangents/adjoints. Save every rtol, returned candidate, true residual, termination and roundoff scale. Qualify the discrete oracle through shooting and separate high-precision Thomas-Newton. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "解析Jv、Poisson-Thomas右前処理、固定GMRES本体で接線と随伴を解きます。全rtol・最終候補・true residual・終了状態・丸めscaleを保存します。shootingと別の高精度Thomas-Newtonで離散参照を資格します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-fold-sensitivity",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "Analytic Jv, Poisson-Thomas right preconditioning and the preserved GMRES body solve tangents/adjoints. Save every rtol, returned candidate, true residual, termination and roundoff scale. Qualify the discrete oracle through shooting and separate high-precision Thomas-Newton. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "解析Jv、Poisson-Thomas右前処理、固定GMRES本体で接線と随伴を解きます。全rtol・最終候補・true residual・終了状態・丸めscaleを保存します。shootingと別の高精度Thomas-Newtonで離散参照を資格します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-distributed-vjp",
                "id": "adjoint",
                "name": {
                  "en": "Implicit differentiation and adjoint methods",
                  "ja": "陰関数微分・随伴法"
                },
                "note": {
                  "en": "Bv uses local gather and B transpose scatter-add. Primary solves use Jv without an n-by-m matrix. One shared Poisson factor serves the one/three-objective runs on the same state. Dense hats and m tangent RHS are allowed only in the separate reference window. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "Bvは局所gather、B転置はscatter-add。一次実装はn×m行列を作らずJvで解き、同一状態の1/3目的関数で実際に1個のPoisson因子を共有します。別の参照期間のみdense hatとm本の接線RHSを許可します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-distributed-vjp",
                "id": "gmres",
                "name": {
                  "en": "Restarted GMRES",
                  "ja": "再始動GMRES"
                },
                "note": {
                  "en": "Bv uses local gather and B transpose scatter-add. Primary solves use Jv without an n-by-m matrix. One shared Poisson factor serves the one/three-objective runs on the same state. Dense hats and m tangent RHS are allowed only in the separate reference window. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "Bvは局所gather、B転置はscatter-add。一次実装はn×m行列を作らずJvで解き、同一状態の1/3目的関数で実際に1個のPoisson因子を共有します。別の参照期間のみdense hatとm本の接線RHSを許可します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-distributed-vjp",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Bv uses local gather and B transpose scatter-add. Primary solves use Jv without an n-by-m matrix. One shared Poisson factor serves the one/three-objective runs on the same state. Dense hats and m tangent RHS are allowed only in the separate reference window. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "Bvは局所gather、B転置はscatter-add。一次実装はn×m行列を作らずJvで解き、同一状態の1/3目的関数で実際に1個のPoisson因子を共有します。別の参照期間のみdense hatとm本の接線RHSを許可します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-distributed-vjp",
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "note": {
                  "en": "Bv uses local gather and B transpose scatter-add. Primary solves use Jv without an n-by-m matrix. One shared Poisson factor serves the one/three-objective runs on the same state. Dense hats and m tangent RHS are allowed only in the separate reference window. R2 uses a general near-neighbor-difference association in binary64 Jv; the original nonlinear residual,GMRES and tolerances are unchanged. R3 expands only stateNewtoncorrections ashi+lo,direct9productresidual and3productstateupdate. Physicalstates stayfloat64;derivative/adjointGMRES staysordinary.",
                  "ja": "Bvは局所gather、B転置はscatter-add。一次実装はn×m行列を作らずJvで解き、同一状態の1/3目的関数で実際に1個のPoisson因子を共有します。別の参照期間のみdense hatとm本の接線RHSを許可します。 R2は同じfloat64の隣接差を先に取る一般Jvで、元の非線形残差・GMRES・許容差は変更しません。 R3は状態Newton補正だけをhi+loで保持し、直接9積残差と3積状態更新を使います。物理状態はfloat64、感度/随伴GMRESは旧方式です。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "id": "adjoint",
                "name": {
                  "en": "Implicit differentiation and adjoint methods",
                  "ja": "陰関数微分・随伴法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=ja"
                }
              },
              {
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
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
                "id": "gmres",
                "name": {
                  "en": "Restarted GMRES",
                  "ja": "再始動GMRES"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=ja"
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
              }
            ],
            "references": [
              {
                "id": "problem-diffusion-discrete-adjoint",
                "name": {
                  "en": "Discrete diffusion adjoint and checkpoint replay — references and comparison conditions",
                  "ja": "時間離散拡散の随伴とcheckpoint：参照・比較条件"
                },
                "note": {
                  "en": "Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification.",
                  "ja": "実行前凍結:独立67項目の参照資格後、共有32pytestと本群141固定判定。各候補の全入力・全許容差・失敗を保存します。実合否は同梱result/verificationを参照。 初回は32pytestと拡散59/近fold45判定後に内側残差未達で停止し保存。R2の一般Jv演算順は別96成分で資格済みですが、本試験の成功を意味しません。 R2本試験も保存済み未達。R3の状態専用hi+loは別20成分で資格済み、本3caseの合否は実result/verificationで確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/diffusion-discrete-adjoint/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/diffusion-discrete-adjoint/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "diffusion-discrete-adjoint",
                "id": "diffusion-discrete-adjoint",
                "name": {
                  "en": "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
                  "ja": "後退Euler離散モードと時間厳密半離散拡散の参照"
                },
                "note": {
                  "en": "Analytic reference Dimensionless x in [0,1] with zero Dirichlet data, kappa = .1, theta = .2 and T = .1. Use 7/15 interior nodes and 64/128/256 time steps. The objective has an h-weighted terminal error and specified quadratic penalties. Fixed-step discrete adjoints, not CVODES or an optimal checkpoint schedule. The40n limit counts unique evolving state/adjoint/RHS/solve-scratch elements. Static factors/model arrays are separately listed and included in total bytes. Validation/NPZ assembly follows the ownership windows; this is not RSS.",
                  "ja": "解析解 無次元x∈[0,1]、同次Dirichlet、κ=.1、θ=.2、T=.1。内点7/15、時間step64/128/256。目的関数はh重み付き終端誤差と指定二次正則化です。 固定stepの離散随伴でありCVODESや最適checkpoint法ではありません。40nは状態・随伴・RHS/solve scratchの一意な所有要素数です。静的因子・model配列は別表示し総所有byteへ含めます。検証/NPZ組立は測定後で、RSSではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-diffusion-discrete-adjoint-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-diffusion-discrete-adjoint-ja"
                }
              },
              {
                "id": "problem-bratu-fold-sensitivity",
                "name": {
                  "en": "Bratu sensitivity near the discrete fold — references and comparison conditions",
                  "ja": "離散fold近傍のBratu感度：参照・比較条件"
                },
                "note": {
                  "en": "Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Fullownership evidence is in the JSONL file/byteoffset/recordSHA referenced by each linear_memory summary;only compact summaries enter case metrics.",
                  "ja": "実行前凍結:独立67項目の参照資格後、共有32pytestと本群141固定判定。各候補の全入力・全許容差・失敗を保存します。実合否は同梱result/verificationを参照。 初回は32pytestと拡散59/近fold45判定後に内側残差未達で停止し保存。R2の一般Jv演算順は別96成分で資格済みですが、本試験の成功を意味しません。 R2本試験も保存済み未達。R3の状態専用hi+loは別20成分で資格済み、本3caseの合否は実result/verificationで確認します。 所有配列の全詳細はrecordsのlinear_memory内のfile/byteoffset/recordSHAからJSONLへ辿れ、本文には要約だけを表示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-fold-sensitivity/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "bratu-fold-sensitivity",
                "id": "bratu-fold-sensitivity",
                "name": {
                  "en": "Discrete Bratu shooting, tangent and adjoint references near a fold",
                  "ja": "離散fold近傍のBratu shooting・接線・随伴参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference One-dimensional Dirichlet Bratu with 31/63 interior nodes. Fixed gaps .1/.01/.001 below the discrete-fold anchor use lower-branch states. Each lambda string is converted once to binary64 and that exact value is passed to the high-precision reference. The continuum fold is not the discrete fold. rtol1e-4/1e-8 targets are required; requested1e-12 is observational and unmet is never called converged. Independent accuracy of the returned gradient is a separate gate. Eigenvalue/roundoff scales are floating diagnostics, not certified intervals. Bratu J is symmetric; the nonsymmetric transpose is a separate operator control. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
                  "ja": "有限格子の数値参照 1D同次Dirichlet Bratu、内点31/63。検証する離散fold anchorの下.1/.01/.001に固定し、下枝状態を用います。λ文字列は一度binary64へ変換し、その正確な値を高精度参照へ渡します。 連続foldは離散foldではありません。rtol1e-4/1e-8は達成必須、requested1e-12は観測のみで未達を収束と表示しません。返却候補の独立勾配精度は別判定。最小固有値/丸めscaleは浮動小数点の診断で保証区間ではありません。BratuのJは対称であり、非対称転置は別の演算子対照です。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-fold-sensitivity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-fold-sensitivity-ja"
                }
              },
              {
                "id": "problem-bratu-distributed-vjp",
                "name": {
                  "en": "Matrix-free VJP for distributed Bratu coefficients — references and comparison conditions",
                  "ja": "分布係数Bratuの行列非形成VJP：参照・比較条件"
                },
                "note": {
                  "en": "Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Fullownership evidence is in the JSONL file/byteoffset/recordSHA referenced by each linear_memory summary;only compact summaries enter case metrics.",
                  "ja": "実行前凍結:独立67項目の参照資格後、共有32pytestと本群141固定判定。各候補の全入力・全許容差・失敗を保存します。実合否は同梱result/verificationを参照。 初回は32pytestと拡散59/近fold45判定後に内側残差未達で停止し保存。R2の一般Jv演算順は別96成分で資格済みですが、本試験の成功を意味しません。 R2本試験も保存済み未達。R3の状態専用hi+loは別20成分で資格済み、本3caseの合否は実result/verificationで確認します。 所有配列の全詳細はrecordsのlinear_memory内のfile/byteoffset/recordSHAからJSONLへ辿れ、本文には要約だけを表示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-distributed-vjp/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-distributed-vjp/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "bratu-distributed-vjp",
                "id": "bratu-distributed-vjp",
                "name": {
                  "en": "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
                  "ja": "分布Bratu係数の独立dense感度と行列不要VJP"
                },
                "note": {
                  "en": "Finite-grid numerical reference A one-dimensional zero-Dirichlet problem with 63 interior nodes. The coefficient a(x)=2+Btheta uses 8/16/32 linear-hat controls and stays between 1.7 and 2.3 in the fixed main cases. Endpoint coefficient controls are not zeroed like state Dirichlet values. Derivative verification at the same discrete state, not independent physical-PDE truth or general AD. Persistent arrays and fixed Krylov workspace inventories are not RSS measurements. For m=2, theta endpoints are[a-b-2,a+b-2], distinct from physical coefficient endpoints[a-b,a+b]. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
                  "ja": "有限格子の数値参照 1D同次Dirichlet、63内点。a(x)=2+Bθは8/16/32個の線形hat制御で、主固定例は1.7≤a≤2.3。端点係数は零Dirichlet状態と異なり固定零にしません。 同じ離散状態の微分検証で、独立した物理PDE解の証明や一般ADではありません。保存arrayと固定Krylov workspaceの記録はRSS測定ではありません。m=2のθ端点は[a-b-2,a+b-2]で、物理係数端点[a-b,a+b]と区別します。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-distributed-vjp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-distributed-vjp-ja"
                }
              },
              {
                "id": "diffusion-discrete-adjoint",
                "name": {
                  "en": "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
                  "ja": "後退Euler離散モードと時間厳密半離散拡散の参照"
                },
                "note": {
                  "en": "Analytic reference Dimensionless x in [0,1] with zero Dirichlet data, kappa = .1, theta = .2 and T = .1. Use 7/15 interior nodes and 64/128/256 time steps. The objective has an h-weighted terminal error and specified quadratic penalties.",
                  "ja": "解析解 無次元x∈[0,1]、同次Dirichlet、κ=.1、θ=.2、T=.1。内点7/15、時間step64/128/256。目的関数はh重み付き終端誤差と指定二次正則化です。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-diffusion-discrete-adjoint-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-diffusion-discrete-adjoint-ja"
                }
              },
              {
                "id": "bratu-fold-sensitivity",
                "name": {
                  "en": "Discrete Bratu shooting, tangent and adjoint references near a fold",
                  "ja": "離散fold近傍のBratu shooting・接線・随伴参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference One-dimensional Dirichlet Bratu with 31/63 interior nodes. Fixed gaps .1/.01/.001 below the discrete-fold anchor use lower-branch states. Each lambda string is converted once to binary64 and that exact value is passed to the high-precision reference.",
                  "ja": "有限格子の数値参照 1D同次Dirichlet Bratu、内点31/63。検証する離散fold anchorの下.1/.01/.001に固定し、下枝状態を用います。λ文字列は一度binary64へ変換し、その正確な値を高精度参照へ渡します。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-fold-sensitivity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-fold-sensitivity-ja"
                }
              },
              {
                "id": "bratu-distributed-vjp",
                "name": {
                  "en": "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
                  "ja": "分布Bratu係数の独立dense感度と行列不要VJP"
                },
                "note": {
                  "en": "Finite-grid numerical reference A one-dimensional zero-Dirichlet problem with 63 interior nodes. The coefficient a(x)=2+Btheta uses 8/16/32 linear-hat controls and stays between 1.7 and 2.3 in the fixed main cases. Endpoint coefficient controls are not zeroed like state Dirichlet values.",
                  "ja": "有限格子の数値参照 1D同次Dirichlet、63内点。a(x)=2+Bθは8/16/32個の線形hat制御で、主固定例は1.7≤a≤2.3。端点係数は零Dirichlet状態と異なり固定零にしません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-distributed-vjp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-distributed-vjp-ja"
                }
              },
              {
                "id": "validation-diffusion-discrete-adjoint",
                "name": {
                  "en": "Discrete diffusion adjoint and checkpoint replay — references and checks",
                  "ja": "時間離散拡散の随伴とcheckpoint：参照・検証"
                },
                "note": {
                  "en": "Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification.",
                  "ja": "実行前凍結:独立67項目の参照資格後、共有32pytestと本群141固定判定。各候補の全入力・全許容差・失敗を保存します。実合否は同梱result/verificationを参照。 初回は32pytestと拡散59/近fold45判定後に内側残差未達で停止し保存。R2の一般Jv演算順は別96成分で資格済みですが、本試験の成功を意味しません。 R2本試験も保存済み未達。R3の状態専用hi+loは別20成分で資格済み、本3caseの合否は実result/verificationで確認します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=en#diffusion-discrete-adjoint-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=ja#diffusion-discrete-adjoint-ja-validation"
                }
              },
              {
                "context_execution_id": "diffusion-discrete-adjoint",
                "id": "diffusion-discrete-adjoint",
                "name": {
                  "en": "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
                  "ja": "後退Euler離散モードと時間厳密半離散拡散の参照"
                },
                "note": {
                  "en": "Analytic reference Dimensionless x in [0,1] with zero Dirichlet data, kappa = .1, theta = .2 and T = .1. Use 7/15 interior nodes and 64/128/256 time steps. The objective has an h-weighted terminal error and specified quadratic penalties. Fixed-step discrete adjoints, not CVODES or an optimal checkpoint schedule. The40n limit counts unique evolving state/adjoint/RHS/solve-scratch elements. Static factors/model arrays are separately listed and included in total bytes. Validation/NPZ assembly follows the ownership windows; this is not RSS.",
                  "ja": "解析解 無次元x∈[0,1]、同次Dirichlet、κ=.1、θ=.2、T=.1。内点7/15、時間step64/128/256。目的関数はh重み付き終端誤差と指定二次正則化です。 固定stepの離散随伴でありCVODESや最適checkpoint法ではありません。40nは状態・随伴・RHS/solve scratchの一意な所有要素数です。静的因子・model配列は別表示し総所有byteへ含めます。検証/NPZ組立は測定後で、RSSではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-diffusion-discrete-adjoint-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-diffusion-discrete-adjoint-ja"
                }
              },
              {
                "id": "validation-bratu-fold-sensitivity",
                "name": {
                  "en": "Bratu sensitivity near the discrete fold — references and checks",
                  "ja": "離散fold近傍のBratu感度：参照・検証"
                },
                "note": {
                  "en": "Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Fullownership evidence is in the JSONL file/byteoffset/recordSHA referenced by each linear_memory summary;only compact summaries enter case metrics.",
                  "ja": "実行前凍結:独立67項目の参照資格後、共有32pytestと本群141固定判定。各候補の全入力・全許容差・失敗を保存します。実合否は同梱result/verificationを参照。 初回は32pytestと拡散59/近fold45判定後に内側残差未達で停止し保存。R2の一般Jv演算順は別96成分で資格済みですが、本試験の成功を意味しません。 R2本試験も保存済み未達。R3の状態専用hi+loは別20成分で資格済み、本3caseの合否は実result/verificationで確認します。 所有配列の全詳細はrecordsのlinear_memory内のfile/byteoffset/recordSHAからJSONLへ辿れ、本文には要約だけを表示します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en#bratu-fold-sensitivity-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja#bratu-fold-sensitivity-ja-validation"
                }
              },
              {
                "context_execution_id": "bratu-fold-sensitivity",
                "id": "bratu-fold-sensitivity",
                "name": {
                  "en": "Discrete Bratu shooting, tangent and adjoint references near a fold",
                  "ja": "離散fold近傍のBratu shooting・接線・随伴参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference One-dimensional Dirichlet Bratu with 31/63 interior nodes. Fixed gaps .1/.01/.001 below the discrete-fold anchor use lower-branch states. Each lambda string is converted once to binary64 and that exact value is passed to the high-precision reference. The continuum fold is not the discrete fold. rtol1e-4/1e-8 targets are required; requested1e-12 is observational and unmet is never called converged. Independent accuracy of the returned gradient is a separate gate. Eigenvalue/roundoff scales are floating diagnostics, not certified intervals. Bratu J is symmetric; the nonsymmetric transpose is a separate operator control. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
                  "ja": "有限格子の数値参照 1D同次Dirichlet Bratu、内点31/63。検証する離散fold anchorの下.1/.01/.001に固定し、下枝状態を用います。λ文字列は一度binary64へ変換し、その正確な値を高精度参照へ渡します。 連続foldは離散foldではありません。rtol1e-4/1e-8は達成必須、requested1e-12は観測のみで未達を収束と表示しません。返却候補の独立勾配精度は別判定。最小固有値/丸めscaleは浮動小数点の診断で保証区間ではありません。BratuのJは対称であり、非対称転置は別の演算子対照です。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-fold-sensitivity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-fold-sensitivity-ja"
                }
              },
              {
                "id": "validation-bratu-distributed-vjp",
                "name": {
                  "en": "Matrix-free VJP for distributed Bratu coefficients — references and checks",
                  "ja": "分布係数Bratuの行列非形成VJP：参照・検証"
                },
                "note": {
                  "en": "Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Fullownership evidence is in the JSONL file/byteoffset/recordSHA referenced by each linear_memory summary;only compact summaries enter case metrics.",
                  "ja": "実行前凍結:独立67項目の参照資格後、共有32pytestと本群141固定判定。各候補の全入力・全許容差・失敗を保存します。実合否は同梱result/verificationを参照。 初回は32pytestと拡散59/近fold45判定後に内側残差未達で停止し保存。R2の一般Jv演算順は別96成分で資格済みですが、本試験の成功を意味しません。 R2本試験も保存済み未達。R3の状態専用hi+loは別20成分で資格済み、本3caseの合否は実result/verificationで確認します。 所有配列の全詳細はrecordsのlinear_memory内のfile/byteoffset/recordSHAからJSONLへ辿れ、本文には要約だけを表示します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=en#bratu-distributed-vjp-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=ja#bratu-distributed-vjp-ja-validation"
                }
              },
              {
                "context_execution_id": "bratu-distributed-vjp",
                "id": "bratu-distributed-vjp",
                "name": {
                  "en": "Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients",
                  "ja": "分布Bratu係数の独立dense感度と行列不要VJP"
                },
                "note": {
                  "en": "Finite-grid numerical reference A one-dimensional zero-Dirichlet problem with 63 interior nodes. The coefficient a(x)=2+Btheta uses 8/16/32 linear-hat controls and stays between 1.7 and 2.3 in the fixed main cases. Endpoint coefficient controls are not zeroed like state Dirichlet values. Derivative verification at the same discrete state, not independent physical-PDE truth or general AD. Persistent arrays and fixed Krylov workspace inventories are not RSS measurements. For m=2, theta endpoints are[a-b-2,a+b-2], distinct from physical coefficient endpoints[a-b,a+b]. The retained /solver/gmres/retention_adaptation text is historicalR1/R2;the newcontract explicitly overrides it for mixed-precisionSTATEsolves. ProjectedUNMET is separatelysaved.",
                  "ja": "有限格子の数値参照 1D同次Dirichlet、63内点。a(x)=2+Bθは8/16/32個の線形hat制御で、主固定例は1.7≤a≤2.3。端点係数は零Dirichlet状態と異なり固定零にしません。 同じ離散状態の微分検証で、独立した物理PDE解の証明や一般ADではありません。保存arrayと固定Krylov workspaceの記録はRSS測定ではありません。m=2のθ端点は[a-b-2,a+b-2]で、物理係数端点[a-b,a+b]と区別します。 inputsの/solver/gmres/retention_adaptationはR1/R2の履歴記述で、現状態解法は新契約の明示混合精度が上書きします。射影解の未達は別保存します。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-distributed-vjp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-distributed-vjp-ja"
                }
              }
            ]
          },
          "id": "validation-adjoint",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare tangents and adjoints of discrete maps, separating reference accuracy, requested residuals, owned buffers and recomputation.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 離散写像の接線と随伴を比較し、参照精度・要求残差・保存bufferと再計算を分けます。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-adjoint/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-adjoint/"
        },
        "title": {
          "en": "Adjoints through time steps, folds and distributed coefficients",
          "ja": "時間離散・fold近傍・分布係数の随伴"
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
        "pointer": "/chapters/validation-adjoint",
        "record_sha256": "bdeab7a1d77b64e2757fa61309cfb3616f82e44eb06823b645e6f6f5cf203038",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-adjoint/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-adjoint/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Adjoints through time steps, folds and distributed coefficients\". Linked methods: Implicit differentiation and adjoint methods; Backward Euler; Thomas tridiagonal elimination; Implicit differentiation and adjoint methods; Restarted GMRES; Centered spatial difference; Armijo-damped Newton; Implicit differentiation and adjoint methods; Restarted GMRES; Centered spatial difference; Armijo-damped Newton; Implicit differentiation and adjoint methods; Backward Euler; Thomas tridiagonal elimination; Restarted GMRES; Centered spatial difference; Armijo-damped Newton. Scope of linked resources: Thomas solves B u_next=u_current+dt theta b; reverse solves use B transpose. Save checkpoints every16steps and replay one block in the original order. Serialize and release the full trajectory before the separate checkpoint ownership window. Linked equations: Heat / diffusion equation; Bratu nonlinear boundary-value problem; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; Heat / diffusion equation; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions. Scope of linked resources: A representative constant-diffusivity form: mode decay, time integration and boundaries. Dimensionless x in [0,1], fixed zero Dirichlet endpoints, 7/15 interior nodes and 64/128/256 time steps to T=.1; kappa=.1 and theta=.2. Coordinate transposes include explicit objective h weights. Linked references: Discrete diffusion adjoint and checkpoint replay — references and comparison conditions; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Bratu sensitivity near the discrete fold — references and comparison conditions; Discrete Bratu shooting, tangent and adjoint references near a fold; Matrix-free VJP for distributed Bratu coefficients — references and comparison conditions; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Discrete Bratu shooting, tangent and adjoint references near a fold; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients; Discrete diffusion adjoint and checkpoint replay — references and checks; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Bratu sensitivity near the discrete fold — references and checks; Discrete Bratu shooting, tangent and adjoint references near a fold; Matrix-free VJP for distributed Bratu coefficients — references and checks; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients. Scope of linked resources: Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Linked code: Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients. Scope of linked resources: Reverse the actual backward-Euler map and compare tangent derivatives, independent high-precision modes and block replay. Linked figures: Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Adjoints through time steps, folds and distributed coefficients",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-adjoint"
    },
    "coverage": "Resource metadata for chapter validation-adjoint. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_adjoint.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-adjoint-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Adjoints through time steps, folds and distributed coefficients\". Linked methods: Implicit differentiation and adjoint methods; Backward Euler; Thomas tridiagonal elimination; Implicit differentiation and adjoint methods; Restarted GMRES; Centered spatial difference; Armijo-damped Newton; Implicit differentiation and adjoint methods; Restarted GMRES; Centered spatial difference; Armijo-damped Newton; Implicit differentiation and adjoint methods; Backward Euler; Thomas tridiagonal elimination; Restarted GMRES; Centered spatial difference; Armijo-damped Newton. Scope of linked resources: Thomas solves B u_next=u_current+dt theta b; reverse solves use B transpose. Save checkpoints every16steps and replay one block in the original order. Serialize and release the full trajectory before the separate checkpoint ownership window. Linked equations: Heat / diffusion equation; Bratu nonlinear boundary-value problem; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; Heat / diffusion equation; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions. Scope of linked resources: A representative constant-diffusivity form: mode decay, time integration and boundaries. Dimensionless x in [0,1], fixed zero Dirichlet endpoints, 7/15 interior nodes and 64/128/256 time steps to T=.1; kappa=.1 and theta=.2. Coordinate transposes include explicit objective h weights. Linked references: Discrete diffusion adjoint and checkpoint replay — references and comparison conditions; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Bratu sensitivity near the discrete fold — references and comparison conditions; Discrete Bratu shooting, tangent and adjoint references near a fold; Matrix-free VJP for distributed Bratu coefficients — references and comparison conditions; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Discrete Bratu shooting, tangent and adjoint references near a fold; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients; Discrete diffusion adjoint and checkpoint replay — references and checks; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Bratu sensitivity near the discrete fold — references and checks; Discrete Bratu shooting, tangent and adjoint references near a fold; Matrix-free VJP for distributed Bratu coefficients — references and checks; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients. Scope of linked resources: Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Linked code: Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients. Scope of linked resources: Reverse the actual backward-Euler map and compare tangent derivatives, independent high-precision modes and block replay. Linked figures: Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-adjoint",
          "時間離散・fold近傍・分布係数の随伴",
          "Adjoints through time steps, folds and distributed coefficients",
          "nma-chapter-validation-adjoint"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Adjoints through time steps, folds and distributed coefficients",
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
  "id": "nma-chapter-validation-adjoint",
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
    "validation-adjoint",
    "時間離散・fold近傍・分布係数の随伴",
    "Adjoints through time steps, folds and distributed coefficients",
    "nma-chapter-validation-adjoint"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Adjoints through time steps, folds and distributed coefficients",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-adjoint",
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

# Adjoints through time steps, folds and distributed coefficients

NaN metadata entry for the chapter "Adjoints through time steps, folds and distributed coefficients". Linked methods: Implicit differentiation and adjoint methods; Backward Euler; Thomas tridiagonal elimination; Implicit differentiation and adjoint methods; Restarted GMRES; Centered spatial difference; Armijo-damped Newton; Implicit differentiation and adjoint methods; Restarted GMRES; Centered spatial difference; Armijo-damped Newton; Implicit differentiation and adjoint methods; Backward Euler; Thomas tridiagonal elimination; Restarted GMRES; Centered spatial difference; Armijo-damped Newton. Scope of linked resources: Thomas solves B u_next=u_current+dt theta b; reverse solves use B transpose. Save checkpoints every16steps and replay one block in the original order. Serialize and release the full trajectory before the separate checkpoint ownership window. Linked equations: Heat / diffusion equation; Bratu nonlinear boundary-value problem; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; Heat / diffusion equation; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions. Scope of linked resources: A representative constant-diffusivity form: mode decay, time integration and boundaries. Dimensionless x in [0,1], fixed zero Dirichlet endpoints, 7/15 interior nodes and 64/128/256 time steps to T=.1; kappa=.1 and theta=.2. Coordinate transposes include explicit objective h weights. Linked references: Discrete diffusion adjoint and checkpoint replay — references and comparison conditions; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Bratu sensitivity near the discrete fold — references and comparison conditions; Discrete Bratu shooting, tangent and adjoint references near a fold; Matrix-free VJP for distributed Bratu coefficients — references and comparison conditions; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Discrete Bratu shooting, tangent and adjoint references near a fold; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients; Discrete diffusion adjoint and checkpoint replay — references and checks; Backward-Euler discrete modes and time-exact semidiscrete diffusion references; Bratu sensitivity near the discrete fold — references and checks; Discrete Bratu shooting, tangent and adjoint references near a fold; Matrix-free VJP for distributed Bratu coefficients — references and checks; Independent dense sensitivities and matrix-free VJPs for distributed Bratu coefficients. Scope of linked resources: Pre-run freeze:independent67-check reference qualification, then shared32pytest and141fixed group gates. Retain all inputs, tolerances and failures. Actual outcomes are recorded in the bundled result/verification. Initial attempt retained32passing tests and59diffusion/45fold gates before an unmet inner target. R2 general Jv association has separate96component checks; this does not imply primary success. R2 primary failure is also retained. R3 state-onlyhi+lo has separate20component checks;actual three-caseoutcomes are inresult/verification. Linked code: Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients. Scope of linked resources: Reverse the actual backward-Euler map and compare tangent derivatives, independent high-precision modes and block replay. Linked figures: Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-adjoint
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-adjoint
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

時間離散・fold近傍・分布係数の随伴



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
