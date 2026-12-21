---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Ordinary importance sampling of a normal rare tail\". Problem family: probability. Reading chapter: validation-stochastic-estimation. Published availability label: saved-output. Related execution scope (not a general validation claim): Ordinary importance sampling of a normal rare tail: Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000107#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000104",
      "kind": "problem",
      "legacy_ids": [
        "normal-tail-importance"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000104/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "ee09f2c9c31411f94155bd9c7f39f27943949635e6c62cbf7b22739b9059baa3"
            }
          ],
          "label": {
            "en": "Ordinary importance sampling of a normal rare tail",
            "ja": "正規稀少尾の通常importance sampling"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "normal-tail-importance",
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
      "en": "Ordinary importance sampling of a normal rare tail",
      "ja": "正規稀少尾の通常importance sampling"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem normal-tail-importance. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-stochastic-estimation",
        "code_base": "/code/validated-examples/2026-11-24/stochastic-estimation/",
        "commands": [
          "python -W error -m pytest -q -p no:cacheprovider",
          "python -W error run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json",
            "where": {
              "id": "normal-tail-importance"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-24/stochastic-estimation/verification.json"
          }
        ],
        "group": "probability",
        "id": "normal-tail-importance",
        "name": {
          "en": "Ordinary importance sampling of a normal rare tail",
          "ja": "正規稀少尾の通常importance sampling"
        },
        "reading_section": "normal-tail-importance",
        "supplemental_examples": [
          {
            "id": "normal-tail-importance",
            "name": {
              "en": "Ordinary importance sampling of a normal rare tail",
              "ja": "正規稀少尾の通常importance sampling"
            },
            "url": "/numerical-methods-atlas/validation/normal-tail-importance/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-24/stochastic-estimation/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000107"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/120",
        "record_sha256": "25b17ab28d94aae753cde89d4fcad1b42961b48a51ffe9b5462a9507f566b720",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Ordinary importance sampling of a normal rare tail\". Problem family: probability. Reading chapter: validation-stochastic-estimation. Published availability label: saved-output. Related execution scope (not a general validation claim): Ordinary importance sampling of a normal rare tail: Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics.",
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
      "title": "Ordinary importance sampling of a normal rare tail",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000104"
    },
    "coverage": "Resource metadata for problem normal-tail-importance. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000104.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000104-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Ordinary importance sampling of a normal rare tail\". Problem family: probability. Reading chapter: validation-stochastic-estimation. Published availability label: saved-output. Related execution scope (not a general validation claim): Ordinary importance sampling of a normal rare tail: Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics.",
        "keywords": [
          "problem",
          "normal-tail-importance",
          "正規稀少尾の通常importance sampling",
          "Ordinary importance sampling of a normal rare tail",
          "NMA-P-000104"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Ordinary importance sampling of a normal rare tail",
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
  "id": "NMA-P-000104",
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
    "normal-tail-importance",
    "正規稀少尾の通常importance sampling",
    "Ordinary importance sampling of a normal rare tail",
    "NMA-P-000104"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Ordinary importance sampling of a normal rare tail",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000104",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000107",
      "target_label": "Ordinary importance sampling of a normal rare tail",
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

# Ordinary importance sampling of a normal rare tail

NaN metadata entry for the problem "Ordinary importance sampling of a normal rare tail". Problem family: probability. Reading chapter: validation-stochastic-estimation. Published availability label: saved-output. Related execution scope (not a general validation claim): Ordinary importance sampling of a normal rare tail: Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics.

## Identity and scope

- Card ID: NMA-P-000104
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/120
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

正規稀少尾の通常importance sampling



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000107 — Ordinary importance sampling of a normal rare tail
