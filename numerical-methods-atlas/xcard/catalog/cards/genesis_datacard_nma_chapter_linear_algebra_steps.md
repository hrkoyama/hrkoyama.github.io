---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Linear algebra: construct factors, preconditioners and eigenspaces\". Linked methods: Jacobi / diagonal preconditioning; Unpivoted ILU(0); Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Generalized eigenpairs with SciPy LOBPCG. Linked code: Jacobi / diagonal preconditioning — code and checks; Unpivoted ILU(0) — code and checks; Matrix-based AMG: distinguish residual and solution error; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Algebraic multigrid / AMG — code and checks; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; QR/SVD: prescribed spectra, perturbation gain and numerical rank; QR, SVD and least squares — code and checks; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs; Krylov eigenvalue solvers — code and checks; Pivoted LU, Cholesky and iterative refinement; Partial-pivot LU and mixed-precision refinement — code and checks; Cholesky factorization and triangular solves — code and checks; Symmetric saddle systems and Schur preconditioning; Educational MINRES for symmetric-indefinite systems — code and checks; Generalized eigenpairs with SciPy LOBPCG — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "linear-algebra-steps",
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
      "en": "Linear algebra: construct factors, preconditioners and eigenspaces",
      "ja": "線形代数：分解・前処理・固有空間を作る式"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter linear-algebra-steps. See the original record for evidence and limitations."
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
        "id": "linear-algebra-steps",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "id": "method-jacobi-preconditioner",
                "method_ids": [
                  "jacobi-preconditioner"
                ],
                "name": {
                  "en": "Jacobi / diagonal preconditioning — code and checks",
                  "ja": "Jacobi／対角前処理：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ilu0",
                "method_ids": [
                  "ilu0"
                ],
                "name": {
                  "en": "Unpivoted ILU(0) — code and checks",
                  "ja": "ピボット選択なしILU(0)：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "sa-amg",
                "method_ids": [
                  "amg"
                ],
                "name": {
                  "en": "Matrix-based AMG: distinguish residual and solution error",
                  "ja": "行列から粗視化するAMG：残差と解誤差を分ける"
                },
                "note": {
                  "en": "Build a smoothed-aggregation hierarchy from an SPD matrix alone and run V-cycles. Problems with 7², 15² and 31² unknowns distinguish independent sparse direct solutions, analytic discrete sine modes and second-order convergence to the continuum solution.",
                  "ja": "正方形Poisson問題から得たSPD行列だけを階層構築へ渡し、平滑化集約AMGのV-cycleを実行します。7²・15²・31²未知数で独立疎行列直接解、解析的な離散正弦モード、連続解への2次収束を分けて検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "checkerboard-diffusion",
                "method_ids": [
                  "multigrid",
                  "amg",
                  "cg"
                ],
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
                },
                "note": {
                  "en": "Compare discontinuous-coefficient FV with independent P1 reference fields, separating linear-system residual/forward errors from continuum error.",
                  "ja": "不連続係数のFV解を独立なP1参照と比較し、線形系の残差・前進誤差と連続問題の誤差を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "rotated-anisotropic-diffusion",
                "method_ids": [
                  "q1-fem",
                  "multigrid",
                  "amg",
                  "cg"
                ],
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
                },
                "note": {
                  "en": "Retain nonzero Kxy in the Q1 weak form and compare analytic refinement with MG/AMG convergence for the same matrix.",
                  "ja": "非零Kxyを保つQ1弱形式で、解析解への収束と同じ行列のMG・AMG収束を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-amg",
                "method_ids": [
                  "amg"
                ],
                "name": {
                  "en": "Algebraic multigrid / AMG — code and checks",
                  "ja": "代数的マルチグリッド（AMG）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "qr-svd-factorization",
                "method_ids": [
                  "qr-svd"
                ],
                "name": {
                  "en": "Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares",
                  "ja": "Householder QRと片側Jacobi SVD：直交性・階数・最小二乗"
                },
                "note": {
                  "en": "Original Householder QR and one-sided Jacobi SVD for real tall matrices are checked on ordinary, 10⁶-column-scaled and rank-deficient inputs, against separate LAPACK singular values and minimum-norm least-squares solutions.",
                  "ja": "実の縦長行列に対するHouseholder QRと片側Jacobi SVDを自作し、通常行列・列スケール差10⁶の行列・階数落ち行列を検査します。独立LAPACKの特異値と最小ノルム最小二乗解を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-factorization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-factorization/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "qr-svd-conditioning",
                "method_ids": [
                  "qr-svd"
                ],
                "name": {
                  "en": "QR/SVD: prescribed spectra, perturbation gain and numerical rank",
                  "ja": "QR/SVD：既定特異値・摂動増幅・数値階数"
                },
                "note": {
                  "en": "Vary condition number from 1 to 2³⁶ for exactly representable 16×4 dyadic matrices, separating reconstruction from forward solution error. Compare LAPACK and separately executed 80/120-digit references for the actual binary64 inputs.",
                  "ja": "二進で厳密に表現できる16×4行列の条件数を1から2³⁶まで変え、再構成誤差と解誤差を分けます。実際のbinary64入力に対し別環境で実行した80/120桁参照とLAPACKを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-conditioning/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-conditioning/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-qr-svd",
                "method_ids": [
                  "qr-svd"
                ],
                "name": {
                  "en": "QR, SVD and least squares — code and checks",
                  "ja": "QR・SVD・最小二乗：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "krylov-eigenvalues",
                "method_ids": [
                  "eigensolvers"
                ],
                "name": {
                  "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
                  "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束"
                },
                "note": {
                  "en": "Original Lanczos and Arnoldi on symmetric/nonsymmetric 32×32 and 48×48 matrices measure convergence of the largest-real-part eigenpair over Krylov dimensions 4, 8 and 16, against independent full-matrix LAPACK references.",
                  "ja": "32・48次の対称／非対称行列でLanczosとArnoldiを自作し、Krylov次元4・8・16による最大実部の固有対の収束を測ります。行列全体を解く独立LAPACK参照と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigenvalues/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigenvalues/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "krylov-eigen-conditioning",
                "method_ids": [
                  "eigensolvers"
                ],
                "name": {
                  "en": "Krylov eigenvalues: cluster subspaces and nonnormal sensitivity",
                  "ja": "Krylov固有値：クラスター部分空間と非正規感度"
                },
                "note": {
                  "en": "Measure Lanczos and Arnoldi with dimensions4/8/16/32 on 48-dimensional clustered symmetric and strongly nonnormal triangular matrices. Distinguish residual, forward error, eigenvalue condition number and invariant subspace.",
                  "ja": "48次のクラスター固有値と強い非正規上三角行列で、次元4/8/16/32のLanczos・Arnoldiを測ります。残差・前進誤差・固有値条件数・不変部分空間を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigen-conditioning/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigen-conditioning/?lang=ja"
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
              },
              {
                "availability": "source",
                "id": "method-eigensolvers",
                "method_ids": [
                  "eigensolvers"
                ],
                "name": {
                  "en": "Krylov eigenvalue solvers — code and checks",
                  "ja": "Krylov固有値解法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja#method-execution-ja"
                }
              },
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
                "availability": "source",
                "id": "method-lu-partial-pivoting",
                "method_ids": [
                  "lu-partial-pivoting"
                ],
                "name": {
                  "en": "Partial-pivot LU and mixed-precision refinement — code and checks",
                  "ja": "部分ピボットLUと混合精度反復改良：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lu-partial-pivoting/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-cholesky",
                "method_ids": [
                  "cholesky"
                ],
                "name": {
                  "en": "Cholesky factorization and triangular solves — code and checks",
                  "ja": "Cholesky分解と三角代入：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cholesky/?lang=ja#method-execution-ja"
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
                "availability": "source",
                "id": "method-minres",
                "method_ids": [
                  "minres"
                ],
                "name": {
                  "en": "Educational MINRES for symmetric-indefinite systems — code and checks",
                  "ja": "対称不定値系の教育用MINRES：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-lobpcg",
                "method_ids": [
                  "lobpcg"
                ],
                "name": {
                  "en": "Generalized eigenpairs with SciPy LOBPCG — code and checks",
                  "ja": "SciPy LOBPCGによる一般化固有値比較：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "jacobi-preconditioner",
                "name": {
                  "en": "Jacobi / diagonal preconditioning",
                  "ja": "Jacobi／対角前処理"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-preconditioner/?lang=ja"
                }
              },
              {
                "id": "ilu0",
                "name": {
                  "en": "Unpivoted ILU(0)",
                  "ja": "ピボット選択なしILU(0)"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ilu0/?lang=ja"
                }
              },
              {
                "id": "amg",
                "name": {
                  "en": "Algebraic multigrid / AMG",
                  "ja": "代数的マルチグリッド（AMG）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=ja"
                }
              },
              {
                "id": "qr-svd",
                "name": {
                  "en": "QR, SVD and least squares",
                  "ja": "QR・SVD・最小二乗"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=ja"
                }
              },
              {
                "id": "eigensolvers",
                "name": {
                  "en": "Krylov eigenvalue solvers",
                  "ja": "Krylov固有値解法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja"
                }
              },
              {
                "id": "lu-partial-pivoting",
                "name": {
                  "en": "Partial-pivot LU and mixed-precision refinement",
                  "ja": "部分ピボットLUと混合精度反復改良"
                },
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
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minres/?lang=ja"
                }
              },
              {
                "id": "lobpcg",
                "name": {
                  "en": "Generalized eigenpairs with SciPy LOBPCG",
                  "ja": "SciPy LOBPCGによる一般化固有値比較"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lobpcg/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "linear-algebra-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/linear-algebra-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/"
        },
        "title": {
          "en": "Linear algebra: construct factors, preconditioners and eigenspaces",
          "ja": "線形代数：分解・前処理・固有空間を作る式"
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
        "pointer": "/chapters/linear-algebra-steps",
        "record_sha256": "ef9d052b362addee87b6458d4bdea5d213377ee04e6849fc868b53bfda171239",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/linear-algebra-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/linear-algebra-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Linear algebra: construct factors, preconditioners and eigenspaces\". Linked methods: Jacobi / diagonal preconditioning; Unpivoted ILU(0); Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Generalized eigenpairs with SciPy LOBPCG. Linked code: Jacobi / diagonal preconditioning — code and checks; Unpivoted ILU(0) — code and checks; Matrix-based AMG: distinguish residual and solution error; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Algebraic multigrid / AMG — code and checks; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; QR/SVD: prescribed spectra, perturbation gain and numerical rank; QR, SVD and least squares — code and checks; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs; Krylov eigenvalue solvers — code and checks; Pivoted LU, Cholesky and iterative refinement; Partial-pivot LU and mixed-precision refinement — code and checks; Cholesky factorization and triangular solves — code and checks; Symmetric saddle systems and Schur preconditioning; Educational MINRES for symmetric-indefinite systems — code and checks; Generalized eigenpairs with SciPy LOBPCG — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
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
      "title": "Linear algebra: construct factors, preconditioners and eigenspaces",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-linear-algebra-steps"
    },
    "coverage": "Resource metadata for chapter linear-algebra-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_linear_algebra_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-linear-algebra-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Linear algebra: construct factors, preconditioners and eigenspaces\". Linked methods: Jacobi / diagonal preconditioning; Unpivoted ILU(0); Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Generalized eigenpairs with SciPy LOBPCG. Linked code: Jacobi / diagonal preconditioning — code and checks; Unpivoted ILU(0) — code and checks; Matrix-based AMG: distinguish residual and solution error; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Algebraic multigrid / AMG — code and checks; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; QR/SVD: prescribed spectra, perturbation gain and numerical rank; QR, SVD and least squares — code and checks; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs; Krylov eigenvalue solvers — code and checks; Pivoted LU, Cholesky and iterative refinement; Partial-pivot LU and mixed-precision refinement — code and checks; Cholesky factorization and triangular solves — code and checks; Symmetric saddle systems and Schur preconditioning; Educational MINRES for symmetric-indefinite systems — code and checks; Generalized eigenpairs with SciPy LOBPCG — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
        "keywords": [
          "chapter",
          "linear-algebra-steps",
          "線形代数：分解・前処理・固有空間を作る式",
          "Linear algebra: construct factors, preconditioners and eigenspaces",
          "nma-chapter-linear-algebra-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Linear algebra: construct factors, preconditioners and eigenspaces",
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
  "id": "nma-chapter-linear-algebra-steps",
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
    "linear-algebra-steps",
    "線形代数：分解・前処理・固有空間を作る式",
    "Linear algebra: construct factors, preconditioners and eigenspaces",
    "nma-chapter-linear-algebra-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Linear algebra: construct factors, preconditioners and eigenspaces",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-linear-algebra-steps",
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

# Linear algebra: construct factors, preconditioners and eigenspaces

NaN metadata entry for the chapter "Linear algebra: construct factors, preconditioners and eigenspaces". Linked methods: Jacobi / diagonal preconditioning; Unpivoted ILU(0); Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Partial-pivot LU and mixed-precision refinement; Cholesky factorization and triangular solves; Educational MINRES for symmetric-indefinite systems; Generalized eigenpairs with SciPy LOBPCG. Linked code: Jacobi / diagonal preconditioning — code and checks; Unpivoted ILU(0) — code and checks; Matrix-based AMG: distinguish residual and solution error; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Algebraic multigrid / AMG — code and checks; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; QR/SVD: prescribed spectra, perturbation gain and numerical rank; QR, SVD and least squares — code and checks; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Explicitly restarted Krylov and interior eigenvalues; Consistent-mass FEM string eigenpairs; Krylov eigenvalue solvers — code and checks; Pivoted LU, Cholesky and iterative refinement; Partial-pivot LU and mixed-precision refinement — code and checks; Cholesky factorization and triangular solves — code and checks; Symmetric saddle systems and Schur preconditioning; Educational MINRES for symmetric-indefinite systems — code and checks; Generalized eigenpairs with SciPy LOBPCG — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.

## Identity and scope

- Card ID: nma-chapter-linear-algebra-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/linear-algebra-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

線形代数：分解・前処理・固有空間を作る式



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
