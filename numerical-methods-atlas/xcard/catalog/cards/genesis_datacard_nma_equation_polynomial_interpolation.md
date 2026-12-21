---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding.",
      "ja": "閉形式重みと丸め節点の表現差、補間誤差と演算丸めを分けます。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "polynomial-interpolation",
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
      "en": "Polynomial interpolation on stored nodes",
      "ja": "格納節点の多項式補間"
    },
    "original_metadata_description": {
      "en": "Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding.",
      "ja": "閉形式重みと丸め節点の表現差、補間誤差と演算丸めを分けます。"
    },
    "records": [
      {
        "chapter": "validation-approximation-controls",
        "coverage_scope": "Fixed educational inputs only; inspect the release-specific assumptions, references and limits.",
        "formula": [
          "P_n(x_j)=y_j,\\quad P_n\\in\\mathcal P_n",
          "R(x)=\\frac{\\sum_jw_jy_j/(x-x_j)}{\\sum_jw_j/(x-x_j)}"
        ],
        "group": "algebraic",
        "id": "polynomial-interpolation",
        "name": {
          "en": "Polynomial interpolation on stored nodes",
          "ja": "格納節点の多項式補間"
        },
        "note": {
          "en": "Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding.",
          "ja": "閉形式重みと丸め節点の表現差、補間誤差と演算丸めを分けます。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "runge-barycentric-clenshaw"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000141"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/81",
        "record_sha256": "1452c837bd70b68ca3659341c17e05e762c0a015de1b9a329921d738f72dec8d",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding.",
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
      "title": "Polynomial interpolation on stored nodes",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-polynomial-interpolation"
    },
    "coverage": "Resource metadata for equation polynomial-interpolation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_polynomial_interpolation.md",
        "id": {
          "type": "local",
          "value": "nma-equation-polynomial-interpolation-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding.",
        "keywords": [
          "equation",
          "polynomial-interpolation",
          "格納節点の多項式補間",
          "Polynomial interpolation on stored nodes",
          "nma-equation-polynomial-interpolation"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Polynomial interpolation on stored nodes",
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
  "id": "nma-equation-polynomial-interpolation",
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
    "polynomial-interpolation",
    "格納節点の多項式補間",
    "Polynomial interpolation on stored nodes",
    "nma-equation-polynomial-interpolation"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Polynomial interpolation on stored nodes",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-polynomial-interpolation",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000141",
      "target_label": "Runge interpolation: nodes, representation and rounding",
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

# Polynomial interpolation on stored nodes

Metadata record describing an atlas equation resource. Separate closed-weight representation on rounded nodes, interpolation error and evaluation rounding.

## Identity and scope

- Card ID: nma-equation-polynomial-interpolation
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/81
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

格納節点の多項式補間

閉形式重みと丸め節点の表現差、補間誤差と演算丸めを分けます。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000141 — Runge interpolation: nodes, representation and rounding
