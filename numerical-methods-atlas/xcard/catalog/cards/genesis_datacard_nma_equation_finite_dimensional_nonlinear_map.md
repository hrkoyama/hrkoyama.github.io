---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points.",
      "ja": "有限の代数写像に対する根・JVP/VJP・HVP・分岐規約です。nは空間次元ではなく変数数で、非滑らか点に古典微分を強制しません。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "finite-dimensional-nonlinear-map",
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
      "en": "Finite-dimensional nonlinear maps, roots and differential actions",
      "ja": "有限次元非線形写像・根と微分作用"
    },
    "original_metadata_description": {
      "en": "Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points.",
      "ja": "有限の代数写像に対する根・JVP/VJP・HVP・分岐規約です。nは空間次元ではなく変数数で、非滑らか点に古典微分を強制しません。"
    },
    "records": [
      {
        "bounds": [],
        "chapter": "validation-reverse-higher-ad",
        "coverage_scope": "Only the fixed root/product/implicit-scalar/piecewise maps in these releases; Bratu discretizations are separately related1Dmodel context. No general AD framework or universal nonsmooth derivative.",
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "execution_scope": {
          "en": "Fixed Rosenbrock/small-Bratu globalization, rectangular repeated-gather/broadcast maps, fixed-state HVPs, positive implicit rules and literal stopping conventions.",
          "ja": "Rosenbrock/小Bratuの大域化、重複gather/broadcast矩形写像、固定HVP、正枝陰関数則とliteral停止規約。"
        },
        "formula": [
          "F:\\mathbb R^n\\longrightarrow\\mathbb R^m",
          "F(x)=0\\quad(m=n\\text{ for root controls})",
          "J(x)v=DF(x)[v],\\quad J(x)^\\top w",
          "H_f(x)v=D(\\nabla f)(x)[v]\\quad(f\\text{ twice differentiable})"
        ],
        "group": "algebraic",
        "id": "finite-dimensional-nonlinear-map",
        "name": {
          "en": "Finite-dimensional nonlinear maps, roots and differential actions",
          "ja": "有限次元非線形写像・根と微分作用"
        },
        "note": {
          "en": "Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points.",
          "ja": "有限の代数写像に対する根・JVP/VJP・HVP・分岐規約です。nは空間次元ではなく変数数で、非滑らか点に古典微分を強制しません。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "globalization-difficult-starts",
          "reverse-vjp-duality",
          "hessian-vector-products",
          "kink-branch-derivatives"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000062",
      "NMA-C-000073",
      "NMA-C-000084",
      "NMA-C-000135"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/70",
        "record_sha256": "da0cbd7d2c91892ba8386fcdbf8bfd55b20f8c010137307cab963c7634be1c41",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points.",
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
      "title": "Finite-dimensional nonlinear maps, roots and differential actions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-finite-dimensional-nonlinear-map"
    },
    "coverage": "Resource metadata for equation finite-dimensional-nonlinear-map. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_finite_dimensional_nonlinear_map.md",
        "id": {
          "type": "local",
          "value": "nma-equation-finite-dimensional-nonlinear-map-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points.",
        "keywords": [
          "equation",
          "finite-dimensional-nonlinear-map",
          "有限次元非線形写像・根と微分作用",
          "Finite-dimensional nonlinear maps, roots and differential actions",
          "nma-equation-finite-dimensional-nonlinear-map"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Finite-dimensional nonlinear maps, roots and differential actions",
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
  "id": "nma-equation-finite-dimensional-nonlinear-map",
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
    "finite-dimensional-nonlinear-map",
    "有限次元非線形写像・根と微分作用",
    "Finite-dimensional nonlinear maps, roots and differential actions",
    "nma-equation-finite-dimensional-nonlinear-map"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Finite-dimensional nonlinear maps, roots and differential actions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-finite-dimensional-nonlinear-map",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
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
      "target": "NMA-C-000084",
      "target_label": "Derivative scope at kinks, branches and stopping decisions",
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

# Finite-dimensional nonlinear maps, roots and differential actions

Metadata record describing an atlas equation resource. Roots, JVP/VJP, HVP and branch conventions for finite algebraic maps. The variable count n is not a spatial dimension, and a classical derivative is not imposed at nonsmooth points.

## Identity and scope

- Card ID: nma-equation-finite-dimensional-nonlinear-map
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/70
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

有限次元非線形写像・根と微分作用

有限の代数写像に対する根・JVP/VJP・HVP・分岐規約です。nは空間次元ではなく変数数で、非滑らか点に古典微分を強制しません。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000062 — Line search and trust regions from the same difficult starts
- NMA-C-000073 — Hessian-vector products and fixed-state versus implicit derivatives
- NMA-C-000084 — Derivative scope at kinks, branches and stopping decisions
- NMA-C-000135 — Original reverse-mode VJP and JVP/VJP duality
