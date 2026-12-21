---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. A chemical feed/decay model whose spatial extension supports diverse spot and wave patterns. 1983 is the well-mixed CSTR source; Pearson 1993 is the spatial pattern reference. Spot division does not by itself demonstrate cell division or a linear Turing instability. Literature-only.",
      "ja": "流入・除去を持つ自己触媒反応拡散。斑点分裂の画像だけで細胞分裂や線形Turing不安定性とは判定しません。 文献解説のみ。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "bio-gray-scott",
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
      "en": "Gray–Scott spatial autocatalysis",
      "ja": "Gray–Scott空間自己触媒反応"
    },
    "original_metadata_description": {
      "en": "A chemical feed/decay model whose spatial extension supports diverse spot and wave patterns. 1983 is the well-mixed CSTR source; Pearson 1993 is the spatial pattern reference. Spot division does not by itself demonstrate cell division or a linear Turing instability. Literature-only.",
      "ja": "流入・除去を持つ自己触媒反応拡散。斑点分裂の画像だけで細胞分裂や線形Turing不安定性とは判定しません。 文献解説のみ。"
    },
    "records": [
      {
        "chapter": "biological-models",
        "coverage_scope": "1983 is the well-mixed CSTR source; Pearson 1993 is the spatial pattern reference. Spot division does not by itself demonstrate cell division or a linear Turing instability.",
        "formula": [
          "u_t=D_u\\Delta u-uv^2+F(1-u)",
          "v_t=D_v\\Delta v+uv^2-(F+k)v"
        ],
        "formula_source": {
          "model_id": "gray-scott",
          "path": "numerical-methods-atlas/assets/biological-models.json"
        },
        "group": "biology",
        "id": "bio-gray-scott",
        "name": {
          "en": "Gray–Scott spatial autocatalysis",
          "ja": "Gray–Scott空間自己触媒反応"
        },
        "note": {
          "en": "A chemical feed/decay model whose spatial extension supports diverse spot and wave patterns. 1983 is the well-mixed CSTR source; Pearson 1993 is the spatial pattern reference. Spot division does not by itself demonstrate cell division or a linear Turing instability. Literature-only.",
          "ja": "流入・除去を持つ自己触媒反応拡散。斑点分裂の画像だけで細胞分裂や線形Turing不安定性とは判定しません。 文献解説のみ。"
        },
        "section": "19-1983-grayscott-spatial-autocatalysis",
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
        "pointer": "/equations/38",
        "record_sha256": "bf29607e5232b158edd8796876e63017f4b66bec9a8abc75479f714446acd903",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "reading",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. A chemical feed/decay model whose spatial extension supports diverse spot and wave patterns. 1983 is the well-mixed CSTR source; Pearson 1993 is the spatial pattern reference. Spot division does not by itself demonstrate cell division or a linear Turing instability. Literature-only.",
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
      "title": "Gray–Scott spatial autocatalysis",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-bio-gray-scott"
    },
    "coverage": "Resource metadata for equation bio-gray-scott. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_bio_gray_scott.md",
        "id": {
          "type": "local",
          "value": "nma-equation-bio-gray-scott-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. A chemical feed/decay model whose spatial extension supports diverse spot and wave patterns. 1983 is the well-mixed CSTR source; Pearson 1993 is the spatial pattern reference. Spot division does not by itself demonstrate cell division or a linear Turing instability. Literature-only.",
        "keywords": [
          "equation",
          "bio-gray-scott",
          "Gray–Scott空間自己触媒反応",
          "Gray–Scott spatial autocatalysis",
          "nma-equation-bio-gray-scott"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Gray–Scott spatial autocatalysis",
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
  "id": "nma-equation-bio-gray-scott",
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
    "bio-gray-scott",
    "Gray–Scott空間自己触媒反応",
    "Gray–Scott spatial autocatalysis",
    "nma-equation-bio-gray-scott"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Gray–Scott spatial autocatalysis",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-bio-gray-scott",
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

# Gray–Scott spatial autocatalysis

Metadata record describing an atlas equation resource. A chemical feed/decay model whose spatial extension supports diverse spot and wave patterns. 1983 is the well-mixed CSTR source; Pearson 1993 is the spatial pattern reference. Spot division does not by itself demonstrate cell division or a linear Turing instability. Literature-only.

## Identity and scope

- Card ID: nma-equation-bio-gray-scott
- Record type: equation
- Status: reading

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/38
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

Gray–Scott空間自己触媒反応

流入・除去を持つ自己触媒反応拡散。斑点分裂の画像だけで細胞分裂や線形Turing不安定性とは判定しません。 文献解説のみ。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
