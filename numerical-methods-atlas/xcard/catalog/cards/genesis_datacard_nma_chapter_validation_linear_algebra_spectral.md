---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs\". Linked methods: Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Restarted GMRES; Krylov eigenvalue solvers; Krylov eigenvalue solvers; Generalized eigenpairs with SciPy LOBPCG; Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Restarted GMRES; Krylov eigenvalue solvers; Generalized eigenpairs with SciPy LOBPCG. Scope of linked resources: Original implementations of LU with partial pivoting, lower Cholesky factorization and triangular substitution. Linked equations: Finite-dimensional linear systems and factorizations; Finite-dimensional linear systems and factorizations; Finite-dimensional matrix eigenproblems; Fixed-end string eigenvalues and consistent-mass FEM; Finite-dimensional linear systems and factorizations; Finite-dimensional matrix eigenproblems; Fixed-end string eigenvalues and consistent-mass FEM; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions. Fixed SPD matrix of size 12, a nearly singular rank-one matrix of size 8, Hilbert matrix of size 5 and Wilkinson matrix of size 12. Factors and triangular corrections use binary32; residuals use binary64, with five updates. Linked references: Pivoted LU, Cholesky and iterative refinement — references and comparison conditions; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddle systems and Schur preconditioning — references and comparison conditions; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Explicitly restarted Krylov and interior eigenvalues — references and comparison conditions; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass FEM string eigenpairs — references and comparison conditions; Consistent-mass P1 string: closed discrete and continuum eigenvalues; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass P1 string: closed discrete and continuum eigenvalues; Pivoted LU, Cholesky and iterative refinement — references and checks; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddle systems and Schur preconditioning — references and checks; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Explicitly restarted Krylov and interior eigenvalues — references and checks; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass FEM string eigenpairs — references and checks; Consistent-mass P1 string: closed discrete and continuum eigenvalues. Scope of linked resources: Exact-rational solutions for the actual binary64 inputs and separate LAPACK DGESV/DPOSV comparisons. Conditioning, forward error and backward error are reported separately. Each saved reference component is the exact Fraction solution rounded to binary64. Linked code: Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs. Scope of linked resources: Exact-rational comparisons separate conditioning, forward and backward error, and pivot growth. Linked figures: Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs; Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-linear-algebra-spectral",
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
      "en": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
      "ja": "線形代数：直接法・鞍点系・再始動と整合質量固有値"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-linear-algebra-spectral. See the original record for evidence and limitations."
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
        "id": "validation-linear-algebra-spectral",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "pivoted-direct-refinement",
                "method_ids": [
                  "lu-partial-pivoting",
                  "cholesky"
                ],
                "name": {
                  "en": "Pivoted LU, Cholesky and iterative refinement",
                  "ja": "部分ピボットLU・Choleskyと反復改良"
                },
                "note": {
                  "en": "Exact-rational comparisons separate conditioning, forward and backward error, and pivot growth.",
                  "ja": "独立の厳密有理数解と比較し、条件数・前進誤差・後退誤差・ピボット増大を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "symmetric-saddle-minres",
                "method_ids": [
                  "minres",
                  "gmres"
                ],
                "name": {
                  "en": "Symmetric saddle systems and Schur preconditioning",
                  "ja": "対称不定値鞍点系とSchur前処理"
                },
                "note": {
                  "en": "MINRES and GMRES use the same original-system residual criterion and are checked against the ideal Schur three-point spectrum.",
                  "ja": "同じ元残差の基準でMINRESとGMRESを比較し、理想Schurの三点スペクトルを検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "restarted-shift-invert",
                "method_ids": [
                  "eigensolvers"
                ],
                "name": {
                  "en": "Explicitly restarted Krylov and interior eigenvalues",
                  "ja": "明示的再始動Krylovと内部固有値"
                },
                "note": {
                  "en": "Explicit restarting and shift-invert are compared using original eigenproblem residuals and counted operator actions.",
                  "ja": "固定長の明示的再始動とshift-invertを、元の固有値問題の残差と作用回数で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "fem-mass-eigen",
                "method_ids": [
                  "eigensolvers",
                  "lobpcg"
                ],
                "name": {
                  "en": "Consistent-mass FEM string eigenpairs",
                  "ja": "整合質量FEM弦の一般化固有値"
                },
                "note": {
                  "en": "Consistent-mass P1 string eigenpairs compare an M-inner-product Krylov method and actual SciPy LOBPCG with an independent discrete spectrum.",
                  "ja": "整合質量のP1弦で、M内積Krylovと実際のSciPy LOBPCGを独立離散スペクトルへ照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "pivoted-direct-refinement",
                "id": "finite-dimensional-linear-system",
                "name": {
                  "en": "Finite-dimensional linear systems and factorizations",
                  "ja": "有限次元線形方程式と行列分解"
                },
                "note": {
                  "en": "Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions. Fixed SPD matrix of size 12, a nearly singular rank-one matrix of size 8, Hilbert matrix of size 5 and Wilkinson matrix of size 12. Factors and triangular corrections use binary32; residuals use binary64, with five updates.",
                  "ja": "有限行列Aと右辺bの代数問題です。LU/Cholesky・混合精度改良・対称不定値鞍点系を固定例で検査し、連続PDEの解とは区別します。 SPD12、低ランク近特異8、Hilbert5、Wilkinson12を固定。binary32因子・三角解法とbinary64残差・補正の5回です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-linear-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-linear-system-ja"
                }
              },
              {
                "context_problem_id": "symmetric-saddle-minres",
                "id": "finite-dimensional-linear-system",
                "name": {
                  "en": "Finite-dimensional linear systems and factorizations",
                  "ja": "有限次元線形方程式と行列分解"
                },
                "note": {
                  "en": "Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions. Algebraic mixed-Poisson/Stokes-type blocks with velocity sizes 12 and 24 and pressure sizes 5 and 11. The common original-system residual tolerance is 1e-9.",
                  "ja": "有限行列Aと右辺bの代数問題です。LU/Cholesky・混合精度改良・対称不定値鞍点系を固定例で検査し、連続PDEの解とは区別します。 速度12/24、圧力5/11の代数的混合Poisson/Stokes型ブロック。元の真の残差1e-9を共通基準にします。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-linear-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-linear-system-ja"
                }
              },
              {
                "context_problem_id": "restarted-shift-invert",
                "id": "finite-dimensional-eigenproblem",
                "name": {
                  "en": "Finite-dimensional matrix eigenproblems",
                  "ja": "有限次元の行列固有値問題"
                },
                "note": {
                  "en": "The primary case is a fixed 31 x 31 symmetric standard eigenproblem. Its discrete spectrum provides the reference; continuum PDE spatial convergence is not claimed. A fixed Dirichlet Laplacian of size 31, restart lengths 8 and 16, and at most 40 cycles. Compare the untransformed problem with shifts 0 and 950.",
                  "ja": "主対象は31×31の固定対称行列の標準固有値問題です。行列の離散スペクトルを参照し、連続PDEの空間収束を検査したとはしません。 Dirichlet離散Laplacian31、再始動長8/16、最大40cycle、shiftなし/0/950。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-eigenproblem-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-eigenproblem-ja"
                }
              },
              {
                "context_problem_id": "fem-mass-eigen",
                "id": "dirichlet-string-eigenproblem",
                "name": {
                  "en": "Fixed-end string eigenvalues and consistent-mass FEM",
                  "ja": "固定端弦の固有値と整合質量FEM"
                },
                "note": {
                  "en": "A unit-string normal-mode eigenproblem separates consistent-mass P1 algebraic error from continuum discretization error. No time evolution is performed. A unit string with unit tension and density and homogeneous Dirichlet endpoints. Use 15, 31 and 63 interior nodes and the lowest three eigenpairs.",
                  "ja": "単位弦の定常振動形の固有値問題です。整合質量P1の代数固有値誤差と連続体への離散化誤差を分けます。時間発展を実行した例ではありません。 単位弦・張力密度1、同次Dirichlet、内部15/31/63点、最低3固有対。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#dirichlet-string-eigenproblem-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#dirichlet-string-eigenproblem-ja"
                }
              },
              {
                "id": "finite-dimensional-linear-system",
                "name": {
                  "en": "Finite-dimensional linear systems and factorizations",
                  "ja": "有限次元線形方程式と行列分解"
                },
                "note": {
                  "en": "Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions.",
                  "ja": "有限行列Aと右辺bの代数問題です。LU/Cholesky・混合精度改良・対称不定値鞍点系を固定例で検査し、連続PDEの解とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-linear-system-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-linear-system-ja"
                }
              },
              {
                "id": "finite-dimensional-eigenproblem",
                "name": {
                  "en": "Finite-dimensional matrix eigenproblems",
                  "ja": "有限次元の行列固有値問題"
                },
                "note": {
                  "en": "The primary case is a fixed 31 x 31 symmetric standard eigenproblem. Its discrete spectrum provides the reference; continuum PDE spatial convergence is not claimed.",
                  "ja": "主対象は31×31の固定対称行列の標準固有値問題です。行列の離散スペクトルを参照し、連続PDEの空間収束を検査したとはしません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-dimensional-eigenproblem-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-dimensional-eigenproblem-ja"
                }
              },
              {
                "id": "dirichlet-string-eigenproblem",
                "name": {
                  "en": "Fixed-end string eigenvalues and consistent-mass FEM",
                  "ja": "固定端弦の固有値と整合質量FEM"
                },
                "note": {
                  "en": "A unit-string normal-mode eigenproblem separates consistent-mass P1 algebraic error from continuum discretization error. No time evolution is performed.",
                  "ja": "単位弦の定常振動形の固有値問題です。整合質量P1の代数固有値誤差と連続体への離散化誤差を分けます。時間発展を実行した例ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#dirichlet-string-eigenproblem-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#dirichlet-string-eigenproblem-ja"
                }
              },
              {
                "id": "formulation-pivoted-direct-refinement",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Original implementations of LU with partial pivoting, lower Cholesky factorization and triangular substitution.",
                  "ja": "手書き部分ピボットLU・下三角Cholesky・前後代入。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=en#pivoted-direct-refinement-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=ja#pivoted-direct-refinement-ja-algorithm"
                }
              },
              {
                "id": "formulation-symmetric-saddle-minres",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Stored-basis Lanczos least squares provides the educational MINRES variant; GMRES uses two-pass modified Gram-Schmidt. An SPD congruence preserves symmetry. The internal target is min(configured rtol, fixed forward-error limit / kappa_infinity), using only the matrix. The independent solution is not a stopping input.",
                  "ja": "全基底保存のLanczos最小残差LSと二重MGS GMRES。SPD合同変換で対称性を保持。 元入力の残差1e-9と固定前進上限2e-8から、行列のみのκ∞推定で内部目標min(rtol,2e-8/κ∞)を導出。独立解を停止に使わない。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=en#symmetric-saddle-minres-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=ja#symmetric-saddle-minres-ja-algorithm"
                }
              },
              {
                "id": "formulation-restarted-shift-invert",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Two-pass Arnoldi is explicitly restarted from one Ritz vector. Original LU routines perform the shifted solves, and stopping uses the original eigenproblem.",
                  "ja": "二重MGS Arnoldiを単一Ritzベクトルから明示的に再始動。自前LUでshift線形解を求め、元の固有残差で停止。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=en#restarted-shift-invert-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=ja#restarted-shift-invert-ja-algorithm"
                }
              },
              {
                "id": "formulation-fem-mass-eigen",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Elementwise K and M assembly, M-inner-product Krylov iteration on K^-1 M, and actual SciPy LOBPCG with a small exact-K-inverse preconditioner. LOBPCG starts from {1, x^3, x^6}; degree-plus-two images avoid the structural rank defect of {1, x, x^2}. The same M is applied through a qualified einsum LinearOperator, avoiding the dense-B adapter. The eigensolver itself remains SciPy LOBPCG.",
                  "ja": "要素からK,Mを組み立て、M内積のK^-1M KrylovとSciPy LOBPCGを比較。小規模な厳密K逆前処理。 LOBPCG初期列は{1,x³,x⁶}。K逆Mの次数+2像を初期spanから独立にし、{1,x,x²}の構造的階数欠落を避ける。 同じMの作用を資格済einsumのLinearOperatorで与え、dense-B adapterを通さない。固有値solver自体はSciPy LOBPCG。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=en#fem-mass-eigen-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=ja#fem-mass-eigen-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "pivoted-direct-refinement",
                "image": {
                  "caption": {
                    "en": "The saved 12 x 12 SPD matrix used in the refinement examples. In the companion full figure, errors are measured against the exact-rational solution rounded to binary64; exact zeros are shown at float64.tiny for logarithmic display only.",
                    "ja": "保存した12×12 SPD行列。反復改良の固定例に使います。 別の全図に示す誤差は厳密有理数解をbinary64へ丸めた参照との差です。対数表示だけ、厳密なゼロ誤差をfloat64.tinyに置いて表示します。"
                  },
                  "height": 590,
                  "sha256": "c29ca507eef22bc4a38c16c5f6b5ca5ced73a750e013d9554ffaeaedc2b917e8",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement-preview.png",
                  "width": 755
                },
                "name": {
                  "en": "Pivoted LU, Cholesky and iterative refinement",
                  "ja": "部分ピボットLU・Choleskyと反復改良"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/pivoted-direct-refinement/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/pivoted-direct-refinement/?lang=ja"
                }
              },
              {
                "id": "symmetric-saddle-minres",
                "image": {
                  "caption": {
                    "en": "The saved 35 x 35 saddle matrix for velocity size 24.",
                    "ja": "速度サイズ24の固定例で使う、保存した35×35鞍点行列。"
                  },
                  "height": 590,
                  "sha256": "35a0cb90e9427029904fb897e2554220ec77e47b2a7572443210f93be204680e",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres-preview.png",
                  "width": 854
                },
                "name": {
                  "en": "Symmetric saddle systems and Schur preconditioning",
                  "ja": "対称不定値鞍点系とSchur前処理"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/symmetric-saddle-minres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/symmetric-saddle-minres/?lang=ja"
                }
              },
              {
                "id": "restarted-shift-invert",
                "image": {
                  "caption": {
                    "en": "The saved 31 x 31 Dirichlet Laplacian used in the eigenvalue comparisons.",
                    "ja": "固有値比較に使う、保存した31×31 Dirichlet Laplacian。"
                  },
                  "height": 590,
                  "sha256": "d5a6a9d073bc0d7fb85a999137390b9a9b1dcfb765380599a7d9880b8356fbc8",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert-preview.png",
                  "width": 814
                },
                "name": {
                  "en": "Explicitly restarted Krylov and interior eigenvalues",
                  "ja": "明示的再始動Krylovと内部固有値"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/restarted-shift-invert/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/restarted-shift-invert/?lang=ja"
                }
              },
              {
                "id": "fem-mass-eigen",
                "image": {
                  "caption": {
                    "en": "The first three M-normalized modes computed on the 63-node interior grid.",
                    "ja": "内部63点で計算した、M正規化された最低3モード。"
                  },
                  "height": 590,
                  "sha256": "4f9152e89dcc28539eaa01ef7852f77b4593072cac45d7ff322115dfb756a32a",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen-preview.png",
                  "width": 912
                },
                "name": {
                  "en": "Consistent-mass FEM string eigenpairs",
                  "ja": "整合質量FEM弦の一般化固有値"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fem-mass-eigen/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fem-mass-eigen/?lang=ja"
                }
              },
              {
                "id": "pivoted-direct-refinement",
                "image": {
                  "caption": {
                    "en": "Pivoted LU, Cholesky and iterative refinement: saved validation figure for this execution.",
                    "ja": "部分ピボットLU・Choleskyと反復改良：この実行例の保存済み検証図。"
                  },
                  "height": 619,
                  "kind": "case-validation",
                  "sha256": "8665d2dfac7df143f2866b6631b13473a4a31006ab9a2f1fbae92d47072b147d",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement.png",
                  "width": 1351
                },
                "name": {
                  "en": "Pivoted LU, Cholesky and iterative refinement",
                  "ja": "部分ピボットLU・Choleskyと反復改良"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "pivoted-direct-refinement",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement.png"
                }
              },
              {
                "id": "symmetric-saddle-minres",
                "image": {
                  "caption": {
                    "en": "Symmetric saddle systems and Schur preconditioning: saved validation figure for this execution.",
                    "ja": "対称不定値鞍点系とSchur前処理：この実行例の保存済み検証図。"
                  },
                  "height": 601,
                  "kind": "case-validation",
                  "sha256": "284a97ea6a236090515681f1691d867300e9a10da2bd0388f647ff6ad4239b46",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres.png",
                  "width": 1411
                },
                "name": {
                  "en": "Symmetric saddle systems and Schur preconditioning",
                  "ja": "対称不定値鞍点系とSchur前処理"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "symmetric-saddle-minres",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres.png"
                }
              },
              {
                "id": "restarted-shift-invert",
                "image": {
                  "caption": {
                    "en": "Explicitly restarted Krylov and interior eigenvalues: saved validation figure for this execution.",
                    "ja": "明示的再始動Krylovと内部固有値：この実行例の保存済み検証図。"
                  },
                  "height": 601,
                  "kind": "case-validation",
                  "sha256": "8f8a5b33041f5c106a34725d399120fe4e26887129fca43c3d147867f474d84b",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert.png",
                  "width": 1415
                },
                "name": {
                  "en": "Explicitly restarted Krylov and interior eigenvalues",
                  "ja": "明示的再始動Krylovと内部固有値"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "restarted-shift-invert",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert.png"
                }
              },
              {
                "id": "fem-mass-eigen",
                "image": {
                  "caption": {
                    "en": "Consistent-mass FEM string eigenpairs: saved validation figure for this execution.",
                    "ja": "整合質量FEM弦の一般化固有値：この実行例の保存済み検証図。"
                  },
                  "height": 601,
                  "kind": "case-validation",
                  "sha256": "e11b96d613e8926ff6634cec704cc939a47f027573456eceb6db29c5735aac5b",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen.png",
                  "width": 1413
                },
                "name": {
                  "en": "Consistent-mass FEM string eigenpairs",
                  "ja": "整合質量FEM弦の一般化固有値"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "fem-mass-eigen",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "pivoted-direct-refinement",
                "id": "lu-partial-pivoting",
                "name": {
                  "en": "Partial-pivot LU and mixed-precision refinement",
                  "ja": "部分ピボットLUと混合精度反復改良"
                },
                "note": {
                  "en": "Original implementations of LU with partial pivoting, lower Cholesky factorization and triangular substitution.",
                  "ja": "手書き部分ピボットLU・下三角Cholesky・前後代入。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=ja"
                }
              },
              {
                "context_problem_id": "pivoted-direct-refinement",
                "id": "cholesky",
                "name": {
                  "en": "Cholesky factorization and triangular solves",
                  "ja": "Cholesky分解と三角代入"
                },
                "note": {
                  "en": "Original implementations of LU with partial pivoting, lower Cholesky factorization and triangular substitution.",
                  "ja": "手書き部分ピボットLU・下三角Cholesky・前後代入。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=ja"
                }
              },
              {
                "context_problem_id": "symmetric-saddle-minres",
                "id": "minres",
                "name": {
                  "en": "Educational MINRES for symmetric-indefinite systems",
                  "ja": "対称不定値系の教育用MINRES"
                },
                "note": {
                  "en": "Stored-basis Lanczos least squares provides the educational MINRES variant; GMRES uses two-pass modified Gram-Schmidt. An SPD congruence preserves symmetry. The internal target is min(configured rtol, fixed forward-error limit / kappa_infinity), using only the matrix. The independent solution is not a stopping input.",
                  "ja": "全基底保存のLanczos最小残差LSと二重MGS GMRES。SPD合同変換で対称性を保持。 元入力の残差1e-9と固定前進上限2e-8から、行列のみのκ∞推定で内部目標min(rtol,2e-8/κ∞)を導出。独立解を停止に使わない。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=ja"
                }
              },
              {
                "context_problem_id": "symmetric-saddle-minres",
                "id": "gmres",
                "name": {
                  "en": "Restarted GMRES",
                  "ja": "再始動GMRES"
                },
                "note": {
                  "en": "Stored-basis Lanczos least squares provides the educational MINRES variant; GMRES uses two-pass modified Gram-Schmidt. An SPD congruence preserves symmetry. The internal target is min(configured rtol, fixed forward-error limit / kappa_infinity), using only the matrix. The independent solution is not a stopping input.",
                  "ja": "全基底保存のLanczos最小残差LSと二重MGS GMRES。SPD合同変換で対称性を保持。 元入力の残差1e-9と固定前進上限2e-8から、行列のみのκ∞推定で内部目標min(rtol,2e-8/κ∞)を導出。独立解を停止に使わない。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=ja"
                }
              },
              {
                "context_problem_id": "restarted-shift-invert",
                "id": "eigensolvers",
                "name": {
                  "en": "Krylov eigenvalue solvers",
                  "ja": "Krylov固有値解法"
                },
                "note": {
                  "en": "Two-pass Arnoldi is explicitly restarted from one Ritz vector. Original LU routines perform the shifted solves, and stopping uses the original eigenproblem.",
                  "ja": "二重MGS Arnoldiを単一Ritzベクトルから明示的に再始動。自前LUでshift線形解を求め、元の固有残差で停止。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja"
                }
              },
              {
                "context_problem_id": "fem-mass-eigen",
                "id": "eigensolvers",
                "name": {
                  "en": "Krylov eigenvalue solvers",
                  "ja": "Krylov固有値解法"
                },
                "note": {
                  "en": "Elementwise K and M assembly, M-inner-product Krylov iteration on K^-1 M, and actual SciPy LOBPCG with a small exact-K-inverse preconditioner. LOBPCG starts from {1, x^3, x^6}; degree-plus-two images avoid the structural rank defect of {1, x, x^2}. The same M is applied through a qualified einsum LinearOperator, avoiding the dense-B adapter. The eigensolver itself remains SciPy LOBPCG.",
                  "ja": "要素からK,Mを組み立て、M内積のK^-1M KrylovとSciPy LOBPCGを比較。小規模な厳密K逆前処理。 LOBPCG初期列は{1,x³,x⁶}。K逆Mの次数+2像を初期spanから独立にし、{1,x,x²}の構造的階数欠落を避ける。 同じMの作用を資格済einsumのLinearOperatorで与え、dense-B adapterを通さない。固有値solver自体はSciPy LOBPCG。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja"
                }
              },
              {
                "context_problem_id": "fem-mass-eigen",
                "id": "lobpcg",
                "name": {
                  "en": "Generalized eigenpairs with SciPy LOBPCG",
                  "ja": "SciPy LOBPCGによる一般化固有値比較"
                },
                "note": {
                  "en": "Elementwise K and M assembly, M-inner-product Krylov iteration on K^-1 M, and actual SciPy LOBPCG with a small exact-K-inverse preconditioner. LOBPCG starts from {1, x^3, x^6}; degree-plus-two images avoid the structural rank defect of {1, x, x^2}. The same M is applied through a qualified einsum LinearOperator, avoiding the dense-B adapter. The eigensolver itself remains SciPy LOBPCG.",
                  "ja": "要素からK,Mを組み立て、M内積のK^-1M KrylovとSciPy LOBPCGを比較。小規模な厳密K逆前処理。 LOBPCG初期列は{1,x³,x⁶}。K逆Mの次数+2像を初期spanから独立にし、{1,x,x²}の構造的階数欠落を避ける。 同じMの作用を資格済einsumのLinearOperatorで与え、dense-B adapterを通さない。固有値solver自体はSciPy LOBPCG。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=ja"
                }
              },
              {
                "id": "lu-partial-pivoting",
                "name": {
                  "en": "Partial-pivot LU and mixed-precision refinement",
                  "ja": "部分ピボットLUと混合精度反復改良"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=ja"
                }
              },
              {
                "id": "cholesky",
                "name": {
                  "en": "Cholesky factorization and triangular solves",
                  "ja": "Cholesky分解と三角代入"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=ja"
                }
              },
              {
                "id": "minres",
                "name": {
                  "en": "Educational MINRES for symmetric-indefinite systems",
                  "ja": "対称不定値系の教育用MINRES"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=ja"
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
                "id": "eigensolvers",
                "name": {
                  "en": "Krylov eigenvalue solvers",
                  "ja": "Krylov固有値解法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja"
                }
              },
              {
                "id": "lobpcg",
                "name": {
                  "en": "Generalized eigenpairs with SciPy LOBPCG",
                  "ja": "SciPy LOBPCGによる一般化固有値比較"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-pivoted-direct-refinement",
                "name": {
                  "en": "Pivoted LU, Cholesky and iterative refinement — references and comparison conditions",
                  "ja": "部分ピボットLU・Choleskyと反復改良：参照・比較条件"
                },
                "note": {
                  "en": "Exact-rational solutions for the actual binary64 inputs and separate LAPACK DGESV/DPOSV comparisons. Conditioning, forward error and backward error are reported separately. Each saved reference component is the exact Fraction solution rounded to binary64.",
                  "ja": "実binary64入力をFraction有理数で厳密に解き、別のLAPACK DGESV/DPOSVへ照合。条件数・前進誤差・後退誤差を分離。 保存する有理数参照ベクトルは、厳密Fraction解の各成分をbinary64へ丸めたものです。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/pivoted-direct-refinement/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/pivoted-direct-refinement/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "pivoted-direct-refinement",
                "id": "pivoted-direct-refinement",
                "name": {
                  "en": "Pivoted LU and Cholesky: exact-rational references for actual binary input",
                  "ja": "部分ピボットLU/Cholesky：実二進入力の厳密有理数参照"
                },
                "note": {
                  "en": "Analytic reference The four fixed matrices use the actual binary64 A and b, converted exactly to Fractions. Rational elimination is exact, followed by a final binary64 rounding. Separate LAPACK comparisons share some numerical infrastructure. This is not a forward-accuracy guarantee for arbitrary ill-conditioned matrices. Small fixed examples only; convergence of mixed-precision refinement is not guaranteed for arbitrary matrices.",
                  "ja": "解析解 固定4行列の実binary64 A,bをFractionへ厳密変換し、有理数消去の解を最後にbinary64へ変換。LAPACKは別比較であり共有数値基盤を含みます。任意の悪条件行列に対する前進精度保証ではありません。 小さい固定例のみ。一般の高条件数系で混合精度の収束は保証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pivoted-direct-refinement-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pivoted-direct-refinement-ja"
                }
              },
              {
                "id": "problem-symmetric-saddle-minres",
                "name": {
                  "en": "Symmetric saddle systems and Schur preconditioning — references and comparison conditions",
                  "ja": "対称不定値鞍点系とSchur前処理：参照・比較条件"
                },
                "note": {
                  "en": "Global LAPACK solutions, the analytic ideal-Schur spectrum and an explicit negative-curvature control for CG.",
                  "ja": "LAPACK全系解、理想Schurの3点スペクトル、CGの明示的負曲率対照。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/symmetric-saddle-minres/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/symmetric-saddle-minres/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "symmetric-saddle-minres",
                "id": "symmetric-saddle-minres",
                "name": {
                  "en": "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
                  "ja": "対称不定値鞍点系：独立dense解と理想Schurスペクトル"
                },
                "note": {
                  "en": "Finite-grid numerical reference Algebraic saddles A=[[H,B^T],[B,0]] use velocity sizes 12 and 24 and pressure sizes 5 and 11. Explicit dense SPD ideal-Schur controls compare the original residual separately with dense-solution error. This is not a Stokes boundary-value PDE. A dense, ideal-Schur educational control, not a complete Stokes PDE solver or a scalable approximate preconditioner.",
                  "ja": "有限格子の数値参照 A=[[H,Bᵀ],[B,0]]、速度サイズ12/24、圧力行数5/11の代数問題。SPD理想Schurは全行列を小さく直接構成し、元の真残差とdense参照解誤差を別に判定。実Stokes境界値問題ではありません。 理想Schurは教育用の稠密制御であり、実Stokes PDEやスケーラブルな近似前処理の完成ではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-symmetric-saddle-minres-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-symmetric-saddle-minres-ja"
                }
              },
              {
                "id": "problem-restarted-shift-invert",
                "name": {
                  "en": "Explicitly restarted Krylov and interior eigenvalues — references and comparison conditions",
                  "ja": "明示的再始動Krylovと内部固有値：参照・比較条件"
                },
                "note": {
                  "en": "The known discrete sine spectrum and an independent global LAPACK comparison. Shift-solve, Krylov and original-residual actions are counted separately.",
                  "ja": "既知の正弦スペクトルと独立な全行列LAPACK。shift解・Krylov作用・元残差作用を別計数。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/restarted-shift-invert/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/restarted-shift-invert/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "restarted-shift-invert",
                "id": "restarted-shift-invert",
                "name": {
                  "en": "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
                  "ja": "再始動/shift-invert：固定離散行列の閉スペクトル"
                },
                "note": {
                  "en": "Analytic reference A fixed 31 x 31 Dirichlet tridiagonal matrix with h=1/32, restart lengths 8 and 16, and shifts none/0/950. The references are eigenvalues of this finite matrix, not a continuum PDE grid-convergence study. One eigenpair of a real symmetric matrix only. No implicit restarting, Krylov-Schur, locking, or general nonnormal or clustered-spectrum capability is claimed.",
                  "ja": "解析解 31×31 Dirichlet三重対角行列、h=1/32、再始動長8/16、shiftなし/0/950。参照はこの有限行列の固有値であり、格子細分化による連続PDE収束を認証しません。 単一対称実固有対だけ。暗黙再始動・Krylov-Schur・ロッキング・一般の非正規やクラスターは未実装。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-restarted-shift-invert-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-restarted-shift-invert-ja"
                }
              },
              {
                "id": "problem-fem-mass-eigen",
                "name": {
                  "en": "Consistent-mass FEM string eigenpairs — references and comparison conditions",
                  "ja": "整合質量FEM弦の一般化固有値：参照・比較条件"
                },
                "note": {
                  "en": "Generalized dense eigh, an independent discrete spectrum and refinement toward (j*pi)^2. M-orthogonality and original residuals are distinct quantities.",
                  "ja": "一般化dense eigh、独立離散スペクトル、連続体(jπ)^2への細分化。M直交性と元残差は別量。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fem-mass-eigen/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/fem-mass-eigen/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "fem-mass-eigen",
                "id": "fem-mass-eigen",
                "name": {
                  "en": "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
                  "ja": "P1整合質量弦：閉離散固有値と連続体固有値"
                },
                "note": {
                  "en": "Analytic reference Unit length, tension and density, homogeneous Dirichlet endpoints, 15/31/63 interior nodes, and the lowest three eigenpairs. Compare closed discrete eigenvalues with generalized dense LAPACK, then measure error relative to (j*pi)^2 separately. Displayed vectors are saved numerical modes with arbitrary sign. A small 1D string only. If SciPy raises before returning, inputs are retained; unreturned internal iterates are not claimed to be saved. The 35 component checks do not replace the four full scientific cases.",
                  "ja": "解析解 長さ・張力・密度1、両端Dirichlet0、内部15/31/63点、最低3固有対。閉離散固有値とgeneralized dense LAPACKを比較し、連続(jπ)²への誤差を別に調べます。表示ベクトルは保存した数値解で、符号は任意です。 小規模1D弦のみ。SciPyが返す前の例外では入力を保存し、未返却の内部反復を保存したとはしません。 成分資格35判定は4科学例の合格を代用せず、元SciPy内部の未返却反復は保存済みとしません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fem-mass-eigen-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fem-mass-eigen-ja"
                }
              },
              {
                "id": "pivoted-direct-refinement",
                "name": {
                  "en": "Pivoted LU and Cholesky: exact-rational references for actual binary input",
                  "ja": "部分ピボットLU/Cholesky：実二進入力の厳密有理数参照"
                },
                "note": {
                  "en": "Analytic reference The four fixed matrices use the actual binary64 A and b, converted exactly to Fractions. Rational elimination is exact, followed by a final binary64 rounding. Separate LAPACK comparisons share some numerical infrastructure. This is not a forward-accuracy guarantee for arbitrary ill-conditioned matrices.",
                  "ja": "解析解 固定4行列の実binary64 A,bをFractionへ厳密変換し、有理数消去の解を最後にbinary64へ変換。LAPACKは別比較であり共有数値基盤を含みます。任意の悪条件行列に対する前進精度保証ではありません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pivoted-direct-refinement-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pivoted-direct-refinement-ja"
                }
              },
              {
                "id": "symmetric-saddle-minres",
                "name": {
                  "en": "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
                  "ja": "対称不定値鞍点系：独立dense解と理想Schurスペクトル"
                },
                "note": {
                  "en": "Finite-grid numerical reference Algebraic saddles A=[[H,B^T],[B,0]] use velocity sizes 12 and 24 and pressure sizes 5 and 11. Explicit dense SPD ideal-Schur controls compare the original residual separately with dense-solution error. This is not a Stokes boundary-value PDE.",
                  "ja": "有限格子の数値参照 A=[[H,Bᵀ],[B,0]]、速度サイズ12/24、圧力行数5/11の代数問題。SPD理想Schurは全行列を小さく直接構成し、元の真残差とdense参照解誤差を別に判定。実Stokes境界値問題ではありません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-symmetric-saddle-minres-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-symmetric-saddle-minres-ja"
                }
              },
              {
                "id": "restarted-shift-invert",
                "name": {
                  "en": "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
                  "ja": "再始動/shift-invert：固定離散行列の閉スペクトル"
                },
                "note": {
                  "en": "Analytic reference A fixed 31 x 31 Dirichlet tridiagonal matrix with h=1/32, restart lengths 8 and 16, and shifts none/0/950. The references are eigenvalues of this finite matrix, not a continuum PDE grid-convergence study.",
                  "ja": "解析解 31×31 Dirichlet三重対角行列、h=1/32、再始動長8/16、shiftなし/0/950。参照はこの有限行列の固有値であり、格子細分化による連続PDE収束を認証しません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-restarted-shift-invert-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-restarted-shift-invert-ja"
                }
              },
              {
                "id": "fem-mass-eigen",
                "name": {
                  "en": "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
                  "ja": "P1整合質量弦：閉離散固有値と連続体固有値"
                },
                "note": {
                  "en": "Analytic reference Unit length, tension and density, homogeneous Dirichlet endpoints, 15/31/63 interior nodes, and the lowest three eigenpairs. Compare closed discrete eigenvalues with generalized dense LAPACK, then measure error relative to (j*pi)^2 separately. Displayed vectors are saved numerical modes with arbitrary sign.",
                  "ja": "解析解 長さ・張力・密度1、両端Dirichlet0、内部15/31/63点、最低3固有対。閉離散固有値とgeneralized dense LAPACKを比較し、連続(jπ)²への誤差を別に調べます。表示ベクトルは保存した数値解で、符号は任意です。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fem-mass-eigen-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fem-mass-eigen-ja"
                }
              },
              {
                "id": "validation-pivoted-direct-refinement",
                "name": {
                  "en": "Pivoted LU, Cholesky and iterative refinement — references and checks",
                  "ja": "部分ピボットLU・Choleskyと反復改良：参照・検証"
                },
                "note": {
                  "en": "Exact-rational solutions for the actual binary64 inputs and separate LAPACK DGESV/DPOSV comparisons. Conditioning, forward error and backward error are reported separately. Each saved reference component is the exact Fraction solution rounded to binary64.",
                  "ja": "実binary64入力をFraction有理数で厳密に解き、別のLAPACK DGESV/DPOSVへ照合。条件数・前進誤差・後退誤差を分離。 保存する有理数参照ベクトルは、厳密Fraction解の各成分をbinary64へ丸めたものです。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=en#pivoted-direct-refinement-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pivoted-direct-refinement/?lang=ja#pivoted-direct-refinement-ja-validation"
                }
              },
              {
                "context_execution_id": "pivoted-direct-refinement",
                "id": "pivoted-direct-refinement",
                "name": {
                  "en": "Pivoted LU and Cholesky: exact-rational references for actual binary input",
                  "ja": "部分ピボットLU/Cholesky：実二進入力の厳密有理数参照"
                },
                "note": {
                  "en": "Analytic reference The four fixed matrices use the actual binary64 A and b, converted exactly to Fractions. Rational elimination is exact, followed by a final binary64 rounding. Separate LAPACK comparisons share some numerical infrastructure. This is not a forward-accuracy guarantee for arbitrary ill-conditioned matrices. Small fixed examples only; convergence of mixed-precision refinement is not guaranteed for arbitrary matrices.",
                  "ja": "解析解 固定4行列の実binary64 A,bをFractionへ厳密変換し、有理数消去の解を最後にbinary64へ変換。LAPACKは別比較であり共有数値基盤を含みます。任意の悪条件行列に対する前進精度保証ではありません。 小さい固定例のみ。一般の高条件数系で混合精度の収束は保証しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-pivoted-direct-refinement-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-pivoted-direct-refinement-ja"
                }
              },
              {
                "id": "validation-symmetric-saddle-minres",
                "name": {
                  "en": "Symmetric saddle systems and Schur preconditioning — references and checks",
                  "ja": "対称不定値鞍点系とSchur前処理：参照・検証"
                },
                "note": {
                  "en": "Global LAPACK solutions, the analytic ideal-Schur spectrum and an explicit negative-curvature control for CG.",
                  "ja": "LAPACK全系解、理想Schurの3点スペクトル、CGの明示的負曲率対照。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=en#symmetric-saddle-minres-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/symmetric-saddle-minres/?lang=ja#symmetric-saddle-minres-ja-validation"
                }
              },
              {
                "context_execution_id": "symmetric-saddle-minres",
                "id": "symmetric-saddle-minres",
                "name": {
                  "en": "Symmetric saddles: independent dense solutions and the ideal-Schur spectrum",
                  "ja": "対称不定値鞍点系：独立dense解と理想Schurスペクトル"
                },
                "note": {
                  "en": "Finite-grid numerical reference Algebraic saddles A=[[H,B^T],[B,0]] use velocity sizes 12 and 24 and pressure sizes 5 and 11. Explicit dense SPD ideal-Schur controls compare the original residual separately with dense-solution error. This is not a Stokes boundary-value PDE. A dense, ideal-Schur educational control, not a complete Stokes PDE solver or a scalable approximate preconditioner.",
                  "ja": "有限格子の数値参照 A=[[H,Bᵀ],[B,0]]、速度サイズ12/24、圧力行数5/11の代数問題。SPD理想Schurは全行列を小さく直接構成し、元の真残差とdense参照解誤差を別に判定。実Stokes境界値問題ではありません。 理想Schurは教育用の稠密制御であり、実Stokes PDEやスケーラブルな近似前処理の完成ではありません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-symmetric-saddle-minres-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-symmetric-saddle-minres-ja"
                }
              },
              {
                "id": "validation-restarted-shift-invert",
                "name": {
                  "en": "Explicitly restarted Krylov and interior eigenvalues — references and checks",
                  "ja": "明示的再始動Krylovと内部固有値：参照・検証"
                },
                "note": {
                  "en": "The known discrete sine spectrum and an independent global LAPACK comparison. Shift-solve, Krylov and original-residual actions are counted separately.",
                  "ja": "既知の正弦スペクトルと独立な全行列LAPACK。shift解・Krylov作用・元残差作用を別計数。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=en#restarted-shift-invert-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/restarted-shift-invert/?lang=ja#restarted-shift-invert-ja-validation"
                }
              },
              {
                "context_execution_id": "restarted-shift-invert",
                "id": "restarted-shift-invert",
                "name": {
                  "en": "Restarting and shift-invert: the closed spectrum of a fixed discrete matrix",
                  "ja": "再始動/shift-invert：固定離散行列の閉スペクトル"
                },
                "note": {
                  "en": "Analytic reference A fixed 31 x 31 Dirichlet tridiagonal matrix with h=1/32, restart lengths 8 and 16, and shifts none/0/950. The references are eigenvalues of this finite matrix, not a continuum PDE grid-convergence study. One eigenpair of a real symmetric matrix only. No implicit restarting, Krylov-Schur, locking, or general nonnormal or clustered-spectrum capability is claimed.",
                  "ja": "解析解 31×31 Dirichlet三重対角行列、h=1/32、再始動長8/16、shiftなし/0/950。参照はこの有限行列の固有値であり、格子細分化による連続PDE収束を認証しません。 単一対称実固有対だけ。暗黙再始動・Krylov-Schur・ロッキング・一般の非正規やクラスターは未実装。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-restarted-shift-invert-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-restarted-shift-invert-ja"
                }
              },
              {
                "id": "validation-fem-mass-eigen",
                "name": {
                  "en": "Consistent-mass FEM string eigenpairs — references and checks",
                  "ja": "整合質量FEM弦の一般化固有値：参照・検証"
                },
                "note": {
                  "en": "Generalized dense eigh, an independent discrete spectrum and refinement toward (j*pi)^2. M-orthogonality and original residuals are distinct quantities.",
                  "ja": "一般化dense eigh、独立離散スペクトル、連続体(jπ)^2への細分化。M直交性と元残差は別量。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=en#fem-mass-eigen-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fem-mass-eigen/?lang=ja#fem-mass-eigen-ja-validation"
                }
              },
              {
                "context_execution_id": "fem-mass-eigen",
                "id": "fem-mass-eigen",
                "name": {
                  "en": "Consistent-mass P1 string: closed discrete and continuum eigenvalues",
                  "ja": "P1整合質量弦：閉離散固有値と連続体固有値"
                },
                "note": {
                  "en": "Analytic reference Unit length, tension and density, homogeneous Dirichlet endpoints, 15/31/63 interior nodes, and the lowest three eigenpairs. Compare closed discrete eigenvalues with generalized dense LAPACK, then measure error relative to (j*pi)^2 separately. Displayed vectors are saved numerical modes with arbitrary sign. A small 1D string only. If SciPy raises before returning, inputs are retained; unreturned internal iterates are not claimed to be saved. The 35 component checks do not replace the four full scientific cases.",
                  "ja": "解析解 長さ・張力・密度1、両端Dirichlet0、内部15/31/63点、最低3固有対。閉離散固有値とgeneralized dense LAPACKを比較し、連続(jπ)²への誤差を別に調べます。表示ベクトルは保存した数値解で、符号は任意です。 小規模1D弦のみ。SciPyが返す前の例外では入力を保存し、未返却の内部反復を保存したとはしません。 成分資格35判定は4科学例の合格を代用せず、元SciPy内部の未返却反復は保存済みとしません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fem-mass-eigen-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fem-mass-eigen-ja"
                }
              }
            ]
          },
          "id": "validation-linear-algebra-spectral",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Small fixed matrices compare factorization and refinement, symmetric-indefinite solves, restarted eigenpairs and a consistent-mass string. Independent references distinguish residual from solution error, algebraic from discretization error, and counted operator actions.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 小さい固定行列で、行列分解と反復改良、対称不定値の反復解法、再始動固有値解法、整合質量の弦を比較します。独立参照へ照合し、残差と解誤差・代数誤差と離散化誤差・作用回数を分けます。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/"
        },
        "title": {
          "en": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
          "ja": "線形代数：直接法・鞍点系・再始動と整合質量固有値"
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
        "pointer": "/chapters/validation-linear-algebra-spectral",
        "record_sha256": "29b2f5fdd85b4b80089b4d4c8f978b791abb38a5b885e6b9066aaee6db04135d",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-linear-algebra-spectral/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-linear-algebra-spectral/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs\". Linked methods: Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Restarted GMRES; Krylov eigenvalue solvers; Krylov eigenvalue solvers; Generalized eigenpairs with SciPy LOBPCG; Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Restarted GMRES; Krylov eigenvalue solvers; Generalized eigenpairs with SciPy LOBPCG. Scope of linked resources: Original implementations of LU with partial pivoting, lower Cholesky factorization and triangular substitution. Linked equations: Finite-dimensional linear systems and factorizations; Finite-dimensional linear systems and factorizations; Finite-dimensional matrix eigenproblems; Fixed-end string eigenvalues and consistent-mass FEM; Finite-dimensional linear systems and factorizations; Finite-dimensional matrix eigenproblems; Fixed-end string eigenvalues and consistent-mass FEM; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions. Fixed SPD matrix of size 12, a nearly singular rank-one matrix of size 8, Hilbert matrix of size 5 and Wilkinson matrix of size 12. Factors and triangular corrections use binary32; residuals use binary64, with five updates. Linked references: Pivoted LU, Cholesky and iterative refinement — references and comparison conditions; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddle systems and Schur preconditioning — references and comparison conditions; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Explicitly restarted Krylov and interior eigenvalues — references and comparison conditions; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass FEM string eigenpairs — references and comparison conditions; Consistent-mass P1 string: closed discrete and continuum eigenvalues; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass P1 string: closed discrete and continuum eigenvalues; Pivoted LU, Cholesky and iterative refinement — references and checks; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddle systems and Schur preconditioning — references and checks; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Explicitly restarted Krylov and interior eigenvalues — references and checks; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass FEM string eigenpairs — references and checks; Consistent-mass P1 string: closed discrete and continuum eigenvalues. Scope of linked resources: Exact-rational solutions for the actual binary64 inputs and separate LAPACK DGESV/DPOSV comparisons. Conditioning, forward error and backward error are reported separately. Each saved reference component is the exact Fraction solution rounded to binary64. Linked code: Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs. Scope of linked resources: Exact-rational comparisons separate conditioning, forward and backward error, and pivot growth. Linked figures: Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs; Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-linear-algebra-spectral"
    },
    "coverage": "Resource metadata for chapter validation-linear-algebra-spectral. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_linear_algebra_spectral.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-linear-algebra-spectral-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs\". Linked methods: Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Restarted GMRES; Krylov eigenvalue solvers; Krylov eigenvalue solvers; Generalized eigenpairs with SciPy LOBPCG; Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Restarted GMRES; Krylov eigenvalue solvers; Generalized eigenpairs with SciPy LOBPCG. Scope of linked resources: Original implementations of LU with partial pivoting, lower Cholesky factorization and triangular substitution. Linked equations: Finite-dimensional linear systems and factorizations; Finite-dimensional linear systems and factorizations; Finite-dimensional matrix eigenproblems; Fixed-end string eigenvalues and consistent-mass FEM; Finite-dimensional linear systems and factorizations; Finite-dimensional matrix eigenproblems; Fixed-end string eigenvalues and consistent-mass FEM; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions. Fixed SPD matrix of size 12, a nearly singular rank-one matrix of size 8, Hilbert matrix of size 5 and Wilkinson matrix of size 12. Factors and triangular corrections use binary32; residuals use binary64, with five updates. Linked references: Pivoted LU, Cholesky and iterative refinement — references and comparison conditions; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddle systems and Schur preconditioning — references and comparison conditions; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Explicitly restarted Krylov and interior eigenvalues — references and comparison conditions; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass FEM string eigenpairs — references and comparison conditions; Consistent-mass P1 string: closed discrete and continuum eigenvalues; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass P1 string: closed discrete and continuum eigenvalues; Pivoted LU, Cholesky and iterative refinement — references and checks; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddle systems and Schur preconditioning — references and checks; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Explicitly restarted Krylov and interior eigenvalues — references and checks; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass FEM string eigenpairs — references and checks; Consistent-mass P1 string: closed discrete and continuum eigenvalues. Scope of linked resources: Exact-rational solutions for the actual binary64 inputs and separate LAPACK DGESV/DPOSV comparisons. Conditioning, forward error and backward error are reported separately. Each saved reference component is the exact Fraction solution rounded to binary64. Linked code: Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs. Scope of linked resources: Exact-rational comparisons separate conditioning, forward and backward error, and pivot growth. Linked figures: Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs; Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-linear-algebra-spectral",
          "線形代数：直接法・鞍点系・再始動と整合質量固有値",
          "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
          "nma-chapter-validation-linear-algebra-spectral"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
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
  "id": "nma-chapter-validation-linear-algebra-spectral",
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
    "validation-linear-algebra-spectral",
    "線形代数：直接法・鞍点系・再始動と整合質量固有値",
    "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
    "nma-chapter-validation-linear-algebra-spectral"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-linear-algebra-spectral",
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

# Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs

NaN metadata entry for the chapter "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs". Linked methods: Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Restarted GMRES; Krylov eigenvalue solvers; Krylov eigenvalue solvers; Generalized eigenpairs with SciPy LOBPCG; Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Restarted GMRES; Krylov eigenvalue solvers; Generalized eigenpairs with SciPy LOBPCG. Scope of linked resources: Original implementations of LU with partial pivoting, lower Cholesky factorization and triangular substitution. Linked equations: Finite-dimensional linear systems and factorizations; Finite-dimensional linear systems and factorizations; Finite-dimensional matrix eigenproblems; Fixed-end string eigenvalues and consistent-mass FEM; Finite-dimensional linear systems and factorizations; Finite-dimensional matrix eigenproblems; Fixed-end string eigenvalues and consistent-mass FEM; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Finite matrices A and right-hand sides b define algebraic problems. Fixed LU, Cholesky, refinement and symmetric-indefinite saddle controls are distinct from continuum PDE solutions. Fixed SPD matrix of size 12, a nearly singular rank-one matrix of size 8, Hilbert matrix of size 5 and Wilkinson matrix of size 12. Factors and triangular corrections use binary32; residuals use binary64, with five updates. Linked references: Pivoted LU, Cholesky and iterative refinement — references and comparison conditions; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddle systems and Schur preconditioning — references and comparison conditions; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Explicitly restarted Krylov and interior eigenvalues — references and comparison conditions; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass FEM string eigenpairs — references and comparison conditions; Consistent-mass P1 string: closed discrete and continuum eigenvalues; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass P1 string: closed discrete and continuum eigenvalues; Pivoted LU, Cholesky and iterative refinement — references and checks; Pivoted LU and Cholesky: exact-rational references for actual binary input; Symmetric saddle systems and Schur preconditioning — references and checks; Symmetric saddles: independent dense solutions and the ideal-Schur spectrum; Explicitly restarted Krylov and interior eigenvalues — references and checks; Restarting and shift-invert: the closed spectrum of a fixed discrete matrix; Consistent-mass FEM string eigenpairs — references and checks; Consistent-mass P1 string: closed discrete and continuum eigenvalues. Scope of linked resources: Exact-rational solutions for the actual binary64 inputs and separate LAPACK DGESV/DPOSV comparisons. Conditioning, forward error and backward error are reported separately. Each saved reference component is the exact Fraction solution rounded to binary64. Linked code: Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs. Scope of linked resources: Exact-rational comparisons separate conditioning, forward and backward error, and pivot growth. Linked figures: Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs; Pivoted LU, Cholesky and iterative refinement; Symmetric saddle systems and Schur preconditioning; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-linear-algebra-spectral
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-linear-algebra-spectral
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

線形代数：直接法・鞍点系・再始動と整合質量固有値



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
