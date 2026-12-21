---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"A three-wave periodic projector and Fermi-occupation model\". Problem family: quantum. Reading chapter: validation-quantum-small. Published availability label: saved-output. Related execution scope (not a general validation claim): A three-wave periodic projector and Fermi-occupation model: Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000114#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000042",
      "kind": "problem",
      "legacy_ids": [
        "finite-projector-fermi"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000042/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "95f6bccf5afdcf77635398374e4bf9866b3df68a1703c30fdad8a1090a3d73f2"
            }
          ],
          "label": {
            "en": "A three-wave periodic projector and Fermi-occupation model",
            "ja": "3平面波の非局所projectorと有限温度占有"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "finite-projector-fermi",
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
      "en": "A three-wave periodic projector and Fermi-occupation model",
      "ja": "3平面波の非局所projectorと有限温度占有"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem finite-projector-fermi. See the original record for evidence and limitations."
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
              "id": "periodic-projector-occupations"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-25/quantum-small/verification.json"
          }
        ],
        "group": "quantum",
        "id": "finite-projector-fermi",
        "name": {
          "en": "A three-wave periodic projector and Fermi-occupation model",
          "ja": "3平面波の非局所projectorと有限温度占有"
        },
        "reading_section": "periodic-projector-occupations",
        "supplemental_examples": [
          {
            "id": "periodic-projector-occupations",
            "name": {
              "en": "A three-wave periodic projector and Fermi-occupation model",
              "ja": "3平面波の非局所projectorと有限温度占有"
            },
            "url": "/numerical-methods-atlas/validation/periodic-projector-occupations/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-25/quantum-small/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000114"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/161",
        "record_sha256": "15691e81825e30494e70d2611ca4053683fa6ba7319c2b5f2c7c474bb3523617",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"A three-wave periodic projector and Fermi-occupation model\". Problem family: quantum. Reading chapter: validation-quantum-small. Published availability label: saved-output. Related execution scope (not a general validation claim): A three-wave periodic projector and Fermi-occupation model: Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model.",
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
      "title": "A three-wave periodic projector and Fermi-occupation model",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000042"
    },
    "coverage": "Resource metadata for problem finite-projector-fermi. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000042.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000042-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"A three-wave periodic projector and Fermi-occupation model\". Problem family: quantum. Reading chapter: validation-quantum-small. Published availability label: saved-output. Related execution scope (not a general validation claim): A three-wave periodic projector and Fermi-occupation model: Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model.",
        "keywords": [
          "problem",
          "finite-projector-fermi",
          "3平面波の非局所projectorと有限温度占有",
          "A three-wave periodic projector and Fermi-occupation model",
          "NMA-P-000042"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "A three-wave periodic projector and Fermi-occupation model",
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
  "id": "NMA-P-000042",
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
    "finite-projector-fermi",
    "3平面波の非局所projectorと有限温度占有",
    "A three-wave periodic projector and Fermi-occupation model",
    "NMA-P-000042"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "A three-wave periodic projector and Fermi-occupation model",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000042",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000114",
      "target_label": "A three-wave periodic projector and Fermi-occupation model",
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

# A three-wave periodic projector and Fermi-occupation model

NaN metadata entry for the problem "A three-wave periodic projector and Fermi-occupation model". Problem family: quantum. Reading chapter: validation-quantum-small. Published availability label: saved-output. Related execution scope (not a general validation claim): A three-wave periodic projector and Fermi-occupation model: Show a genuine rank-one nonlocal kernel and finite-temperature occupations in a three-wave periodic educational model.

## Identity and scope

- Card ID: NMA-P-000042
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/161
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

3平面波の非局所projectorと有限温度占有



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000114 — A three-wave periodic projector and Fermi-occupation model
