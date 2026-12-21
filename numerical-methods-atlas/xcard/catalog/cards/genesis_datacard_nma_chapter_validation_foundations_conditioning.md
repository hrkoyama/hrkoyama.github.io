---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Numerical foundations: conditioning, residuals, convergence and independent references\". Linked methods: Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Reuse the earlier MIT-licensed Atlas educational smoothed-aggregation AMG in a separate source release. Matrix-only hierarchy setup uses strength .08, Jacobi smoothing, fixed relative tolerance 10⁻¹⁰ and at most 180 V-cycles. Sine-transform spectral inversion is reference-side only. Linked references: AMG: conditioning, anisotropy, residual and forward error — references and checks; QR/SVD: prescribed spectra, perturbation gain and numerical rank — references and checks; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity — references and checks; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots — references and checks. Scope of linked resources: Store true residual, forward error, DST agreement, operator complexity and complete histories. Perturb a maximal-eigenmode RHS in the minimal-eigenmode direction and check the predicted relative amplification κ₂ with direct solves. Isotropic runs must converge; the predeclared anisotropy stress policy permits honestly reported budget exhaustion. A one-cycle control detects nonconvergence. Linked code: AMG: conditioning, anisotropy, residual and forward error; QR/SVD: prescribed spectra, perturbation gain and numerical rank; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots. Scope of linked resources: Separate condition number from anisotropy on SPD systems of 49, 225 and 961 unknowns. Compare analytic spectra, independent sparse direct solutions and DST diagonalization, and measure how residual translates to forward error. Scope of linked resources: The saved validation figure for this execution itself."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-foundations-conditioning",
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
      "en": "Numerical foundations: conditioning, residuals, convergence and independent references",
      "ja": "基盤手法：条件数・残差・収束と独立参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-foundations-conditioning. See the original record for evidence and limitations."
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
        "id": "validation-foundations-conditioning",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "amg-conditioning",
                "method_ids": [
                  "amg"
                ],
                "name": {
                  "en": "AMG: conditioning, anisotropy, residual and forward error",
                  "ja": "AMGの条件数・異方性・残差と前進誤差"
                },
                "note": {
                  "en": "Separate condition number from anisotropy on SPD systems of 49, 225 and 961 unknowns. Compare analytic spectra, independent sparse direct solutions and DST diagonalization, and measure how residual translates to forward error.",
                  "ja": "49・225・961未知数のSPD行列で、条件数と異方性を別々に変えます。解析スペクトル、独立疎行列直接解、DST対角化を比較し、同じ残差でも解誤差が条件数に依存することを確かめます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/amg-conditioning/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/amg-conditioning/?lang=ja"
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
              }
            ],
            "equations": [
              {
                "id": "formulation-amg-conditioning",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Reuse the earlier MIT-licensed Atlas educational smoothed-aggregation AMG in a separate source release. Matrix-only hierarchy setup uses strength .08, Jacobi smoothing, fixed relative tolerance 10⁻¹⁰ and at most 180 V-cycles. Sine-transform spectral inversion is reference-side only.",
                  "ja": "MITライセンスの既存アトラス教材の平滑化集約AMGを新しい独立ソースへ再利用します。階層は行列だけから構築し、強度閾値.08、Jacobi平滑化、固定相対公差10⁻¹⁰、最大180 V-cycleを使います。DSTの正弦変換による直接反転は参照側だけです。"
                },
                "role": "diagnostic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/amg-conditioning/?lang=en#amg-conditioning-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/amg-conditioning/?lang=ja#amg-conditioning-ja-algorithm"
                }
              },
              {
                "id": "formulation-qr-svd-conditioning",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Implement Householder QR, one-sided Jacobi SVD and triangular back substitution. Vary rank cutoffs 10⁻⁸/10⁻¹²/10⁻¹⁴ and compare with LAPACK solutions using the same truncation convention. No executed normal-equations comparison is added.",
                  "ja": "Householder QR、片側Jacobi SVD、三角後退代入を実装します。SVDの数値階数閾値を10⁻⁸/10⁻¹²/10⁻¹⁴へ変え、同じ切捨て規約のLAPACK解と比較します。正規方程式の計算例は追加していません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-conditioning/?lang=en#qr-svd-conditioning-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-conditioning/?lang=ja#qr-svd-conditioning-ja-algorithm"
                }
              },
              {
                "id": "formulation-krylov-eigen-conditioning",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use fully reorthogonalized Lanczos and two-pass MGS Arnoldi; only the small projected matrix is solved densely. Compare QR-spanned top-two subspace projectors, invariant under signs and cluster rotations.",
                  "ja": "全再直交化Lanczosと2回MGSのArnoldiで縮約し、小さい射影行列だけを密に解きます。上位2ベクトルはQRで張る空間へ変換し、符号や回転に不変な射影行列差を測ります。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigen-conditioning/?lang=en#krylov-eigen-conditioning-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigen-conditioning/?lang=ja#krylov-eigen-conditioning-ja-algorithm"
                }
              },
              {
                "id": "formulation-quadrature-conditioning",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Implement Golub–Welsch nodes/weights and adaptive Simpson with a local difference/15 estimate. Companion checks use x=t² for the endpoint and a known-support split for the narrow bump; these are not general automatic rescue mechanisms.",
                  "ja": "Golub–Welschの節点・重みと、局所差/15を用いる適応Simpsonを実装します。端点ではx=t²変換を別対照とし、狭いbumpには既知支持区間を分割した対照を用意します。これは一般的な自動救済機構ではありません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadrature-conditioning/?lang=en#quadrature-conditioning-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadrature-conditioning/?lang=ja#quadrature-conditioning-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "amg-conditioning",
                "image": {
                  "caption": {
                    "en": "AMG: conditioning, anisotropy, residual and forward error: saved validation figure for this execution.",
                    "ja": "AMGの条件数・異方性・残差と前進誤差：この実行例の保存済み検証図。"
                  },
                  "height": 570,
                  "kind": "case-validation",
                  "sha256": "5f49ba07a6c8041814cb9232a60c60cabd0c606f4045916cad93caf7667716b8",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/amg-conditioning.png",
                  "width": 1500
                },
                "name": {
                  "en": "AMG: conditioning, anisotropy, residual and forward error",
                  "ja": "AMGの条件数・異方性・残差と前進誤差"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": null,
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/amg-conditioning.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/amg-conditioning.png"
                }
              },
              {
                "id": "qr-svd-conditioning",
                "image": {
                  "caption": {
                    "en": "QR/SVD: prescribed spectra, perturbation gain and numerical rank: saved validation figure for this execution.",
                    "ja": "QR/SVD：既定特異値・摂動増幅・数値階数：この実行例の保存済み検証図。"
                  },
                  "height": 570,
                  "kind": "case-validation",
                  "sha256": "ebc0a58aaaa831fdce8faa446b1ae8b42823fd5d817a7dd9330058ccf2fd65df",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/qr-svd-conditioning.png",
                  "width": 1500
                },
                "name": {
                  "en": "QR/SVD: prescribed spectra, perturbation gain and numerical rank",
                  "ja": "QR/SVD：既定特異値・摂動増幅・数値階数"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "matrix-factorization",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/qr-svd-conditioning.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/qr-svd-conditioning.png"
                }
              },
              {
                "id": "krylov-eigen-conditioning",
                "image": {
                  "caption": {
                    "en": "Krylov eigenvalues: cluster subspaces and nonnormal sensitivity: saved validation figure for this execution.",
                    "ja": "Krylov固有値：クラスター部分空間と非正規感度：この実行例の保存済み検証図。"
                  },
                  "height": 570,
                  "kind": "case-validation",
                  "sha256": "bd2eb0349f22e5aeea427cc95010c0f7db2dc806553d8724bdf1883b512f2745",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png",
                  "width": 1500
                },
                "name": {
                  "en": "Krylov eigenvalues: cluster subspaces and nonnormal sensitivity",
                  "ja": "Krylov固有値：クラスター部分空間と非正規感度"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "krylov-spectrum",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png"
                }
              },
              {
                "id": "quadrature-conditioning",
                "image": {
                  "caption": {
                    "en": "Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots: saved validation figure for this execution.",
                    "ja": "求積：狭いピーク・相殺・端点・誤差推定の盲点：この実行例の保存済み検証図。"
                  },
                  "height": 570,
                  "kind": "case-validation",
                  "sha256": "5da9a7a93338c2c9e9349bf22425df1e87a271f5f984a071c6cd1e618613e0f3",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png",
                  "width": 1500
                },
                "name": {
                  "en": "Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots",
                  "ja": "求積：狭いピーク・相殺・端点・誤差推定の盲点"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "quadrature-moments",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png"
                }
              }
            ],
            "methods": [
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
                "id": "validation-amg-conditioning",
                "name": {
                  "en": "AMG: conditioning, anisotropy, residual and forward error — references and checks",
                  "ja": "AMGの条件数・異方性・残差と前進誤差：参照・検証"
                },
                "note": {
                  "en": "Store true residual, forward error, DST agreement, operator complexity and complete histories. Perturb a maximal-eigenmode RHS in the minimal-eigenmode direction and check the predicted relative amplification κ₂ with direct solves. Isotropic runs must converge; the predeclared anisotropy stress policy permits honestly reported budget exhaustion. A one-cycle control detects nonconvergence.",
                  "ja": "真の残差、独立直接解との差、DSTとの差、operator complexity、全残差履歴を保存します。最大固有値方向の右辺へ最小固有値方向の摂動を加え、相対増幅κ₂を直接解で照合します。等方例は収束必須、異方性stress例は予算終了も正直に記録する事前基準です。1-cycle対照は未収束を検出します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/amg-conditioning/?lang=en#amg-conditioning-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/amg-conditioning/?lang=ja#amg-conditioning-ja-validation"
                }
              },
              {
                "id": "validation-qr-svd-conditioning",
                "name": {
                  "en": "QR/SVD: prescribed spectra, perturbation gain and numerical rank — references and checks",
                  "ja": "QR/SVD：既定特異値・摂動増幅・数値階数：参照・検証"
                },
                "note": {
                  "en": "Save reconstruction, orthogonality, singular values, solution perturbations, least-squares stationarity and an exact rank-two control. The mpmath1.3.0 SVD and QR reference was actually executed using integer-ratio conversions of binary inputs. Runtime SHA and completeness guards check all four inputs at both precisions and never substitute analytic truth after a mismatch.",
                  "ja": "再構成・直交性・特異値・右辺摂動による解差・最小二乗停留残差・厳密階数2の対照を保存します。高精度参照は実二進入力を整数比へ変換し、mpmath 1.3.0のSVDとQRを独立実行済みです。SHAと全4入力・両精度の完全性を実行時に検査し、不一致を解析解へ置換しません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-conditioning/?lang=en#qr-svd-conditioning-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/qr-svd-conditioning/?lang=ja#qr-svd-conditioning-ja-validation"
                }
              },
              {
                "id": "validation-krylov-eigen-conditioning",
                "name": {
                  "en": "Krylov eigenvalues: cluster subspaces and nonnormal sensitivity — references and checks",
                  "ja": "Krylov固有値：クラスター部分空間と非正規感度：参照・検証"
                },
                "note": {
                  "en": "Compare analytic triangular eigenvalues, SciPy dense eigenvalues and left/right eigenvector condition numbers. A separately constructed2×2 pseudoeigenpair has residual about2.5×10⁻⁸ but eigenvalue error.005 at K=1000. It is a sensitivity control, not a failure produced by the iterative solver.",
                  "ja": "解析的対角固有値とSciPy密固有値、左右固有ベクトルによる条件数を照合します。別に構成した2×2擬固有対ではK=1000で残差約2.5×10⁻⁸に対し固有値誤差.005を示します。これは反復法が出力した失敗例ではなく、残差だけでは保証できないことを示す感度対照です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigen-conditioning/?lang=en#krylov-eigen-conditioning-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/krylov-eigen-conditioning/?lang=ja#krylov-eigen-conditioning-ja-validation"
                }
              },
              {
                "id": "validation-quadrature-conditioning",
                "name": {
                  "en": "Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots — references and checks",
                  "ja": "求積：狭いピーク・相殺・端点・誤差推定の盲点：参照・検証"
                },
                "note": {
                  "en": "Compare roots_legendre, analytic atan integrals,2/3,the bump integral256w/315 and independent QUADPACK. Preserve QUADPACK status, estimated error, evaluation count and warning message. Cancellation uses a roundoff-aware absolute budget. When all initial five bump samples vanish, expose estimated error0 versus actual error about.00813.",
                  "ja": "roots_legendre、解析atan積分、2/3、bumpの256w/315、独立QUADPACKを比較します。QUADPACKの状態・推定誤差・評価回数・警告文も保存します。相殺はε_machine×積分絶対量に対応する絶対予算を使います。初期5点が全て零のbumpでは推定誤差0と実誤差約.00813を明示します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadrature-conditioning/?lang=en#quadrature-conditioning-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadrature-conditioning/?lang=ja#quadrature-conditioning-ja-validation"
                }
              }
            ]
          },
          "id": "validation-foundations-conditioning",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-foundations-conditioning/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-foundations-conditioning/"
        },
        "title": {
          "en": "Numerical foundations: conditioning, residuals, convergence and independent references",
          "ja": "基盤手法：条件数・残差・収束と独立参照"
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
        "pointer": "/chapters/validation-foundations-conditioning",
        "record_sha256": "b17014a7c8d8a01b1dc214d15d2ed840af0fb5372e4e9a62e9cbae08710943e6",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-foundations-conditioning/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-foundations-conditioning/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Numerical foundations: conditioning, residuals, convergence and independent references\". Linked methods: Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Reuse the earlier MIT-licensed Atlas educational smoothed-aggregation AMG in a separate source release. Matrix-only hierarchy setup uses strength .08, Jacobi smoothing, fixed relative tolerance 10⁻¹⁰ and at most 180 V-cycles. Sine-transform spectral inversion is reference-side only. Linked references: AMG: conditioning, anisotropy, residual and forward error — references and checks; QR/SVD: prescribed spectra, perturbation gain and numerical rank — references and checks; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity — references and checks; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots — references and checks. Scope of linked resources: Store true residual, forward error, DST agreement, operator complexity and complete histories. Perturb a maximal-eigenmode RHS in the minimal-eigenmode direction and check the predicted relative amplification κ₂ with direct solves. Isotropic runs must converge; the predeclared anisotropy stress policy permits honestly reported budget exhaustion. A one-cycle control detects nonconvergence. Linked code: AMG: conditioning, anisotropy, residual and forward error; QR/SVD: prescribed spectra, perturbation gain and numerical rank; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots. Scope of linked resources: Separate condition number from anisotropy on SPD systems of 49, 225 and 961 unknowns. Compare analytic spectra, independent sparse direct solutions and DST diagonalization, and measure how residual translates to forward error. Scope of linked resources: The saved validation figure for this execution itself.",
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
      "title": "Numerical foundations: conditioning, residuals, convergence and independent references",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-foundations-conditioning"
    },
    "coverage": "Resource metadata for chapter validation-foundations-conditioning. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_foundations_conditioning.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-foundations-conditioning-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Numerical foundations: conditioning, residuals, convergence and independent references\". Linked methods: Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Reuse the earlier MIT-licensed Atlas educational smoothed-aggregation AMG in a separate source release. Matrix-only hierarchy setup uses strength .08, Jacobi smoothing, fixed relative tolerance 10⁻¹⁰ and at most 180 V-cycles. Sine-transform spectral inversion is reference-side only. Linked references: AMG: conditioning, anisotropy, residual and forward error — references and checks; QR/SVD: prescribed spectra, perturbation gain and numerical rank — references and checks; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity — references and checks; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots — references and checks. Scope of linked resources: Store true residual, forward error, DST agreement, operator complexity and complete histories. Perturb a maximal-eigenmode RHS in the minimal-eigenmode direction and check the predicted relative amplification κ₂ with direct solves. Isotropic runs must converge; the predeclared anisotropy stress policy permits honestly reported budget exhaustion. A one-cycle control detects nonconvergence. Linked code: AMG: conditioning, anisotropy, residual and forward error; QR/SVD: prescribed spectra, perturbation gain and numerical rank; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots. Scope of linked resources: Separate condition number from anisotropy on SPD systems of 49, 225 and 961 unknowns. Compare analytic spectra, independent sparse direct solutions and DST diagonalization, and measure how residual translates to forward error. Scope of linked resources: The saved validation figure for this execution itself.",
        "keywords": [
          "chapter",
          "validation-foundations-conditioning",
          "基盤手法：条件数・残差・収束と独立参照",
          "Numerical foundations: conditioning, residuals, convergence and independent references",
          "nma-chapter-validation-foundations-conditioning"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Numerical foundations: conditioning, residuals, convergence and independent references",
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
  "id": "nma-chapter-validation-foundations-conditioning",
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
    "validation-foundations-conditioning",
    "基盤手法：条件数・残差・収束と独立参照",
    "Numerical foundations: conditioning, residuals, convergence and independent references",
    "nma-chapter-validation-foundations-conditioning"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Numerical foundations: conditioning, residuals, convergence and independent references",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-foundations-conditioning",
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

# Numerical foundations: conditioning, residuals, convergence and independent references

NaN metadata entry for the chapter "Numerical foundations: conditioning, residuals, convergence and independent references". Linked methods: Algebraic multigrid / AMG; QR, SVD and least squares; Krylov eigenvalue solvers; Gaussian and adaptive quadrature. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Reuse the earlier MIT-licensed Atlas educational smoothed-aggregation AMG in a separate source release. Matrix-only hierarchy setup uses strength .08, Jacobi smoothing, fixed relative tolerance 10⁻¹⁰ and at most 180 V-cycles. Sine-transform spectral inversion is reference-side only. Linked references: AMG: conditioning, anisotropy, residual and forward error — references and checks; QR/SVD: prescribed spectra, perturbation gain and numerical rank — references and checks; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity — references and checks; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots — references and checks. Scope of linked resources: Store true residual, forward error, DST agreement, operator complexity and complete histories. Perturb a maximal-eigenmode RHS in the minimal-eigenmode direction and check the predicted relative amplification κ₂ with direct solves. Isotropic runs must converge; the predeclared anisotropy stress policy permits honestly reported budget exhaustion. A one-cycle control detects nonconvergence. Linked code: AMG: conditioning, anisotropy, residual and forward error; QR/SVD: prescribed spectra, perturbation gain and numerical rank; Krylov eigenvalues: cluster subspaces and nonnormal sensitivity; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots. Scope of linked resources: Separate condition number from anisotropy on SPD systems of 49, 225 and 961 unknowns. Compare analytic spectra, independent sparse direct solutions and DST diagonalization, and measure how residual translates to forward error. Scope of linked resources: The saved validation figure for this execution itself.

## Identity and scope

- Card ID: nma-chapter-validation-foundations-conditioning
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-foundations-conditioning
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

基盤手法：条件数・残差・収束と独立参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
