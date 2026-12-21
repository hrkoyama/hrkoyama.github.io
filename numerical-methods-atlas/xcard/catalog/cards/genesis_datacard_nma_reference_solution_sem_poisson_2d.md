---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"2D Poisson sine manufactured solution: shared SEM/P1 FEM reference\". Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Compare with the analytic manufactured sine solution/gradient. Integrate continuous L2/H1-seminorm errors at independent higher-order Gauss points. Check h/p refinement, matched-unknown errors, boundary data and true residuals; save actual2D SEM fields and P1 vertices/triangles/values in NPZ. Model identifier: poisson-laplace. Reference formula: u(x,y)=sin(pi*x)*sin(pi*y); f=2*pi^2*u; grad u=(pi*cos(pi*x)*sin(pi*y),pi*sin(pi*x)*cos(pi*y)). Published parameters: {\"acceptance\": {\"p1_h1_order_max\": 1.2, \"p1_h1_order_min\": 0.8, \"p1_l2_order_max\": 2.3, \"p1_l2_order_min\": 1.7, \"p6_l2_max\": 2e-05, \"p_reduction_min\": 1000, \"relative_residual_max\": 1e-11, \"same_dof_ratio_max\": 0.3333333333333333, \"sem_h1_order_max\": 2.6, \"sem_h1_order_min\": 1.6, \"sem_l2_order_max\": 3.5, \"sem_l2_order_min\": 2.5}, \"degrees\": [1, 2, 3, 4, 5, 6], \"elements\": [2, 4, 8], \"h_degree\": 2, \"p1_grids\": [4, 8, 16], \"p_elements\": 2}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "sem-poisson-2d",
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
      "en": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
      "ja": "2D Poisson正弦製造解：SEMとP1 FEMの共通参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution sem-poisson-2d. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM.",
          "ja": "全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。"
        },
        "bounds": [
          [
            0,
            1
          ],
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Locally chosen exact field evaluated in every fixed-input run; not an external Nek/PyFR execution.",
            "role": "executed-reference-implementation",
            "title": "Atlas sem.py: sine value and gradient",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/sem.py"
          }
        ],
        "components": [
          "u"
        ],
        "dimension": 2,
        "field_type": "scalar",
        "formula": "u(x,y)=sin(pi*x)*sin(pi*y); f=2*pi^2*u; grad u=(pi*cos(pi*x)*sin(pi*y),pi*sin(pi*x)*cos(pi*y)).",
        "id": "sem-poisson-2d",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "poisson-laplace",
        "parameters": {
          "acceptance": {
            "p1_h1_order_max": 1.2,
            "p1_h1_order_min": 0.8,
            "p1_l2_order_max": 2.3,
            "p1_l2_order_min": 1.7,
            "p6_l2_max": 2e-05,
            "p_reduction_min": 1000,
            "relative_residual_max": 1e-11,
            "same_dof_ratio_max": 0.3333333333333333,
            "sem_h1_order_max": 2.6,
            "sem_h1_order_min": 1.6,
            "sem_l2_order_max": 3.5,
            "sem_l2_order_min": 2.5
          },
          "degrees": [
            1,
            2,
            3,
            4,
            5,
            6
          ],
          "elements": [
            2,
            4,
            8
          ],
          "h_degree": 2,
          "p1_grids": [
            4,
            8,
            16
          ],
          "p_elements": 2
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/spectral-element/",
          "ja": "/numerical-methods-atlas/ja/read/spectral-element/"
        },
        "reference_scope": "Compare with the analytic manufactured sine solution/gradient. Integrate continuous L2/H1-seminorm errors at independent higher-order Gauss points. Check h/p refinement, matched-unknown errors, boundary data and true residuals; save actual2D SEM fields and P1 vertices/triangles/values in NPZ.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-2d-sine/?lang=ja"
                },
                "id": "poisson-2d-sine",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/poisson-2d-sine.json",
                "kind": "common",
                "method_ids": [
                  "cg",
                  "multigrid",
                  "p1-fem"
                ],
                "name": {
                  "en": "2D Poisson: CG, multigrid and P1 FEM",
                  "ja": "2次元Poisson：CG・多重格子とP1 FEM"
                },
                "scope": {
                  "en": "Reference sin(πx)sin(πy) on the unit square; refine CG/MG through 15/31/63 interior nodes and P1 FEM through 4/8/16 subdivisions. Independently evaluate FD maximum errors/true residuals and FEM element-interior L2/H1-seminorm errors.",
                  "ja": "単位正方形のsin(πx)sin(πy)を参照し、CG/MGは15/31/63内部点、P1 FEMは4/8/16分割で細分化。FDの最大誤差と真の残差、FEMの要素内L2誤差とH1半ノルムを独立に評価する。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sa-amg/?lang=ja"
                },
                "id": "sa-amg",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "amg"
                ],
                "name": {
                  "en": "Matrix-based AMG: distinguish residual and solution error",
                  "ja": "行列から粗視化するAMG：残差と解誤差を分ける"
                },
                "scope": {
                  "en": "Build a smoothed-aggregation hierarchy from an SPD matrix alone and run V-cycles. Problems with 7², 15² and 31² unknowns distinguish independent sparse direct solutions, analytic discrete sine modes and second-order convergence to the continuum solution.",
                  "ja": "正方形Poisson問題から得たSPD行列だけを階層構築へ渡し、平滑化集約AMGのV-cycleを実行します。7²・15²・31²未知数で独立疎行列直接解、解析的な離散正弦モード、連続解への2次収束を分けて検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/foundations/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sem-poisson-2d/?lang=ja"
                },
                "id": "sem-poisson-2d",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "spectral-element",
                  "p1-fem"
                ],
                "name": {
                  "en": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement",
                  "ja": "スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較"
                },
                "scope": {
                  "en": "Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.",
                  "ja": "単位正方形の正弦製造解をGLLスペクトル要素法と既存P1三角形FEMで解きます。自由未知数を揃えたh細分化と、固定要素数でのp=1〜6を分けて測ります。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-2d-sine/?lang=ja"
            },
            "id": "poisson-2d-sine",
            "image": {
              "caption": {
                "en": "Stored triangular-FEM solution and error for the same sine manufactured problem.",
                "ja": "同じ正弦製造解を解く、三角形有限要素の保存解と誤差。"
              },
              "height": 690,
              "sha256": "5cb31b1cb182fa6509de11f0cafcc2368b9136b46d625bc6183df2a648f9af29",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/field-fem-poisson.png",
              "width": 1575
            },
            "name": {
              "en": "2D Poisson / single sine mode, including FEM",
              "ja": "2次元Poisson・正弦単一モード（FEMを含む）"
            },
            "note": {
              "en": "Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM.",
              "ja": "全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/sem.py"
        ],
        "title": {
          "en": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
          "ja": "2D Poisson正弦製造解：SEMとP1 FEMの共通参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/sem-poisson-2d/?lang=en",
          "ja": "/numerical-methods-atlas/validation/sem-poisson-2d/?lang=ja"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "reference-solution",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/solutions/index.json",
        "pointer": "/cases/33",
        "record_sha256": "5903ee474daa4ae6efebeeccb276abc0a3311a2c5e21005f719e73e686478edc",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/spectral-element/",
      "ja": "/numerical-methods-atlas/ja/read/spectral-element/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"2D Poisson sine manufactured solution: shared SEM/P1 FEM reference\". Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Compare with the analytic manufactured sine solution/gradient. Integrate continuous L2/H1-seminorm errors at independent higher-order Gauss points. Check h/p refinement, matched-unknown errors, boundary data and true residuals; save actual2D SEM fields and P1 vertices/triangles/values in NPZ. Model identifier: poisson-laplace. Reference formula: u(x,y)=sin(pi*x)*sin(pi*y); f=2*pi^2*u; grad u=(pi*cos(pi*x)*sin(pi*y),pi*sin(pi*x)*cos(pi*y)). Published parameters: {\"acceptance\": {\"p1_h1_order_max\": 1.2, \"p1_h1_order_min\": 0.8, \"p1_l2_order_max\": 2.3, \"p1_l2_order_min\": 1.7, \"p6_l2_max\": 2e-05, \"p_reduction_min\": 1000, \"relative_residual_max\": 1e-11, \"same_dof_ratio_max\": 0.3333333333333333, \"sem_h1_order_max\": 2.6, \"sem_h1_order_min\": 1.6, \"sem_l2_order_max\": 3.5, \"sem_l2_order_min\": 2.5}, \"degrees\": [1, 2, 3, 4, 5, 6], \"elements\": [2, 4, 8], \"h_degree\": 2, \"p1_grids\": [4, 8, 16], \"p_elements\": 2}.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-sem-poisson-2d"
    },
    "coverage": "Resource metadata for reference-solution sem-poisson-2d. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_sem_poisson_2d.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-sem-poisson-2d-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"2D Poisson sine manufactured solution: shared SEM/P1 FEM reference\". Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Compare with the analytic manufactured sine solution/gradient. Integrate continuous L2/H1-seminorm errors at independent higher-order Gauss points. Check h/p refinement, matched-unknown errors, boundary data and true residuals; save actual2D SEM fields and P1 vertices/triangles/values in NPZ. Model identifier: poisson-laplace. Reference formula: u(x,y)=sin(pi*x)*sin(pi*y); f=2*pi^2*u; grad u=(pi*cos(pi*x)*sin(pi*y),pi*sin(pi*x)*cos(pi*y)). Published parameters: {\"acceptance\": {\"p1_h1_order_max\": 1.2, \"p1_h1_order_min\": 0.8, \"p1_l2_order_max\": 2.3, \"p1_l2_order_min\": 1.7, \"p6_l2_max\": 2e-05, \"p_reduction_min\": 1000, \"relative_residual_max\": 1e-11, \"same_dof_ratio_max\": 0.3333333333333333, \"sem_h1_order_max\": 2.6, \"sem_h1_order_min\": 1.6, \"sem_l2_order_max\": 3.5, \"sem_l2_order_min\": 2.5}, \"degrees\": [1, 2, 3, 4, 5, 6], \"elements\": [2, 4, 8], \"h_degree\": 2, \"p1_grids\": [4, 8, 16], \"p_elements\": 2}.",
        "keywords": [
          "reference-solution",
          "sem-poisson-2d",
          "2D Poisson正弦製造解：SEMとP1 FEMの共通参照",
          "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
          "nma-reference-solution-sem-poisson-2d"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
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
  "id": "nma-reference-solution-sem-poisson-2d",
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
    "reference-solution",
    "sem-poisson-2d",
    "2D Poisson正弦製造解：SEMとP1 FEMの共通参照",
    "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
    "nma-reference-solution-sem-poisson-2d"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-sem-poisson-2d",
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

# 2D Poisson sine manufactured solution: shared SEM/P1 FEM reference

NaN metadata entry for the reference solution "2D Poisson sine manufactured solution: shared SEM/P1 FEM reference". Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. Compare with the analytic manufactured sine solution/gradient. Integrate continuous L2/H1-seminorm errors at independent higher-order Gauss points. Check h/p refinement, matched-unknown errors, boundary data and true residuals; save actual2D SEM fields and P1 vertices/triangles/values in NPZ. Model identifier: poisson-laplace. Reference formula: u(x,y)=sin(pi*x)*sin(pi*y); f=2*pi^2*u; grad u=(pi*cos(pi*x)*sin(pi*y),pi*sin(pi*x)*cos(pi*y)). Published parameters: {"acceptance": {"p1_h1_order_max": 1.2, "p1_h1_order_min": 0.8, "p1_l2_order_max": 2.3, "p1_l2_order_min": 1.7, "p6_l2_max": 2e-05, "p_reduction_min": 1000, "relative_residual_max": 1e-11, "same_dof_ratio_max": 0.3333333333333333, "sem_h1_order_max": 2.6, "sem_h1_order_min": 1.6, "sem_l2_order_max": 3.5, "sem_l2_order_min": 2.5}, "degrees": [1, 2, 3, 4, 5, 6], "elements": [2, 4, 8], "h_degree": 2, "p1_grids": [4, 8, 16], "p_elements": 2}.

## Identity and scope

- Card ID: nma-reference-solution-sem-poisson-2d
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/33
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

2D Poisson正弦製造解：SEMとP1 FEMの共通参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
