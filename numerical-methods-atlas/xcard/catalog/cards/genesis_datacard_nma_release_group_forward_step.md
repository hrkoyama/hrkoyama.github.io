---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the release group \"Mach-3 forward-facing step: lightweight 2D verification\". Evolve uniform Mach-3 flow with gamma=1.4 to T=4 in [0,3]×[0,1] excluding the step x≥.6,y<.2. Piecewise-constant HLL plus Heun on 60×20,120×40 and240×80 grids compares actual boundary-flux budgets including the step faces, admissibility and shock structure. No corner entropy or enthalpy correction is applied. Published edition: 2026-11-23. Fixed case identifiers: forward-step-m3."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/intro",
      "/atlas/records/0/edition",
      "/atlas/records/0/case_ids"
    ],
    "legacy_id": "forward-step",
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
      "en": "Mach-3 forward-facing step: lightweight 2D verification",
      "ja": "Mach 3前向きステップ：軽量な2次元検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for release-group forward-step. See the original record for evidence and limitations."
    },
    "records": [
      {
        "case_ids": [
          "forward-step-m3"
        ],
        "edition": "2026-11-23",
        "fields": [
          "fluid"
        ],
        "id": "forward-step",
        "independent_rerun_seconds": 44.84911637500045,
        "intro": {
          "en": "Evolve uniform Mach-3 flow with gamma=1.4 to T=4 in [0,3]×[0,1] excluding the step x≥.6,y<.2. Piecewise-constant HLL plus Heun on 60×20,120×40 and240×80 grids compares actual boundary-flux budgets including the step faces, admissibility and shock structure. No corner entropy or enthalpy correction is applied.",
          "ja": "γ=1.4、Mach 3の一様流を、[0,3]×[0,1]からx≥.6,y<.2の段差を除いた流路でT=4まで計算します。60×20・120×40・240×80の区分定数HLL＋Heunで、段差面を含む実際の境界流束収支・正値性・衝撃波構造を比較します。角でエントロピーやエンタルピーを修正する処理は使いません。"
        },
        "passed_tests": 24,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/forward-step/",
        "title": {
          "en": "Mach-3 forward-facing step: lightweight 2D verification",
          "ja": "Mach 3前向きステップ：軽量な2次元検証"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/forward-step/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/15",
        "record_sha256": "e114c2583c94a0f22ca73112236cd315ff0724d3ec906c506e2187b4113ac27f",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the release group \"Mach-3 forward-facing step: lightweight 2D verification\". Evolve uniform Mach-3 flow with gamma=1.4 to T=4 in [0,3]×[0,1] excluding the step x≥.6,y<.2. Piecewise-constant HLL plus Heun on 60×20,120×40 and240×80 grids compares actual boundary-flux budgets including the step faces, admissibility and shock structure. No corner entropy or enthalpy correction is applied. Published edition: 2026-11-23. Fixed case identifiers: forward-step-m3.",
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
      "title": "Mach-3 forward-facing step: lightweight 2D verification",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-forward-step"
    },
    "coverage": "Resource metadata for release-group forward-step. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_release_group_forward_step.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-forward-step-metadata"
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
        "dataset_summary": "NaN metadata entry for the release group \"Mach-3 forward-facing step: lightweight 2D verification\". Evolve uniform Mach-3 flow with gamma=1.4 to T=4 in [0,3]×[0,1] excluding the step x≥.6,y<.2. Piecewise-constant HLL plus Heun on 60×20,120×40 and240×80 grids compares actual boundary-flux budgets including the step faces, admissibility and shock structure. No corner entropy or enthalpy correction is applied. Published edition: 2026-11-23. Fixed case identifiers: forward-step-m3.",
        "keywords": [
          "release-group",
          "forward-step",
          "Mach 3前向きステップ：軽量な2次元検証",
          "Mach-3 forward-facing step: lightweight 2D verification",
          "nma-release-group-forward-step"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mach-3 forward-facing step: lightweight 2D verification",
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
  "id": "nma-release-group-forward-step",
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
    "forward-step",
    "Mach 3前向きステップ：軽量な2次元検証",
    "Mach-3 forward-facing step: lightweight 2D verification",
    "nma-release-group-forward-step"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Mach-3 forward-facing step: lightweight 2D verification",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-forward-step",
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

# Mach-3 forward-facing step: lightweight 2D verification

NaN metadata entry for the release group "Mach-3 forward-facing step: lightweight 2D verification". Evolve uniform Mach-3 flow with gamma=1.4 to T=4 in [0,3]×[0,1] excluding the step x≥.6,y<.2. Piecewise-constant HLL plus Heun on 60×20,120×40 and240×80 grids compares actual boundary-flux budgets including the step faces, admissibility and shock structure. No corner entropy or enthalpy correction is applied. Published edition: 2026-11-23. Fixed case identifiers: forward-step-m3.

## Identity and scope

- Card ID: nma-release-group-forward-step
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/15
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

Mach 3前向きステップ：軽量な2次元検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
