---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Immigration–death SSA: exact transient laws\". Problem family: biology. Reading chapter: validation-biology-ode-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Immigration–death SSA: exact transient laws: Separate one displayed path from12,288fixed ensemble paths."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000077#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000065",
      "kind": "problem",
      "legacy_ids": [
        "immigration-death-ssa"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000065/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "81fad6e2700d2deaaa9704ba609ed939acf3f210566c9de923540f7fcb1b7662"
            }
          ],
          "label": {
            "en": "Immigration–death SSA: exact transient laws",
            "ja": "移入–死亡SSA：有限時刻の厳密分布"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "immigration-death-ssa",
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
      "en": "Immigration–death SSA: exact transient laws",
      "ja": "移入–死亡SSA：有限時刻の厳密分布"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem immigration-death-ssa. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-biology-ode-controls",
        "code_base": "/code/validated-examples/2026-11-25/biology-ode-controls/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json",
            "where": {
              "id": "immigration-death-ssa"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-25/biology-ode-controls/verification.json"
          }
        ],
        "group": "biology",
        "id": "immigration-death-ssa",
        "name": {
          "en": "Immigration–death SSA: exact transient laws",
          "ja": "移入–死亡SSA：有限時刻の厳密分布"
        },
        "reading_section": "immigration-death-ssa",
        "supplemental_examples": [
          {
            "id": "immigration-death-ssa",
            "name": {
              "en": "Immigration–death SSA: exact transient laws",
              "ja": "移入–死亡SSA：有限時刻の厳密分布"
            },
            "url": "/numerical-methods-atlas/validation/immigration-death-ssa/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-25/biology-ode-controls/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000077"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/163",
        "record_sha256": "c440a277518d52d0c621da5e9e5b02ed2ef5f3042449f6edb4f7ed587338a106",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Immigration–death SSA: exact transient laws\". Problem family: biology. Reading chapter: validation-biology-ode-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Immigration–death SSA: exact transient laws: Separate one displayed path from12,288fixed ensemble paths.",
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
      "title": "Immigration–death SSA: exact transient laws",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000065"
    },
    "coverage": "Resource metadata for problem immigration-death-ssa. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000065.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000065-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Immigration–death SSA: exact transient laws\". Problem family: biology. Reading chapter: validation-biology-ode-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Immigration–death SSA: exact transient laws: Separate one displayed path from12,288fixed ensemble paths.",
        "keywords": [
          "problem",
          "immigration-death-ssa",
          "移入–死亡SSA：有限時刻の厳密分布",
          "Immigration–death SSA: exact transient laws",
          "NMA-P-000065"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Immigration–death SSA: exact transient laws",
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
  "id": "NMA-P-000065",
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
    "immigration-death-ssa",
    "移入–死亡SSA：有限時刻の厳密分布",
    "Immigration–death SSA: exact transient laws",
    "NMA-P-000065"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Immigration–death SSA: exact transient laws",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000065",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000077",
      "target_label": "Immigration–death SSA: exact transient laws",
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

# Immigration–death SSA: exact transient laws

NaN metadata entry for the problem "Immigration–death SSA: exact transient laws". Problem family: biology. Reading chapter: validation-biology-ode-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Immigration–death SSA: exact transient laws: Separate one displayed path from12,288fixed ensemble paths.

## Identity and scope

- Card ID: NMA-P-000065
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/163
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

移入–死亡SSA：有限時刻の厳密分布



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000077 — Immigration–death SSA: exact transient laws
