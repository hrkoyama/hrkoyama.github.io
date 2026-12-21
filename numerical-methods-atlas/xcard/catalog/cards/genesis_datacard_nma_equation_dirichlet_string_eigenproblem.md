---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. A unit-string normal-mode eigenproblem separates consistent-mass P1 algebraic error from continuum discretization error. No time evolution is performed.",
      "ja": "単位弦の定常振動形の固有値問題です。整合質量P1の代数固有値誤差と連続体への離散化誤差を分けます。時間発展を実行した例ではありません。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "dirichlet-string-eigenproblem",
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
      "en": "Fixed-end string eigenvalues and consistent-mass FEM",
      "ja": "固定端弦の固有値と整合質量FEM"
    },
    "original_metadata_description": {
      "en": "A unit-string normal-mode eigenproblem separates consistent-mass P1 algebraic error from continuum discretization error. No time evolution is performed.",
      "ja": "単位弦の定常振動形の固有値問題です。整合質量P1の代数固有値誤差と連続体への離散化誤差を分けます。時間発展を実行した例ではありません。"
    },
    "records": [
      {
        "chapter": "validation-linear-algebra-spectral",
        "coverage_scope": "Unit length, tension and density; homogeneous Dirichlet endpoints at 0 and 1; the lowest three modes on 15/31/63 interior nodes. No 2D, variable-coefficient, nonlinear or time-evolution extension is claimed.",
        "dimension": 1,
        "execution_scope": {
          "en": "Use 15, 31 and 63 interior nodes. Compare M-inner-product Krylov and actual SciPy 1.14.1 LOBPCG with closed discrete eigenvalues and generalized LAPACK.",
          "ja": "内部15/31/63点、M内積Krylovと実SciPy1.14.1 LOBPCGを閉離散固有値・generalized LAPACKへ照合。"
        },
        "formula": [
          "-T\\phi^{\\prime\\prime}=\\rho\\lambda\\phi,\\quad 0<x<1",
          "\\phi(0)=\\phi(1)=0,\\quad T=\\rho=1",
          "\\lambda_j=(j\\pi)^2",
          "\\lambda_{j,h}=\\frac{6(1-\\cos\\theta_j)}{h^2(2+\\cos\\theta_j)},\\quad\\theta_j=\\frac{j\\pi}{n+1}"
        ],
        "group": "physical",
        "id": "dirichlet-string-eigenproblem",
        "name": {
          "en": "Fixed-end string eigenvalues and consistent-mass FEM",
          "ja": "固定端弦の固有値と整合質量FEM"
        },
        "note": {
          "en": "A unit-string normal-mode eigenproblem separates consistent-mass P1 algebraic error from continuum discretization error. No time evolution is performed.",
          "ja": "単位弦の定常振動形の固有値問題です。整合質量P1の代数固有値誤差と連続体への離散化誤差を分けます。時間発展を実行した例ではありません。"
        },
        "references": [
          {
            "note": "Selected SPD B, operator, preconditioner M, history and rod-example discussion was read. This uses the maintained SciPy implementation, not an original LOBPCG implementation.",
            "role": "selected-official-documentation",
            "title": "SciPy 1.14.1 LOBPCG",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.sparse.linalg.lobpcg.html"
          }
        ],
        "status": "local-example",
        "supplemental_examples": [
          "fem-mass-eigen"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000047"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/67",
        "record_sha256": "a374630045996904682761059c06a74b1d006255e6fd3b46b42e90dc7b16b5b6",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. A unit-string normal-mode eigenproblem separates consistent-mass P1 algebraic error from continuum discretization error. No time evolution is performed.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Fixed-end string eigenvalues and consistent-mass FEM",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-dirichlet-string-eigenproblem"
    },
    "coverage": "Resource metadata for equation dirichlet-string-eigenproblem. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_dirichlet_string_eigenproblem.md",
        "id": {
          "type": "local",
          "value": "nma-equation-dirichlet-string-eigenproblem-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. A unit-string normal-mode eigenproblem separates consistent-mass P1 algebraic error from continuum discretization error. No time evolution is performed.",
        "keywords": [
          "equation",
          "dirichlet-string-eigenproblem",
          "固定端弦の固有値と整合質量FEM",
          "Fixed-end string eigenvalues and consistent-mass FEM",
          "nma-equation-dirichlet-string-eigenproblem"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Fixed-end string eigenvalues and consistent-mass FEM",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-equations.json"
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
  "id": "nma-equation-dirichlet-string-eigenproblem",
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
    "equation",
    "dirichlet-string-eigenproblem",
    "固定端弦の固有値と整合質量FEM",
    "Fixed-end string eigenvalues and consistent-mass FEM",
    "nma-equation-dirichlet-string-eigenproblem"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Fixed-end string eigenvalues and consistent-mass FEM",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-dirichlet-string-eigenproblem",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000047",
      "target_label": "Consistent-mass FEM string eigenpairs",
      "type": "references"
    }
  ],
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

# Fixed-end string eigenvalues and consistent-mass FEM

Metadata record describing an atlas equation resource. A unit-string normal-mode eigenproblem separates consistent-mass P1 algebraic error from continuum discretization error. No time evolution is performed.

## Identity and scope

- Card ID: nma-equation-dirichlet-string-eigenproblem
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/67
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

固定端弦の固有値と整合質量FEM

単位弦の定常振動形の固有値問題です。整合質量P1の代数固有値誤差と連続体への離散化誤差を分けます。時間発展を実行した例ではありません。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000047 — Consistent-mass FEM string eigenpairs
