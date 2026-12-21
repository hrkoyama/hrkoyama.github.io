---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b\". Linked methods: Thomas tridiagonal elimination; Jacobi iteration; Gauss–Seidel iteration; Successive over-relaxation / SOR; Red-black Gauss–Seidel; Geometric multigrid V-cycle. Linked code: 1D Poisson: Dirichlet sine solution and second-order refinement; Poisson PINN: independent grid error; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Discrete diffusion adjoint and checkpoint replay; Thomas tridiagonal elimination — code and checks; Jacobi iteration — code and checks; Gauss–Seidel iteration — code and checks; Successive over-relaxation / SOR — code and checks; Red-black Gauss–Seidel — code and checks; 2D Poisson: CG, multigrid and P1 FEM; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Geometric multigrid V-cycle — code and checks. Scope of linked resources: Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "stationary-linear",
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
      "en": "Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b",
      "ja": "同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter stationary-linear. See the original record for evidence and limitations."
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
        "id": "stationary-linear",
        "resource_navigation": {
          "groups": {
            "code": [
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
                "availability": "source",
                "id": "method-thomas",
                "method_ids": [
                  "thomas"
                ],
                "name": {
                  "en": "Thomas tridiagonal elimination — code and checks",
                  "ja": "Thomas法／三重対角消去：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-jacobi-iteration",
                "method_ids": [
                  "jacobi-iteration"
                ],
                "name": {
                  "en": "Jacobi iteration — code and checks",
                  "ja": "Jacobi反復：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-gauss-seidel",
                "method_ids": [
                  "gauss-seidel"
                ],
                "name": {
                  "en": "Gauss–Seidel iteration — code and checks",
                  "ja": "Gauss–Seidel反復：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-seidel/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-seidel/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-sor",
                "method_ids": [
                  "sor"
                ],
                "name": {
                  "en": "Successive over-relaxation / SOR — code and checks",
                  "ja": "逐次過緩和法／SOR：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-rbgs",
                "method_ids": [
                  "rbgs"
                ],
                "name": {
                  "en": "Red-black Gauss–Seidel — code and checks",
                  "ja": "赤黒Gauss–Seidel法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "poisson-2d-sine",
                "method_ids": [
                  "cg",
                  "multigrid",
                  "p1-fem"
                ],
                "name": {
                  "en": "2D Poisson: CG, multigrid and P1 FEM",
                  "ja": "2次元Poisson：CG・多重格子とP1 FEM"
                },
                "note": {
                  "en": "Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
                  "ja": "単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=ja"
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
                "id": "method-multigrid",
                "method_ids": [
                  "multigrid"
                ],
                "name": {
                  "en": "Geometric multigrid V-cycle — code and checks",
                  "ja": "幾何マルチグリッドVサイクル：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "thomas",
                "name": {
                  "en": "Thomas tridiagonal elimination",
                  "ja": "Thomas法／三重対角消去"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/thomas/?lang=ja"
                }
              },
              {
                "id": "jacobi-iteration",
                "name": {
                  "en": "Jacobi iteration",
                  "ja": "Jacobi反復"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jacobi-iteration/?lang=ja"
                }
              },
              {
                "id": "gauss-seidel",
                "name": {
                  "en": "Gauss–Seidel iteration",
                  "ja": "Gauss–Seidel反復"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-seidel/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gauss-seidel/?lang=ja"
                }
              },
              {
                "id": "sor",
                "name": {
                  "en": "Successive over-relaxation / SOR",
                  "ja": "逐次過緩和法／SOR"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sor/?lang=ja"
                }
              },
              {
                "id": "rbgs",
                "name": {
                  "en": "Red-black Gauss–Seidel",
                  "ja": "赤黒Gauss–Seidel法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rbgs/?lang=ja"
                }
              },
              {
                "id": "multigrid",
                "name": {
                  "en": "Geometric multigrid V-cycle",
                  "ja": "幾何マルチグリッドVサイクル"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "stationary-linear",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stationary-linear/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/"
        },
        "title": {
          "en": "Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b",
          "ja": "同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる"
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
        "pointer": "/chapters/stationary-linear",
        "record_sha256": "e99881c0f8f0956328dddb9d367175b92627e6812505514848156a71793a590b",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stationary-linear/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stationary-linear/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b\". Linked methods: Thomas tridiagonal elimination; Jacobi iteration; Gauss–Seidel iteration; Successive over-relaxation / SOR; Red-black Gauss–Seidel; Geometric multigrid V-cycle. Linked code: 1D Poisson: Dirichlet sine solution and second-order refinement; Poisson PINN: independent grid error; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Discrete diffusion adjoint and checkpoint replay; Thomas tridiagonal elimination — code and checks; Jacobi iteration — code and checks; Gauss–Seidel iteration — code and checks; Successive over-relaxation / SOR — code and checks; Red-black Gauss–Seidel — code and checks; 2D Poisson: CG, multigrid and P1 FEM; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Geometric multigrid V-cycle — code and checks. Scope of linked resources: Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.",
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
      "title": "Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-stationary-linear"
    },
    "coverage": "Resource metadata for chapter stationary-linear. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_stationary_linear.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-stationary-linear-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b\". Linked methods: Thomas tridiagonal elimination; Jacobi iteration; Gauss–Seidel iteration; Successive over-relaxation / SOR; Red-black Gauss–Seidel; Geometric multigrid V-cycle. Linked code: 1D Poisson: Dirichlet sine solution and second-order refinement; Poisson PINN: independent grid error; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Discrete diffusion adjoint and checkpoint replay; Thomas tridiagonal elimination — code and checks; Jacobi iteration — code and checks; Gauss–Seidel iteration — code and checks; Successive over-relaxation / SOR — code and checks; Red-black Gauss–Seidel — code and checks; 2D Poisson: CG, multigrid and P1 FEM; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Geometric multigrid V-cycle — code and checks. Scope of linked resources: Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.",
        "keywords": [
          "chapter",
          "stationary-linear",
          "同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる",
          "Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b",
          "nma-chapter-stationary-linear"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b",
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
  "id": "nma-chapter-stationary-linear",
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
    "stationary-linear",
    "同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる",
    "Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b",
    "nma-chapter-stationary-linear"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-stationary-linear",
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

# Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b

NaN metadata entry for the chapter "Thomas, Jacobi, Gauss–Seidel, SOR and multigrid on one Ax=b". Linked methods: Thomas tridiagonal elimination; Jacobi iteration; Gauss–Seidel iteration; Successive over-relaxation / SOR; Red-black Gauss–Seidel; Geometric multigrid V-cycle. Linked code: 1D Poisson: Dirichlet sine solution and second-order refinement; Poisson PINN: independent grid error; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Discrete diffusion adjoint and checkpoint replay; Thomas tridiagonal elimination — code and checks; Jacobi iteration — code and checks; Gauss–Seidel iteration — code and checks; Successive over-relaxation / SOR — code and checks; Red-black Gauss–Seidel — code and checks; 2D Poisson: CG, multigrid and P1 FEM; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Geometric multigrid V-cycle — code and checks. Scope of linked resources: Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.

## Identity and scope

- Card ID: nma-chapter-stationary-linear
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/stationary-linear
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

同じAx=bからThomas・Jacobi・Gauss–Seidel・SOR・マルチグリッドを比べる



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
