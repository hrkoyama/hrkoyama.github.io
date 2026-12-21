---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Double Mach reflection\". Problem family: fluid. Reading chapter: validation-double-mach. Published availability label: saved-output. Related fixed execution: Double Mach reflection: lightweight grid verification. Related execution scope (not a general validation claim): Double Mach reflection: lightweight grid verification: Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "card:NMA-C-000036#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000032",
      "kind": "problem",
      "legacy_ids": [
        "double-mach"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000032/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "4038e98cb934e1ce9cb518dbe041247e1304e81fc2e0d91f16a258827d4c5d80"
            }
          ],
          "label": {
            "en": "Double Mach reflection",
            "ja": "二重Mach反射"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "double-mach",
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
      "en": "Double Mach reflection",
      "ja": "二重Mach反射"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem double-mach. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-double-mach",
        "code_base": "/code/validated-examples/2026-11-23/double-mach/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/problem",
            "path": "numerical-methods-atlas/assets/double-mach-run.json"
          },
          {
            "json_pointer": "/movies",
            "path": "numerical-methods-atlas/assets/movies/shock-catalog.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/double-mach/results/result.json",
            "where": {
              "id": "double-mach-reflection"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection-preview.png"
          },
          {
            "json_pointer": "/cases/double-mach-reflection",
            "path": "code/validated-examples/2026-11-23/double-mach/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/double-mach/verification.json"
          },
          {
            "json_pointer": "/passed",
            "path": "code/validated-examples/2026-11-23/double-mach/references/independent-reuse.json"
          }
        ],
        "group": "fluid",
        "id": "double-mach",
        "name": {
          "en": "Double Mach reflection",
          "ja": "二重Mach反射"
        },
        "reading_section": "double-mach-reflection",
        "supplemental_examples": [
          {
            "id": "double-mach-reflection",
            "name": {
              "en": "Double Mach reflection: lightweight grid verification",
              "ja": "Double Mach反射：多格子の軽量検証"
            },
            "url": "/numerical-methods-atlas/validation/double-mach-reflection/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23/double-mach/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000036"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/17",
        "record_sha256": "0a0de5acb17cfa3699437c355fb3b64a482be15f6edfce54f298347ca4e9fd77",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Double Mach reflection\". Problem family: fluid. Reading chapter: validation-double-mach. Published availability label: saved-output. Related fixed execution: Double Mach reflection: lightweight grid verification. Related execution scope (not a general validation claim): Double Mach reflection: lightweight grid verification: Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region.",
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
      "title": "Double Mach reflection",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000032"
    },
    "coverage": "Resource metadata for problem double-mach. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000032.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000032-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Double Mach reflection\". Problem family: fluid. Reading chapter: validation-double-mach. Published availability label: saved-output. Related fixed execution: Double Mach reflection: lightweight grid verification. Related execution scope (not a general validation claim): Double Mach reflection: lightweight grid verification: Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region.",
        "keywords": [
          "problem",
          "double-mach",
          "二重Mach反射",
          "Double Mach reflection",
          "NMA-P-000032"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Double Mach reflection",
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
  "id": "NMA-P-000032",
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
    "double-mach",
    "二重Mach反射",
    "Double Mach reflection",
    "NMA-P-000032"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Double Mach reflection",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000032",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000036",
      "target_label": "Double Mach reflection: lightweight grid verification",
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

# Double Mach reflection

NaN metadata entry for the problem "Double Mach reflection". Problem family: fluid. Reading chapter: validation-double-mach. Published availability label: saved-output. Related fixed execution: Double Mach reflection: lightweight grid verification. Related execution scope (not a general validation claim): Double Mach reflection: lightweight grid verification: Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region.

## Identity and scope

- Card ID: NMA-P-000032
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/17
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

二重Mach反射



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000036 — Double Mach reflection: lightweight grid verification
