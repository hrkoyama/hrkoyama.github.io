---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Diffusion, elliptic equations, boundary conditions, and iteration\". Linked methods: Crank–Nicolson; Centered spatial difference; Forward Euler; PINNs and neural operators; Centered spatial difference; Forward Euler; Backward Euler; Crank–Nicolson; Thomas tridiagonal elimination; Thomas tridiagonal elimination; PINNs and neural operators; Thomas tridiagonal elimination; Thomas tridiagonal elimination; Thomas tridiagonal elimination; Jacobi iteration; Red-black Gauss–Seidel; Successive over-relaxation / SOR; Conjugate gradients; Geometric multigrid V-cycle; Thomas tridiagonal elimination; Fourier differentiation and evolution; Jacobi iteration; Red-black Gauss–Seidel; Successive over-relaxation / SOR; Conjugate gradients; Geometric multigrid V-cycle; Thomas tridiagonal elimination; Fourier differentiation and evolution; Geometric multigrid V-cycle; Conjugate gradients; Thomas tridiagonal elimination. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Lift (u₀,ν) to width two and apply two blocks containing a local linear map, real DC and complex Fourier modes 1–4, then tanh. Train with a fixed L-BFGS-B budget and evaluate the same weights at N=32 and 64. Nonlinear terms are evaluated on each native grid without dealiasing. Linked equations: Heat / diffusion equation; Heat / diffusion equation; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Heat / diffusion equation; Poisson / Laplace equations; This execution’s formulation and conditions. Scope of linked resources: A representative constant-diffusivity form: mode decay, time integration and boundaries. Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. Linked references: Periodic Fourier-mode heat decay — references and comparison conditions; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems; Heat decay with Dirichlet boundaries — references and comparison conditions; Heat / Fourier-mode decay; 1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions; Poisson / manufactured sine; Poisson PINN: independent grid error; 1D Poisson / pure Neumann boundaries — references and comparison conditions; Poisson / manufactured sine; 1D Poisson / mixed Dirichlet-Neumann boundaries — references and comparison conditions; Poisson / manufactured sine; 1D Poisson / Robin manufactured solutions — references and comparison conditions; Poisson / manufactured sine; 2D Poisson / broad smooth manufactured forcing — references and comparison conditions; Poisson / manufactured sine; 2D Poisson / localized source — references and comparison conditions; 2D Poisson / uniform source — references and comparison conditions; 2D Poisson / random-source discrete residual — references and comparison conditions; 1D Poisson: Dirichlet sine solution and second-order refinement — references and checks; Poisson / manufactured sine; Poisson PINN: independent grid error. Scope of linked resources: Analytic exponential decay of a periodic Fourier mode is the standard. Distinguish the saved figure's amplitude 0.25 and viscosity 0.02 from code checks using other frequencies. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. Linked code: Schnakenberg:2D boundaries and initial modes; Crank–Nicolson — code and checks; Tiny FNO on held-out heat problems; Periodic Fourier-mode heat decay — code and validation status; Heat decay with Dirichlet boundaries — code and validation status; 1D Poisson: Dirichlet sine solution and second-order refinement; Poisson PINN: independent grid error; 1D Poisson / smooth Dirichlet manufactured solutions — code and validation status; 1D Poisson / pure Neumann boundaries — code and validation status; 1D Poisson / mixed Dirichlet-Neumann boundaries — code and validation status; 1D Poisson / Robin manufactured solutions — code and validation status; 2D Poisson / uniform source — code and validation status; 2D Poisson / random-source discrete residual — code and validation status. Scope of linked resources: Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "elliptic",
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
      "en": "Diffusion, elliptic equations, boundary conditions, and iteration",
      "ja": "拡散、楕円型方程式、境界条件、反復法"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter elliptic. See the original record for evidence and limitations."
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
        "id": "elliptic",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "schnakenberg-2d-boundary-modes",
                "method_ids": [
                  "crank-nicolson",
                  "strang-splitting",
                  "rk45"
                ],
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references.",
                  "ja": "2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-crank-nicolson",
                "method_ids": [
                  "crank-nicolson"
                ],
                "name": {
                  "en": "Crank–Nicolson — code and checks",
                  "ja": "Crank–Nicolson法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=ja#method-execution-ja"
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
                "id": "problem-heat-periodic",
                "name": {
                  "en": "Periodic Fourier-mode heat decay — code and validation status",
                  "ja": "周期Fourierモードの熱拡散：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-heat-dirichlet",
                "name": {
                  "en": "Heat decay with Dirichlet boundaries — code and validation status",
                  "ja": "Dirichlet境界の熱拡散：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-dirichlet/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-dirichlet/?lang=ja#code-ja"
                }
              },
              {
                "availability": "run",
                "id": "poisson-1d-dirichlet",
                "method_ids": [
                  "thomas"
                ],
                "name": {
                  "en": "1D Poisson: Dirichlet sine solution and second-order refinement",
                  "ja": "1次元Poisson：Dirichlet正弦解と2次収束"
                },
                "note": {
                  "en": "Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.",
                  "ja": "既存Thomas解法で −u''=π²sin(πx) を15/31/63内部点で解き、解析解sin(πx)、独立な差分残差、格子幅半減の次数を別々に確認する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=ja"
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
                "availability": "source",
                "id": "problem-poisson-1d-dirichlet",
                "name": {
                  "en": "1D Poisson / smooth Dirichlet manufactured solutions — code and validation status",
                  "ja": "1次元Poisson・Dirichlet製造解：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-poisson-1d-neumann",
                "name": {
                  "en": "1D Poisson / pure Neumann boundaries — code and validation status",
                  "ja": "1次元Poisson・純Neumann境界：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-poisson-1d-mixed",
                "name": {
                  "en": "1D Poisson / mixed Dirichlet-Neumann boundaries — code and validation status",
                  "ja": "1次元Poisson・Dirichlet/Neumann混合境界：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-poisson-1d-robin",
                "name": {
                  "en": "1D Poisson / Robin manufactured solutions — code and validation status",
                  "ja": "1次元Poisson・Robin境界の製造解：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-poisson-2d-uniform",
                "name": {
                  "en": "2D Poisson / uniform source — code and validation status",
                  "ja": "2次元Poisson・一様ソース：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-uniform/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-uniform/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-poisson-2d-random",
                "name": {
                  "en": "2D Poisson / random-source discrete residual — code and validation status",
                  "ja": "2次元Poisson・乱数ソースの離散残差：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-random/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-random/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "heat-periodic",
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries. Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。 周期区間[0,2π)、uₜ=νuₓₓ、T=0.25。同じ関数の点を分散させず、全46問題を学習24・検証6・未見ID8・νのOOD4・周波数のOOD4に分けます。2固定seed、93実パラメータです。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              },
              {
                "context_problem_id": "heat-dirichlet",
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-dirichlet",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 無次元区間[0,1]で −uₓₓ=π²sin(πx)、u(0)=u(1)=0。中間層16素子・49実パラメータ、固定seed 8401–8403、学習64点と独立評価257点を用います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-neumann",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-mixed",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-robin",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-localized",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-uniform",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-random",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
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
                "id": "formulation-poisson-1d-dirichlet",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Three-point differences on 15/31/63 uniform interior nodes; a small residual and proximity to the continuous solution are separate checks.",
                  "ja": "一様格子の3点差分を15/31/63内部点で解く。残差が小さいことと連続解に近いことは別々に判定する。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-poisson-1d-dirichlet-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-poisson-1d-dirichlet-ja"
                }
              }
            ],
            "figures": [
              {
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
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=ja"
                }
              },
              {
                "id": "heat-dirichlet",
                "image": {
                  "caption": {
                    "en": "Shared figure, left: Dirichlet heat decay. Right: separate Poisson boundary problems.",
                    "ja": "共有図の左パネル：Dirichlet境界の熱拡散。右パネルは別のPoisson境界問題。"
                  },
                  "height": 518,
                  "sha256": "d2fa0bbcb07693a80ea9f0c4b2289c0199d11e5101d36fae730718cb64a92c68",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/diffusion-boundaries.png",
                  "width": 1386
                },
                "name": {
                  "en": "Heat decay with Dirichlet boundaries",
                  "ja": "Dirichlet境界の熱拡散"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-dirichlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-dirichlet/?lang=ja"
                }
              },
              {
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
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja"
                }
              },
              {
                "id": "poisson-1d-neumann",
                "image": {
                  "caption": {
                    "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                    "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
                  },
                  "height": 494,
                  "sha256": "73db24580a4315f62266a70377c4b8027651f05e8b4514eb676426000d2a17c3",
                  "source_kind": "computed-preview",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-neumann.png",
                  "width": 832
                },
                "name": {
                  "en": "1D Poisson / pure Neumann boundaries",
                  "ja": "1次元Poisson・純Neumann境界"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=ja"
                }
              },
              {
                "id": "poisson-1d-mixed",
                "image": {
                  "caption": {
                    "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                    "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
                  },
                  "height": 494,
                  "sha256": "58bc225ec345001636ded456cf203fb4c260e032c03e80f5cd7f7b741e2231ba",
                  "source_kind": "computed-preview",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-mixed.png",
                  "width": 832
                },
                "name": {
                  "en": "1D Poisson / mixed Dirichlet-Neumann boundaries",
                  "ja": "1次元Poisson・Dirichlet/Neumann混合境界"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=ja"
                }
              },
              {
                "id": "poisson-1d-robin",
                "image": {
                  "caption": {
                    "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                    "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
                  },
                  "height": 494,
                  "sha256": "68bb9ca30674c292b32e863f3e3d3a9d463b271f4732c600dda23e3256652d8b",
                  "source_kind": "computed-preview",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-robin.png",
                  "width": 832
                },
                "name": {
                  "en": "1D Poisson / Robin manufactured solutions",
                  "ja": "1次元Poisson・Robin境界の製造解"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=ja"
                }
              },
              {
                "id": "poisson-2d-broad",
                "image": {
                  "caption": {
                    "en": "Stored broad smooth forcing and discrete Poisson solution.",
                    "ja": "保存済みの広帯域ソースと離散Poisson解。"
                  },
                  "height": 562,
                  "sha256": "911131f2907f0eeeab7e1eddab91ac42ed3fd027dda1d129d28e930f83c75cbd",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/poisson-comparison/manufactured-63-fields.png",
                  "width": 1375
                },
                "name": {
                  "en": "2D Poisson / broad smooth manufactured forcing",
                  "ja": "2次元Poisson・広帯域の滑らかな製造解"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-broad/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-broad/?lang=ja"
                }
              },
              {
                "id": "poisson-2d-localized",
                "image": {
                  "caption": {
                    "en": "Stored localized forcing and discrete Poisson solution.",
                    "ja": "保存済み局在ソースと離散Poisson解。"
                  },
                  "height": 562,
                  "sha256": "27aae7390f2a8ba4560de1b57fa56f2aa24c256423f37e8cd6ac39d3bc443716",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/poisson-comparison/localized-63-fields.png",
                  "width": 1375
                },
                "name": {
                  "en": "2D Poisson / localized source",
                  "ja": "2次元Poisson・局在ソース"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-localized/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-localized/?lang=ja"
                }
              },
              {
                "id": "poisson-2d-uniform",
                "image": {
                  "caption": {
                    "en": "Stored multigrid residual history for uniform-source Poisson.",
                    "ja": "保存済み一様ソースPoisson問題のマルチグリッド残差。"
                  },
                  "height": 494,
                  "sha256": "9c36a637f9733082dd00ab3f997f21b8b9b788953ecbc12bb0492755e5e5449d",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-2d-uniform.png",
                  "width": 832
                },
                "name": {
                  "en": "2D Poisson / uniform source",
                  "ja": "2次元Poisson・一様ソース"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-uniform/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-uniform/?lang=ja"
                }
              },
              {
                "id": "poisson-2d-random",
                "image": {
                  "caption": {
                    "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                    "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
                  },
                  "height": 494,
                  "sha256": "93c4ffc2bdbd3e1d32646c45e60b02db407f9b45eec889ec74205144babb15c5",
                  "source_kind": "computed-preview",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-2d-random.png",
                  "width": 832
                },
                "name": {
                  "en": "2D Poisson / random-source discrete residual",
                  "ja": "2次元Poisson・乱数ソースの離散残差"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-random/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-random/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "crank-nicolson",
                "name": {
                  "en": "Crank–Nicolson",
                  "ja": "Crank–Nicolson法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=ja"
                }
              },
              {
                "context_problem_id": "heat-periodic",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Lift (u₀,ν) to width two and apply two blocks containing a local linear map, real DC and complex Fourier modes 1–4, then tanh. Train with a fixed L-BFGS-B budget and evaluate the same weights at N=32 and 64. Nonlinear terms are evaluated on each native grid without dealiasing.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。 入力(u₀,ν)を幅2へ写し、局所線形項・DCと1–4モードの複素Fourier項・tanhからなる2ブロックを適用します。L-BFGS-Bの固定予算で学習し、同じ重みをN=32/64へ転送。非線形項は各格子上で評価しdealiasingしません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "heat-periodic",
                "id": "forward-euler",
                "name": {
                  "en": "Forward Euler",
                  "ja": "前進Euler法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Lift (u₀,ν) to width two and apply two blocks containing a local linear map, real DC and complex Fourier modes 1–4, then tanh. Train with a fixed L-BFGS-B budget and evaluate the same weights at N=32 and 64. Nonlinear terms are evaluated on each native grid without dealiasing.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。 入力(u₀,ν)を幅2へ写し、局所線形項・DCと1–4モードの複素Fourier項・tanhからなる2ブロックを適用します。L-BFGS-Bの固定予算で学習し、同じ重みをN=32/64へ転送。非線形項は各格子上で評価しdealiasingしません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/forward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "heat-periodic",
                "id": "pinn-operators",
                "name": {
                  "en": "PINNs and neural operators",
                  "ja": "PINN・ニューラル演算子"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Lift (u₀,ν) to width two and apply two blocks containing a local linear map, real DC and complex Fourier modes 1–4, then tanh. Train with a fixed L-BFGS-B budget and evaluate the same weights at N=32 and 64. Nonlinear terms are evaluated on each native grid without dealiasing.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。 入力(u₀,ν)を幅2へ写し、局所線形項・DCと1–4モードの複素Fourier項・tanhからなる2ブロックを適用します。L-BFGS-Bの固定予算で学習し、同じ重みをN=32/64へ転送。非線形項は各格子上で評価しdealiasingしません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=ja"
                }
              },
              {
                "context_problem_id": "heat-dirichlet",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "heat-dirichlet",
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
                "context_problem_id": "heat-dirichlet",
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "heat-dirichlet",
                "id": "crank-nicolson",
                "name": {
                  "en": "Crank–Nicolson",
                  "ja": "Crank–Nicolson法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/crank-nicolson/?lang=ja"
                }
              },
              {
                "context_problem_id": "heat-dirichlet",
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-dirichlet",
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Train a hard-boundary tanh ansatz with trust-region reflective least squares and an analytic parameter Jacobian. Retain every returned model under the fixed budget. Also solve second-order finite differences with 31, 63 and 127 unknowns using the Thomas algorithm.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。 x(1−x)を掛けて境界値を厳密に組み込むtanhネットワークを、解析的な全パラメータJacobian付きTRF最小二乗法で学習します。固定予算後の全モデルを保存し、31/63/127未知数の2次中心差分とThomas法も計算します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-dirichlet",
                "id": "pinn-operators",
                "name": {
                  "en": "PINNs and neural operators",
                  "ja": "PINN・ニューラル演算子"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Train a hard-boundary tanh ansatz with trust-region reflective least squares and an analytic parameter Jacobian. Retain every returned model under the fixed budget. Also solve second-order finite differences with 31, 63 and 127 unknowns using the Thomas algorithm.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。 x(1−x)を掛けて境界値を厳密に組み込むtanhネットワークを、解析的な全パラメータJacobian付きTRF最小二乗法で学習します。固定予算後の全モデルを保存し、31/63/127未知数の2次中心差分とThomas法も計算します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-neumann",
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "note": {
                  "en": "Uses Thomas elimination and the discrete mean gauge in the public boundary-value implementation.",
                  "ja": "公開境界値実装のThomas消去と離散平均ゲージを使います。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-mixed",
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "note": {
                  "en": "Thomas elimination used by the public mixed-boundary Poisson check.",
                  "ja": "公開の混合境界Poisson検査で使うThomas消去です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-robin",
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "note": {
                  "en": "Thomas elimination used by the public Robin-boundary Poisson check.",
                  "ja": "公開のRobin境界Poisson検査で使うThomas消去です。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "jacobi-iteration",
                "name": {
                  "en": "Jacobi iteration",
                  "ja": "Jacobi反復"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "rbgs",
                "name": {
                  "en": "Red-black Gauss–Seidel",
                  "ja": "赤黒Gauss–Seidel法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "sor",
                "name": {
                  "en": "Successive over-relaxation / SOR",
                  "ja": "逐次過緩和法／SOR"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "multigrid",
                "name": {
                  "en": "Geometric multigrid V-cycle",
                  "ja": "幾何マルチグリッドVサイクル"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "fourier",
                "name": {
                  "en": "Fourier differentiation and evolution",
                  "ja": "Fourier微分と時間発展"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fourier/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-localized",
                "id": "jacobi-iteration",
                "name": {
                  "en": "Jacobi iteration",
                  "ja": "Jacobi反復"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-localized",
                "id": "rbgs",
                "name": {
                  "en": "Red-black Gauss–Seidel",
                  "ja": "赤黒Gauss–Seidel法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-localized",
                "id": "sor",
                "name": {
                  "en": "Successive over-relaxation / SOR",
                  "ja": "逐次過緩和法／SOR"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-localized",
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-localized",
                "id": "multigrid",
                "name": {
                  "en": "Geometric multigrid V-cycle",
                  "ja": "幾何マルチグリッドVサイクル"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-localized",
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-localized",
                "id": "fourier",
                "name": {
                  "en": "Fourier differentiation and evolution",
                  "ja": "Fourier微分と時間発展"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fourier/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-uniform",
                "id": "multigrid",
                "name": {
                  "en": "Geometric multigrid V-cycle",
                  "ja": "幾何マルチグリッドVサイクル"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-random",
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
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
              }
            ],
            "references": [
              {
                "id": "problem-heat-periodic",
                "name": {
                  "en": "Periodic Fourier-mode heat decay — references and comparison conditions",
                  "ja": "周期Fourierモードの熱拡散：参照・比較条件"
                },
                "note": {
                  "en": "Analytic exponential decay of a periodic Fourier mode is the standard. Distinguish the saved figure's amplitude 0.25 and viscosity 0.02 from code checks using other frequencies. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors.",
                  "ja": "周期区間の単一Fourierモードの指数減衰が解析基準です。保存図の振幅0.25・粘性0.02の条件を、別周波数のコード検査と区別します。 全93実座標の損失勾配を2つの固定差分幅で照合し、Fourierブロックを直接DFTと比較。解析的な熱モード減衰に対する絶対・相対誤差、格子制限差、ID/OODを分離します。参照RMS≤10⁻¹²では相対誤差をNAとし、ゼロ・微小振幅では絶対誤差を保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "heat-periodic",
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
                "context_problem_id": "heat-periodic",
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
                "id": "problem-heat-dirichlet",
                "name": {
                  "en": "Heat decay with Dirichlet boundaries — references and comparison conditions",
                  "ja": "Dirichlet境界の熱拡散：参照・比較条件"
                },
                "note": {
                  "en": "Check exponential decay of sin(πx) with zero Dirichlet endpoints and mesh refinement. The library heat mode instead has periodic boundaries and mean one.",
                  "ja": "零Dirichlet境界でのsin(πx)の指数減衰と格子収束を確認します。周期境界・平均値1の参照解一覧の熱モードとは別条件です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-dirichlet/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-dirichlet/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "heat-dirichlet",
                "id": "sine-heat",
                "name": {
                  "en": "Heat / Fourier-mode decay",
                  "ja": "熱拡散／Fourierモードの減衰"
                },
                "note": {
                  "en": "Analytic reference Periodic unit interval; viscosity 0.02. This test has zero Dirichlet endpoints and sin(πx); the card has periodic boundaries, 1+0.25sin(2πx) and ν=0.02.",
                  "ja": "解析解 単位区間の周期境界、拡散係数0.02。 こちらは零Dirichlet・sin(πx)、参照カードは周期境界・1+0.25sin(2πx)・ν=0.02です。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sine-heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sine-heat-ja"
                }
              },
              {
                "id": "problem-poisson-1d-dirichlet",
                "name": {
                  "en": "1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions",
                  "ja": "1次元Poisson・Dirichlet製造解：参照・比較条件"
                },
                "note": {
                  "en": "Use manufactured sine solutions, the composite-sine comparison and discrete residuals with zero Dirichlet endpoints. The single sin(πx) reference does not represent every forcing variant. Independently qualify all 49 residual-Jacobian columns, loss-gradient coordinates and spatial derivatives. Save off-training solution error against sin(πx), PDE residual, boundary error and finite-difference error separately. Preserve actual convergence and accuracy decisions; a normal budget return is not convergence.",
                  "ja": "零Dirichlet境界の製造正弦解、複合正弦の比較例、および離散残差で確認します。単一sin(πx)の参照カードが全ソース条件を表すわけではありません。 全49列の残差Jacobianと損失勾配、空間微分を別資格段階で独立照合。解析解sin(πx)に対する独立点誤差、PDE残差、境界値、FD誤差を別に保存します。収束・精度目標の実際の真偽を残し、正常な予算終了を収束と呼びません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-dirichlet",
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
                "context_problem_id": "poisson-1d-dirichlet",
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
                "id": "problem-poisson-1d-neumann",
                "name": {
                  "en": "1D Poisson / pure Neumann boundaries — references and comparison conditions",
                  "ja": "1次元Poisson・純Neumann境界：参照・比較条件"
                },
                "note": {
                  "en": "Check x² with its discrete mean removed for f=-2 and outward derivatives (0,2), together with Neumann compatibility and the mean gauge.",
                  "ja": "f=-2、外向き微分(0,2)に対するx²から離散平均を除いた解と、Neumann整合条件・平均値ゲージを確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-neumann/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-neumann",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. The card is sin(πx) with zero Dirichlet boundaries; this test uses f=-2, pure Neumann data and a mean gauge.",
                  "ja": "製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 参照カードはsin(πx)・零Dirichlet、こちらはf=-2・純Neumann・平均ゲージです。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "id": "problem-poisson-1d-mixed",
                "name": {
                  "en": "1D Poisson / mixed Dirichlet-Neumann boundaries — references and comparison conditions",
                  "ja": "1次元Poisson・Dirichlet/Neumann混合境界：参照・比較条件"
                },
                "note": {
                  "en": "Compare with the manufactured solution u=1+x² for f=-2, left Dirichlet value one and right outward derivative two.",
                  "ja": "f=-2、左Dirichlet値1・右外向き微分2の製造解u=1+x²と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-mixed/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-mixed",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. The card is a zero-Dirichlet sine solution; this test uses mixed boundaries and 1+x².",
                  "ja": "製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 参照カードは零Dirichletの正弦解、こちらは混合境界の1+x²です。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "id": "problem-poisson-1d-robin",
                "name": {
                  "en": "1D Poisson / Robin manufactured solutions — references and comparison conditions",
                  "ja": "1次元Poisson・Robin境界の製造解：参照・比較条件"
                },
                "note": {
                  "en": "Use the manufactured solution u=exp(x) for f=-exp(x) and the specified Robin coefficients; check second-order convergence including boundary treatment.",
                  "ja": "f=-exp(x)と指定Robin係数を満たすu=exp(x)が製造解です。境界処理を含む2次収束を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-robin/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-robin",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. The card is a zero-Dirichlet sine solution; this test uses Robin boundaries and exp(x).",
                  "ja": "製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 参照カードは零Dirichletの正弦解、こちらはRobin境界のexp(x)です。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "id": "problem-poisson-2d-broad",
                "name": {
                  "en": "2D Poisson / broad smooth manufactured forcing — references and comparison conditions",
                  "ja": "2次元Poisson・広帯域の滑らかな製造解：参照・比較条件"
                },
                "note": {
                  "en": "Distinguish forcing chosen from the comparison's smooth manufactured solution from a separable discrete direct solution; check continuous and algebraic errors separately.",
                  "ja": "比較資料の滑らかな製造解から選んだ右辺と、分離変数の離散直接解を区別し、連続誤差と代数誤差を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-broad/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-broad/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "poisson-2d-broad",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. Both use manufactured Poisson solutions, but the card is a 1D single sine while this test uses a smooth composite 2D source.",
                  "ja": "製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 同じPoisson製造解の考え方ですが、カードは1次元単一正弦、こちらは2次元の滑らかな複合ソースです。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "id": "problem-poisson-2d-localized",
                "name": {
                  "en": "2D Poisson / localized source — references and comparison conditions",
                  "ja": "2次元Poisson・局在ソース：参照・比較条件"
                },
                "note": {
                  "en": "Compare iterations against a discrete direct solution and true residual for the localized source. This publication attaches no closed-form continuum solution for that source.",
                  "ja": "局在ソースに対する離散直接解と真の残差を基準に反復法を比較します。公開資料にこのソースの閉形式連続解は添付されていません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-localized/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-localized/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-poisson-2d-uniform",
                "name": {
                  "en": "2D Poisson / uniform source — references and comparison conditions",
                  "ja": "2次元Poisson・一様ソース：参照・比較条件"
                },
                "note": {
                  "en": "For the uniform-source, zero-Dirichlet discrete Poisson problem, check stored true multigrid residuals and compare residual reduction with relaxation. Distinguish this from error against an exact continuum solution.",
                  "ja": "一様右辺・零Dirichletの離散Poisson問題について、保存した多重格子の真の残差と、緩和法との残差低下の違いを確認します。連続厳密解との誤差照合とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-uniform/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-uniform/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-poisson-2d-random",
                "name": {
                  "en": "2D Poisson / random-source discrete residual — references and comparison conditions",
                  "ja": "2次元Poisson・乱数ソースの離散残差：参照・比較条件"
                },
                "note": {
                  "en": "Directly evaluate the discrete residual for fixed-seed random forcing. A small residual is not equated with error against an unavailable continuum reference.",
                  "ja": "固定seedのランダム右辺に対する離散残差を直接評価します。残差の小ささを、未知の連続解との誤差と同一視しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-random/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-random/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-poisson-1d-dirichlet",
                "name": {
                  "en": "1D Poisson: Dirichlet sine solution and second-order refinement — references and checks",
                  "ja": "1次元Poisson：Dirichlet正弦解と2次収束：参照・検証"
                },
                "note": {
                  "en": "CSV aligns finest-grid x, numerical/analytic values and error. JSON retains all three errors/residuals and adjacent-level orders. The Thomas original report remains unverified in the existing catalog, so no newly verified primary-source claim is added.",
                  "ja": "CSVは最細格子でx・数値解・解析解・誤差を整列。全3格子の誤差と残差、隣接格子間の次数はresult.jsonに保存。Thomasの原報告は既存台帳でも直接確認未済のため、未検証の一次文献を新たに掲げない。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=en#poisson-1d-dirichlet-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=ja#poisson-1d-dirichlet-ja-validation"
                }
              },
              {
                "context_execution_id": "poisson-1d-dirichlet",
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
                "context_execution_id": "poisson-1d-dirichlet",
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
              }
            ]
          },
          "id": "elliptic",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/elliptic/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/elliptic/"
        },
        "title": {
          "en": "Diffusion, elliptic equations, boundary conditions, and iteration",
          "ja": "拡散、楕円型方程式、境界条件、反復法"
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
        "pointer": "/chapters/elliptic",
        "record_sha256": "54b6d10de91bc293cf6af4b83c5699587bb5481d6caf00360acc9ab4bdace051",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/elliptic/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/elliptic/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Diffusion, elliptic equations, boundary conditions, and iteration\". Linked methods: Crank–Nicolson; Centered spatial difference; Forward Euler; PINNs and neural operators; Centered spatial difference; Forward Euler; Backward Euler; Crank–Nicolson; Thomas tridiagonal elimination; Thomas tridiagonal elimination; PINNs and neural operators; Thomas tridiagonal elimination; Thomas tridiagonal elimination; Thomas tridiagonal elimination; Jacobi iteration; Red-black Gauss–Seidel; Successive over-relaxation / SOR; Conjugate gradients; Geometric multigrid V-cycle; Thomas tridiagonal elimination; Fourier differentiation and evolution; Jacobi iteration; Red-black Gauss–Seidel; Successive over-relaxation / SOR; Conjugate gradients; Geometric multigrid V-cycle; Thomas tridiagonal elimination; Fourier differentiation and evolution; Geometric multigrid V-cycle; Conjugate gradients; Thomas tridiagonal elimination. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Lift (u₀,ν) to width two and apply two blocks containing a local linear map, real DC and complex Fourier modes 1–4, then tanh. Train with a fixed L-BFGS-B budget and evaluate the same weights at N=32 and 64. Nonlinear terms are evaluated on each native grid without dealiasing. Linked equations: Heat / diffusion equation; Heat / diffusion equation; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Heat / diffusion equation; Poisson / Laplace equations; This execution’s formulation and conditions. Scope of linked resources: A representative constant-diffusivity form: mode decay, time integration and boundaries. Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. Linked references: Periodic Fourier-mode heat decay — references and comparison conditions; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems; Heat decay with Dirichlet boundaries — references and comparison conditions; Heat / Fourier-mode decay; 1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions; Poisson / manufactured sine; Poisson PINN: independent grid error; 1D Poisson / pure Neumann boundaries — references and comparison conditions; Poisson / manufactured sine; 1D Poisson / mixed Dirichlet-Neumann boundaries — references and comparison conditions; Poisson / manufactured sine; 1D Poisson / Robin manufactured solutions — references and comparison conditions; Poisson / manufactured sine; 2D Poisson / broad smooth manufactured forcing — references and comparison conditions; Poisson / manufactured sine; 2D Poisson / localized source — references and comparison conditions; 2D Poisson / uniform source — references and comparison conditions; 2D Poisson / random-source discrete residual — references and comparison conditions; 1D Poisson: Dirichlet sine solution and second-order refinement — references and checks; Poisson / manufactured sine; Poisson PINN: independent grid error. Scope of linked resources: Analytic exponential decay of a periodic Fourier mode is the standard. Distinguish the saved figure's amplitude 0.25 and viscosity 0.02 from code checks using other frequencies. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. Linked code: Schnakenberg:2D boundaries and initial modes; Crank–Nicolson — code and checks; Tiny FNO on held-out heat problems; Periodic Fourier-mode heat decay — code and validation status; Heat decay with Dirichlet boundaries — code and validation status; 1D Poisson: Dirichlet sine solution and second-order refinement; Poisson PINN: independent grid error; 1D Poisson / smooth Dirichlet manufactured solutions — code and validation status; 1D Poisson / pure Neumann boundaries — code and validation status; 1D Poisson / mixed Dirichlet-Neumann boundaries — code and validation status; 1D Poisson / Robin manufactured solutions — code and validation status; 2D Poisson / uniform source — code and validation status; 2D Poisson / random-source discrete residual — code and validation status. Scope of linked resources: Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Diffusion, elliptic equations, boundary conditions, and iteration",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-elliptic"
    },
    "coverage": "Resource metadata for chapter elliptic. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_elliptic.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-elliptic-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Diffusion, elliptic equations, boundary conditions, and iteration\". Linked methods: Crank–Nicolson; Centered spatial difference; Forward Euler; PINNs and neural operators; Centered spatial difference; Forward Euler; Backward Euler; Crank–Nicolson; Thomas tridiagonal elimination; Thomas tridiagonal elimination; PINNs and neural operators; Thomas tridiagonal elimination; Thomas tridiagonal elimination; Thomas tridiagonal elimination; Jacobi iteration; Red-black Gauss–Seidel; Successive over-relaxation / SOR; Conjugate gradients; Geometric multigrid V-cycle; Thomas tridiagonal elimination; Fourier differentiation and evolution; Jacobi iteration; Red-black Gauss–Seidel; Successive over-relaxation / SOR; Conjugate gradients; Geometric multigrid V-cycle; Thomas tridiagonal elimination; Fourier differentiation and evolution; Geometric multigrid V-cycle; Conjugate gradients; Thomas tridiagonal elimination. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Lift (u₀,ν) to width two and apply two blocks containing a local linear map, real DC and complex Fourier modes 1–4, then tanh. Train with a fixed L-BFGS-B budget and evaluate the same weights at N=32 and 64. Nonlinear terms are evaluated on each native grid without dealiasing. Linked equations: Heat / diffusion equation; Heat / diffusion equation; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Heat / diffusion equation; Poisson / Laplace equations; This execution’s formulation and conditions. Scope of linked resources: A representative constant-diffusivity form: mode decay, time integration and boundaries. Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. Linked references: Periodic Fourier-mode heat decay — references and comparison conditions; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems; Heat decay with Dirichlet boundaries — references and comparison conditions; Heat / Fourier-mode decay; 1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions; Poisson / manufactured sine; Poisson PINN: independent grid error; 1D Poisson / pure Neumann boundaries — references and comparison conditions; Poisson / manufactured sine; 1D Poisson / mixed Dirichlet-Neumann boundaries — references and comparison conditions; Poisson / manufactured sine; 1D Poisson / Robin manufactured solutions — references and comparison conditions; Poisson / manufactured sine; 2D Poisson / broad smooth manufactured forcing — references and comparison conditions; Poisson / manufactured sine; 2D Poisson / localized source — references and comparison conditions; 2D Poisson / uniform source — references and comparison conditions; 2D Poisson / random-source discrete residual — references and comparison conditions; 1D Poisson: Dirichlet sine solution and second-order refinement — references and checks; Poisson / manufactured sine; Poisson PINN: independent grid error. Scope of linked resources: Analytic exponential decay of a periodic Fourier mode is the standard. Distinguish the saved figure's amplitude 0.25 and viscosity 0.02 from code checks using other frequencies. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. Linked code: Schnakenberg:2D boundaries and initial modes; Crank–Nicolson — code and checks; Tiny FNO on held-out heat problems; Periodic Fourier-mode heat decay — code and validation status; Heat decay with Dirichlet boundaries — code and validation status; 1D Poisson: Dirichlet sine solution and second-order refinement; Poisson PINN: independent grid error; 1D Poisson / smooth Dirichlet manufactured solutions — code and validation status; 1D Poisson / pure Neumann boundaries — code and validation status; 1D Poisson / mixed Dirichlet-Neumann boundaries — code and validation status; 1D Poisson / Robin manufactured solutions — code and validation status; 2D Poisson / uniform source — code and validation status; 2D Poisson / random-source discrete residual — code and validation status. Scope of linked resources: Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "elliptic",
          "拡散、楕円型方程式、境界条件、反復法",
          "Diffusion, elliptic equations, boundary conditions, and iteration",
          "nma-chapter-elliptic"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Diffusion, elliptic equations, boundary conditions, and iteration",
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
  "id": "nma-chapter-elliptic",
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
    "elliptic",
    "拡散、楕円型方程式、境界条件、反復法",
    "Diffusion, elliptic equations, boundary conditions, and iteration",
    "nma-chapter-elliptic"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Diffusion, elliptic equations, boundary conditions, and iteration",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-elliptic",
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

# Diffusion, elliptic equations, boundary conditions, and iteration

NaN metadata entry for the chapter "Diffusion, elliptic equations, boundary conditions, and iteration". Linked methods: Crank–Nicolson; Centered spatial difference; Forward Euler; PINNs and neural operators; Centered spatial difference; Forward Euler; Backward Euler; Crank–Nicolson; Thomas tridiagonal elimination; Thomas tridiagonal elimination; PINNs and neural operators; Thomas tridiagonal elimination; Thomas tridiagonal elimination; Thomas tridiagonal elimination; Jacobi iteration; Red-black Gauss–Seidel; Successive over-relaxation / SOR; Conjugate gradients; Geometric multigrid V-cycle; Thomas tridiagonal elimination; Fourier differentiation and evolution; Jacobi iteration; Red-black Gauss–Seidel; Successive over-relaxation / SOR; Conjugate gradients; Geometric multigrid V-cycle; Thomas tridiagonal elimination; Fourier differentiation and evolution; Geometric multigrid V-cycle; Conjugate gradients; Thomas tridiagonal elimination. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Lift (u₀,ν) to width two and apply two blocks containing a local linear map, real DC and complex Fourier modes 1–4, then tanh. Train with a fixed L-BFGS-B budget and evaluate the same weights at N=32 and 64. Nonlinear terms are evaluated on each native grid without dealiasing. Linked equations: Heat / diffusion equation; Heat / diffusion equation; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Poisson / Laplace equations; Heat / diffusion equation; Poisson / Laplace equations; This execution’s formulation and conditions. Scope of linked resources: A representative constant-diffusivity form: mode decay, time integration and boundaries. Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. Linked references: Periodic Fourier-mode heat decay — references and comparison conditions; Heat / Fourier-mode decay; Tiny FNO on held-out heat problems; Heat decay with Dirichlet boundaries — references and comparison conditions; Heat / Fourier-mode decay; 1D Poisson / smooth Dirichlet manufactured solutions — references and comparison conditions; Poisson / manufactured sine; Poisson PINN: independent grid error; 1D Poisson / pure Neumann boundaries — references and comparison conditions; Poisson / manufactured sine; 1D Poisson / mixed Dirichlet-Neumann boundaries — references and comparison conditions; Poisson / manufactured sine; 1D Poisson / Robin manufactured solutions — references and comparison conditions; Poisson / manufactured sine; 2D Poisson / broad smooth manufactured forcing — references and comparison conditions; Poisson / manufactured sine; 2D Poisson / localized source — references and comparison conditions; 2D Poisson / uniform source — references and comparison conditions; 2D Poisson / random-source discrete residual — references and comparison conditions; 1D Poisson: Dirichlet sine solution and second-order refinement — references and checks; Poisson / manufactured sine; Poisson PINN: independent grid error. Scope of linked resources: Analytic exponential decay of a periodic Fourier mode is the standard. Distinguish the saved figure's amplitude 0.25 and viscosity 0.02 from code checks using other frequencies. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. Linked code: Schnakenberg:2D boundaries and initial modes; Crank–Nicolson — code and checks; Tiny FNO on held-out heat problems; Periodic Fourier-mode heat decay — code and validation status; Heat decay with Dirichlet boundaries — code and validation status; 1D Poisson: Dirichlet sine solution and second-order refinement; Poisson PINN: independent grid error; 1D Poisson / smooth Dirichlet manufactured solutions — code and validation status; 1D Poisson / pure Neumann boundaries — code and validation status; 1D Poisson / mixed Dirichlet-Neumann boundaries — code and validation status; 1D Poisson / Robin manufactured solutions — code and validation status; 2D Poisson / uniform source — code and validation status; 2D Poisson / random-source discrete residual — code and validation status. Scope of linked resources: Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-elliptic
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/elliptic
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

拡散、楕円型方程式、境界条件、反復法



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
