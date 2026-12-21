---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Continuous Galerkin elements with high-order local polynomials and GLL quadrature. A small2D Poisson example compares h/p refinement with the existing P1 FEM; related implementations include Nek5000 and nekRS. Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. One smooth fixed problem only. Meshes, quadrature and algebraic solvers differ: no speed, complexity or universal-accuracy ranking. The diagonal GLL quadrature mass is not the exactly integrated mass of every product. No curved mesh, singular solution, incompressible flow or Nek5000/nekRS run.",
      "ja": "要素内の高次多項式とGLL求積を用いる連続Galerkin型の方法。2D Poissonのh/p収束と既存P1 FEMを軽量例で比較する。Nek5000・nekRSを関連実装として紹介。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "spectral-element",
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
      "en": "Spectral element method (SEM)",
      "ja": "スペクトル要素法（SEM）"
    },
    "original_metadata_description": {
      "en": "Continuous Galerkin elements with high-order local polynomials and GLL quadrature. A small2D Poisson example compares h/p refinement with the existing P1 FEM; related implementations include Nek5000 and nekRS.",
      "ja": "要素内の高次多項式とGLL求積を用いる連続Galerkin型の方法。2D Poissonのh/p収束と既存P1 FEMを軽量例で比較する。Nek5000・nekRSを関連実装として紹介。"
    },
    "records": [
      {
        "aliases": [
          "SEM",
          "スペクトル要素",
          "スペクトルエレメント法",
          "spectral element",
          "spectral-element method",
          "spectral element method"
        ],
        "assumptions": "Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM.",
        "assumptions_ja": "全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。",
        "boundary_conditions": "Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM.",
        "boundary_conditions_ja": "全て無次元。−Δu=2π²sin(πx)sin(πy)、領域[0,1]²、境界u=0。係数は一定、SEMは直交するアフィン正方形、FEMは既存の規則的な三角形分割。",
        "code_mapping_scope": "Dedicated sem-fr supplement; case-specific algorithms plus a shared experiment driver and test file. External PyFR/Nek implementations are documentation links, not executed software.",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "sem-poisson-2d"
          ],
          "edition": "2026-11-23",
          "group": "sem-fr"
        },
        "depth_scope": {
          "en": "Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.",
          "ja": "単位正方形の正弦製造解をGLLスペクトル要素法と既存P1三角形FEMで解きます。自由未知数を揃えたh細分化と、固定要素数でのp=1〜6を分けて測ります。"
        },
        "group": {
          "en": "Spatial discretization",
          "id": "space",
          "ja": "空間離散化"
        },
        "id": "spectral-element",
        "limitations": {
          "en": "One smooth fixed problem only. Meshes, quadrature and algebraic solvers differ: no speed, complexity or universal-accuracy ranking. The diagonal GLL quadrature mass is not the exactly integrated mass of every product. No curved mesh, singular solution, incompressible flow or Nek5000/nekRS run.",
          "ja": "滑らかな固定問題だけの結果。要素・求積・代数ソルバーが異なるので、速度・計算量・汎用的優位性の比較ではありません。GLLの対角求積質量は一般の積の厳密な質量行列ではない。曲線格子・特異解・非圧縮流体・Nek5000/nekRS本体は未実行。"
        },
        "metadata_review": {
          "level": "Method-specific derivation and scoped dedicated fixed inputs; 25 tests and full independent ZIP rerun. Related external implementations reviewed from official documentation only.",
          "on": "2026-11-23"
        },
        "name": {
          "en": "Spectral element method (SEM)",
          "ja": "スペクトル要素法（SEM）"
        },
        "origin": "dedicated-sem-fr-addition",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/spectral-element/#gll",
          "ja": "/numerical-methods-atlas/ja/read/spectral-element/#gll"
        },
        "references": [
          {
            "bibliography_id": "patera1984",
            "kind": "primary-research",
            "label": "A. T. Patera (1984). A spectral element method for fluid dynamics: Laminar flow in a channel expansion",
            "role": "original-or-adopted-formulation",
            "scope": "Bibliographic identity from the official Nek5000 reference list; publisher full text was not retrieved. No original-paper audit/reproduction. This example is a Legendre GLL variant.",
            "supports": {
              "en": "Bibliographic identity from the official Nek5000 reference list; publisher full text was not retrieved. No original-paper audit/reproduction. This example is a Legendre GLL variant.",
              "ja": "Nek5000公式参考文献の題名・巻・頁・DOIを照合。出版社の原文は未取得で、原報全体の監査・数値再現とはしない。今回の実装はLegendre GLL変種。"
            },
            "url": "https://nek5000.github.io/NekDoc/references.html",
            "verification": {
              "checked_on": "2026-11-23",
              "level": "metadata",
              "locator": "Bibliographic identity from the official Nek5000 reference list; publisher full text was not retrieved. No original-paper audit/reproduction. This example is a Legendre GLL variant.",
              "url": "https://nek5000.github.io/NekDoc/references.html"
            }
          },
          {
            "bibliography_id": "nek5000-sem-docs",
            "kind": "official-documentation",
            "label": "Nek5000 development team (2026). Nek5000 documentation: Theory and spectral-element basis (accessed 2026-11-23)",
            "role": "official-implementation-context",
            "scope": "Official Theory and FAQ: element-local polynomials, GLL/GL nodes and C0 continuity. No installation, execution or full-code audit of Nek5000.",
            "supports": {
              "en": "Official Theory and FAQ: element-local polynomials, GLL/GL nodes and C0 continuity. No installation, execution or full-code audit of Nek5000.",
              "ja": "公式TheoryとFAQの要素局所の多項式、GLL/GL点・C0連続性を確認。教育用Poissonの実装とNek5000の流体ソルバー全体を同一視しない。"
            },
            "url": "https://nek5000.github.io/NekDoc/theory.html",
            "verification": {
              "checked_on": "2026-11-23",
              "level": "full-text",
              "locator": "Official Theory and FAQ: element-local polynomials, GLL/GL nodes and C0 continuity. No installation, execution or full-code audit of Nek5000.",
              "url": "https://nek5000.github.io/NekDoc/theory.html"
            }
          },
          {
            "bibliography_id": "nekrs-implementation",
            "kind": "official-documentation",
            "label": "Nek5000/RS development team (2026). Nek5000/RS project: spectral-element solvers and related implementations (accessed 2026-11-23)",
            "role": "official-implementation-context",
            "scope": "Official project overview: SEM, CPU/GPU nekRS and its relationship to Nek5000. No external solver installation, execution or performance comparison.",
            "supports": {
              "en": "Official project overview: SEM, CPU/GPU nekRS and its relationship to Nek5000. No external solver installation, execution or performance comparison.",
              "ja": "公式プロジェクトのSEM、nekRSのCPU/GPU対応、Nek5000との関係を確認。外部ソルバーの導入・実行・性能比較は未実施。"
            },
            "url": "https://nek5000.github.io/",
            "verification": {
              "checked_on": "2026-11-23",
              "level": "full-text",
              "locator": "Official project overview: SEM, CPU/GPU nekRS and its relationship to Nek5000. No external solver installation, execution or performance comparison.",
              "url": "https://nek5000.github.io/"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Continuous Galerkin elements with high-order local polynomials and GLL quadrature. A small2D Poisson example compares h/p refinement with the existing P1 FEM; related implementations include Nek5000 and nekRS.",
          "ja": "要素内の高次多項式とGLL求積を用いる連続Galerkin型の方法。2D Poissonのh/p収束と既存P1 FEMを軽量例で比較する。Nek5000・nekRSを関連実装として紹介。"
        },
        "test_files": [],
        "units": "Dimensionless educational example.",
        "units_ja": "無次元の教育用例。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/149",
        "record_sha256": "3f75a6570b2c0c41477fe3176a65e873e6f8f3d19a0b9f1e8180c7d71bb38eb1",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/spectral-element/#gll",
      "ja": "/numerical-methods-atlas/ja/read/spectral-element/#gll"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Continuous Galerkin elements with high-order local polynomials and GLL quadrature. A small2D Poisson example compares h/p refinement with the existing P1 FEM; related implementations include Nek5000 and nekRS. Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. One smooth fixed problem only. Meshes, quadrature and algebraic solvers differ: no speed, complexity or universal-accuracy ranking. The diagonal GLL quadrature mass is not the exactly integrated mass of every product. No curved mesh, singular solution, incompressible flow or Nek5000/nekRS run.",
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
      "title": "Spectral element method (SEM)",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-spectral-element"
    },
    "coverage": "Resource metadata for method spectral-element. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_spectral_element.md",
        "id": {
          "type": "local",
          "value": "nma-method-spectral-element-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Continuous Galerkin elements with high-order local polynomials and GLL quadrature. A small2D Poisson example compares h/p refinement with the existing P1 FEM; related implementations include Nek5000 and nekRS. Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. One smooth fixed problem only. Meshes, quadrature and algebraic solvers differ: no speed, complexity or universal-accuracy ranking. The diagonal GLL quadrature mass is not the exactly integrated mass of every product. No curved mesh, singular solution, incompressible flow or Nek5000/nekRS run.",
        "keywords": [
          "method",
          "spectral-element",
          "スペクトル要素法（SEM）",
          "Spectral element method (SEM)",
          "SEM",
          "スペクトル要素",
          "スペクトルエレメント法",
          "spectral element",
          "spectral-element method",
          "spectral element method",
          "nma-method-spectral-element"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Spectral element method (SEM)",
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
  "id": "nma-method-spectral-element",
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
    "spectral-element",
    "スペクトル要素法（SEM）",
    "Spectral element method (SEM)",
    "SEM",
    "スペクトル要素",
    "スペクトルエレメント法",
    "spectral element",
    "spectral-element method",
    "spectral element method",
    "nma-method-spectral-element"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Spectral element method (SEM)",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-spectral-element",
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

# Spectral element method (SEM)

Metadata record describing an atlas method resource. Continuous Galerkin elements with high-order local polynomials and GLL quadrature. A small2D Poisson example compares h/p refinement with the existing P1 FEM; related implementations include Nek5000 and nekRS. Dimensionless: -Laplacian u=2pi²sin(pi x)sin(pi y) on[0,1]², u=0 on the boundary. Constant coefficient; affine Cartesian squares for SEM and the existing regular triangle mesh for P1 FEM. One smooth fixed problem only. Meshes, quadrature and algebraic solvers differ: no speed, complexity or universal-accuracy ranking. The diagonal GLL quadrature mass is not the exactly integrated mass of every product. No curved mesh, singular solution, incompressible flow or Nek5000/nekRS run.

## Identity and scope

- Card ID: nma-method-spectral-element
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/149
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

スペクトル要素法（SEM）

要素内の高次多項式とGLL求積を用いる連続Galerkin型の方法。2D Poissonのh/p収束と既存P1 FEMを軽量例で比較する。Nek5000・nekRSを関連実装として紹介。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
