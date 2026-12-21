---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Nonlinear equations and optimization: linearize, accept and continue\". Linked methods: Armijo-damped Newton; Newton–Krylov with assembled Jacobian; Gradient and quasi-Newton optimization; Weighted pseudo-arclength continuation; Jacobian-free Newton-Krylov; Dogleg trust regions for fixed small systems. Linked code: 1D Bratu: Newton–GMRES on the lower branch; Crossing the Bratu fold with pseudo-arclength continuation; Line search and trust regions from the same difficult starts; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition; Consistent initialization and discrete residuals for an index-one DAE; Enzyme conservation and QSSA; Armijo-damped Newton — code and checks; Newton–Krylov with assembled Jacobian — code and checks; Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Gradient and quasi-Newton optimization — code and checks; Weighted pseudo-arclength continuation — code and checks; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Jacobian-free Newton-Krylov — code and checks; Dogleg trust regions for fixed small systems — code and checks. Scope of linked resources: Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "nonlinear-equation-steps",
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
      "en": "Nonlinear equations and optimization: linearize, accept and continue",
      "ja": "非線形方程式と最適化：線形化・受理・継続の式"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter nonlinear-equation-steps. See the original record for evidence and limitations."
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
        "id": "nonlinear-equation-steps",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "bratu",
                "method_ids": [
                  "newton"
                ],
                "name": {
                  "en": "1D Bratu: Newton–GMRES on the lower branch",
                  "ja": "1次元Bratu：小さい枝のNewton–GMRES"
                },
                "note": {
                  "en": "Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.",
                  "ja": "−u''=λexp(u)、β=1・λ=2β²/cosh²(β/2)の小さい枝を零初期値から解く。31/63/127内部点で解析解、独立に再評価した非線形残差、2次格子収束を確認する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=ja"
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
                "id": "globalization-difficult-starts",
                "method_ids": [
                  "newton",
                  "dogleg-trust-region"
                ],
                "name": {
                  "en": "Line search and trust regions from the same difficult starts",
                  "ja": "同じ難しい初期値に対する線探索と信頼領域"
                },
                "note": {
                  "en": "Compare Newton, Armijo and dogleg from identical fixed starts, distinguishing roots from stationary nonroots and budget exhaustion.",
                  "ja": "同じ固定初期値からNewton・Armijo・doglegを比較し、真の根と非根停留・予算終了を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/globalization-difficult-starts/?lang=ja"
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
                "availability": "source",
                "id": "method-newton",
                "method_ids": [
                  "newton"
                ],
                "name": {
                  "en": "Armijo-damped Newton — code and checks",
                  "ja": "Armijo減衰Newton法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-newton-krylov",
                "method_ids": [
                  "newton-krylov"
                ],
                "name": {
                  "en": "Newton–Krylov with assembled Jacobian — code and checks",
                  "ja": "組み立てたJacobianによるNewton–Krylov法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton-krylov/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton-krylov/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "bratu-gn-lm-bounds",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "Bratu comparisons of GN, LM and bounded least squares",
                  "ja": "GN・LMと有界最小二乗のBratu比較"
                },
                "note": {
                  "en": "Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions.",
                  "ja": "同じ観測からの17固定fitで、変数尺度・重み・境界と物理座標の停止条件を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bfgs-lbfgs-controls",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "BFGS and three-pair L-BFGS at known minima",
                  "ja": "既知最小点でのBFGSと3組L-BFGS"
                },
                "note": {
                  "en": "An eight-dimensional SPD quadratic and three Rosenbrock starts test curvature, strong Wolfe conditions and the current finite-memory action.",
                  "ja": "8次元SPD二次関数と3初期値のRosenbrockを用い、曲率・strong Wolfe・現在の有限記憶作用を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bratu-noise-regularization",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "Noise, model discrepancy and finite gamma paths",
                  "ja": "雑音・モデル差と有限γ経路の正則化"
                },
                "note": {
                  "en": "Two independent noise vectors are reused across scales and data contexts. Forty-two fixed fits separate finite-list gamma selection from fixed-gamma local covariance.",
                  "ja": "2独立ノイズベクトルを尺度・データ文脈で共有し、42固定fitから有限γ選択と固定γの局所共分散を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-optimization",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "Gradient and quasi-Newton optimization — code and checks",
                  "ja": "勾配法・準Newton法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-pseudo-arclength-continuation",
                "method_ids": [
                  "pseudo-arclength-continuation"
                ],
                "name": {
                  "en": "Weighted pseudo-arclength continuation — code and checks",
                  "ja": "重み付き擬似弧長継続：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudo-arclength-continuation/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudo-arclength-continuation/?lang=ja#method-execution-ja"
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
                "availability": "source",
                "id": "method-jacobian-free-newton-krylov",
                "method_ids": [
                  "jacobian-free-newton-krylov"
                ],
                "name": {
                  "en": "Jacobian-free Newton-Krylov — code and checks",
                  "ja": "Jacobian不要Newton–Krylov：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobian-free-newton-krylov/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobian-free-newton-krylov/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-dogleg-trust-region",
                "method_ids": [
                  "dogleg-trust-region"
                ],
                "name": {
                  "en": "Dogleg trust regions for fixed small systems — code and checks",
                  "ja": "小固定系のdogleg信頼領域法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              },
              {
                "id": "newton-krylov",
                "name": {
                  "en": "Newton–Krylov with assembled Jacobian",
                  "ja": "組み立てたJacobianによるNewton–Krylov法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton-krylov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton-krylov/?lang=ja"
                }
              },
              {
                "id": "optimization",
                "name": {
                  "en": "Gradient and quasi-Newton optimization",
                  "ja": "勾配法・準Newton法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja"
                }
              },
              {
                "id": "pseudo-arclength-continuation",
                "name": {
                  "en": "Weighted pseudo-arclength continuation",
                  "ja": "重み付き擬似弧長継続"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudo-arclength-continuation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pseudo-arclength-continuation/?lang=ja"
                }
              },
              {
                "id": "jacobian-free-newton-krylov",
                "name": {
                  "en": "Jacobian-free Newton-Krylov",
                  "ja": "Jacobian不要Newton–Krylov"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobian-free-newton-krylov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobian-free-newton-krylov/?lang=ja"
                }
              },
              {
                "id": "dogleg-trust-region",
                "name": {
                  "en": "Dogleg trust regions for fixed small systems",
                  "ja": "小固定系のdogleg信頼領域法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dogleg-trust-region/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "nonlinear-equation-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/nonlinear-equation-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/"
        },
        "title": {
          "en": "Nonlinear equations and optimization: linearize, accept and continue",
          "ja": "非線形方程式と最適化：線形化・受理・継続の式"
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
        "pointer": "/chapters/nonlinear-equation-steps",
        "record_sha256": "e249d7bed1907fe5821614c572e1d162bc56f3e11af3e12832a21fdd69592a58",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/nonlinear-equation-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nonlinear-equation-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Nonlinear equations and optimization: linearize, accept and continue\". Linked methods: Armijo-damped Newton; Newton–Krylov with assembled Jacobian; Gradient and quasi-Newton optimization; Weighted pseudo-arclength continuation; Jacobian-free Newton-Krylov; Dogleg trust regions for fixed small systems. Linked code: 1D Bratu: Newton–GMRES on the lower branch; Crossing the Bratu fold with pseudo-arclength continuation; Line search and trust regions from the same difficult starts; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition; Consistent initialization and discrete residuals for an index-one DAE; Enzyme conservation and QSSA; Armijo-damped Newton — code and checks; Newton–Krylov with assembled Jacobian — code and checks; Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Gradient and quasi-Newton optimization — code and checks; Weighted pseudo-arclength continuation — code and checks; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Jacobian-free Newton-Krylov — code and checks; Dogleg trust regions for fixed small systems — code and checks. Scope of linked resources: Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.",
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
      "title": "Nonlinear equations and optimization: linearize, accept and continue",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-nonlinear-equation-steps"
    },
    "coverage": "Resource metadata for chapter nonlinear-equation-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_nonlinear_equation_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-nonlinear-equation-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Nonlinear equations and optimization: linearize, accept and continue\". Linked methods: Armijo-damped Newton; Newton–Krylov with assembled Jacobian; Gradient and quasi-Newton optimization; Weighted pseudo-arclength continuation; Jacobian-free Newton-Krylov; Dogleg trust regions for fixed small systems. Linked code: 1D Bratu: Newton–GMRES on the lower branch; Crossing the Bratu fold with pseudo-arclength continuation; Line search and trust regions from the same difficult starts; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition; Consistent initialization and discrete residuals for an index-one DAE; Enzyme conservation and QSSA; Armijo-damped Newton — code and checks; Newton–Krylov with assembled Jacobian — code and checks; Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Gradient and quasi-Newton optimization — code and checks; Weighted pseudo-arclength continuation — code and checks; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Jacobian-free Newton-Krylov — code and checks; Dogleg trust regions for fixed small systems — code and checks. Scope of linked resources: Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.",
        "keywords": [
          "chapter",
          "nonlinear-equation-steps",
          "非線形方程式と最適化：線形化・受理・継続の式",
          "Nonlinear equations and optimization: linearize, accept and continue",
          "nma-chapter-nonlinear-equation-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Nonlinear equations and optimization: linearize, accept and continue",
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
  "id": "nma-chapter-nonlinear-equation-steps",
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
    "nonlinear-equation-steps",
    "非線形方程式と最適化：線形化・受理・継続の式",
    "Nonlinear equations and optimization: linearize, accept and continue",
    "nma-chapter-nonlinear-equation-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Nonlinear equations and optimization: linearize, accept and continue",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-nonlinear-equation-steps",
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

# Nonlinear equations and optimization: linearize, accept and continue

NaN metadata entry for the chapter "Nonlinear equations and optimization: linearize, accept and continue". Linked methods: Armijo-damped Newton; Newton–Krylov with assembled Jacobian; Gradient and quasi-Newton optimization; Weighted pseudo-arclength continuation; Jacobian-free Newton-Krylov; Dogleg trust regions for fixed small systems. Linked code: 1D Bratu: Newton–GMRES on the lower branch; Crossing the Bratu fold with pseudo-arclength continuation; Line search and trust regions from the same difficult starts; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Robertson kinetics: initial stiffness and actual error; Robertson conservation DAE and stored official IDA values; Van der Pol: an early stiffness transition; Consistent initialization and discrete residuals for an index-one DAE; Enzyme conservation and QSSA; Armijo-damped Newton — code and checks; Newton–Krylov with assembled Jacobian — code and checks; Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Gradient and quasi-Newton optimization — code and checks; Weighted pseudo-arclength continuation — code and checks; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Jacobian-free Newton-Krylov — code and checks; Dogleg trust regions for fixed small systems — code and checks. Scope of linked resources: Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.

## Identity and scope

- Card ID: nma-chapter-nonlinear-equation-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/nonlinear-equation-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

非線形方程式と最適化：線形化・受理・継続の式



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
