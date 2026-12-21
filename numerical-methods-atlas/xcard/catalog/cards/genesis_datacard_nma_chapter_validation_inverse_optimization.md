---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Optimization, noise and regularization in the Bratu inverse problem\". Linked methods: Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization. Scope of linked resources: Original SVD least-squares GN/LM, the retained projected-gradient solver, SciPy TRF and explicitly unbounded SciPy LM. A canonical lower/upper box is explicitly adapted to the legacy per-parameter intervals. Linked equations: Bratu nonlinear boundary-value problem; Finite-dimensional algebraic optimization and known minima; Bratu nonlinear boundary-value problem; Finite-dimensional algebraic optimization and known minima; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. A dimensionless one-dimensional Bratu problem with 31 interior nodes and zero Dirichlet data. The existing two-coefficient extension and saved observations are reused; objective regularization gamma and LM damping mu are distinct. Linked references: Bratu comparisons of GN, LM and bounded least squares — references and comparison conditions; Independent Thomas-based local references for Bratu inverse least squares; BFGS and three-pair L-BFGS at known minima — references and comparison conditions; Analytic known minima and the current limited-memory action; Noise, model discrepancy and finite gamma paths — references and comparison conditions; Bratu references for finite gamma paths and local linear noise propagation; Independent Thomas-based local references for Bratu inverse least squares; Analytic known minima and the current limited-memory action; Bratu references for finite gamma paths and local linear noise propagation; Bratu comparisons of GN, LM and bounded least squares — references and checks; Independent Thomas-based local references for Bratu inverse least squares; BFGS and three-pair L-BFGS at known minima — references and checks; Analytic known minima and the current limited-memory action; Noise, model discrepancy and finite gamma paths — references and checks; Bratu references for finite gamma paths and local linear noise propagation. Scope of linked resources: Independent Thomas states/sensitivities and four local reference fits. Gate final state residuals, physical gradient or projected gradient, objective gaps, data-only SVD and active bounds. Common references for unbounded methods must be strictly interior and unbounded-stationary. Linked code: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths. Scope of linked resources: Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions. Linked figures: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-inverse-optimization",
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
      "en": "Optimization, noise and regularization in the Bratu inverse problem",
      "ja": "Bratu逆問題の最適化・雑音・正則化"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-inverse-optimization. See the original record for evidence and limitations."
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
        "id": "validation-inverse-optimization",
        "resource_navigation": {
          "groups": {
            "code": [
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
              }
            ],
            "equations": [
              {
                "context_problem_id": "bratu-gn-lm-bounds",
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. A dimensionless one-dimensional Bratu problem with 31 interior nodes and zero Dirichlet data. The existing two-coefficient extension and saved observations are reused; objective regularization gamma and LM damping mu are distinct.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。 無次元1D Bratu、31内点、u(0)=u(1)=0。既存の2係数モデルと保存済み観測を再利用。正則化γとLM減衰μを別に扱います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "context_problem_id": "bfgs-lbfgs-controls",
                "id": "finite-dimensional-optimization",
                "name": {
                  "en": "Finite-dimensional algebraic optimization and known minima",
                  "ja": "有限次元代数最適化と既知最小点"
                },
                "note": {
                  "en": "Dimensionless algebraic optimization of an eight-dimensional SPD quadratic and a two-variable Rosenbrock function. There is no physical spatial domain or PDE boundary; compare known minima and local iterative actions. Dimensionless unconstrained algebraic optimization with known analytic minima; there is no physical PDE boundary condition.",
                  "ja": "8次元SPD二次関数と2変数Rosenbrockの無次元代数最適化です。物理空間・PDE境界を持たず、既知最小点と局所反復作用を比較します。 無次元の非有界代数的最適化。既知の解析最小点を持ち、物理PDEの境界条件はありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-optimization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-optimization-ja"
                }
              },
              {
                "context_problem_id": "bratu-noise-regularization",
                "id": "bratu",
                "name": {
                  "en": "Bratu nonlinear boundary-value problem",
                  "ja": "Bratu非線形境界値問題"
                },
                "note": {
                  "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. Bratu inference uses 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Existing 1023-grid observations are reused without regeneration. Fixed sigma values are 1e-4/1e-3, seeds are 67001/67002 and the gamma list has five entries.",
                  "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。 Bratu推定は31内点、5観測、W=I/5、Σ=σ²I。既存1023格子のデータは保存値を使い再生成しません。σ=1e-4/1e-3、seed67001/67002、γの固定5点です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bratu-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bratu-ja"
                }
              },
              {
                "id": "finite-dimensional-optimization",
                "name": {
                  "en": "Finite-dimensional algebraic optimization and known minima",
                  "ja": "有限次元代数最適化と既知最小点"
                },
                "note": {
                  "en": "Dimensionless algebraic optimization of an eight-dimensional SPD quadratic and a two-variable Rosenbrock function. There is no physical spatial domain or PDE boundary; compare known minima and local iterative actions.",
                  "ja": "8次元SPD二次関数と2変数Rosenbrockの無次元代数最適化です。物理空間・PDE境界を持たず、既知最小点と局所反復作用を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-optimization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-optimization-ja"
                }
              },
              {
                "id": "formulation-bratu-gn-lm-bounds",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Original SVD least-squares GN/LM, the retained projected-gradient solver, SciPy TRF and explicitly unbounded SciPy LM. A canonical lower/upper box is explicitly adapted to the legacy per-parameter intervals.",
                  "ja": "独自SVD最小二乗GN/LM、元の投影勾配、SciPy TRF、非有界SciPy LM。lower/upperベクトルを元PGの係数別区間へ明示変換。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=en#bratu-gn-lm-bounds-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=ja#bratu-gn-lm-bounds-ja-algorithm"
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
                "id": "formulation-bfgs-lbfgs-controls",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Original inverse-BFGS and vector-only two-loop L-BFGS with three pairs. A separate small dense oracle replays only currently retained pairs from the current gamma0 I. SciPy BFGS and unbounded L-BFGS-B are distinct software companions.",
                  "ja": "独自逆BFGSとベクトルだけの2-loop L-BFGS（3組）。独立な小稠密oracleは現在γ₀Iから現在保持する組だけを古い順に再生。SciPy BFGS/L-BFGS-B（bounds=None）を別実装として比較。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=en#bfgs-lbfgs-controls-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=ja#bfgs-lbfgs-controls-ja-algorithm"
                }
              },
              {
                "id": "formulation-bratu-noise-regularization",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Select the largest admissible gamma using 1.05 times the realized noise norm only after the full gamma path qualifies. Incomplete paths and complete paths with no admissible gamma are distinct. Four-point L-curves are descriptive diagnostics.",
                  "ja": "全γのfitを資格した完全経路だけから、実現雑音ノルムの1.05倍を満たす最大γを選択。不完全経路と完全だが候補なしを分離。4点L-curveは記述診断。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=en#bratu-noise-regularization-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=ja#bratu-noise-regularization-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "bratu-gn-lm-bounds",
                "image": {
                  "caption": {
                    "en": "Saved two-parameter iterates and residual evaluations. SciPy paths include residual evaluations, not only accepted iterates; these are parameter coordinates, not a two-dimensional physical flow.",
                    "ja": "保存した2変数の反復点・残差評価点です。SciPy曲線は受理反復だけでなく残差評価を含み、これは2D物理空間の流れではありません。"
                  },
                  "height": 736,
                  "sha256": "ca68334a2b0b59377458def88e7ab2a1971c9af461d1334f2fbc5fc9bef0274e",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Bratu comparisons of GN, LM and bounded least squares",
                  "ja": "GN・LMと有界最小二乗のBratu比較"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-gn-lm-bounds/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-gn-lm-bounds/?lang=ja"
                }
              },
              {
                "id": "bfgs-lbfgs-controls",
                "image": {
                  "caption": {
                    "en": "Actual Rosenbrock iterates on analytic objective contours for three fixed starts and four methods; this is not a general convergence guarantee. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                    "ja": "実際のRosenbrock反復点と解析目的関数の等高線。3つの固定初期値・4手法を示し、全問題での収束保証ではありません。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
                  },
                  "height": 736,
                  "sha256": "1d14d1186acab1ef8a9a7ca638a1d196e51f61a17319d42423e0dd5257c92363",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "BFGS and three-pair L-BFGS at known minima",
                  "ja": "既知最小点でのBFGSと3組L-BFGS"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bfgs-lbfgs-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bfgs-lbfgs-controls/?lang=ja"
                }
              },
              {
                "id": "bratu-noise-regularization",
                "image": {
                  "caption": {
                    "en": "Saved two-parameter estimates and fixed-gamma local one-standard-deviation ellipses. These are neither selection-conditional intervals nor confidence regions with coverage established by this small ensemble.",
                    "ja": "保存した2変数推定値と固定γの局所1標準偏差楕円。楕円は選択事象で条件づけた区間でも、少数反復で保証した信頼領域でもありません。"
                  },
                  "height": 736,
                  "sha256": "b43caf14cf8ba49af80aecad69e5f7394dcb5f6a2afc3c01f4320b29f194ff0a",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization-preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Noise, model discrepancy and finite gamma paths",
                  "ja": "雑音・モデル差と有限γ経路の正則化"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-noise-regularization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-noise-regularization/?lang=ja"
                }
              },
              {
                "id": "bratu-gn-lm-bounds",
                "image": {
                  "caption": {
                    "en": "Bratu comparisons of GN, LM and bounded least squares: saved validation figure for this execution.",
                    "ja": "GN・LMと有界最小二乗のBratu比較：この実行例の保存済み検証図。"
                  },
                  "height": 1280,
                  "kind": "case-validation",
                  "sha256": "04478d0ed7086362be1708314eb1d8bf5648f7017bb9efcb729bdec42f67fbe1",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png",
                  "width": 1920
                },
                "name": {
                  "en": "Bratu comparisons of GN, LM and bounded least squares",
                  "ja": "GN・LMと有界最小二乗のBratu比較"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "bratu-gn-lm-bounds",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png"
                }
              },
              {
                "id": "bfgs-lbfgs-controls",
                "image": {
                  "caption": {
                    "en": "BFGS and three-pair L-BFGS at known minima: saved validation figure for this execution.",
                    "ja": "既知最小点でのBFGSと3組L-BFGS：この実行例の保存済み検証図。"
                  },
                  "height": 1280,
                  "kind": "case-validation",
                  "sha256": "59f4889b7cf7902b90266e488c6fddb2efcc9b7e84826120d9989d2b403f69c6",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png",
                  "width": 1920
                },
                "name": {
                  "en": "BFGS and three-pair L-BFGS at known minima",
                  "ja": "既知最小点でのBFGSと3組L-BFGS"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "bfgs-lbfgs-controls",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png"
                }
              },
              {
                "id": "bratu-noise-regularization",
                "image": {
                  "caption": {
                    "en": "Noise, model discrepancy and finite gamma paths: saved validation figure for this execution.",
                    "ja": "雑音・モデル差と有限γ経路の正則化：この実行例の保存済み検証図。"
                  },
                  "height": 1280,
                  "kind": "case-validation",
                  "sha256": "507419bc07f14a0101bc449dddfcd1b89de53895ced77d238b4532681872fede",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png",
                  "width": 1920
                },
                "name": {
                  "en": "Noise, model discrepancy and finite gamma paths",
                  "ja": "雑音・モデル差と有限γ経路の正則化"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "bratu-noise-regularization",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "bratu-gn-lm-bounds",
                "id": "optimization",
                "name": {
                  "en": "Gradient and quasi-Newton optimization",
                  "ja": "勾配法・準Newton法"
                },
                "note": {
                  "en": "Original SVD least-squares GN/LM, the retained projected-gradient solver, SciPy TRF and explicitly unbounded SciPy LM. A canonical lower/upper box is explicitly adapted to the legacy per-parameter intervals.",
                  "ja": "独自SVD最小二乗GN/LM、元の投影勾配、SciPy TRF、非有界SciPy LM。lower/upperベクトルを元PGの係数別区間へ明示変換。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja"
                }
              },
              {
                "context_problem_id": "bfgs-lbfgs-controls",
                "id": "optimization",
                "name": {
                  "en": "Gradient and quasi-Newton optimization",
                  "ja": "勾配法・準Newton法"
                },
                "note": {
                  "en": "Original inverse-BFGS and vector-only two-loop L-BFGS with three pairs. A separate small dense oracle replays only currently retained pairs from the current gamma0 I. SciPy BFGS and unbounded L-BFGS-B are distinct software companions.",
                  "ja": "独自逆BFGSとベクトルだけの2-loop L-BFGS（3組）。独立な小稠密oracleは現在γ₀Iから現在保持する組だけを古い順に再生。SciPy BFGS/L-BFGS-B（bounds=None）を別実装として比較。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja"
                }
              },
              {
                "context_problem_id": "bratu-noise-regularization",
                "id": "optimization",
                "name": {
                  "en": "Gradient and quasi-Newton optimization",
                  "ja": "勾配法・準Newton法"
                },
                "note": {
                  "en": "Select the largest admissible gamma using 1.05 times the realized noise norm only after the full gamma path qualifies. Incomplete paths and complete paths with no admissible gamma are distinct. Four-point L-curves are descriptive diagnostics.",
                  "ja": "全γのfitを資格した完全経路だけから、実現雑音ノルムの1.05倍を満たす最大γを選択。不完全経路と完全だが候補なしを分離。4点L-curveは記述診断。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja"
                }
              },
              {
                "id": "optimization",
                "name": {
                  "en": "Gradient and quasi-Newton optimization",
                  "ja": "勾配法・準Newton法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-bratu-gn-lm-bounds",
                "name": {
                  "en": "Bratu comparisons of GN, LM and bounded least squares — references and comparison conditions",
                  "ja": "GN・LMと有界最小二乗のBratu比較：参照・比較条件"
                },
                "note": {
                  "en": "Independent Thomas states/sensitivities and four local reference fits. Gate final state residuals, physical gradient or projected gradient, objective gaps, data-only SVD and active bounds. Common references for unbounded methods must be strictly interior and unbounded-stationary.",
                  "ja": "独立Thomas状態・感度と4局所参照fit。最終状態残差、物理勾配または投影勾配、目的値差、データのみのSVD、活性境界を検査。非有界法の共通参照は内点かつ非有界停留が条件です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-gn-lm-bounds/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-gn-lm-bounds/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "bratu-gn-lm-bounds",
                "id": "bratu-gn-lm-bounds",
                "name": {
                  "en": "Independent Thomas-based local references for Bratu inverse least squares",
                  "ja": "Bratu逆最小二乗の独立Thomas局所参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference A two-coefficient inverse problem uses 31 interior nodes and five observations of the one-dimensional zero-Dirichlet Bratu model. Reuse existing synthetic data; the physical box is a in[1,2.8],b in[-.5,.5]. Objective regularization gamma, LM damping mu and variable scaling are distinct. A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method.",
                  "ja": "有限格子の数値参照 1D零Dirichlet Bratuの31内点と5観測を用いる2係数逆問題。既存合成観測を再利用し、物理boxはa∈[1,2.8],b∈[-.5,.5]。目的正則化γ、LM減衰μ、変数尺度は別です。 小さい滑らかな分枝の局所比較。SciPy最適化ライブラリは参照側でも共有し、大域最小・一意性を証明しません。LMに箱制約があるとは説明しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-gn-lm-bounds-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-gn-lm-bounds-ja"
                }
              },
              {
                "id": "problem-bfgs-lbfgs-controls",
                "name": {
                  "en": "BFGS and three-pair L-BFGS at known minima — references and comparison conditions",
                  "ja": "既知最小点でのBFGSと3組L-BFGS：参照・比較条件"
                },
                "note": {
                  "en": "Sixteen fixed fits check analytic minima/gradients, strong Wolfe and resolved positive curvature at every accepted step, symmetric SPD BFGS matrices and L-BFGS action defects. Retained-pair and dense-oracle storage are reported separately.",
                  "ja": "16固定fit、解析的な最小点・勾配、各受理stepのstrong Wolfeと解像された正曲率、BFGSの対称SPD、L-BFGS作用差を判定。保持組とoracle稠密行列の記憶を分離。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bfgs-lbfgs-controls/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bfgs-lbfgs-controls/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "bfgs-lbfgs-controls",
                "id": "bfgs-lbfgs-controls",
                "name": {
                  "en": "Analytic known minima and the current limited-memory action",
                  "ja": "既知最小点と現在の有限記憶作用に対する解析参照"
                },
                "note": {
                  "en": "Analytic reference Dimensionless unconstrained algebraic optimization uses an eight-dimensional SPD quadratic and three Rosenbrock starts. L-BFGS retains only the current last three pairs. There is no physical PDE boundary condition. No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread.",
                  "ja": "解析解 無次元・非有界の代数最適化。8次元SPD二次関数とRosenbrockの3初期値を用い、L-BFGSは現在の最大3組だけを保持します。物理PDE境界条件はありません。 厳密線形探索ではないためn反復終了や一般的Rosenbrock大域収束を主張しません。原著選択箇所は弱Wolfeであり、本例のstrong Wolfeと区別。Fletcher1970本文は未読です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bfgs-lbfgs-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bfgs-lbfgs-controls-ja"
                }
              },
              {
                "id": "problem-bratu-noise-regularization",
                "name": {
                  "en": "Noise, model discrepancy and finite gamma paths — references and comparison conditions",
                  "ja": "雑音・モデル差と有限γ経路の正則化：参照・比較条件"
                },
                "note": {
                  "en": "Gate final residuals, physical KKT conditions and completion for all 42 fits, the selection rule, and covariance/bias/model-shift response against explicit scalar 2x2 algebra, including symmetry and PSD.",
                  "ja": "42 fitの最終残差・物理KKT・実行完了、選択規則、明示的2×2代数による固定線形モデルの共分散・偏り・モデル差応答、対称PSDを検査。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-noise-regularization/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-noise-regularization/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "bratu-noise-regularization",
                "id": "bratu-noise-regularization",
                "name": {
                  "en": "Bratu references for finite gamma paths and local linear noise propagation",
                  "ja": "有限γ経路と局所線形雑音伝播のBratu参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Reuse existing 31/1023-grid observations. The noise standard deviations sigma are 1e-4 and 1e-3; two seeds provide independent base noises, while scaled/grid-context variants are paired. Gamma has five fixed values. Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.",
                  "ja": "有限格子の数値参照 31内点、5観測、W=I/5、Σ=σ²I。既存の31/1023格子観測を再利用します。雑音の標準偏差σは1e-4と1e-3で、独立な基底雑音は2 seedです。尺度・格子文脈をまたぐ比較は同じ雑音ベクトルを共有します。γは固定5点です。 楕円は選択γを固定した局所Gauss–Newton線形モデルのplug-inです。非線形残差の二階微分、γ選択のランダム性、選択事象で条件づけた共分散、事後分布、被覆率を扱いません。全γ連続経路・実測データも未検証。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-noise-regularization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-noise-regularization-ja"
                }
              },
              {
                "id": "bratu-gn-lm-bounds",
                "name": {
                  "en": "Independent Thomas-based local references for Bratu inverse least squares",
                  "ja": "Bratu逆最小二乗の独立Thomas局所参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference A two-coefficient inverse problem uses 31 interior nodes and five observations of the one-dimensional zero-Dirichlet Bratu model. Reuse existing synthetic data; the physical box is a in[1,2.8],b in[-.5,.5]. Objective regularization gamma, LM damping mu and variable scaling are distinct.",
                  "ja": "有限格子の数値参照 1D零Dirichlet Bratuの31内点と5観測を用いる2係数逆問題。既存合成観測を再利用し、物理boxはa∈[1,2.8],b∈[-.5,.5]。目的正則化γ、LM減衰μ、変数尺度は別です。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-gn-lm-bounds-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-gn-lm-bounds-ja"
                }
              },
              {
                "id": "bfgs-lbfgs-controls",
                "name": {
                  "en": "Analytic known minima and the current limited-memory action",
                  "ja": "既知最小点と現在の有限記憶作用に対する解析参照"
                },
                "note": {
                  "en": "Analytic reference Dimensionless unconstrained algebraic optimization uses an eight-dimensional SPD quadratic and three Rosenbrock starts. L-BFGS retains only the current last three pairs. There is no physical PDE boundary condition.",
                  "ja": "解析解 無次元・非有界の代数最適化。8次元SPD二次関数とRosenbrockの3初期値を用い、L-BFGSは現在の最大3組だけを保持します。物理PDE境界条件はありません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bfgs-lbfgs-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bfgs-lbfgs-controls-ja"
                }
              },
              {
                "id": "bratu-noise-regularization",
                "name": {
                  "en": "Bratu references for finite gamma paths and local linear noise propagation",
                  "ja": "有限γ経路と局所線形雑音伝播のBratu参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Reuse existing 31/1023-grid observations. The noise standard deviations sigma are 1e-4 and 1e-3; two seeds provide independent base noises, while scaled/grid-context variants are paired. Gamma has five fixed values.",
                  "ja": "有限格子の数値参照 31内点、5観測、W=I/5、Σ=σ²I。既存の31/1023格子観測を再利用します。雑音の標準偏差σは1e-4と1e-3で、独立な基底雑音は2 seedです。尺度・格子文脈をまたぐ比較は同じ雑音ベクトルを共有します。γは固定5点です。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-noise-regularization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-noise-regularization-ja"
                }
              },
              {
                "id": "validation-bratu-gn-lm-bounds",
                "name": {
                  "en": "Bratu comparisons of GN, LM and bounded least squares — references and checks",
                  "ja": "GN・LMと有界最小二乗のBratu比較：参照・検証"
                },
                "note": {
                  "en": "Independent Thomas states/sensitivities and four local reference fits. Gate final state residuals, physical gradient or projected gradient, objective gaps, data-only SVD and active bounds. Common references for unbounded methods must be strictly interior and unbounded-stationary.",
                  "ja": "独立Thomas状態・感度と4局所参照fit。最終状態残差、物理勾配または投影勾配、目的値差、データのみのSVD、活性境界を検査。非有界法の共通参照は内点かつ非有界停留が条件です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=en#bratu-gn-lm-bounds-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=ja#bratu-gn-lm-bounds-ja-validation"
                }
              },
              {
                "context_execution_id": "bratu-gn-lm-bounds",
                "id": "bratu-gn-lm-bounds",
                "name": {
                  "en": "Independent Thomas-based local references for Bratu inverse least squares",
                  "ja": "Bratu逆最小二乗の独立Thomas局所参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference A two-coefficient inverse problem uses 31 interior nodes and five observations of the one-dimensional zero-Dirichlet Bratu model. Reuse existing synthetic data; the physical box is a in[1,2.8],b in[-.5,.5]. Objective regularization gamma, LM damping mu and variable scaling are distinct. A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method.",
                  "ja": "有限格子の数値参照 1D零Dirichlet Bratuの31内点と5観測を用いる2係数逆問題。既存合成観測を再利用し、物理boxはa∈[1,2.8],b∈[-.5,.5]。目的正則化γ、LM減衰μ、変数尺度は別です。 小さい滑らかな分枝の局所比較。SciPy最適化ライブラリは参照側でも共有し、大域最小・一意性を証明しません。LMに箱制約があるとは説明しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-gn-lm-bounds-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-gn-lm-bounds-ja"
                }
              },
              {
                "id": "validation-bfgs-lbfgs-controls",
                "name": {
                  "en": "BFGS and three-pair L-BFGS at known minima — references and checks",
                  "ja": "既知最小点でのBFGSと3組L-BFGS：参照・検証"
                },
                "note": {
                  "en": "Sixteen fixed fits check analytic minima/gradients, strong Wolfe and resolved positive curvature at every accepted step, symmetric SPD BFGS matrices and L-BFGS action defects. Retained-pair and dense-oracle storage are reported separately.",
                  "ja": "16固定fit、解析的な最小点・勾配、各受理stepのstrong Wolfeと解像された正曲率、BFGSの対称SPD、L-BFGS作用差を判定。保持組とoracle稠密行列の記憶を分離。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=en#bfgs-lbfgs-controls-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=ja#bfgs-lbfgs-controls-ja-validation"
                }
              },
              {
                "context_execution_id": "bfgs-lbfgs-controls",
                "id": "bfgs-lbfgs-controls",
                "name": {
                  "en": "Analytic known minima and the current limited-memory action",
                  "ja": "既知最小点と現在の有限記憶作用に対する解析参照"
                },
                "note": {
                  "en": "Analytic reference Dimensionless unconstrained algebraic optimization uses an eight-dimensional SPD quadratic and three Rosenbrock starts. L-BFGS retains only the current last three pairs. There is no physical PDE boundary condition. No exact n-step termination or general global convergence on Rosenbrock is claimed. The selected original text uses weak Wolfe, distinct from this study’s strong Wolfe policy. Fletcher’s 1970 original article remains unread.",
                  "ja": "解析解 無次元・非有界の代数最適化。8次元SPD二次関数とRosenbrockの3初期値を用い、L-BFGSは現在の最大3組だけを保持します。物理PDE境界条件はありません。 厳密線形探索ではないためn反復終了や一般的Rosenbrock大域収束を主張しません。原著選択箇所は弱Wolfeであり、本例のstrong Wolfeと区別。Fletcher1970本文は未読です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bfgs-lbfgs-controls-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bfgs-lbfgs-controls-ja"
                }
              },
              {
                "id": "validation-bratu-noise-regularization",
                "name": {
                  "en": "Noise, model discrepancy and finite gamma paths — references and checks",
                  "ja": "雑音・モデル差と有限γ経路の正則化：参照・検証"
                },
                "note": {
                  "en": "Gate final residuals, physical KKT conditions and completion for all 42 fits, the selection rule, and covariance/bias/model-shift response against explicit scalar 2x2 algebra, including symmetry and PSD.",
                  "ja": "42 fitの最終残差・物理KKT・実行完了、選択規則、明示的2×2代数による固定線形モデルの共分散・偏り・モデル差応答、対称PSDを検査。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=en#bratu-noise-regularization-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=ja#bratu-noise-regularization-ja-validation"
                }
              },
              {
                "context_execution_id": "bratu-noise-regularization",
                "id": "bratu-noise-regularization",
                "name": {
                  "en": "Bratu references for finite gamma paths and local linear noise propagation",
                  "ja": "有限γ経路と局所線形雑音伝播のBratu参照"
                },
                "note": {
                  "en": "Finite-grid numerical reference Use 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Reuse existing 31/1023-grid observations. The noise standard deviations sigma are 1e-4 and 1e-3; two seeds provide independent base noises, while scaled/grid-context variants are paired. Gamma has five fixed values. Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.",
                  "ja": "有限格子の数値参照 31内点、5観測、W=I/5、Σ=σ²I。既存の31/1023格子観測を再利用します。雑音の標準偏差σは1e-4と1e-3で、独立な基底雑音は2 seedです。尺度・格子文脈をまたぐ比較は同じ雑音ベクトルを共有します。γは固定5点です。 楕円は選択γを固定した局所Gauss–Newton線形モデルのplug-inです。非線形残差の二階微分、γ選択のランダム性、選択事象で条件づけた共分散、事後分布、被覆率を扱いません。全γ連続経路・実測データも未検証。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-bratu-noise-regularization-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-bratu-noise-regularization-ja"
                }
              }
            ]
          },
          "id": "validation-inverse-optimization",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Retain existing synthetic observations and compare GN/LM, quasi-Newton methods and regularization selection on small fixed controls.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 既存の合成観測を保持し、小さな固定例でGN/LM・準Newton・正則化選択を比較します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-inverse-optimization/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-inverse-optimization/"
        },
        "title": {
          "en": "Optimization, noise and regularization in the Bratu inverse problem",
          "ja": "Bratu逆問題の最適化・雑音・正則化"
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
        "pointer": "/chapters/validation-inverse-optimization",
        "record_sha256": "be077f054ffa5d85b2edf346dcd7a83ea817427dcc9aa50de6851e5bde38de1b",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-inverse-optimization/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-inverse-optimization/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Optimization, noise and regularization in the Bratu inverse problem\". Linked methods: Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization. Scope of linked resources: Original SVD least-squares GN/LM, the retained projected-gradient solver, SciPy TRF and explicitly unbounded SciPy LM. A canonical lower/upper box is explicitly adapted to the legacy per-parameter intervals. Linked equations: Bratu nonlinear boundary-value problem; Finite-dimensional algebraic optimization and known minima; Bratu nonlinear boundary-value problem; Finite-dimensional algebraic optimization and known minima; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. A dimensionless one-dimensional Bratu problem with 31 interior nodes and zero Dirichlet data. The existing two-coefficient extension and saved observations are reused; objective regularization gamma and LM damping mu are distinct. Linked references: Bratu comparisons of GN, LM and bounded least squares — references and comparison conditions; Independent Thomas-based local references for Bratu inverse least squares; BFGS and three-pair L-BFGS at known minima — references and comparison conditions; Analytic known minima and the current limited-memory action; Noise, model discrepancy and finite gamma paths — references and comparison conditions; Bratu references for finite gamma paths and local linear noise propagation; Independent Thomas-based local references for Bratu inverse least squares; Analytic known minima and the current limited-memory action; Bratu references for finite gamma paths and local linear noise propagation; Bratu comparisons of GN, LM and bounded least squares — references and checks; Independent Thomas-based local references for Bratu inverse least squares; BFGS and three-pair L-BFGS at known minima — references and checks; Analytic known minima and the current limited-memory action; Noise, model discrepancy and finite gamma paths — references and checks; Bratu references for finite gamma paths and local linear noise propagation. Scope of linked resources: Independent Thomas states/sensitivities and four local reference fits. Gate final state residuals, physical gradient or projected gradient, objective gaps, data-only SVD and active bounds. Common references for unbounded methods must be strictly interior and unbounded-stationary. Linked code: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths. Scope of linked resources: Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions. Linked figures: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Optimization, noise and regularization in the Bratu inverse problem",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-inverse-optimization"
    },
    "coverage": "Resource metadata for chapter validation-inverse-optimization. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_inverse_optimization.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-inverse-optimization-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Optimization, noise and regularization in the Bratu inverse problem\". Linked methods: Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization. Scope of linked resources: Original SVD least-squares GN/LM, the retained projected-gradient solver, SciPy TRF and explicitly unbounded SciPy LM. A canonical lower/upper box is explicitly adapted to the legacy per-parameter intervals. Linked equations: Bratu nonlinear boundary-value problem; Finite-dimensional algebraic optimization and known minima; Bratu nonlinear boundary-value problem; Finite-dimensional algebraic optimization and known minima; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. A dimensionless one-dimensional Bratu problem with 31 interior nodes and zero Dirichlet data. The existing two-coefficient extension and saved observations are reused; objective regularization gamma and LM damping mu are distinct. Linked references: Bratu comparisons of GN, LM and bounded least squares — references and comparison conditions; Independent Thomas-based local references for Bratu inverse least squares; BFGS and three-pair L-BFGS at known minima — references and comparison conditions; Analytic known minima and the current limited-memory action; Noise, model discrepancy and finite gamma paths — references and comparison conditions; Bratu references for finite gamma paths and local linear noise propagation; Independent Thomas-based local references for Bratu inverse least squares; Analytic known minima and the current limited-memory action; Bratu references for finite gamma paths and local linear noise propagation; Bratu comparisons of GN, LM and bounded least squares — references and checks; Independent Thomas-based local references for Bratu inverse least squares; BFGS and three-pair L-BFGS at known minima — references and checks; Analytic known minima and the current limited-memory action; Noise, model discrepancy and finite gamma paths — references and checks; Bratu references for finite gamma paths and local linear noise propagation. Scope of linked resources: Independent Thomas states/sensitivities and four local reference fits. Gate final state residuals, physical gradient or projected gradient, objective gaps, data-only SVD and active bounds. Common references for unbounded methods must be strictly interior and unbounded-stationary. Linked code: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths. Scope of linked resources: Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions. Linked figures: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-inverse-optimization",
          "Bratu逆問題の最適化・雑音・正則化",
          "Optimization, noise and regularization in the Bratu inverse problem",
          "nma-chapter-validation-inverse-optimization"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Optimization, noise and regularization in the Bratu inverse problem",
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
  "id": "nma-chapter-validation-inverse-optimization",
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
    "validation-inverse-optimization",
    "Bratu逆問題の最適化・雑音・正則化",
    "Optimization, noise and regularization in the Bratu inverse problem",
    "nma-chapter-validation-inverse-optimization"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Optimization, noise and regularization in the Bratu inverse problem",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-inverse-optimization",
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

# Optimization, noise and regularization in the Bratu inverse problem

NaN metadata entry for the chapter "Optimization, noise and regularization in the Bratu inverse problem". Linked methods: Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization; Gradient and quasi-Newton optimization. Scope of linked resources: Original SVD least-squares GN/LM, the retained projected-gradient solver, SciPy TRF and explicitly unbounded SciPy LM. A canonical lower/upper box is explicitly adapted to the legacy per-parameter intervals. Linked equations: Bratu nonlinear boundary-value problem; Finite-dimensional algebraic optimization and known minima; Bratu nonlinear boundary-value problem; Finite-dimensional algebraic optimization and known minima; This execution’s formulation and conditions; Bratu nonlinear boundary-value problem; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures. A dimensionless one-dimensional Bratu problem with 31 interior nodes and zero Dirichlet data. The existing two-coefficient extension and saved observations are reused; objective regularization gamma and LM damping mu are distinct. Linked references: Bratu comparisons of GN, LM and bounded least squares — references and comparison conditions; Independent Thomas-based local references for Bratu inverse least squares; BFGS and three-pair L-BFGS at known minima — references and comparison conditions; Analytic known minima and the current limited-memory action; Noise, model discrepancy and finite gamma paths — references and comparison conditions; Bratu references for finite gamma paths and local linear noise propagation; Independent Thomas-based local references for Bratu inverse least squares; Analytic known minima and the current limited-memory action; Bratu references for finite gamma paths and local linear noise propagation; Bratu comparisons of GN, LM and bounded least squares — references and checks; Independent Thomas-based local references for Bratu inverse least squares; BFGS and three-pair L-BFGS at known minima — references and checks; Analytic known minima and the current limited-memory action; Noise, model discrepancy and finite gamma paths — references and checks; Bratu references for finite gamma paths and local linear noise propagation. Scope of linked resources: Independent Thomas states/sensitivities and four local reference fits. Gate final state residuals, physical gradient or projected gradient, objective gaps, data-only SVD and active bounds. Common references for unbounded methods must be strictly interior and unbounded-stationary. Linked code: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths. Scope of linked resources: Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions. Linked figures: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-inverse-optimization
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-inverse-optimization
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Bratu逆問題の最適化・雑音・正則化



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
