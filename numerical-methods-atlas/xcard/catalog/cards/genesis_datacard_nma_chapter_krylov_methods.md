---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b\". Linked methods: Conjugate gradients; Restarted GMRES; BiCGSTAB; Algebraic multigrid / AMG. Linked code: 2D Poisson: CG, multigrid and P1 FEM; Pure Neumann compatibility and mean gauge; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Conjugate gradients — code and checks; Symmetric saddle systems and Schur preconditioning; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Restarted GMRES — code and checks; BiCGSTAB — code and checks. Scope of linked resources: Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "krylov-methods",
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
      "en": "CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b",
      "ja": "CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter krylov-methods. See the original record for evidence and limitations."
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
        "id": "krylov-methods",
        "resource_navigation": {
          "groups": {
            "code": [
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
                "id": "poisson-neumann",
                "method_ids": [
                  "centered-difference",
                  "cg"
                ],
                "name": {
                  "en": "Pure Neumann compatibility and mean gauge",
                  "ja": "純Neumannの互換条件と平均値ゲージ"
                },
                "note": {
                  "en": "Solve singular2D Poisson with compatibility/gauge and reject incompatible source.",
                  "ja": "特異な2D Poissonを互換条件と指定平均込みで解き、不適合な外力を拒否します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/poisson-neumann/?lang=ja"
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
                "id": "method-cg",
                "method_ids": [
                  "cg"
                ],
                "name": {
                  "en": "Conjugate gradients — code and checks",
                  "ja": "共役勾配法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja#method-execution-ja"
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
                "availability": "source",
                "id": "method-gmres",
                "method_ids": [
                  "gmres"
                ],
                "name": {
                  "en": "Restarted GMRES — code and checks",
                  "ja": "再始動GMRES：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-bicgstab",
                "method_ids": [
                  "bicgstab"
                ],
                "name": {
                  "en": "BiCGSTAB — code and checks",
                  "ja": "BiCGSTAB：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bicgstab/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bicgstab/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "cg",
                "name": {
                  "en": "Conjugate gradients",
                  "ja": "共役勾配法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/cg/?lang=ja"
                }
              },
              {
                "id": "gmres",
                "name": {
                  "en": "Restarted GMRES",
                  "ja": "再始動GMRES"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gmres/?lang=ja"
                }
              },
              {
                "id": "bicgstab",
                "name": {
                  "en": "BiCGSTAB",
                  "ja": "BiCGSTAB"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bicgstab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bicgstab/?lang=ja"
                }
              },
              {
                "id": "amg",
                "name": {
                  "en": "Algebraic multigrid / AMG",
                  "ja": "代数的マルチグリッド（AMG）"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/amg/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "krylov-methods",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/krylov-methods/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/krylov-methods/"
        },
        "title": {
          "en": "CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b",
          "ja": "CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する"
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
        "pointer": "/chapters/krylov-methods",
        "record_sha256": "a51cd81286d26e36d3fe95437dc8337f52c4e58553dc6b7071be044a2d089ab5",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/krylov-methods/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/krylov-methods/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b\". Linked methods: Conjugate gradients; Restarted GMRES; BiCGSTAB; Algebraic multigrid / AMG. Linked code: 2D Poisson: CG, multigrid and P1 FEM; Pure Neumann compatibility and mean gauge; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Conjugate gradients — code and checks; Symmetric saddle systems and Schur preconditioning; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Restarted GMRES — code and checks; BiCGSTAB — code and checks. Scope of linked resources: Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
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
      "title": "CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-krylov-methods"
    },
    "coverage": "Resource metadata for chapter krylov-methods. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_krylov_methods.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-krylov-methods-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b\". Linked methods: Conjugate gradients; Restarted GMRES; BiCGSTAB; Algebraic multigrid / AMG. Linked code: 2D Poisson: CG, multigrid and P1 FEM; Pure Neumann compatibility and mean gauge; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Conjugate gradients — code and checks; Symmetric saddle systems and Schur preconditioning; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Restarted GMRES — code and checks; BiCGSTAB — code and checks. Scope of linked resources: Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
        "keywords": [
          "chapter",
          "krylov-methods",
          "CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する",
          "CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b",
          "nma-chapter-krylov-methods"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b",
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
  "id": "nma-chapter-krylov-methods",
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
    "krylov-methods",
    "CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する",
    "CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b",
    "nma-chapter-krylov-methods"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-krylov-methods",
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

# CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b

NaN metadata entry for the chapter "CG, GMRES and BiCGSTAB: follow the recurrences for the same Ax=b". Linked methods: Conjugate gradients; Restarted GMRES; BiCGSTAB; Algebraic multigrid / AMG. Linked code: 2D Poisson: CG, multigrid and P1 FEM; Pure Neumann compatibility and mean gauge; Checkerboard diffusion: shared flux, MG and AMG; Rotated diffusion: full-tensor Q1, MG and AMG; Conjugate gradients — code and checks; Symmetric saddle systems and Schur preconditioning; Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Restarted GMRES — code and checks; BiCGSTAB — code and checks. Scope of linked resources: Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.

## Identity and scope

- Card ID: nma-chapter-krylov-methods
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/krylov-methods
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

CG・GMRES・BiCGSTAB：同じAx=bから反復式を比較する



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
