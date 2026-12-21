---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Read about Acoustic Roe entropy correction, follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
      "ja": "「Roe音響波のエントロピー修正」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "entropy-fix",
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
      "en": "Acoustic Roe entropy correction",
      "ja": "Roe音響波のエントロピー修正"
    },
    "original_metadata_description": {
      "en": "Read about Acoustic Roe entropy correction, follow the original references and inspect related educational code and checks.",
      "ja": "「Roe音響波のエントロピー修正」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
    },
    "records": [
      {
        "aliases": [
          "entropy fix",
          "エントロピー修正",
          "エントロピーフィックス",
          "Roe entropy fix",
          "Roeエントロピー修正"
        ],
        "assumptions": null,
        "boundary_conditions": null,
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "advection",
          "roe_properties",
          "riemann"
        ],
        "group": {
          "en": "Riemann fluxes & corrections",
          "id": "flux",
          "ja": "数値流束と衝撃波"
        },
        "id": "entropy-fix",
        "limitations": {
          "en": "See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
          "ja": "対象方程式・境界条件・検証の範囲は解説章と各コードを確認してください。教育用例は汎用ソルバーの完成を意味しません。"
        },
        "metadata_review": {
          "level": "chapter-linked; detailed method-specific curation in progress",
          "on": "2026-11-21"
        },
        "name": {
          "en": "Acoustic Roe entropy correction",
          "ja": "Roe音響波のエントロピー修正"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/low-mach-preconditioning/#transonic-entropy-fix",
          "ja": "/numerical-methods-atlas/ja/read/low-mach-preconditioning/#transonic-entropy-fix"
        },
        "references": [
          {
            "label": "Preconditioned methods for solving the incompressible and low speed compressible equations (1987)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/0021-9991(87)90084-2"
          },
          {
            "label": "Time dependent calculations using multigrid, with applications to unsteady flows past airfoils and wings (1991)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.2514/6.1991-1596"
          },
          {
            "label": "Approximate Riemann solvers, parameter vectors, and difference schemes (1981)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/0021-9991(81)90128-5"
          },
          {
            "label": "On Godunov-Type Methods for Gas Dynamics (1988)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1137/0725021"
          },
          {
            "label": "On Godunov-type methods near low densities (1991)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/0021-9991(91)90211-3"
          },
          {
            "label": "Very simple, carbuncle-free, boundary-layer-resolving, rotated-hybrid Riemann solvers (2008)",
            "scope": "Cited by the linked chapter; inspect its source-review notes before treating this as a method-specific derivation.",
            "url": "https://doi.org/10.1016/j.jcp.2007.11.003"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Read about Acoustic Roe entropy correction, follow the original references and inspect related educational code and checks.",
          "ja": "「Roe音響波のエントロピー修正」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。"
        },
        "test_files": [
          "test_shock_priority",
          "test_numerics"
        ],
        "units": null
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/18",
        "record_sha256": "cc6924208f8f3201b2cde42d349d0b98fbffcd5dc1d87135fb4e8b3f66a40b88",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/low-mach-preconditioning/#transonic-entropy-fix",
      "ja": "/numerical-methods-atlas/ja/read/low-mach-preconditioning/#transonic-entropy-fix"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Read about Acoustic Roe entropy correction, follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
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
      "title": "Acoustic Roe entropy correction",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-entropy-fix"
    },
    "coverage": "Resource metadata for method entropy-fix. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_entropy_fix.md",
        "id": {
          "type": "local",
          "value": "nma-method-entropy-fix-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Read about Acoustic Roe entropy correction, follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.",
        "keywords": [
          "method",
          "entropy-fix",
          "Roe音響波のエントロピー修正",
          "Acoustic Roe entropy correction",
          "entropy fix",
          "エントロピー修正",
          "エントロピーフィックス",
          "Roe entropy fix",
          "Roeエントロピー修正",
          "nma-method-entropy-fix"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Acoustic Roe entropy correction",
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
  "id": "nma-method-entropy-fix",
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
    "entropy-fix",
    "Roe音響波のエントロピー修正",
    "Acoustic Roe entropy correction",
    "entropy fix",
    "エントロピー修正",
    "エントロピーフィックス",
    "Roe entropy fix",
    "Roeエントロピー修正",
    "nma-method-entropy-fix"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Acoustic Roe entropy correction",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-entropy-fix",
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

# Acoustic Roe entropy correction

Metadata record describing an atlas method resource. Read about Acoustic Roe entropy correction, follow the original references and inspect related educational code and checks. See the chapter and implementation for equations, boundaries and checked scope. Educational examples are not complete general-purpose solvers.

## Identity and scope

- Card ID: nma-method-entropy-fix
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/18
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Roe音響波のエントロピー修正

「Roe音響波のエントロピー修正」の考え方と適用範囲を、解説章・一次文献・関連する教育用コードからたどります。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
