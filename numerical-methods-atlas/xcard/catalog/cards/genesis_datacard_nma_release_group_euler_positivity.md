---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the release group \"Euler double rarefaction: positivity at every stage\". A one-dimensional MUSCL finite-volume Euler double rarefaction combines Lax–Friedrichs fluxes, SSPRK(3,3) and mean-preserving positive-state scaling at each stage. Check the admissible CFL, density/pressure in cell means and face states, and conservation budgets from actual shared boundary fluxes separately. Published edition: 2026-11-23-r2. Fixed case identifiers: euler-double-rarefaction-positivity. Tests reported by the existing release record: 27."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/intro",
      "/atlas/records/0/edition",
      "/atlas/records/0/case_ids",
      "/atlas/records/0/passed_tests"
    ],
    "legacy_id": "euler-positivity",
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
      "en": "Euler double rarefaction: positivity at every stage",
      "ja": "Euler二重膨張波：段階ごとの正値性"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for release-group euler-positivity. See the original record for evidence and limitations."
    },
    "records": [
      {
        "case_ids": [
          "euler-double-rarefaction-positivity"
        ],
        "edition": "2026-11-23-r2",
        "fields": [
          "fluid"
        ],
        "id": "euler-positivity",
        "independent_rerun_seconds": 1.218600874999538,
        "intro": {
          "en": "A one-dimensional MUSCL finite-volume Euler double rarefaction combines Lax–Friedrichs fluxes, SSPRK(3,3) and mean-preserving positive-state scaling at each stage. Check the admissible CFL, density/pressure in cell means and face states, and conservation budgets from actual shared boundary fluxes separately.",
          "ja": "強い二重膨張波を1次元MUSCL有限体積法・Lax–Friedrichs流束・SSPRK(3,3)で解きます。平均を保つ正値状態スケーリングを各段に接続し、許容CFL、セル平均と再構成面の密度・圧力、共有境界流束による保存収支を分けて確認します。"
        },
        "passed_tests": 27,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/euler-positivity/",
        "title": {
          "en": "Euler double rarefaction: positivity at every stage",
          "ja": "Euler二重膨張波：段階ごとの正値性"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/euler-positivity/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/18",
        "record_sha256": "7de05fdcc2a493d27eae7781c9bb182c6e1cb1adc19b3c720acec4590c7cca9f",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the release group \"Euler double rarefaction: positivity at every stage\". A one-dimensional MUSCL finite-volume Euler double rarefaction combines Lax–Friedrichs fluxes, SSPRK(3,3) and mean-preserving positive-state scaling at each stage. Check the admissible CFL, density/pressure in cell means and face states, and conservation budgets from actual shared boundary fluxes separately. Published edition: 2026-11-23-r2. Fixed case identifiers: euler-double-rarefaction-positivity. Tests reported by the existing release record: 27.",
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
      "title": "Euler double rarefaction: positivity at every stage",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-euler-positivity"
    },
    "coverage": "Resource metadata for release-group euler-positivity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_release_group_euler_positivity.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-euler-positivity-metadata"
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
        "dataset_summary": "NaN metadata entry for the release group \"Euler double rarefaction: positivity at every stage\". A one-dimensional MUSCL finite-volume Euler double rarefaction combines Lax–Friedrichs fluxes, SSPRK(3,3) and mean-preserving positive-state scaling at each stage. Check the admissible CFL, density/pressure in cell means and face states, and conservation budgets from actual shared boundary fluxes separately. Published edition: 2026-11-23-r2. Fixed case identifiers: euler-double-rarefaction-positivity. Tests reported by the existing release record: 27.",
        "keywords": [
          "release-group",
          "euler-positivity",
          "Euler二重膨張波：段階ごとの正値性",
          "Euler double rarefaction: positivity at every stage",
          "nma-release-group-euler-positivity"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Euler double rarefaction: positivity at every stage",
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
  "id": "nma-release-group-euler-positivity",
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
    "euler-positivity",
    "Euler二重膨張波：段階ごとの正値性",
    "Euler double rarefaction: positivity at every stage",
    "nma-release-group-euler-positivity"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Euler double rarefaction: positivity at every stage",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-euler-positivity",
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

# Euler double rarefaction: positivity at every stage

NaN metadata entry for the release group "Euler double rarefaction: positivity at every stage". A one-dimensional MUSCL finite-volume Euler double rarefaction combines Lax–Friedrichs fluxes, SSPRK(3,3) and mean-preserving positive-state scaling at each stage. Check the admissible CFL, density/pressure in cell means and face states, and conservation budgets from actual shared boundary fluxes separately. Published edition: 2026-11-23-r2. Fixed case identifiers: euler-double-rarefaction-positivity. Tests reported by the existing release record: 27.

## Identity and scope

- Card ID: nma-release-group-euler-positivity
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/18
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

Euler二重膨張波：段階ごとの正値性



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
