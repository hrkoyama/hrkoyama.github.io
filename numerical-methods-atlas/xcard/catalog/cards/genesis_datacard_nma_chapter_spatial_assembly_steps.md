---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Spatial constructions: finite elements, residuals, characteristics and fractions\". Linked methods: Continuous P1 Galerkin FEM; Scalar residual distribution; Volume-of-fluid / VOF; Q1 FEM for scalar diffusion and mapped vector BVPs; Semi-Lagrangian transport: a limited prescribed sphere rotation. Linked code: 2D Poisson: CG, multigrid and P1 FEM; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement; L-corner P1 FEM: grading and separate mesh distortion; Continuous P1 Galerkin FEM — code and checks; Scalar residual distribution — code and checks; Annular variable-viscosity vector PDE MMS; Rotated diffusion: full-tensor Q1, MG and AMG; Q1 FEM for scalar diffusion and mapped vector BVPs — code and checks; Williamson-type spherical rotation: tilted axes and pole crossing; Semi-Lagrangian transport: a limited prescribed sphere rotation — code and checks. Scope of linked resources: Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "spatial-assembly-steps",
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
      "en": "Spatial constructions: finite elements, residuals, characteristics and fractions",
      "ja": "空間の構成：有限要素・残差分配・特性線・体積率"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter spatial-assembly-steps. See the original record for evidence and limitations."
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
        "id": "spatial-assembly-steps",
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
                "id": "sem-poisson-2d",
                "method_ids": [
                  "spectral-element",
                  "p1-fem"
                ],
                "name": {
                  "en": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement",
                  "ja": "スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較"
                },
                "note": {
                  "en": "Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.",
                  "ja": "単位正方形の正弦製造解をGLLスペクトル要素法と既存P1三角形FEMで解きます。自由未知数を揃えたh細分化と、固定要素数でのp=1〜6を分けて測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "lshape-fem",
                "method_ids": [
                  "p1-fem"
                ],
                "name": {
                  "en": "L-corner P1 FEM: grading and separate mesh distortion",
                  "ja": "L字領域P1特異解：graded格子と歪みの分離"
                },
                "note": {
                  "en": "Solve a harmonic reentrant-corner field with actual2D P1 FEM; compare matched-DOF uniform/grading and separate smooth-square mesh distortion.",
                  "ja": "再入隅の調和特異解を真の2D P1で解き、同じ未知数の一様/graded格子と、独立した滑らかな正方形の歪みを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lshape-fem/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-p1-fem",
                "method_ids": [
                  "p1-fem"
                ],
                "name": {
                  "en": "Continuous P1 Galerkin FEM — code and checks",
                  "ja": "連続P1 Galerkin有限要素法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-residual-distribution",
                "method_ids": [
                  "residual-distribution"
                ],
                "name": {
                  "en": "Scalar residual distribution — code and checks",
                  "ja": "スカラー残差分配法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/residual-distribution/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/residual-distribution/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "annular-viscous-mms",
                "method_ids": [
                  "q1-fem"
                ],
                "name": {
                  "en": "Annular variable-viscosity vector PDE MMS",
                  "ja": "環状領域の可変粘性・真2DベクトルMMS"
                },
                "note": {
                  "en": "Actually solve variable-viscosity stress divergence on an annulus; check velocity, strain, physical traction and work.",
                  "ja": "軸を除く円環で可変粘性の応力発散方程式を実際に解き、速度・歪み・境界tractionと仕事を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/annular-viscous-mms/?lang=ja"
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
                "id": "method-q1-fem",
                "method_ids": [
                  "q1-fem"
                ],
                "name": {
                  "en": "Q1 FEM for scalar diffusion and mapped vector BVPs — code and checks",
                  "ja": "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "williamson-sphere-transport",
                "method_ids": [
                  "semi-lagrangian"
                ],
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
                },
                "note": {
                  "en": "Limitedprescribedscalartransport, radius1/3 nondimensionalvariant; not nonlinearSWE or exact1992fullpaperreproduction. Nair1999 selectedformulascrosscheck; bilinear method isAtlasoriginal.",
                  "ja": "所与の固体回転速度で球面上のcosine bellを輸送し、傾いた軸・極通過・1周後の誤差を調べる限定例。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-semi-lagrangian",
                "method_ids": [
                  "semi-lagrangian"
                ],
                "name": {
                  "en": "Semi-Lagrangian transport: a limited prescribed sphere rotation — code and checks",
                  "ja": "セミラグランジュ法：所与球面回転の限定例：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "p1-fem",
                "name": {
                  "en": "Continuous P1 Galerkin FEM",
                  "ja": "連続P1 Galerkin有限要素法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/p1-fem/?lang=ja"
                }
              },
              {
                "id": "residual-distribution",
                "name": {
                  "en": "Scalar residual distribution",
                  "ja": "スカラー残差分配法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/residual-distribution/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/residual-distribution/?lang=ja"
                }
              },
              {
                "id": "vof",
                "name": {
                  "en": "Volume-of-fluid / VOF",
                  "ja": "VOF法／体積率による界面捕獲"
                },
                "status": "reading-only",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/vof/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/vof/?lang=ja"
                }
              },
              {
                "id": "q1-fem",
                "name": {
                  "en": "Q1 FEM for scalar diffusion and mapped vector BVPs",
                  "ja": "Q1有限要素法（スカラー拡散・曲線座標ベクトルBVP）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/q1-fem/?lang=ja"
                }
              },
              {
                "id": "semi-lagrangian",
                "name": {
                  "en": "Semi-Lagrangian transport: a limited prescribed sphere rotation",
                  "ja": "セミラグランジュ法：所与球面回転の限定例"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "spatial-assembly-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/spatial-assembly-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/"
        },
        "title": {
          "en": "Spatial constructions: finite elements, residuals, characteristics and fractions",
          "ja": "空間の構成：有限要素・残差分配・特性線・体積率"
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
        "pointer": "/chapters/spatial-assembly-steps",
        "record_sha256": "443dc138543de47386abee17065435471426c1cff2295fe313a7c5ed0bdcd5e8",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/spatial-assembly-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/spatial-assembly-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Spatial constructions: finite elements, residuals, characteristics and fractions\". Linked methods: Continuous P1 Galerkin FEM; Scalar residual distribution; Volume-of-fluid / VOF; Q1 FEM for scalar diffusion and mapped vector BVPs; Semi-Lagrangian transport: a limited prescribed sphere rotation. Linked code: 2D Poisson: CG, multigrid and P1 FEM; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement; L-corner P1 FEM: grading and separate mesh distortion; Continuous P1 Galerkin FEM — code and checks; Scalar residual distribution — code and checks; Annular variable-viscosity vector PDE MMS; Rotated diffusion: full-tensor Q1, MG and AMG; Q1 FEM for scalar diffusion and mapped vector BVPs — code and checks; Williamson-type spherical rotation: tilted axes and pole crossing; Semi-Lagrangian transport: a limited prescribed sphere rotation — code and checks. Scope of linked resources: Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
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
      "title": "Spatial constructions: finite elements, residuals, characteristics and fractions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-spatial-assembly-steps"
    },
    "coverage": "Resource metadata for chapter spatial-assembly-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_spatial_assembly_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-spatial-assembly-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Spatial constructions: finite elements, residuals, characteristics and fractions\". Linked methods: Continuous P1 Galerkin FEM; Scalar residual distribution; Volume-of-fluid / VOF; Q1 FEM for scalar diffusion and mapped vector BVPs; Semi-Lagrangian transport: a limited prescribed sphere rotation. Linked code: 2D Poisson: CG, multigrid and P1 FEM; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement; L-corner P1 FEM: grading and separate mesh distortion; Continuous P1 Galerkin FEM — code and checks; Scalar residual distribution — code and checks; Annular variable-viscosity vector PDE MMS; Rotated diffusion: full-tensor Q1, MG and AMG; Q1 FEM for scalar diffusion and mapped vector BVPs — code and checks; Williamson-type spherical rotation: tilted axes and pole crossing; Semi-Lagrangian transport: a limited prescribed sphere rotation — code and checks. Scope of linked resources: Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
        "keywords": [
          "chapter",
          "spatial-assembly-steps",
          "空間の構成：有限要素・残差分配・特性線・体積率",
          "Spatial constructions: finite elements, residuals, characteristics and fractions",
          "nma-chapter-spatial-assembly-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Spatial constructions: finite elements, residuals, characteristics and fractions",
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
  "id": "nma-chapter-spatial-assembly-steps",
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
    "spatial-assembly-steps",
    "空間の構成：有限要素・残差分配・特性線・体積率",
    "Spatial constructions: finite elements, residuals, characteristics and fractions",
    "nma-chapter-spatial-assembly-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Spatial constructions: finite elements, residuals, characteristics and fractions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-spatial-assembly-steps",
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

# Spatial constructions: finite elements, residuals, characteristics and fractions

NaN metadata entry for the chapter "Spatial constructions: finite elements, residuals, characteristics and fractions". Linked methods: Continuous P1 Galerkin FEM; Scalar residual distribution; Volume-of-fluid / VOF; Q1 FEM for scalar diffusion and mapped vector BVPs; Semi-Lagrangian transport: a limited prescribed sphere rotation. Linked code: 2D Poisson: CG, multigrid and P1 FEM; 2D spectral-element Poisson: P1 FEM comparison and h/p refinement; L-corner P1 FEM: grading and separate mesh distortion; Continuous P1 Galerkin FEM — code and checks; Scalar residual distribution — code and checks; Annular variable-viscosity vector PDE MMS; Rotated diffusion: full-tensor Q1, MG and AMG; Q1 FEM for scalar diffusion and mapped vector BVPs — code and checks; Williamson-type spherical rotation: tilted axes and pole crossing; Semi-Lagrangian transport: a limited prescribed sphere rotation — code and checks. Scope of linked resources: Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.

## Identity and scope

- Card ID: nma-chapter-spatial-assembly-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/spatial-assembly-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

空間の構成：有限要素・残差分配・特性線・体積率



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
