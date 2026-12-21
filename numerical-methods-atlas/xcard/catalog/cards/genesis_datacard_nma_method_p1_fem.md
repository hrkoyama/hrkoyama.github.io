---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Discretize the weak Poisson problem with continuous piecewise-linear elements. The examples assemble stiffness/consistent-mass matrices on an interval and a triangulated unit square, including nonzero Dirichlet elimination. Not a general mesh generator or implementation of curved elements, variable coefficients or mixed elements. Existing second-order L2 and first-order H1-seminorm tests concern smooth manufactured solutions on these meshes; do not generalize them unconditionally to corner singularities or arbitrary domains.",
      "ja": "Poisson方程式の弱形式を、連続区分線形要素で離散化する。公開例は1次元区間と単位正方形の三角形分割で、剛性・整合質量行列を組み立て、非零Dirichlet値も消去できる。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "p1-fem",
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
      "en": "Continuous P1 Galerkin FEM",
      "ja": "連続P1 Galerkin有限要素法"
    },
    "original_metadata_description": {
      "en": "Discretize the weak Poisson problem with continuous piecewise-linear elements. The examples assemble stiffness/consistent-mass matrices on an interval and a triangulated unit square, including nonzero Dirichlet elimination.",
      "ja": "Poisson方程式の弱形式を、連続区分線形要素で離散化する。公開例は1次元区間と単位正方形の三角形分割で、剛性・整合質量行列を組み立て、非零Dirichlet値も消去できる。"
    },
    "records": [
      {
        "aliases": [
          "FEM",
          "FEM法",
          "有限要素法",
          "有限要素",
          "finite element method",
          "P1 FEM",
          "連続Galerkin法",
          "continuous Galerkin"
        ],
        "assumptions": [
          "Approximate constant-coefficient −Δu=f by continuous P1 Galerkin elements: uniform intervals on [0,1] or affine triangles from diagonally split unit-square cells.",
          "Element formulas assemble stiffness and consistent mass; forcing uses four-point Gauss quadrature in 1D and product Gauss quadrature under a Duffy transform on triangles.",
          "Dirichlet rows/columns are symmetrically eliminated and the system is solved by ILU(0)-preconditioned GMRES; smooth manufactured solutions support L2/H1 error evaluation."
        ],
        "assumptions_ja": [
          "定係数の −Δu=f を連続P1 Galerkin空間で近似する。1次元は [0,1] の一様区間、2次元は単位正方形を対角分割したアフィン三角形。",
          "剛性・整合質量行列は要素公式を使う。右辺は1次元4点Gauss求積、三角形はDuffy変換の積Gauss求積で評価する。",
          "Dirichletの行と列を対称に消去し、ILU(0)付きGMRESで解く。滑らかな製造解のL2/H1誤差評価を備える。"
        ],
        "boundary_conditions": "Dirichlet data apply at both interval endpoints or the full unit-square perimeter; defaults are zero and callbacks allow nonzero data. This example does not assemble Neumann/Robin boundary integrals.",
        "boundary_conditions_ja": "区間の両端、または単位正方形の全外周にDirichlet値を指定する。標準値は零で、関数により非零値も指定できる。Neumann/Robin境界積分は本例では組み立てない。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "fem"
        ],
        "depth_release": {
          "case_ids": [
            "lshape-fem"
          ],
          "edition": "2026-11-23",
          "group": "mesh-boundary"
        },
        "depth_scope": {
          "en": "AdditionalP1 cases compare an Lshape singularity on uniform/matched-DOF graded meshes and square/warped triangles. Independently increase corner-Duffy quadrature and compare L2/H1 errors and mesh quality.",
          "ja": "追加のP1例はL字領域の特異解と同じ未知数数のgraded格子、正方形/warped三角形。角に接するDuffy積分を別次数で確認し、L2/H1誤差と格子品質を比較します。"
        },
        "group": {
          "en": "Spatial discretization",
          "id": "space",
          "ja": "空間離散化"
        },
        "id": "p1-fem",
        "limitations": {
          "en": "Not a general mesh generator or implementation of curved elements, variable coefficients or mixed elements. Existing second-order L2 and first-order H1-seminorm tests concern smooth manufactured solutions on these meshes; do not generalize them unconditionally to corner singularities or arbitrary domains.",
          "ja": "汎用メッシュ生成や曲線要素、可変係数、混合要素の実装ではない。L2で2次・H1半ノルムで1次という既存の検査は滑らかな製造解と本メッシュの範囲であり、角の特異性や任意領域へ無条件に一般化しない。"
        },
        "metadata_review": {
          "level": "method-specific sources and implementation inspected; no new numerical rerun",
          "on": "2026-11-22"
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "Direct treatment of general geometry, mixed boundaries or discontinuous coefficients.",
              "Unconditional expectations of the same convergence rates for singular solutions."
            ],
            "ja": [
              "一般形状・混合境界・不連続係数を追加なしで扱いたい場合。",
              "特異な解に対して同じ収束次数を無条件に要求する場合。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected elements, quadrature, assembly and linear solve.",
                "ja": "要素、求積、組立てと解法を確認した。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "Checked full-Dirichlet data and symmetric elimination.",
                "ja": "全境界Dirichletと対称消去を確認した。"
              },
              "state": "specified"
            },
            "limitations": {
              "reason": {
                "en": "Scoped elements, domains, coefficients and error tests.",
                "ja": "要素・領域・係数・誤差検査の範囲を限定した。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Specified geometric Jacobian and gradient-transformation scaling.",
                "ja": "幾何学的Jacobianと勾配変換による尺度を記述した。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Weak-solution approximation of −Δu=f with Dirichlet data.",
            "ja": "Dirichlet境界付きPoisson方程式 −Δu=f の弱解近似。"
          },
          "use_when": {
            "en": [
              "Studying weak forms, local matrices, assembly and boundary elimination.",
              "Comparing L2/H1 errors against a smooth known solution."
            ],
            "ja": [
              "弱形式・局所要素行列・全体組立てと境界消去を学ぶとき。",
              "滑らかな既知解に対するL2/H1誤差を比べるとき。"
            ]
          },
          "variant": {
            "en": "Continuous P1 Galerkin on intervals/affine triangles with consistent mass and sparse stiffness assembly.",
            "ja": "連続P1 Galerkin法、区間・アフィン三角形、整合質量行列と疎剛性組立て。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "poisson_1d, poisson_2d, eliminate_dirichlet, triangle_quadrature, error_norms",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/fem.py"
              },
              {
                "kind": "test",
                "label": "interval/triangle patch, mass, energy and L2/H1 tests",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_sparse_fem.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "New checks for general domains, singular solutions or mixed boundaries.",
                "A theorem-level audit of the full literature analysis against the implementation."
              ],
              "ja": [
                "一般領域・特異解・混合境界の新しい検査。",
                "文献の全解析と実装の定理レベルでの対応。"
              ]
            },
            "summary": {
              "en": "Inspected fem.poisson_1d/2d, triangle_quadrature, eliminate_dirichlet, error_norms and existing nonzero-boundary patch, mass/energy and L2/H1-convergence tests; no rerun.",
              "ja": "fem.poisson_1d/2d、triangle_quadrature、eliminate_dirichlet、error_normsと、非零境界の線形パッチ、質量・エネルギー、L2/H1収束の既存検査を読んだ。今回は再実行していない。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Continuous P1 Galerkin FEM",
          "ja": "連続P1 Galerkin有限要素法"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/spatial-assembly-steps/#p1-fem",
          "ja": "/numerical-methods-atlas/ja/read/spatial-assembly-steps/#p1-fem"
        },
        "references": [
          {
            "bibliography_id": "courant1943",
            "kind": "primary-research",
            "label": "Courant, R. (1943). Variational methods for the solution of problems of equilibrium and vibrations.",
            "role": "formulation",
            "scope": "Piecewise-linear trial functions on triangular subdivisions in a variational formulation; not a source for the atlas's CSR or GMRES implementation.",
            "supports": {
              "en": "Supports triangular piecewise-linear variational approximation, separately from the modern sparse solver implementation.",
              "ja": "三角形分割上の区分線形関数による変分近似を根拠付ける。現代的な疎行列・線形解法の出典とは区別する。"
            },
            "url": "https://doi.org/10.1090/S0002-9904-1943-07818-4",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "full-text",
              "locator": "Section III, paragraph on linear functions on triangles, PDF p. 15 (reprint printed p. 2179); primary-paper reprint.",
              "url": "https://web.stanford.edu/class/cme324/classics/courant.pdf"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Discretize the weak Poisson problem with continuous piecewise-linear elements. The examples assemble stiffness/consistent-mass matrices on an interval and a triangulated unit square, including nonzero Dirichlet elimination.",
          "ja": "Poisson方程式の弱形式を、連続区分線形要素で離散化する。公開例は1次元区間と単位正方形の三角形分割で、剛性・整合質量行列を組み立て、非零Dirichlet値も消去できる。"
        },
        "test_files": [
          "test_sparse_fem"
        ],
        "units": "Examples use dimensionless unit-length domains. With physical scaling, [f]=[u]/L²; stiffness and mass have geometric scales L^(d−2) and L^d in dimension d.",
        "units_ja": "公開例は無次元の長さ1の領域。物理尺度を付けるなら [f]=[u]/L²、次元dの剛性行列はL^(d−2)、質量行列はL^dの幾何学的尺度を持つ。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/12",
        "record_sha256": "ee4e5218cadce067b6572254f06941d62e8ca4b6b3e6add6dfe6ba88f9299ba9",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/spatial-assembly-steps/#p1-fem",
      "ja": "/numerical-methods-atlas/ja/read/spatial-assembly-steps/#p1-fem"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Discretize the weak Poisson problem with continuous piecewise-linear elements. The examples assemble stiffness/consistent-mass matrices on an interval and a triangulated unit square, including nonzero Dirichlet elimination. Not a general mesh generator or implementation of curved elements, variable coefficients or mixed elements. Existing second-order L2 and first-order H1-seminorm tests concern smooth manufactured solutions on these meshes; do not generalize them unconditionally to corner singularities or arbitrary domains.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Continuous P1 Galerkin FEM",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-p1-fem"
    },
    "coverage": "Resource metadata for method p1-fem. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_p1_fem.md",
        "id": {
          "type": "local",
          "value": "nma-method-p1-fem-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Discretize the weak Poisson problem with continuous piecewise-linear elements. The examples assemble stiffness/consistent-mass matrices on an interval and a triangulated unit square, including nonzero Dirichlet elimination. Not a general mesh generator or implementation of curved elements, variable coefficients or mixed elements. Existing second-order L2 and first-order H1-seminorm tests concern smooth manufactured solutions on these meshes; do not generalize them unconditionally to corner singularities or arbitrary domains.",
        "keywords": [
          "method",
          "p1-fem",
          "連続P1 Galerkin有限要素法",
          "Continuous P1 Galerkin FEM",
          "FEM",
          "FEM法",
          "有限要素法",
          "有限要素",
          "finite element method",
          "P1 FEM",
          "連続Galerkin法",
          "continuous Galerkin",
          "nma-method-p1-fem"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Continuous P1 Galerkin FEM",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-p1-fem",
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
    "method",
    "p1-fem",
    "連続P1 Galerkin有限要素法",
    "Continuous P1 Galerkin FEM",
    "FEM",
    "FEM法",
    "有限要素法",
    "有限要素",
    "finite element method",
    "P1 FEM",
    "連続Galerkin法",
    "continuous Galerkin",
    "nma-method-p1-fem"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Continuous P1 Galerkin FEM",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-p1-fem",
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

# Continuous P1 Galerkin FEM

Metadata record describing an atlas method resource. Discretize the weak Poisson problem with continuous piecewise-linear elements. The examples assemble stiffness/consistent-mass matrices on an interval and a triangulated unit square, including nonzero Dirichlet elimination. Not a general mesh generator or implementation of curved elements, variable coefficients or mixed elements. Existing second-order L2 and first-order H1-seminorm tests concern smooth manufactured solutions on these meshes; do not generalize them unconditionally to corner singularities or arbitrary domains.

## Identity and scope

- Card ID: nma-method-p1-fem
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/12
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

連続P1 Galerkin有限要素法

Poisson方程式の弱形式を、連続区分線形要素で離散化する。公開例は1次元区間と単位正方形の三角形分割で、剛性・整合質量行列を組み立て、非零Dirichlet値も消去できる。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
