---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver.",
      "ja": "整合初期化と微分・代数残差を扱う小規模な固定例です。一般DAEソルバーの完成を意味しません。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "index-one-dae",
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
      "en": "Semi-explicit index-one DAE",
      "ja": "半陽的index-1 DAE"
    },
    "original_metadata_description": {
      "en": "Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver.",
      "ja": "整合初期化と微分・代数残差を扱う小規模な固定例です。一般DAEソルバーの完成を意味しません。"
    },
    "records": [
      {
        "chapter": "dae",
        "coverage_scope": "Fixed educational models; see each release for inputs, reference qualification and limits.",
        "formula": [
          "\\dot y=f(t,y,z),\\qquad0=g(t,y,z),\\qquad\\det g_z\\ne0"
        ],
        "group": "physical",
        "id": "index-one-dae",
        "name": {
          "en": "Semi-explicit index-one DAE",
          "ja": "半陽的index-1 DAE"
        },
        "note": {
          "en": "Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver.",
          "ja": "整合初期化と微分・代数残差を扱う小規模な固定例です。一般DAEソルバーの完成を意味しません。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "index1-dae-consistent-initialization",
          "robertson-conservation-dae"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000078",
      "NMA-C-000137"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/76",
        "record_sha256": "074e94dc3c5b5f365579eece7dc5481842ba440bbe9371d6f919e4b2ffe8b21b",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver.",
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
      "title": "Semi-explicit index-one DAE",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-index-one-dae"
    },
    "coverage": "Resource metadata for equation index-one-dae. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_index_one_dae.md",
        "id": {
          "type": "local",
          "value": "nma-equation-index-one-dae-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver.",
        "keywords": [
          "equation",
          "index-one-dae",
          "半陽的index-1 DAE",
          "Semi-explicit index-one DAE",
          "nma-equation-index-one-dae"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Semi-explicit index-one DAE",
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
  "id": "nma-equation-index-one-dae",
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
    "index-one-dae",
    "半陽的index-1 DAE",
    "Semi-explicit index-one DAE",
    "nma-equation-index-one-dae"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Semi-explicit index-one DAE",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-index-one-dae",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000078",
      "target_label": "Consistent initialization and discrete residuals for an index-one DAE",
      "type": "references"
    },
    {
      "target": "NMA-C-000137",
      "target_label": "Robertson conservation DAE and stored official IDA values",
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

# Semi-explicit index-one DAE

Metadata record describing an atlas equation resource. Small fixed examples expose consistent initialization and separate differential/algebraic residuals; this is not a general-purpose DAE solver.

## Identity and scope

- Card ID: nma-equation-index-one-dae
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/76
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

半陽的index-1 DAE

整合初期化と微分・代数残差を扱う小規模な固定例です。一般DAEソルバーの完成を意味しません。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000078 — Consistent initialization and discrete residuals for an index-one DAE
- NMA-C-000137 — Robertson conservation DAE and stored official IDA values
