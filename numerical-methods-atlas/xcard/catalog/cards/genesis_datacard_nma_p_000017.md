---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Brio–Wu shock tube\". Problem family: mhd. Published availability label: saved-output. Related fixed execution: Brio–Wu against an independent HLLD implementation. Related execution scope (not a general validation claim): Brio–Wu against an independent HLLD implementation: Compare the published HLLD-MC finite-volume code with Brio–Wu reference data independently produced by Athena++ at a pinned commit."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "card:NMA-C-000018#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000017",
      "kind": "problem",
      "legacy_ids": [
        "brio-wu"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000017/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "19996b25561ccc163c4da4344889cd04021a83ff052d9a7a57ef5303fb8f2762"
            }
          ],
          "label": {
            "en": "Brio–Wu shock tube",
            "ja": "Brio–Wu衝撃波管"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "brio-wu",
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
      "en": "Brio–Wu shock tube",
      "ja": "Brio–Wu衝撃波管"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem brio-wu. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "mhd",
        "evidence": [
          {
            "json_pointer": "/brio_wu",
            "path": "numerical-methods-atlas/assets/mhd-tests/mhd-tests.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/mhd/results/result.json",
            "where": {
              "id": "brio-independent"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/mhd/results/brio-independent.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/mhd/verification.json"
          }
        ],
        "group": "mhd",
        "id": "brio-wu",
        "name": {
          "en": "Brio–Wu shock tube",
          "ja": "Brio–Wu衝撃波管"
        },
        "supplemental_examples": [
          {
            "id": "brio-independent",
            "name": {
              "en": "Brio–Wu against an independent HLLD implementation",
              "ja": "Brio–Wu：別実装HLLDとの照合"
            },
            "url": "/numerical-methods-atlas/validation/brio-independent/"
          }
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000018"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/25",
        "record_sha256": "44f8a16d95f263f21cac61ce807184d737528af209616c80498a6c8be0c56653",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Brio–Wu shock tube\". Problem family: mhd. Published availability label: saved-output. Related fixed execution: Brio–Wu against an independent HLLD implementation. Related execution scope (not a general validation claim): Brio–Wu against an independent HLLD implementation: Compare the published HLLD-MC finite-volume code with Brio–Wu reference data independently produced by Athena++ at a pinned commit.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Brio–Wu shock tube",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000017"
    },
    "coverage": "Resource metadata for problem brio-wu. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000017.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000017-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Brio–Wu shock tube\". Problem family: mhd. Published availability label: saved-output. Related fixed execution: Brio–Wu against an independent HLLD implementation. Related execution scope (not a general validation claim): Brio–Wu against an independent HLLD implementation: Compare the published HLLD-MC finite-volume code with Brio–Wu reference data independently produced by Athena++ at a pinned commit.",
        "keywords": [
          "problem",
          "brio-wu",
          "Brio–Wu衝撃波管",
          "Brio–Wu shock tube",
          "NMA-P-000017"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Brio–Wu shock tube",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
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
  "id": "NMA-P-000017",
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
    "problem",
    "brio-wu",
    "Brio–Wu衝撃波管",
    "Brio–Wu shock tube",
    "NMA-P-000017"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Brio–Wu shock tube",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000017",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000018",
      "target_label": "Brio–Wu against an independent HLLD implementation",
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

# Brio–Wu shock tube

NaN metadata entry for the problem "Brio–Wu shock tube". Problem family: mhd. Published availability label: saved-output. Related fixed execution: Brio–Wu against an independent HLLD implementation. Related execution scope (not a general validation claim): Brio–Wu against an independent HLLD implementation: Compare the published HLLD-MC finite-volume code with Brio–Wu reference data independently produced by Athena++ at a pinned commit.

## Identity and scope

- Card ID: NMA-P-000017
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/25
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Brio–Wu衝撃波管



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000018 — Brio–Wu against an independent HLLD implementation
