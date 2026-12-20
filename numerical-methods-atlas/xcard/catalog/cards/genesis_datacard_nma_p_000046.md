---
{
  "atlas": {
    "description": {
      "en": "Source-preserving metadata for problem forward-step. See the original record for evidence and limitations."
    },
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000046",
      "kind": "problem",
      "legacy_ids": [
        "forward-step"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000046/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "04c7e4486a8079b2d0e6a89594d167c57a89be61da0ed03669c69fe5d5ed7df3"
            }
          ],
          "label": {
            "en": "Mach-3 forward-facing step",
            "ja": "Mach 3前向きステップ"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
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
      "en": "Mach-3 forward-facing step",
      "ja": "Mach 3前向きステップ"
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-forward-step",
        "code_base": "/code/validated-examples/2026-11-23/forward-step/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/forward_step",
            "path": "numerical-methods-atlas/assets/shock-gallery.json"
          },
          {
            "json_pointer": "/cases",
            "path": "numerical-methods-atlas/assets/comparisons/euler-comparison.json",
            "where": {
              "id": "forward-step"
            }
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/forward-step/results/result.json",
            "where": {
              "id": "forward-step-m3"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/forward-step/results/forward-step-m3-preview.png"
          },
          {
            "json_pointer": "/cases/forward-step-m3",
            "path": "code/validated-examples/2026-11-23/forward-step/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/forward-step/verification.json"
          },
          {
            "json_pointer": "/passed",
            "path": "code/validated-examples/2026-11-23/forward-step/references/independent-execution.json"
          }
        ],
        "group": "fluid",
        "id": "forward-step",
        "name": {
          "en": "Mach-3 forward-facing step",
          "ja": "Mach 3前向きステップ"
        },
        "reading_section": "forward-step-m3",
        "supplemental_examples": [
          {
            "id": "forward-step-m3",
            "name": {
              "en": "Mach3 forward step: wall budgets and grid verification",
              "ja": "Mach 3前向きステップ：壁面収支と多格子検証"
            },
            "url": "/numerical-methods-atlas/validation/forward-step-m3/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23/forward-step/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000054"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/19",
        "record_sha256": "e99bfee602665ed06e1b3c18e6bae0ca6ba609c876a1601a93238025f8548666",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas problem resource. Source-preserving metadata for problem forward-step. See the original record for evidence and limitations.",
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
        "filename": "genesis_datacard_nma_p_000046.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000046-metadata"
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
        "dataset_summary": "Metadata record for problem forward-step. Original scientific scope and rights are retained.",
        "keywords": [
          "problem",
          "forward-step",
          "Mach 3前向きステップ",
          "Mach-3 forward-facing step"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mach-3 forward-facing step",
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
    "supports_accessibility": "Yes",
    "supports_ai_usability": "No",
    "supports_discoverability": "Yes",
    "supports_governed_use": "No",
    "supports_interoperability": "No",
    "supports_reusability": "No"
  },
  "id": "NMA-P-000046",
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
    "forward-step",
    "Mach 3前向きステップ",
    "Mach-3 forward-facing step"
  ],
  "last_updated": "2026-12-21",
  "name": "Mach-3 forward-facing step",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000046",
  "relationships": [
    {
      "target": "NMA-C-000054",
      "target_label": "Mach3 forward step: wall budgets and grid verification",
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

# Mach-3 forward-facing step

Metadata record describing an atlas problem resource. Source-preserving metadata for problem forward-step. See the original record for evidence and limitations.

## Identity and scope

- Card ID: NMA-P-000046
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/19
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Mach 3前向きステップ



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000054 — Mach3 forward step: wall budgets and grid verification
