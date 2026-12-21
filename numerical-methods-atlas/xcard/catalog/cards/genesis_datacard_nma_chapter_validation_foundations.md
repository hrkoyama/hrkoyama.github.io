---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"AMG, factorizations, eigenvalues and quadrature\". Linked methods: QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature; Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: A graph based on row-relative off-diagonal strength supplies greedy star aggregates; leftover nodes attach to adjacent aggregates. Smooth tentative T via P=(I−ωD⁻¹A)T with ω=4/(3ρ̄), where ρ̄ bounds the absolute row sums of D⁻¹A. Coarse operators are PᵀAP. V-cycles use two pre/post Jacobi sweeps and a terminal dense direct solve. This is a small adopted SA variant, not every construction or convergence theorem in the original paper. Linked references: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and comparison conditions; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and comparison conditions; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and comparison conditions; Matrix-based AMG: distinguish residual and solution error — references and checks; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and checks; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and checks; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and checks. Scope of linked resources: Check independent NumPy/SciPy references, reconstruction, orthogonality, singular values, rank and least-squares residuals. This is linear-algebra validation rather than a PDE reference-solution card. A separate release varies conditioning, right-hand-side perturbations and numerical-rank thresholds while separating residual from coefficient forward error. Distinguish LAPACK from high-precision references built from actual binary input; no general QR/SVD or arbitrary ill-conditioned-matrix guarantee is implied. Linked code: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; QR/SVD: prescribed spectra, perturbation gain and numerical rank; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots; Matrix-based AMG: distinguish residual and solution error. Scope of linked resources: Original Householder QR and one-sided Jacobi SVD for real tall matrices are checked on ordinary, 10⁶-column-scaled and rank-deficient inputs, against separate LAPACK singular values and minimum-norm least-squares solutions. Linked figures: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Matrix-based AMG: distinguish residual and solution error; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-foundations",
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
      "en": "AMG, factorizations, eigenvalues and quadrature",
      "ja": "AMG・行列分解・固有値・求積"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-foundations. See the original record for evidence and limitations."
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
        "id": "validation-foundations",
        "resource_navigation": {
          "groups": {
            "code": [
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
                "id": "gauss-adaptive-quadrature",
                "method_ids": [
                  "quadrature"
                ],
                "name": {
                  "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
                  "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ"
                },
                "note": {
                  "en": "Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK.",
                  "ja": "Legendreの3項漸化式からGauss節点と重みを構成し、2n−1次までの多項式モーメントと指数関数を検査します。適応Simpsonは指数関数とLorentz型ピークを積分し、解析積分・独立QUADPACKと比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gauss-adaptive-quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gauss-adaptive-quadrature/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "quadrature-conditioning",
                "method_ids": [
                  "quadrature"
                ],
                "name": {
                  "en": "Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots",
                  "ja": "求積：狭いピーク・相殺・端点・誤差推定の盲点"
                },
                "note": {
                  "en": "Vary Gauss order and adaptive tolerance on narrow Lorentz peaks, a square-root endpoint, severe cancellation, a zero integral and a deliberately missed compact bump, using analytic integrals and QUADPACK.",
                  "ja": "Gauss次数と適応公差を走査し、狭いLorentzピーク、平方根端点、巨大な相殺、零積分、見逃すcompact bumpを解析積分とQUADPACKで検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadrature-conditioning/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadrature-conditioning/?lang=ja"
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
              }
            ],
            "equations": [
              {
                "id": "formulation-sa-amg",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "A graph based on row-relative off-diagonal strength supplies greedy star aggregates; leftover nodes attach to adjacent aggregates. Smooth tentative T via P=(I−ωD⁻¹A)T with ω=4/(3ρ̄), where ρ̄ bounds the absolute row sums of D⁻¹A. Coarse operators are PᵀAP. V-cycles use two pre/post Jacobi sweeps and a terminal dense direct solve. This is a small adopted SA variant, not every construction or convergence theorem in the original paper.",
                  "ja": "各行の最大非対角係数に対する相対強度からグラフを作り、貪欲な星型集約と余剰節点の隣接集約への付着で暫定補間Tを作ります。P=(I−ωD⁻¹A)T、ω=4/(3ρ̄)、ρ̄はD⁻¹Aの絶対行和上界です。粗演算子はPᵀAP。前後2回のJacobi平滑化と最終小行列の直接解を用います。これは採用した小規模SA変種であり、原著の全構築法や収束定理の再現ではありません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=en#sa-amg-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=ja#sa-amg-ja-algorithm"
                }
              },
              {
                "id": "formulation-qr-svd-factorization",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Householder reflectors triangularize R while accumulating Q. The SVD repeatedly rotates column pairs toward orthogonality and uses their resulting lengths as singular values; it does not diagonalize AᵀA. Least squares uses triangular back substitution for QR and truncated compact SVD for deficient rank.",
                  "ja": "Householder反射を左から蓄積してRを上三角化し、Qを構成します。Jacobi SVDは列対の内積を小さくする直交回転を繰り返し、回転した列の長さを特異値とします。AᵀAを作って固有値を求める方法ではありません。最小二乗はQRの後退代入、階数落ちでは打切りSVDで求めます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-factorization/?lang=en#qr-svd-factorization-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-factorization/?lang=ja#qr-svd-factorization-ja-algorithm"
                }
              },
              {
                "id": "formulation-krylov-eigenvalues",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Lanczos uses its three-term recurrence plus two passes of full reorthogonalization; Arnoldi uses two-pass modified Gram–Schmidt. Only the small projected T/H is solved by NumPy eigh/eig before lifting Ritz vectors. A full dense solve of the original matrix is used only on the reference side.",
                  "ja": "Lanczosの3項漸化式に2回の全再直交化を加え、Arnoldiは修正Gram–Schmidtを2回行います。小さな射影行列T/HだけをNumPyのeigh/eigで解き、元空間へRitzベクトルを戻します。大きな元行列の密固有値計算は参照側だけで使います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigenvalues/?lang=en#krylov-eigenvalues-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigenvalues/?lang=ja#krylov-eigenvalues-ja-algorithm"
                }
              },
              {
                "id": "formulation-gauss-adaptive-quadrature",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Golub–Welsch obtains nodes from a symmetric Jacobi matrix and weights from twice the squared first eigenvector components. Adaptive Simpson bisects intervals and allocates tolerances using |Sleft+Sright−Swhole|/15 as a local estimate. Evaluation and depth limits report unmet targets explicitly.",
                  "ja": "Golub–Welschで対称Jacobi行列の固有値を節点、最初の固有ベクトル成分の平方の2倍を重みとします。適応Simpsonは区間を二分し、|S左+S右−S全|/15を局所推定として公差を配分します。評価回数と深さの上限を持ち、未達を成功としません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gauss-adaptive-quadrature/?lang=en#gauss-adaptive-quadrature-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gauss-adaptive-quadrature/?lang=ja#gauss-adaptive-quadrature-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "matrix-factorization",
                "image": {
                  "caption": {
                    "en": "Saved reconstruction, retained-rank orthogonality and LAPACK differences for fixed full/rank-deficient Householder-QR and one-sided-Jacobi-SVD inputs. Roundoff zeros are displayed at 1e-16.",
                    "ja": "固定した満階数・階数落ち行列で、Householder QR・片側Jacobi SVDの再構成、保持階数の直交性、LAPACKとの差を保存値から図示。丸めゼロは1e−16へ置いて表示。"
                  },
                  "height": 560,
                  "sha256": "ef3466a17be7d5b7bc2ce99de9d09988c1f2a4cef16bfa10d480fd51eaaa6dd4",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png",
                  "width": 1760
                },
                "name": {
                  "en": "Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares",
                  "ja": "Householder QRと片側Jacobi SVD：直交性・階数・最小二乗"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/matrix-factorization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/matrix-factorization/?lang=ja"
                }
              },
              {
                "id": "krylov-spectrum",
                "image": {
                  "caption": {
                    "en": "Stored eigenpair residuals and differences from independent dense eigenvalues as reorthogonalized Lanczos/Arnoldi Krylov dimensions increase.",
                    "ja": "再直交化Lanczos・ArnoldiのKrylov次元を変え、固有対残差と独立した密行列固有値との差を保存結果から比較。"
                  },
                  "height": 560,
                  "sha256": "bed0399fc9eb30e8264bace36e5d2faf0ac0bbf6ab822bf60b80cc35dddb6f9d",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png",
                  "width": 1760
                },
                "name": {
                  "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
                  "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/krylov-spectrum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/krylov-spectrum/?lang=ja"
                }
              },
              {
                "id": "quadrature-moments",
                "image": {
                  "caption": {
                    "en": "Saved Gauss–Legendre order and adaptive-Simpson tolerance sweeps against analytic exponential/Lorentzian integrals; estimated errors are not rigorous bounds.",
                    "ja": "Gauss–Legendreの次数と適応Simpsonの要求公差を走査した保存誤差。指数・Lorentz型積分の解析値を参照し、推定誤差を厳密上界とは扱わない。"
                  },
                  "height": 560,
                  "sha256": "f6b7f8fcb9d96ededd4e215b89d6efca3ac27e62f2ad336984f257c9ed035d84",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png",
                  "width": 1760
                },
                "name": {
                  "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
                  "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadrature-moments/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadrature-moments/?lang=ja"
                }
              },
              {
                "id": "sa-amg",
                "image": {
                  "caption": {
                    "en": "Matrix-based AMG: distinguish residual and solution error: saved validation figure for this execution.",
                    "ja": "行列から粗視化するAMG：残差と解誤差を分ける：この実行例の保存済み検証図。"
                  },
                  "height": 560,
                  "kind": "case-validation",
                  "sha256": "5c45adc8d863129f320884c1ed61a5c1eb5413cfde3c07a8859e99baef58705e",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/sa-amg.png",
                  "width": 1760
                },
                "name": {
                  "en": "Matrix-based AMG: distinguish residual and solution error",
                  "ja": "行列から粗視化するAMG：残差と解誤差を分ける"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "poisson-2d-sine",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/sa-amg.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/sa-amg.png"
                }
              },
              {
                "id": "qr-svd-factorization",
                "image": {
                  "caption": {
                    "en": "Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares: saved validation figure for this execution.",
                    "ja": "Householder QRと片側Jacobi SVD：直交性・階数・最小二乗：この実行例の保存済み検証図。"
                  },
                  "height": 560,
                  "kind": "case-validation",
                  "sha256": "ef3466a17be7d5b7bc2ce99de9d09988c1f2a4cef16bfa10d480fd51eaaa6dd4",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png",
                  "width": 1760
                },
                "name": {
                  "en": "Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares",
                  "ja": "Householder QRと片側Jacobi SVD：直交性・階数・最小二乗"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "matrix-factorization",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png"
                }
              },
              {
                "id": "krylov-eigenvalues",
                "image": {
                  "caption": {
                    "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals: saved validation figure for this execution.",
                    "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束：この実行例の保存済み検証図。"
                  },
                  "height": 560,
                  "kind": "case-validation",
                  "sha256": "bed0399fc9eb30e8264bace36e5d2faf0ac0bbf6ab822bf60b80cc35dddb6f9d",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png",
                  "width": 1760
                },
                "name": {
                  "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
                  "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "krylov-spectrum",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png"
                }
              },
              {
                "id": "gauss-adaptive-quadrature",
                "image": {
                  "caption": {
                    "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets: saved validation figure for this execution.",
                    "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ：この実行例の保存済み検証図。"
                  },
                  "height": 560,
                  "kind": "case-validation",
                  "sha256": "f6b7f8fcb9d96ededd4e215b89d6efca3ac27e62f2ad336984f257c9ed035d84",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png",
                  "width": 1760
                },
                "name": {
                  "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
                  "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "quadrature-moments",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "matrix-factorization",
                "id": "qr-svd",
                "name": {
                  "en": "QR, SVD and least squares",
                  "ja": "QR・SVD・最小二乗"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=ja"
                }
              },
              {
                "context_problem_id": "krylov-spectrum",
                "id": "eigensolvers",
                "name": {
                  "en": "Krylov eigenvalue solvers",
                  "ja": "Krylov固有値解法"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja"
                }
              },
              {
                "context_problem_id": "quadrature-moments",
                "id": "quadrature",
                "name": {
                  "en": "Gaussian and adaptive quadrature",
                  "ja": "Gauss求積・適応積分"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=ja"
                }
              },
              {
                "id": "amg",
                "name": {
                  "en": "Algebraic multigrid / AMG",
                  "ja": "代数的マルチグリッド（AMG）"
                },
                "role": "execution",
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
                "role": "execution",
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
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/eigensolvers/?lang=ja"
                }
              },
              {
                "id": "quadrature",
                "name": {
                  "en": "Gaussian and adaptive quadrature",
                  "ja": "Gauss求積・適応積分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-matrix-factorization",
                "name": {
                  "en": "Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and comparison conditions",
                  "ja": "Householder QRと片側Jacobi SVD：直交性・階数・最小二乗：参照・比較条件"
                },
                "note": {
                  "en": "Check independent NumPy/SciPy references, reconstruction, orthogonality, singular values, rank and least-squares residuals. This is linear-algebra validation rather than a PDE reference-solution card. A separate release varies conditioning, right-hand-side perturbations and numerical-rank thresholds while separating residual from coefficient forward error. Distinguish LAPACK from high-precision references built from actual binary input; no general QR/SVD or arbitrary ill-conditioned-matrix guarantee is implied.",
                  "ja": "独立NumPy/SciPy参照、行列再構成・直交性・特異値・階数・最小二乗残差を確認します。PDEの参照解カードとは別の線形代数検証です。 別版では条件数、右辺摂動、数値階数の閾値を変え、残差と係数の前進誤差を分けます。LAPACKと実際の二進入力から作る高精度参照の役割を区別し、QR／SVD全般や任意の悪条件行列の保証にはしません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/matrix-factorization/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/matrix-factorization/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-krylov-spectrum",
                "name": {
                  "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and comparison conditions",
                  "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束：参照・比較条件"
                },
                "note": {
                  "en": "Check independent eigenvalue references together with Ritz/eigenpair residuals, orthogonality and iterative convergence. A separate release separates spectral spacing, nonnormality and Krylov dimension, distinguishing small residuals from true eigenvalue errors. A clustered-subspace comparison does not certify individual vectors or another physical model.",
                  "ja": "独立固有値参照と、各Ritz値・固有対の残差、直交性と反復収束を確認します。 別版では固有値間隔・非正規性・Krylov次元を分け、小さな残差と真の固有値誤差を区別します。近接固有値の部分空間比較を、個別ベクトルの精度や他の物理モデルの検証と同一視しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/krylov-spectrum/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/krylov-spectrum/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-quadrature-moments",
                "name": {
                  "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and comparison conditions",
                  "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ：参照・比較条件"
                },
                "note": {
                  "en": "Use known polynomial integrals and independent quadrature references to check exactness, estimated errors and evaluation budgets. A separate release compares rule order, tolerance and cancellation sensitivity while distinguishing true integration error from the internal estimate. A missed narrow bump is an intended diagnostic; passing that diagnostic does not mean the integral estimate succeeded.",
                  "ja": "多項式モーメントの既知積分値と独立求積参照を使い、厳密性・推定誤差・評価回数制限を確認します。 別版では求積点数・許容誤差と相殺の感度を比較し、真の積分誤差と内部の推定誤差を区別します。狭い山を見逃す対照も診断対象であり、診断の合格は積分推定の成功と同じではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadrature-moments/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadrature-moments/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-sa-amg",
                "name": {
                  "en": "Matrix-based AMG: distinguish residual and solution error — references and checks",
                  "ja": "行列から粗視化するAMG：残差と解誤差を分ける：参照・検証"
                },
                "note": {
                  "en": "Store normalized residuals, relative solution differences against SciPy spsolve, discrete-L²-type continuum errors, observed order and operator complexity. A randomly permuted matrix is also checked against a direct solution to expose hidden geometric ordering assumptions. A zero cycle budget reports nonconvergence.",
                  "ja": "正規化残差、SciPy spsolveとの相対解差、連続正弦解への離散L²型誤差、観測次数、operator complexityを保存します。節点順を無作為に置き換えた行列も直接解と照合し、幾何学的な粗格子を暗黙に使っていないことを確認します。反復予算0は未収束と報告します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=en#sa-amg-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=ja#sa-amg-ja-validation"
                }
              },
              {
                "context_execution_id": "sa-amg",
                "id": "poisson-manufactured",
                "name": {
                  "en": "Poisson / manufactured sine",
                  "ja": "Poisson／正弦波の製造解"
                },
                "note": {
                  "en": "Manufactured solution Zero Dirichlet endpoints. The forcing is chosen from the target solution; this is not an arbitrary-source Poisson solution. The card is 1D sin(πx); this test is 2D sin(πx)sin(πy). Dimension, forcing and FEM error norms differ.",
                  "ja": "製造解 両端はゼロDirichlet条件。目標解から外力を選ぶ製造解であり、任意の外力のPoisson解ではありません。 カードは1次元sin(πx)、こちらは2次元sin(πx)sin(πy)です。次元・右辺・FEMの誤差ノルムは異なります。"
                },
                "reference_kind": "manufactured",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poisson-manufactured-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poisson-manufactured-ja"
                }
              },
              {
                "context_execution_id": "sa-amg",
                "id": "sem-poisson-2d",
                "name": {
                  "en": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
                  "ja": "2D Poisson正弦製造解：SEMとP1 FEMの共通参照"
                },
                "note": {
                  "en": "Manufactured solution Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM.",
                  "ja": "製造解 全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。 全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sem-poisson-2d-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sem-poisson-2d-ja"
                }
              },
              {
                "id": "validation-qr-svd-factorization",
                "name": {
                  "en": "Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and checks",
                  "ja": "Householder QRと片側Jacobi SVD：直交性・階数・最小二乗：参照・検証"
                },
                "note": {
                  "en": "Compare QR/SVD relative reconstruction, Q/U/V orthogonality, singular values from SciPy LAPACK gesdd, least-squares solutions/ranks from gelsd/gelsy and normal-equation stationarity residuals. Singular-vector signs are not compared; zero matrices and budget exhaustion are tested.",
                  "ja": "QR/SVDの相対再構成誤差、Q/U/Vの直交性、SciPy LAPACK gesddの特異値、gelsd/gelsyの最小二乗解・階数、正規方程式の停留残差を比較します。特異ベクトルの符号は比較せず、零行列と予算切れも検査します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-factorization/?lang=en#qr-svd-factorization-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-factorization/?lang=ja#qr-svd-factorization-ja-validation"
                }
              },
              {
                "id": "validation-krylov-eigenvalues",
                "name": {
                  "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and checks",
                  "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束：参照・検証"
                },
                "note": {
                  "en": "Store ||Av−λv||₂, differences from independently solved dense eigenvalues and basis orthogonality; verify final improvement as Krylov dimension grows. Nonsymmetric Ritz convergence is not assumed monotone. Tests include identity-matrix happy breakdown, zero-start rejection and insufficient dimension budgets.",
                  "ja": "||Av−λv||₂、独立密行列固有値との差、基底の直交性を保存し、Krylov次元を増やした末尾の改善を確認します。非対称Ritz値の単調収束は仮定しません。恒等行列のhappy breakdown、零初期ベクトル拒否、次元予算不足も検査します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigenvalues/?lang=en#krylov-eigenvalues-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigenvalues/?lang=ja#krylov-eigenvalues-ja-validation"
                }
              },
              {
                "id": "validation-gauss-adaptive-quadrature",
                "name": {
                  "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and checks",
                  "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ：参照・検証"
                },
                "note": {
                  "en": "Measure polynomial moments for every chosen order, node/weight differences from SciPy roots_legendre, order refinement for the analytic exponential integral, and agreement with analytic arctangent and SciPy quad references. Store evaluation counts/errors as tolerance tightens; test forced exhaustion after five evaluations and nonfinite integrands.",
                  "ja": "全指定次数の多項式モーメント、SciPy roots_legendreの節点・重みとの差、解析exp積分の次数収束、解析atan積分とSciPy quadへの一致を測ります。公差を厳しくしたときの評価数と誤差を示し、5評価の強制予算切れ、非有限関数値も検査します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gauss-adaptive-quadrature/?lang=en#gauss-adaptive-quadrature-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gauss-adaptive-quadrature/?lang=ja#gauss-adaptive-quadrature-ja-validation"
                }
              }
            ]
          },
          "id": "validation-foundations",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-foundations/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-foundations/"
        },
        "title": {
          "en": "AMG, factorizations, eigenvalues and quadrature",
          "ja": "AMG・行列分解・固有値・求積"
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
        "pointer": "/chapters/validation-foundations",
        "record_sha256": "7fb489c37f69fb250ecbcbe0a183a8cca9225e52f51c1831341a50b3050f1a77",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-foundations/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-foundations/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"AMG, factorizations, eigenvalues and quadrature\". Linked methods: QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature; Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: A graph based on row-relative off-diagonal strength supplies greedy star aggregates; leftover nodes attach to adjacent aggregates. Smooth tentative T via P=(I−ωD⁻¹A)T with ω=4/(3ρ̄), where ρ̄ bounds the absolute row sums of D⁻¹A. Coarse operators are PᵀAP. V-cycles use two pre/post Jacobi sweeps and a terminal dense direct solve. This is a small adopted SA variant, not every construction or convergence theorem in the original paper. Linked references: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and comparison conditions; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and comparison conditions; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and comparison conditions; Matrix-based AMG: distinguish residual and solution error — references and checks; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and checks; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and checks; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and checks. Scope of linked resources: Check independent NumPy/SciPy references, reconstruction, orthogonality, singular values, rank and least-squares residuals. This is linear-algebra validation rather than a PDE reference-solution card. A separate release varies conditioning, right-hand-side perturbations and numerical-rank thresholds while separating residual from coefficient forward error. Distinguish LAPACK from high-precision references built from actual binary input; no general QR/SVD or arbitrary ill-conditioned-matrix guarantee is implied. Linked code: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; QR/SVD: prescribed spectra, perturbation gain and numerical rank; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots; Matrix-based AMG: distinguish residual and solution error. Scope of linked resources: Original Householder QR and one-sided Jacobi SVD for real tall matrices are checked on ordinary, 10⁶-column-scaled and rank-deficient inputs, against separate LAPACK singular values and minimum-norm least-squares solutions. Linked figures: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Matrix-based AMG: distinguish residual and solution error; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "AMG, factorizations, eigenvalues and quadrature",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-foundations"
    },
    "coverage": "Resource metadata for chapter validation-foundations. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_foundations.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-foundations-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"AMG, factorizations, eigenvalues and quadrature\". Linked methods: QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature; Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: A graph based on row-relative off-diagonal strength supplies greedy star aggregates; leftover nodes attach to adjacent aggregates. Smooth tentative T via P=(I−ωD⁻¹A)T with ω=4/(3ρ̄), where ρ̄ bounds the absolute row sums of D⁻¹A. Coarse operators are PᵀAP. V-cycles use two pre/post Jacobi sweeps and a terminal dense direct solve. This is a small adopted SA variant, not every construction or convergence theorem in the original paper. Linked references: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and comparison conditions; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and comparison conditions; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and comparison conditions; Matrix-based AMG: distinguish residual and solution error — references and checks; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and checks; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and checks; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and checks. Scope of linked resources: Check independent NumPy/SciPy references, reconstruction, orthogonality, singular values, rank and least-squares residuals. This is linear-algebra validation rather than a PDE reference-solution card. A separate release varies conditioning, right-hand-side perturbations and numerical-rank thresholds while separating residual from coefficient forward error. Distinguish LAPACK from high-precision references built from actual binary input; no general QR/SVD or arbitrary ill-conditioned-matrix guarantee is implied. Linked code: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; QR/SVD: prescribed spectra, perturbation gain and numerical rank; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots; Matrix-based AMG: distinguish residual and solution error. Scope of linked resources: Original Householder QR and one-sided Jacobi SVD for real tall matrices are checked on ordinary, 10⁶-column-scaled and rank-deficient inputs, against separate LAPACK singular values and minimum-norm least-squares solutions. Linked figures: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Matrix-based AMG: distinguish residual and solution error; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-foundations",
          "AMG・行列分解・固有値・求積",
          "AMG, factorizations, eigenvalues and quadrature",
          "nma-chapter-validation-foundations"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "AMG, factorizations, eigenvalues and quadrature",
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
  "id": "nma-chapter-validation-foundations",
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
    "validation-foundations",
    "AMG・行列分解・固有値・求積",
    "AMG, factorizations, eigenvalues and quadrature",
    "nma-chapter-validation-foundations"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "AMG, factorizations, eigenvalues and quadrature",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-foundations",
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

# AMG, factorizations, eigenvalues and quadrature

NaN metadata entry for the chapter "AMG, factorizations, eigenvalues and quadrature". Linked methods: QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature; Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: A graph based on row-relative off-diagonal strength supplies greedy star aggregates; leftover nodes attach to adjacent aggregates. Smooth tentative T via P=(I−ωD⁻¹A)T with ω=4/(3ρ̄), where ρ̄ bounds the absolute row sums of D⁻¹A. Coarse operators are PᵀAP. V-cycles use two pre/post Jacobi sweeps and a terminal dense direct solve. This is a small adopted SA variant, not every construction or convergence theorem in the original paper. Linked references: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and comparison conditions; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and comparison conditions; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and comparison conditions; Matrix-based AMG: distinguish residual and solution error — references and checks; Poisson / manufactured sine; 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares — references and checks; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals — references and checks; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets — references and checks. Scope of linked resources: Check independent NumPy/SciPy references, reconstruction, orthogonality, singular values, rank and least-squares residuals. This is linear-algebra validation rather than a PDE reference-solution card. A separate release varies conditioning, right-hand-side perturbations and numerical-rank thresholds while separating residual from coefficient forward error. Distinguish LAPACK from high-precision references built from actual binary input; no general QR/SVD or arbitrary ill-conditioned-matrix guarantee is implied. Linked code: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; QR/SVD: prescribed spectra, perturbation gain and numerical rank; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots; Matrix-based AMG: distinguish residual and solution error. Scope of linked resources: Original Householder QR and one-sided Jacobi SVD for real tall matrices are checked on ordinary, 10⁶-column-scaled and rank-deficient inputs, against separate LAPACK singular values and minimum-norm least-squares solutions. Linked figures: Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Matrix-based AMG: distinguish residual and solution error; Householder QR and one-sided Jacobi SVD: orthogonality, rank and least squares; Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals; Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-foundations
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-foundations
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

AMG・行列分解・固有値・求積



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
