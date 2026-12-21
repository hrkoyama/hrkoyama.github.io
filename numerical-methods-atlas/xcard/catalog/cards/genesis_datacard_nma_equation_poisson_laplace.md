---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.",
      "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "poisson-laplace",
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
      "en": "Poisson / Laplace equations",
      "ja": "Poisson・Laplace方程式"
    },
    "original_metadata_description": {
      "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.",
      "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。"
    },
    "records": [
      {
        "anchor_aliases": [
          "poisson"
        ],
        "chapter": "elliptic",
        "coverage_scope": "Additional cases cover an L-shaped singularity with matched-DOF grading,warped squares,pure-Neumann compatibility/mean gauge and mixed Robin conditions. Existing Poisson examples remain; distinguish residuals from continuous error.",
        "execution_scope": {
          "en": "Additional cases cover an L-shaped singularity with matched-DOF grading,warped squares,pure-Neumann compatibility/mean gauge and mixed Robin conditions. Existing Poisson examples remain; distinguish residuals from continuous error.",
          "ja": "追加例はL字特異解と同じ自由度のgraded三角形、warped正方形、および純Neumannの適合条件・平均ゲージと混合Robin境界。旧Poisson例を保持し、残差と連続誤差を区別します。"
        },
        "formula": [
          "-\\nabla^2u=f",
          "f=0\\quad\\Longrightarrow\\quad\\nabla^2u=0"
        ],
        "group": "physical",
        "id": "poisson-laplace",
        "name": {
          "en": "Poisson / Laplace equations",
          "ja": "Poisson・Laplace方程式"
        },
        "note": {
          "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.",
          "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "lshape-fem",
          "poisson-neumann",
          "poisson-robin",
          "pinn-poisson"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000098",
      "NMA-C-000118",
      "NMA-C-000122",
      "NMA-C-000123"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/2",
        "record_sha256": "eb1967d42029a05a9957c99c551d86092c9b248629b96a80a97d5dae9f87f0e4",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.",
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
      "title": "Poisson / Laplace equations",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-poisson-laplace"
    },
    "coverage": "Resource metadata for equation poisson-laplace. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_poisson_laplace.md",
        "id": {
          "type": "local",
          "value": "nma-equation-poisson-laplace-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.",
        "keywords": [
          "equation",
          "poisson-laplace",
          "Poisson・Laplace方程式",
          "Poisson / Laplace equations",
          "nma-equation-poisson-laplace"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Poisson / Laplace equations",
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
  "id": "nma-equation-poisson-laplace",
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
    "poisson-laplace",
    "Poisson・Laplace方程式",
    "Poisson / Laplace equations",
    "nma-equation-poisson-laplace"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Poisson / Laplace equations",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-poisson-laplace",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000098",
      "target_label": "L-corner P1 FEM: grading and separate mesh distortion",
      "type": "references"
    },
    {
      "target": "NMA-C-000118",
      "target_label": "Poisson PINN: independent grid error",
      "type": "references"
    },
    {
      "target": "NMA-C-000122",
      "target_label": "Pure Neumann compatibility and mean gauge",
      "type": "references"
    },
    {
      "target": "NMA-C-000123",
      "target_label": "2D mixed Robin MMS and boundary flux",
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

# Poisson / Laplace equations

Metadata record describing an atlas equation resource. Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries.

## Identity and scope

- Card ID: nma-equation-poisson-laplace
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/2
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

Poisson・Laplace方程式

楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000098 — L-corner P1 FEM: grading and separate mesh distortion
- NMA-C-000118 — Poisson PINN: independent grid error
- NMA-C-000122 — Pure Neumann compatibility and mean gauge
- NMA-C-000123 — 2D mixed Robin MMS and boundary flux
