---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Constraints,centre-of-mass removal and canonical statistics\". Problem family: time. Reading chapter: validation-thermostat-constraint-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Constraints,centre-of-mass removal and canonical statistics: Separate effectiveDOF,momentum covariance,transient distributions and time correlations."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000125#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000124",
      "kind": "problem",
      "legacy_ids": [
        "projected-canonical-dof"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000124/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "9c39d1d1a8490781bf27a094c380aae2ae28da5b35cd235dd763ef2aa6536deb"
            }
          ],
          "label": {
            "en": "Constraints,centre-of-mass removal and canonical statistics",
            "ja": "拘束・重心除去と正準統計"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "projected-canonical-dof",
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
      "en": "Constraints,centre-of-mass removal and canonical statistics",
      "ja": "拘束・重心除去と正準統計"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem projected-canonical-dof. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-thermostat-constraint-controls",
        "code_base": "/code/validated-examples/2026-11-25/thermostat-constraint-controls/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json",
            "where": {
              "id": "projected-canonical-dof"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json"
          }
        ],
        "group": "time",
        "id": "projected-canonical-dof",
        "name": {
          "en": "Constraints,centre-of-mass removal and canonical statistics",
          "ja": "拘束・重心除去と正準統計"
        },
        "reading_section": "projected-canonical-dof",
        "supplemental_examples": [
          {
            "id": "projected-canonical-dof",
            "name": {
              "en": "Constraints,centre-of-mass removal and canonical statistics",
              "ja": "拘束・重心除去と正準統計"
            },
            "url": "/numerical-methods-atlas/validation/projected-canonical-dof/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000125"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/167",
        "record_sha256": "f2849970308c2c9d1c58cb88d6b4eb2fcfb060ecd7dda07f79d21200040d365b",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Constraints,centre-of-mass removal and canonical statistics\". Problem family: time. Reading chapter: validation-thermostat-constraint-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Constraints,centre-of-mass removal and canonical statistics: Separate effectiveDOF,momentum covariance,transient distributions and time correlations.",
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
      "title": "Constraints,centre-of-mass removal and canonical statistics",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000124"
    },
    "coverage": "Resource metadata for problem projected-canonical-dof. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000124.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000124-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Constraints,centre-of-mass removal and canonical statistics\". Problem family: time. Reading chapter: validation-thermostat-constraint-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Constraints,centre-of-mass removal and canonical statistics: Separate effectiveDOF,momentum covariance,transient distributions and time correlations.",
        "keywords": [
          "problem",
          "projected-canonical-dof",
          "拘束・重心除去と正準統計",
          "Constraints,centre-of-mass removal and canonical statistics",
          "NMA-P-000124"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Constraints,centre-of-mass removal and canonical statistics",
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
  "id": "NMA-P-000124",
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
    "projected-canonical-dof",
    "拘束・重心除去と正準統計",
    "Constraints,centre-of-mass removal and canonical statistics",
    "NMA-P-000124"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Constraints,centre-of-mass removal and canonical statistics",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000124",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000125",
      "target_label": "Constraints,centre-of-mass removal and canonical statistics",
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

# Constraints,centre-of-mass removal and canonical statistics

NaN metadata entry for the problem "Constraints,centre-of-mass removal and canonical statistics". Problem family: time. Reading chapter: validation-thermostat-constraint-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Constraints,centre-of-mass removal and canonical statistics: Separate effectiveDOF,momentum covariance,transient distributions and time correlations.

## Identity and scope

- Card ID: NMA-P-000124
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/167
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

拘束・重心除去と正準統計



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000125 — Constraints,centre-of-mass removal and canonical statistics
