---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the release group \"Low-Mach isentropic vortex: preconditioned Roe flux verification\". The same 2D Euler isentropic-vortex family is evolved at background Mach numbers .1 and .01 on 16², 32² and 64² grids to T=.1. Both Roe variants use unlimited central primitive-variable MUSCL reconstruction and SSPRK(3,3); one preconditions numerical dissipation with a Miczek-type matrix. Physical time and acoustic CFL=.2 are retained. Published edition: 2026-11-23. Fixed case identifiers: low-mach-vortex. Tests reported by the existing release record: 35."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/intro",
      "/atlas/records/0/edition",
      "/atlas/records/0/case_ids",
      "/atlas/records/0/passed_tests"
    ],
    "legacy_id": "low-mach",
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
      "en": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
      "ja": "低Mach等エントロピー渦：前処理Roe流束の軽量検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for release-group low-mach. See the original record for evidence and limitations."
    },
    "records": [
      {
        "case_ids": [
          "low-mach-vortex"
        ],
        "edition": "2026-11-23",
        "fields": [
          "fluid"
        ],
        "id": "low-mach",
        "independent_rerun_seconds": 4.528299290999712,
        "intro": {
          "en": "The same 2D Euler isentropic-vortex family is evolved at background Mach numbers .1 and .01 on 16², 32² and 64² grids to T=.1. Both Roe variants use unlimited central primitive-variable MUSCL reconstruction and SSPRK(3,3); one preconditions numerical dissipation with a Miczek-type matrix. Physical time and acoustic CFL=.2 are retained.",
          "ja": "同じ2次元Euler等エントロピー渦を、背景Mach数.1/.01、16²・32²・64²、T=.1で計算します。両流束に無制限の中心primitive MUSCL再構築を用い、通常Roeと数値散逸をMiczek系行列で前処理するRoeをSSPRK(3,3)で比較します。物理時間項と音響CFL=.2を保つ限定例です。"
        },
        "passed_tests": 35,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/low-mach/",
        "title": {
          "en": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
          "ja": "低Mach等エントロピー渦：前処理Roe流束の軽量検証"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/low-mach/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/16",
        "record_sha256": "88a604919f735bf97d2a33c2f2775053f406f27cff876d6466d289675c90b231",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the release group \"Low-Mach isentropic vortex: preconditioned Roe flux verification\". The same 2D Euler isentropic-vortex family is evolved at background Mach numbers .1 and .01 on 16², 32² and 64² grids to T=.1. Both Roe variants use unlimited central primitive-variable MUSCL reconstruction and SSPRK(3,3); one preconditions numerical dissipation with a Miczek-type matrix. Physical time and acoustic CFL=.2 are retained. Published edition: 2026-11-23. Fixed case identifiers: low-mach-vortex. Tests reported by the existing release record: 35.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-low-mach"
    },
    "coverage": "Resource metadata for release-group low-mach. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_release_group_low_mach.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-low-mach-metadata"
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
        "dataset_summary": "NaN metadata entry for the release group \"Low-Mach isentropic vortex: preconditioned Roe flux verification\". The same 2D Euler isentropic-vortex family is evolved at background Mach numbers .1 and .01 on 16², 32² and 64² grids to T=.1. Both Roe variants use unlimited central primitive-variable MUSCL reconstruction and SSPRK(3,3); one preconditions numerical dissipation with a Miczek-type matrix. Physical time and acoustic CFL=.2 are retained. Published edition: 2026-11-23. Fixed case identifiers: low-mach-vortex. Tests reported by the existing release record: 35.",
        "keywords": [
          "release-group",
          "low-mach",
          "低Mach等エントロピー渦：前処理Roe流束の軽量検証",
          "Low-Mach isentropic vortex: preconditioned Roe flux verification",
          "nma-release-group-low-mach"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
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
  "id": "nma-release-group-low-mach",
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
    "release-group",
    "low-mach",
    "低Mach等エントロピー渦：前処理Roe流束の軽量検証",
    "Low-Mach isentropic vortex: preconditioned Roe flux verification",
    "nma-release-group-low-mach"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-low-mach",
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

# Low-Mach isentropic vortex: preconditioned Roe flux verification

NaN metadata entry for the release group "Low-Mach isentropic vortex: preconditioned Roe flux verification". The same 2D Euler isentropic-vortex family is evolved at background Mach numbers .1 and .01 on 16², 32² and 64² grids to T=.1. Both Roe variants use unlimited central primitive-variable MUSCL reconstruction and SSPRK(3,3); one preconditions numerical dissipation with a Miczek-type matrix. Physical time and acoustic CFL=.2 are retained. Published edition: 2026-11-23. Fixed case identifiers: low-mach-vortex. Tests reported by the existing release record: 35.

## Identity and scope

- Card ID: nma-release-group-low-mach
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/16
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

低Mach等エントロピー渦：前処理Roe流束の軽量検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
