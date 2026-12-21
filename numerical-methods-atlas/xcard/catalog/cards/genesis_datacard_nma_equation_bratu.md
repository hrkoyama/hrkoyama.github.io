---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.",
      "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "bratu",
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
      "en": "Bratu nonlinear boundary-value problem",
      "ja": "Bratu非線形境界値問題"
    },
    "original_metadata_description": {
      "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.",
      "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。"
    },
    "records": [
      {
        "chapter": "sparse-nonlinear",
        "coverage_scope": "",
        "formula": [
          "-\\frac{d^2u}{dx^2}=\\lambda e^u,\\qquad 0<x<1",
          "u(0)=u(1)=0"
        ],
        "group": "physical",
        "id": "bratu",
        "name": {
          "en": "Bratu nonlinear boundary-value problem",
          "ja": "Bratu非線形境界値問題"
        },
        "note": {
          "en": "The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.",
          "ja": "ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "bratu-fold-continuation",
          "bratu-matrix-free-jfnk",
          "globalization-difficult-starts",
          "reverse-vjp-duality",
          "hessian-vector-products",
          "bratu-fold-sensitivity",
          "bratu-distributed-vjp",
          "bratu-gn-lm-bounds",
          "bratu-noise-regularization"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000012",
      "NMA-C-000013",
      "NMA-C-000014",
      "NMA-C-000015",
      "NMA-C-000016",
      "NMA-C-000017",
      "NMA-C-000062",
      "NMA-C-000073",
      "NMA-C-000135"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/13",
        "record_sha256": "c9960b5578c833124b986fb739cc22fdc24c4e6aac2ed8f04cadc307e929b464",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.",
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
      "title": "Bratu nonlinear boundary-value problem",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-bratu"
    },
    "coverage": "Resource metadata for equation bratu. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_bratu.md",
        "id": {
          "type": "local",
          "value": "nma-equation-bratu-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.",
        "keywords": [
          "equation",
          "bratu",
          "Bratu非線形境界値問題",
          "Bratu nonlinear boundary-value problem",
          "nma-equation-bratu"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Bratu nonlinear boundary-value problem",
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
  "id": "nma-equation-bratu",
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
    "bratu",
    "Bratu非線形境界値問題",
    "Bratu nonlinear boundary-value problem",
    "nma-equation-bratu"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Bratu nonlinear boundary-value problem",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-bratu",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000012",
      "target_label": "Matrix-free VJP for distributed Bratu coefficients",
      "type": "references"
    },
    {
      "target": "NMA-C-000013",
      "target_label": "Crossing the Bratu fold with pseudo-arclength continuation",
      "type": "references"
    },
    {
      "target": "NMA-C-000014",
      "target_label": "Bratu sensitivity near the discrete fold",
      "type": "references"
    },
    {
      "target": "NMA-C-000015",
      "target_label": "Bratu comparisons of GN, LM and bounded least squares",
      "type": "references"
    },
    {
      "target": "NMA-C-000016",
      "target_label": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
      "type": "references"
    },
    {
      "target": "NMA-C-000017",
      "target_label": "Noise, model discrepancy and finite gamma paths",
      "type": "references"
    },
    {
      "target": "NMA-C-000062",
      "target_label": "Line search and trust regions from the same difficult starts",
      "type": "references"
    },
    {
      "target": "NMA-C-000073",
      "target_label": "Hessian-vector products and fixed-state versus implicit derivatives",
      "type": "references"
    },
    {
      "target": "NMA-C-000135",
      "target_label": "Original reverse-mode VJP and JVP/VJP duality",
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

# Bratu nonlinear boundary-value problem

Metadata record describing an atlas equation resource. The convention here is −u″=λ exp(u). Newton–Krylov checks cover residuals, refinement and inner-solver failures.

## Identity and scope

- Card ID: nma-equation-bratu
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/13
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

Bratu非線形境界値問題

ここでは−u″=λexp(u)の符号規約。Newton–Krylov法で残差・格子収束・内側線形解法の失敗を確認します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000012 — Matrix-free VJP for distributed Bratu coefficients
- NMA-C-000013 — Crossing the Bratu fold with pseudo-arclength continuation
- NMA-C-000014 — Bratu sensitivity near the discrete fold
- NMA-C-000015 — Bratu comparisons of GN, LM and bounded least squares
- NMA-C-000016 — Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products
- NMA-C-000017 — Noise, model discrepancy and finite gamma paths
- NMA-C-000062 — Line search and trust regions from the same difficult starts
- NMA-C-000073 — Hessian-vector products and fixed-state versus implicit derivatives
- NMA-C-000135 — Original reverse-mode VJP and JVP/VJP duality
