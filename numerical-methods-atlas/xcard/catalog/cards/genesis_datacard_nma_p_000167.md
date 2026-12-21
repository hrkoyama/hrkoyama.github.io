---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"A two-state BO / CP-type model with a short nuclear thermostat coupling\". Problem family: quantum. Reading chapter: validation-quantum-small. Published availability label: saved-output. Related execution scope (not a general validation claim): A two-state BO / CP-type model with a short nuclear thermostat coupling: Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000174#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000167",
      "kind": "problem",
      "legacy_ids": [
        "two-state-bo-cp-model"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000167/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "d5b99c964cbcd7e9aca872aa5c0f3fb0b3c2c544274a5b809f04803cbe28b3ea"
            }
          ],
          "label": {
            "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
            "ja": "2準位模型のBO/CP型連成と短い核熱浴"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "two-state-bo-cp-model",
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
      "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
      "ja": "2準位模型のBO/CP型連成と短い核熱浴"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem two-state-bo-cp-model. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-quantum-small",
        "code_base": "/code/validated-examples/2026-11-25/quantum-small/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider test_quantum_small.py",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-25/quantum-small/results/result.json",
            "where": {
              "id": "two-state-bo-cp-ou"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-25/quantum-small/verification.json"
          }
        ],
        "group": "quantum",
        "id": "two-state-bo-cp-model",
        "name": {
          "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
          "ja": "2準位模型のBO/CP型連成と短い核熱浴"
        },
        "reading_section": "two-state-bo-cp-ou",
        "supplemental_examples": [
          {
            "id": "two-state-bo-cp-ou",
            "name": {
              "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
              "ja": "2準位模型のBO/CP型連成と短い核熱浴"
            },
            "url": "/numerical-methods-atlas/validation/two-state-bo-cp-ou/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000174"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/158",
        "record_sha256": "8f3a6578d82d67164c8b5c2dcf221e41debf3081b2cc89a672f8d794002dcf5d",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"A two-state BO / CP-type model with a short nuclear thermostat coupling\". Problem family: quantum. Reading chapter: validation-quantum-small. Published availability label: saved-output. Related execution scope (not a general validation claim): A two-state BO / CP-type model with a short nuclear thermostat coupling: Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath.",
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
      "title": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000167"
    },
    "coverage": "Resource metadata for problem two-state-bo-cp-model. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000167.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000167-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"A two-state BO / CP-type model with a short nuclear thermostat coupling\". Problem family: quantum. Reading chapter: validation-quantum-small. Published availability label: saved-output. Related execution scope (not a general validation claim): A two-state BO / CP-type model with a short nuclear thermostat coupling: Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath.",
        "keywords": [
          "problem",
          "two-state-bo-cp-model",
          "2準位模型のBO/CP型連成と短い核熱浴",
          "A two-state BO / CP-type model with a short nuclear thermostat coupling",
          "NMA-P-000167"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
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
  "id": "NMA-P-000167",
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
    "two-state-bo-cp-model",
    "2準位模型のBO/CP型連成と短い核熱浴",
    "A two-state BO / CP-type model with a short nuclear thermostat coupling",
    "NMA-P-000167"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000167",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000174",
      "target_label": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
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

# A two-state BO / CP-type model with a short nuclear thermostat coupling

NaN metadata entry for the problem "A two-state BO / CP-type model with a short nuclear thermostat coupling". Problem family: quantum. Reading chapter: validation-quantum-small. Published availability label: saved-output. Related execution scope (not a general validation claim): A two-state BO / CP-type model with a short nuclear thermostat coupling: Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath.

## Identity and scope

- Card ID: NMA-P-000167
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/158
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

2準位模型のBO/CP型連成と短い核熱浴



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000174 — A two-state BO / CP-type model with a short nuclear thermostat coupling
