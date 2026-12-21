---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference\". Problem family: biology. Reading chapter: validation-models. Published availability label: saved-output. Related execution scope (not a general validation claim): FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference: Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000049#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000044",
      "kind": "problem",
      "legacy_ids": [
        "fitzhugh-nagumo"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000044/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "7b4bcc494f4212cba9370ca92bb2e5c6664b11d6459d5a7cc16cd7df593ef2d0"
            }
          ],
          "label": {
            "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
            "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "fitzhugh-nagumo",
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
      "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
      "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem fitzhugh-nagumo. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-models",
        "code_base": "/code/validated-examples/2026-11-22/models/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/models/results/result.json",
            "where": {
              "id": "fitzhugh-nagumo"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/models/verification.json"
          }
        ],
        "group": "biology",
        "id": "fitzhugh-nagumo",
        "name": {
          "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
          "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
        },
        "reading_section": "fitzhugh-nagumo",
        "supplemental_examples": [
          {
            "id": "fitzhugh-nagumo",
            "name": {
              "en": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
              "ja": "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照"
            },
            "url": "/numerical-methods-atlas/validation/fitzhugh-nagumo/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/models/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000049"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/74",
        "record_sha256": "170293eb51dc715ce980cb8bc026f51f79426ca03d01c7b9d3037a49636e0484",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference\". Problem family: biology. Reading chapter: validation-models. Published availability label: saved-output. Related execution scope (not a general validation claim): FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference: Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853.",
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
      "title": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000044"
    },
    "coverage": "Resource metadata for problem fitzhugh-nagumo. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000044.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000044-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference\". Problem family: biology. Reading chapter: validation-models. Published availability label: saved-output. Related execution scope (not a general validation claim): FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference: Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853.",
        "keywords": [
          "problem",
          "fitzhugh-nagumo",
          "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照",
          "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
          "NMA-P-000044"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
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
  "id": "NMA-P-000044",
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
    "fitzhugh-nagumo",
    "FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照",
    "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
    "NMA-P-000044"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000044",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000049",
      "target_label": "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference",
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

# FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference

NaN metadata entry for the problem "FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference". Problem family: biology. Reading chapter: validation-models. Published availability label: saved-output. Related execution scope (not a general validation claim): FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference: Excite a two-variable reduced membrane ODE with a current pulse; check all-output-time errors, temporal refinement and recovery against DOP853.

## Identity and scope

- Card ID: NMA-P-000044
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/74
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

FitzHugh–Nagumo：パルス興奮・回復と独立ODE参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000049 — FitzHugh-Nagumo: pulse excitation, recovery and an independent ODE reference
