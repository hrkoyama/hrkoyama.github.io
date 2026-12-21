---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"MG/AMG for coefficient jumps and rotated anisotropy\". Linked methods: Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Q1 FEM for scalar diffusion and mapped vector BVPs; Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Q1 FEM for scalar diffusion and mapped vector BVPs. Scope of linked resources: Orthogonal FV with shared harmonic transmissibility. Symmetric Galerkin geometric and coordinate-free SA cycles precondition PCG on identical matrices. Linked equations: Discontinuous and full-tensor diffusion BVP; Discontinuous and full-tensor diffusion BVP; Discontinuous and full-tensor diffusion BVP; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Separate scalar harmonic-flux FV from full-tensor Q1 with nonzero cross terms. MG and AMG solve the same matrix. Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Linked references: Checkerboard diffusion: shared flux, MG and AMG — references and comparison conditions; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG — references and comparison conditions; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG — references and checks; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG — references and checks; Rotated diffusion: full-tensor Q1, MG and AMG. Scope of linked resources: Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Scope of linked resources: Compare discontinuous-coefficient FV with independent P1 reference fields, separating linear-system residual/forward errors from continuum error. Linked figures: Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-coefficient-diffusion",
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
      "en": "MG/AMG for coefficient jumps and rotated anisotropy",
      "ja": "係数ジャンプ・回転異方性のMG／AMG"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-coefficient-diffusion. See the original record for evidence and limitations."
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
        "id": "validation-coefficient-diffusion",
        "resource_navigation": {
          "groups": {
            "code": [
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
              }
            ],
            "equations": [
              {
                "context_problem_id": "checkerboard-diffusion",
                "id": "tensor-diffusion",
                "name": {
                  "en": "Discontinuous and full-tensor diffusion BVP",
                  "ja": "不連続係数・完全テンソル拡散の境界値問題"
                },
                "note": {
                  "en": "Separate scalar harmonic-flux FV from full-tensor Q1 with nonzero cross terms. MG and AMG solve the same matrix. Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192.",
                  "ja": "スカラー調和流束FVと、非零の交差項を持つ完全テンソルQ1を分けます。MGとAMGは同じ行列を解きます。 単位正方形、零Dirichlet、f=1、対角2象限100/残り1、N16/32/64。参照P1は128/192。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#tensor-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#tensor-diffusion-ja"
                }
              },
              {
                "context_problem_id": "rotated-anisotropic-diffusion",
                "id": "tensor-diffusion",
                "name": {
                  "en": "Discontinuous and full-tensor diffusion BVP",
                  "ja": "不連続係数・完全テンソル拡散の境界値問題"
                },
                "note": {
                  "en": "Separate scalar harmonic-flux FV from full-tensor Q1 with nonzero cross terms. MG and AMG solve the same matrix. Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64.",
                  "ja": "スカラー調和流束FVと、非零の交差項を持つ完全テンソルQ1を分けます。MGとAMGは同じ行列を解きます。 単位正方形、零Dirichlet、K=R(pi/6)diag(1,.01)Rᵀ、厳密解sin(pi x)sin(pi y)、N16/32/64。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#tensor-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#tensor-diffusion-ja"
                }
              },
              {
                "id": "tensor-diffusion",
                "name": {
                  "en": "Discontinuous and full-tensor diffusion BVP",
                  "ja": "不連続係数・完全テンソル拡散の境界値問題"
                },
                "note": {
                  "en": "Separate scalar harmonic-flux FV from full-tensor Q1 with nonzero cross terms. MG and AMG solve the same matrix.",
                  "ja": "スカラー調和流束FVと、非零の交差項を持つ完全テンソルQ1を分けます。MGとAMGは同じ行列を解きます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#tensor-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#tensor-diffusion-ja"
                }
              },
              {
                "id": "formulation-checkerboard-diffusion",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Orthogonal FV with shared harmonic transmissibility. Symmetric Galerkin geometric and coordinate-free SA cycles precondition PCG on identical matrices.",
                  "ja": "直交FVの共有面調和平均。幾何MGと座標を受け取らないSA-AMGの対称Galerkin V-cycleを、同じ行列のPCGへ適用。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=en#checkerboard-diffusion-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=ja#checkerboard-diffusion-ja-algorithm"
                }
              },
              {
                "id": "formulation-rotated-anisotropic-diffusion",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Full2x2 tensor Q1 and Gauss quadrature. Fixed SPD MG/SA cycles use symmetric2/2Jacobi, Galerkin operators and coarse Cholesky.",
                  "ja": "完全2×2テンソルQ1とGauss積分。MG/SA-AMGは対称2/2Jacobi、Galerkin粗行列、粗CholeskyでSPDの固定適用。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=en#rotated-anisotropic-diffusion-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=ja#rotated-anisotropic-diffusion-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "checkerboard-diffusion",
                "image": {
                  "caption": {
                    "en": "Saved2D solution, error, true residual and refinement/reference sensitivity.",
                    "ja": "保存した2D解・誤差・真の残差・格子感度の検証図。"
                  },
                  "height": 720,
                  "sha256": "874bbea94425c356ca0881fd0db4da26bccd8be3f0add3bbb0267e78c244eb1b",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion-preview.png",
                  "width": 990
                },
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/checkerboard-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/checkerboard-diffusion/?lang=ja"
                }
              },
              {
                "id": "rotated-anisotropic-diffusion",
                "image": {
                  "caption": {
                    "en": "Saved2D solution, error, true residual and refinement/reference sensitivity.",
                    "ja": "保存した2D解・誤差・真の残差・格子感度の検証図。"
                  },
                  "height": 720,
                  "sha256": "07d3edeeefee73b8d77b6322833feb33972ae5138093da04c3f414d974e55ee4",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion-preview.png",
                  "width": 990
                },
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rotated-anisotropic-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rotated-anisotropic-diffusion/?lang=ja"
                }
              },
              {
                "id": "checkerboard-diffusion",
                "image": {
                  "caption": {
                    "en": "Checkerboard diffusion: shared flux, MG and AMG: saved validation figure for this execution.",
                    "ja": "係数ジャンプ拡散：共有流束とMG・AMG：この実行例の保存済み検証図。"
                  },
                  "height": 1200,
                  "kind": "case-validation",
                  "sha256": "d64eec93ced27bb3f052e58368a528812aa073d093008d7424cedb8491e34bb0",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion.png",
                  "width": 1650
                },
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "checkerboard-diffusion",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion.png"
                }
              },
              {
                "id": "rotated-anisotropic-diffusion",
                "image": {
                  "caption": {
                    "en": "Rotated diffusion: full-tensor Q1, MG and AMG: saved validation figure for this execution.",
                    "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG：この実行例の保存済み検証図。"
                  },
                  "height": 1200,
                  "kind": "case-validation",
                  "sha256": "4ed33ed27a1e4f31f1c7dd980ca117f62b8327acb8c227e848b5f8b08755724a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion.png",
                  "width": 1650
                },
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "rotated-anisotropic-diffusion",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "checkerboard-diffusion",
                "id": "multigrid",
                "name": {
                  "en": "Geometric multigrid V-cycle",
                  "ja": "幾何マルチグリッドVサイクル"
                },
                "note": {
                  "en": "Orthogonal FV with shared harmonic transmissibility. Symmetric Galerkin geometric and coordinate-free SA cycles precondition PCG on identical matrices.",
                  "ja": "直交FVの共有面調和平均。幾何MGと座標を受け取らないSA-AMGの対称Galerkin V-cycleを、同じ行列のPCGへ適用。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja"
                }
              },
              {
                "context_problem_id": "checkerboard-diffusion",
                "id": "amg",
                "name": {
                  "en": "Algebraic multigrid / AMG",
                  "ja": "代数的マルチグリッド（AMG）"
                },
                "note": {
                  "en": "Orthogonal FV with shared harmonic transmissibility. Symmetric Galerkin geometric and coordinate-free SA cycles precondition PCG on identical matrices.",
                  "ja": "直交FVの共有面調和平均。幾何MGと座標を受け取らないSA-AMGの対称Galerkin V-cycleを、同じ行列のPCGへ適用。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=ja"
                }
              },
              {
                "context_problem_id": "checkerboard-diffusion",
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "note": {
                  "en": "Orthogonal FV with shared harmonic transmissibility. Symmetric Galerkin geometric and coordinate-free SA cycles precondition PCG on identical matrices.",
                  "ja": "直交FVの共有面調和平均。幾何MGと座標を受け取らないSA-AMGの対称Galerkin V-cycleを、同じ行列のPCGへ適用。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
                }
              },
              {
                "context_problem_id": "rotated-anisotropic-diffusion",
                "id": "q1-fem",
                "name": {
                  "en": "Q1 FEM for scalar diffusion and mapped vector BVPs",
                  "ja": "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）"
                },
                "note": {
                  "en": "Full2x2 tensor Q1 and Gauss quadrature. Fixed SPD MG/SA cycles use symmetric2/2Jacobi, Galerkin operators and coarse Cholesky.",
                  "ja": "完全2×2テンソルQ1とGauss積分。MG/SA-AMGは対称2/2Jacobi、Galerkin粗行列、粗CholeskyでSPDの固定適用。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=ja"
                }
              },
              {
                "context_problem_id": "rotated-anisotropic-diffusion",
                "id": "multigrid",
                "name": {
                  "en": "Geometric multigrid V-cycle",
                  "ja": "幾何マルチグリッドVサイクル"
                },
                "note": {
                  "en": "Full2x2 tensor Q1 and Gauss quadrature. Fixed SPD MG/SA cycles use symmetric2/2Jacobi, Galerkin operators and coarse Cholesky.",
                  "ja": "完全2×2テンソルQ1とGauss積分。MG/SA-AMGは対称2/2Jacobi、Galerkin粗行列、粗CholeskyでSPDの固定適用。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja"
                }
              },
              {
                "context_problem_id": "rotated-anisotropic-diffusion",
                "id": "amg",
                "name": {
                  "en": "Algebraic multigrid / AMG",
                  "ja": "代数的マルチグリッド（AMG）"
                },
                "note": {
                  "en": "Full2x2 tensor Q1 and Gauss quadrature. Fixed SPD MG/SA cycles use symmetric2/2Jacobi, Galerkin operators and coarse Cholesky.",
                  "ja": "完全2×2テンソルQ1とGauss積分。MG/SA-AMGは対称2/2Jacobi、Galerkin粗行列、粗CholeskyでSPDの固定適用。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=ja"
                }
              },
              {
                "context_problem_id": "rotated-anisotropic-diffusion",
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "note": {
                  "en": "Full2x2 tensor Q1 and Gauss quadrature. Fixed SPD MG/SA cycles use symmetric2/2Jacobi, Galerkin operators and coarse Cholesky.",
                  "ja": "完全2×2テンソルQ1とGauss積分。MG/SA-AMGは対称2/2Jacobi、Galerkin粗行列、粗CholeskyでSPDの固定適用。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
                }
              },
              {
                "id": "multigrid",
                "name": {
                  "en": "Geometric multigrid V-cycle",
                  "ja": "幾何マルチグリッドVサイクル"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja"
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
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
                }
              },
              {
                "id": "q1-fem",
                "name": {
                  "en": "Q1 FEM for scalar diffusion and mapped vector BVPs",
                  "ja": "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-checkerboard-diffusion",
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG — references and comparison conditions",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG：参照・比較条件"
                },
                "note": {
                  "en": "Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity.",
                  "ja": "非零2材料流束パッチ、残差に整合する収支、直接解の前進/energy誤差、独立三角形P1参照の格子感度。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/checkerboard-diffusion/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/checkerboard-diffusion/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "checkerboard-diffusion",
                "id": "checkerboard-diffusion",
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
                },
                "note": {
                  "en": "Finite-grid numerical reference Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted.",
                  "ja": "有限格子の数値参照 単位正方形、零Dirichlet、f=1、対角2象限100/残り1、N16/32/64。参照P1は128/192。 非零2材料流束パッチ、残差に整合する収支、直接解の前進/energy誤差、独立三角形P1参照の格子感度。 係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。 係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-checkerboard-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-checkerboard-diffusion-ja"
                }
              },
              {
                "id": "problem-rotated-anisotropic-diffusion",
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG — references and comparison conditions",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG：参照・比較条件"
                },
                "note": {
                  "en": "u=xy,f=-2Kxy patch, analytic-flux source, integrated L2/energy error,4/6point quadrature sensitivity and direct-solve comparison.",
                  "ja": "u=xy,f=−2Kxyパッチ、解析流束由来のsource、積分L2/energy誤差と4/6点求積感度、直接解との比較。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rotated-anisotropic-diffusion/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/rotated-anisotropic-diffusion/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "rotated-anisotropic-diffusion",
                "id": "rotated-anisotropic-diffusion",
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
                },
                "note": {
                  "en": "Manufactured solution Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
                  "ja": "製造解 単位正方形、零Dirichlet、K=R(pi/6)diag(1,.01)Rᵀ、厳密解sin(pi x)sin(pi y)、N16/32/64。 u=xy,f=−2Kxyパッチ、解析流束由来のsource、積分L2/energy誤差と4/6点求積感度、直接解との比較。 指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。 指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-rotated-anisotropic-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-rotated-anisotropic-diffusion-ja"
                }
              },
              {
                "id": "checkerboard-diffusion",
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
                },
                "note": {
                  "en": "Finite-grid numerical reference Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192.",
                  "ja": "有限格子の数値参照 単位正方形、零Dirichlet、f=1、対角2象限100/残り1、N16/32/64。参照P1は128/192。 非零2材料流束パッチ、残差に整合する収支、直接解の前進/energy誤差、独立三角形P1参照の格子感度。 係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-checkerboard-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-checkerboard-diffusion-ja"
                }
              },
              {
                "id": "rotated-anisotropic-diffusion",
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
                },
                "note": {
                  "en": "Manufactured solution Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64.",
                  "ja": "製造解 単位正方形、零Dirichlet、K=R(pi/6)diag(1,.01)Rᵀ、厳密解sin(pi x)sin(pi y)、N16/32/64。 u=xy,f=−2Kxyパッチ、解析流束由来のsource、積分L2/energy誤差と4/6点求積感度、直接解との比較。 指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-rotated-anisotropic-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-rotated-anisotropic-diffusion-ja"
                }
              },
              {
                "id": "validation-checkerboard-diffusion",
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG — references and checks",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG：参照・検証"
                },
                "note": {
                  "en": "Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity.",
                  "ja": "非零2材料流束パッチ、残差に整合する収支、直接解の前進/energy誤差、独立三角形P1参照の格子感度。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=en#checkerboard-diffusion-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/checkerboard-diffusion/?lang=ja#checkerboard-diffusion-ja-validation"
                }
              },
              {
                "context_execution_id": "checkerboard-diffusion",
                "id": "checkerboard-diffusion",
                "name": {
                  "en": "Checkerboard diffusion: shared flux, MG and AMG",
                  "ja": "係数ジャンプ拡散：共有流束とMG・AMG"
                },
                "note": {
                  "en": "Finite-grid numerical reference Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Fixed contrast100 example. P1 differences are not rigorous error bounds; no singular exponent or universal MG/AMG winner is asserted.",
                  "ja": "有限格子の数値参照 単位正方形、零Dirichlet、f=1、対角2象限100/残り1、N16/32/64。参照P1は128/192。 非零2材料流束パッチ、残差に整合する収支、直接解の前進/energy誤差、独立三角形P1参照の格子感度。 係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。 係数比100の固定例。P1格子差は厳密誤差上界ではなく、特異交点の次数や普遍的なMG/AMG優劣は主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-checkerboard-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-checkerboard-diffusion-ja"
                }
              },
              {
                "id": "validation-rotated-anisotropic-diffusion",
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG — references and checks",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG：参照・検証"
                },
                "note": {
                  "en": "u=xy,f=-2Kxy patch, analytic-flux source, integrated L2/energy error,4/6point quadrature sensitivity and direct-solve comparison.",
                  "ja": "u=xy,f=−2Kxyパッチ、解析流束由来のsource、積分L2/energy誤差と4/6点求積感度、直接解との比較。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=en#rotated-anisotropic-diffusion-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/rotated-anisotropic-diffusion/?lang=ja#rotated-anisotropic-diffusion-ja-validation"
                }
              },
              {
                "context_execution_id": "rotated-anisotropic-diffusion",
                "id": "rotated-anisotropic-diffusion",
                "name": {
                  "en": "Rotated diffusion: full-tensor Q1, MG and AMG",
                  "ja": "回転異方性拡散：完全テンソルQ1とMG・AMG"
                },
                "note": {
                  "en": "Manufactured solution Unit square, zero Dirichlet, K=R(pi/6)diag(1,.01)R^T, exact sin(pi x)sin(pi y), N16/32/64. One angle/anisotropy only. Scalar TPFA is not extended to rotated tensors; arbitrary-tensor robustness is not established.",
                  "ja": "製造解 単位正方形、零Dirichlet、K=R(pi/6)diag(1,.01)Rᵀ、厳密解sin(pi x)sin(pi y)、N16/32/64。 u=xy,f=−2Kxyパッチ、解析流束由来のsource、積分L2/energy誤差と4/6点求積感度、直接解との比較。 指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。 指定した角度・異方性の限定例。スカラーTPFAを回転テンソルへ転用せず、一般テンソルへの頑健性は保証しません。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-rotated-anisotropic-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-rotated-anisotropic-diffusion-ja"
                }
              }
            ]
          },
          "id": "validation-coefficient-diffusion",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare geometric MG,SA-AMG and direct solves of identical matrices, separately from analytic or independently discretized continuum references.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 同じ行列の幾何MG・SA-AMG・直接解と、連続問題の解析解・別離散参照を分けて比較します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-coefficient-diffusion/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-coefficient-diffusion/"
        },
        "title": {
          "en": "MG/AMG for coefficient jumps and rotated anisotropy",
          "ja": "係数ジャンプ・回転異方性のMG／AMG"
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
        "pointer": "/chapters/validation-coefficient-diffusion",
        "record_sha256": "3f24c140c3362a20bb8bdba387c21424972b83cfebe6745099bb70fd130fe458",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-coefficient-diffusion/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-coefficient-diffusion/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"MG/AMG for coefficient jumps and rotated anisotropy\". Linked methods: Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Q1 FEM for scalar diffusion and mapped vector BVPs; Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Q1 FEM for scalar diffusion and mapped vector BVPs. Scope of linked resources: Orthogonal FV with shared harmonic transmissibility. Symmetric Galerkin geometric and coordinate-free SA cycles precondition PCG on identical matrices. Linked equations: Discontinuous and full-tensor diffusion BVP; Discontinuous and full-tensor diffusion BVP; Discontinuous and full-tensor diffusion BVP; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Separate scalar harmonic-flux FV from full-tensor Q1 with nonzero cross terms. MG and AMG solve the same matrix. Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Linked references: Checkerboard diffusion: shared flux, MG and AMG — references and comparison conditions; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG — references and comparison conditions; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG — references and checks; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG — references and checks; Rotated diffusion: full-tensor Q1, MG and AMG. Scope of linked resources: Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Scope of linked resources: Compare discontinuous-coefficient FV with independent P1 reference fields, separating linear-system residual/forward errors from continuum error. Linked figures: Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "MG/AMG for coefficient jumps and rotated anisotropy",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-coefficient-diffusion"
    },
    "coverage": "Resource metadata for chapter validation-coefficient-diffusion. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_coefficient_diffusion.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-coefficient-diffusion-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"MG/AMG for coefficient jumps and rotated anisotropy\". Linked methods: Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Q1 FEM for scalar diffusion and mapped vector BVPs; Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Q1 FEM for scalar diffusion and mapped vector BVPs. Scope of linked resources: Orthogonal FV with shared harmonic transmissibility. Symmetric Galerkin geometric and coordinate-free SA cycles precondition PCG on identical matrices. Linked equations: Discontinuous and full-tensor diffusion BVP; Discontinuous and full-tensor diffusion BVP; Discontinuous and full-tensor diffusion BVP; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Separate scalar harmonic-flux FV from full-tensor Q1 with nonzero cross terms. MG and AMG solve the same matrix. Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Linked references: Checkerboard diffusion: shared flux, MG and AMG — references and comparison conditions; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG — references and comparison conditions; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG — references and checks; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG — references and checks; Rotated diffusion: full-tensor Q1, MG and AMG. Scope of linked resources: Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Scope of linked resources: Compare discontinuous-coefficient FV with independent P1 reference fields, separating linear-system residual/forward errors from continuum error. Linked figures: Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-coefficient-diffusion",
          "係数ジャンプ・回転異方性のMG／AMG",
          "MG/AMG for coefficient jumps and rotated anisotropy",
          "nma-chapter-validation-coefficient-diffusion"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "MG/AMG for coefficient jumps and rotated anisotropy",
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
  "id": "nma-chapter-validation-coefficient-diffusion",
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
    "validation-coefficient-diffusion",
    "係数ジャンプ・回転異方性のMG／AMG",
    "MG/AMG for coefficient jumps and rotated anisotropy",
    "nma-chapter-validation-coefficient-diffusion"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "MG/AMG for coefficient jumps and rotated anisotropy",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-coefficient-diffusion",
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

# MG/AMG for coefficient jumps and rotated anisotropy

NaN metadata entry for the chapter "MG/AMG for coefficient jumps and rotated anisotropy". Linked methods: Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Q1 FEM for scalar diffusion and mapped vector BVPs; Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Geometric multigrid V-cycle; Algebraic multigrid / AMG; Conjugate gradients; Q1 FEM for scalar diffusion and mapped vector BVPs. Scope of linked resources: Orthogonal FV with shared harmonic transmissibility. Symmetric Galerkin geometric and coordinate-free SA cycles precondition PCG on identical matrices. Linked equations: Discontinuous and full-tensor diffusion BVP; Discontinuous and full-tensor diffusion BVP; Discontinuous and full-tensor diffusion BVP; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Separate scalar harmonic-flux FV from full-tensor Q1 with nonzero cross terms. MG and AMG solve the same matrix. Unit square, zero Dirichlet, f=1, diagonal quadrants100/others1, N16/32/64; reference P1 meshes128/192. Linked references: Checkerboard diffusion: shared flux, MG and AMG — references and comparison conditions; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG — references and comparison conditions; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG — references and checks; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG — references and checks; Rotated diffusion: full-tensor Q1, MG and AMG. Scope of linked resources: Nonzero two-material flux patch, residual-aware budget, direct forward/energy errors and independent triangular-P1 grid sensitivity. Scope of linked resources: Compare discontinuous-coefficient FV with independent P1 reference fields, separating linear-system residual/forward errors from continuum error. Linked figures: Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-coefficient-diffusion
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-coefficient-diffusion
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

係数ジャンプ・回転異方性のMG／AMG



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
