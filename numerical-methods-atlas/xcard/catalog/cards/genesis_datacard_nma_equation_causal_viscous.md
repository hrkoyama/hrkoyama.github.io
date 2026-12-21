---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. The second line only sketches Israel–Stewart-type relaxation; it is not a complete constitutive law. Distinguish first-order approaches such as BDNK without extra relaxation variables. Causality depends on the theory and equation of state. Literature-only.",
      "ja": "下段はIsrael–Stewart型の緩和を示す模式式で、完全な構成則ではありません。追加緩和変数を使わないBDNKなどの一階理論と区別します。因果性の条件は理論・状態方程式に依存し、文献解説のみです。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "causal-viscous",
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
      "en": "Causal relativistic viscous fluid",
      "ja": "因果的な相対論的粘性流体"
    },
    "original_metadata_description": {
      "en": "The second line only sketches Israel–Stewart-type relaxation; it is not a complete constitutive law. Distinguish first-order approaches such as BDNK without extra relaxation variables. Causality depends on the theory and equation of state. Literature-only.",
      "ja": "下段はIsrael–Stewart型の緩和を示す模式式で、完全な構成則ではありません。追加緩和変数を使わないBDNKなどの一階理論と区別します。因果性の条件は理論・状態方程式に依存し、文献解説のみです。"
    },
    "records": [
      {
        "chapter": "relativistic-hydrodynamics",
        "coverage_scope": "Literature review; no local relativistic solver.",
        "formula": [
          "\\nabla_\\mu T^{\\mu\\nu}=0,\\qquad T^{\\mu\\nu}=T_{\\rm ideal}^{\\mu\\nu}+\\Pi\\Delta^{\\mu\\nu}+\\pi^{\\mu\\nu}",
          "\\tau_\\pi D\\pi^{\\langle\\mu\\nu\\rangle}+\\pi^{\\mu\\nu}=\\pi_{\\rm NS}^{\\mu\\nu}+\\cdots"
        ],
        "group": "relativistic",
        "id": "causal-viscous",
        "name": {
          "en": "Causal relativistic viscous fluid",
          "ja": "因果的な相対論的粘性流体"
        },
        "note": {
          "en": "The second line only sketches Israel–Stewart-type relaxation; it is not a complete constitutive law. Distinguish first-order approaches such as BDNK without extra relaxation variables. Causality depends on the theory and equation of state. Literature-only.",
          "ja": "下段はIsrael–Stewart型の緩和を示す模式式で、完全な構成則ではありません。追加緩和変数を使わないBDNKなどの一階理論と区別します。因果性の条件は理論・状態方程式に依存し、文献解説のみです。"
        },
        "section": "a-parallel-19792019-branch-causal-viscous-fluid-theory",
        "status": "reading"
      }
    ],
    "related_cards": [],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/19",
        "record_sha256": "b585084394f5aa8dd951b19c978ac3018287a7770f40b68a94b9a21bbf924544",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "reading",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. The second line only sketches Israel–Stewart-type relaxation; it is not a complete constitutive law. Distinguish first-order approaches such as BDNK without extra relaxation variables. Causality depends on the theory and equation of state. Literature-only.",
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
      "title": "Causal relativistic viscous fluid",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-causal-viscous"
    },
    "coverage": "Resource metadata for equation causal-viscous. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_causal_viscous.md",
        "id": {
          "type": "local",
          "value": "nma-equation-causal-viscous-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. The second line only sketches Israel–Stewart-type relaxation; it is not a complete constitutive law. Distinguish first-order approaches such as BDNK without extra relaxation variables. Causality depends on the theory and equation of state. Literature-only.",
        "keywords": [
          "equation",
          "causal-viscous",
          "因果的な相対論的粘性流体",
          "Causal relativistic viscous fluid",
          "nma-equation-causal-viscous"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Causal relativistic viscous fluid",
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
  "id": "nma-equation-causal-viscous",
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
    "causal-viscous",
    "因果的な相対論的粘性流体",
    "Causal relativistic viscous fluid",
    "nma-equation-causal-viscous"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Causal relativistic viscous fluid",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-causal-viscous",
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

# Causal relativistic viscous fluid

Metadata record describing an atlas equation resource. The second line only sketches Israel–Stewart-type relaxation; it is not a complete constitutive law. Distinguish first-order approaches such as BDNK without extra relaxation variables. Causality depends on the theory and equation of state. Literature-only.

## Identity and scope

- Card ID: nma-equation-causal-viscous
- Record type: equation
- Status: reading

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/19
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

因果的な相対論的粘性流体

下段はIsrael–Stewart型の緩和を示す模式式で、完全な構成則ではありません。追加緩和変数を使わないBDNKなどの一階理論と区別します。因果性の条件は理論・状態方程式に依存し、文献解説のみです。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
