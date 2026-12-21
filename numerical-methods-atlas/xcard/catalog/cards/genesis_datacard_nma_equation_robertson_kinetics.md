---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas equation resource. Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.",
      "ja": "3成分の硬い反応ODEと、保存則を代数式に置き換えたindex-1 DAEを区別して比較します。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "robertson-kinetics",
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
      "en": "Robertson chemical kinetics",
      "ja": "Robertson反応系"
    },
    "original_metadata_description": {
      "en": "Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.",
      "ja": "3成分の硬い反応ODEと、保存則を代数式に置き換えたindex-1 DAEを区別して比較します。"
    },
    "records": [
      {
        "chapter": "stiff-integration",
        "coverage_scope": "Fixed educational models; see each release for inputs, reference qualification and limits.",
        "execution_scope": {
          "en": "Fixed three-species Robertson examples cover a short-time ODE and a conservation DAE on a prescribed coarse schedule. The DAE unmet temporal accuracy/refinement targets remain visible.",
          "ja": "3成分の固定Robertson反応系を、短い時区間のODEと固定した粗い刻みの保存則DAEで検証します。DAEの未達の時間精度・収束目標もそのまま表示します。"
        },
        "formula": [
          "\\dot y_1=-0.04y_1+10^4y_2y_3,\\quad\\dot y_2=0.04y_1-10^4y_2y_3-3\\times10^7y_2^2,\\quad\\dot y_3=3\\times10^7y_2^2",
          "y_1+y_2+y_3=1"
        ],
        "formula_source": {
          "case_id": "robertson-stiff-kinetics",
          "derivation_note": {
            "en": "Substitute the first RHS into the second to expand the reaction terms. Summing the three equations gives zero; initial total one yields y1+y2+y3=1. The DAE example separately validates that conservation form.",
            "ja": "出典の第2式に第1式を代入して反応項を展開しています。3式の和が0なので、初期総量1から保存式 y1+y2+y3=1 を得ます。DAE例はその保存式を別に検証します。"
          },
          "json_pointer": "/0/formulas/0",
          "kind": "verified-supplement",
          "path": "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json",
          "sha256": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "source_formula": "\\dot y_1=-0.04y_1+10^4y_2y_3,\\quad\\dot y_2=-\\dot y_1-3\\!\\times\\!10^7y_2^2,\\quad\\dot y_3=3\\!\\times\\!10^7y_2^2"
        },
        "group": "biology",
        "id": "robertson-kinetics",
        "name": {
          "en": "Robertson chemical kinetics",
          "ja": "Robertson反応系"
        },
        "note": {
          "en": "Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.",
          "ja": "3成分の硬い反応ODEと、保存則を代数式に置き換えたindex-1 DAEを区別して比較します。"
        },
        "status": "local-example",
        "supplemental_examples": [
          "robertson-stiff-kinetics",
          "robertson-conservation-dae"
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000137",
      "NMA-C-000138"
    ],
    "resource_kind": "equation",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-equations.json",
        "pointer": "/equations/72",
        "record_sha256": "634726db262b275deeed86cbbf640d97b5cf562a51d33ad0921cff22cb9a5537",
        "sha256": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
        "url": "https://hrkoyama.github.io/catalog/atlas-equations.json"
      }
    ],
    "status": "local-example",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas equation resource. Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.",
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
      "title": "Robertson chemical kinetics",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-robertson-kinetics"
    },
    "coverage": "Resource metadata for equation robertson-kinetics. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_equation_robertson_kinetics.md",
        "id": {
          "type": "local",
          "value": "nma-equation-robertson-kinetics-metadata"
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
        "dataset_summary": "Metadata record describing an atlas equation resource. Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.",
        "keywords": [
          "equation",
          "robertson-kinetics",
          "Robertson反応系",
          "Robertson chemical kinetics",
          "nma-equation-robertson-kinetics"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Robertson chemical kinetics",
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
  "id": "nma-equation-robertson-kinetics",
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
    "robertson-kinetics",
    "Robertson反応系",
    "Robertson chemical kinetics",
    "nma-equation-robertson-kinetics"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Robertson chemical kinetics",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-equation-robertson-kinetics",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000137",
      "target_label": "Robertson conservation DAE and stored official IDA values",
      "type": "references"
    },
    {
      "target": "NMA-C-000138",
      "target_label": "Robertson kinetics: initial stiffness and actual error",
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

# Robertson chemical kinetics

Metadata record describing an atlas equation resource. Distinguish the stiff three-species ODE from an index-one DAE obtained by replacing one equation with conservation.

## Identity and scope

- Card ID: nma-equation-robertson-kinetics
- Record type: equation
- Status: local-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-equations.json

- JSON pointer: /equations/72
- Source SHA256: ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8

## 日本語

Robertson反応系

3成分の硬い反応ODEと、保存則を代数式に置き換えたindex-1 DAEを区別して比較します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000137 — Robertson conservation DAE and stored official IDA values
- NMA-C-000138 — Robertson kinetics: initial stiffness and actual error
