---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Multimodal MCMC: trapping, false reassurance and a global proposal\". Problem family: probability. Reading chapter: validation-mcmc. Published availability label: saved-output. Related execution scope (not a general validation claim): Multimodal MCMC: trapping, false reassurance and a global proposal: Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000102#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000094",
      "kind": "problem",
      "legacy_ids": [
        "mcmc-bimodal-mixture"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000094/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "95fc0c63c293659ae197f7d06a0a941c3ddaead84a479d5527374b1768817c33"
            }
          ],
          "label": {
            "en": "Multimodal MCMC: trapping, false reassurance and a global proposal",
            "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "mcmc-bimodal-mixture",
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
      "en": "Multimodal MCMC: trapping, false reassurance and a global proposal",
      "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem mcmc-bimodal-mixture. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-mcmc",
        "code_base": "/code/validated-examples/2026-11-22/mcmc/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/mcmc/results/result.json",
            "where": {
              "id": "mcmc-multimodal-mixing"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png"
          },
          {
            "json_pointer": "/cases/mcmc-multimodal-mixing",
            "path": "code/validated-examples/2026-11-22/mcmc/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/mcmc/verification.json"
          }
        ],
        "group": "probability",
        "id": "mcmc-bimodal-mixture",
        "name": {
          "en": "Multimodal MCMC: trapping, false reassurance and a global proposal",
          "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案"
        },
        "reading_section": "mcmc-multimodal-mixing",
        "supplemental_examples": [
          {
            "id": "mcmc-multimodal-mixing",
            "name": {
              "en": "Multimodal MCMC: trapping, false reassurance and a global proposal",
              "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案"
            },
            "url": "/numerical-methods-atlas/validation/mcmc-multimodal-mixing/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/mcmc/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000102"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/81",
        "record_sha256": "09c46256c34cb91083af30c4b8ee94e1e278e9315de88194058dd85aa6f1c4c7",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Multimodal MCMC: trapping, false reassurance and a global proposal\". Problem family: probability. Reading chapter: validation-mcmc. Published availability label: saved-output. Related execution scope (not a general validation claim): Multimodal MCMC: trapping, false reassurance and a global proposal: Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration.",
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
      "title": "Multimodal MCMC: trapping, false reassurance and a global proposal",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000094"
    },
    "coverage": "Resource metadata for problem mcmc-bimodal-mixture. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000094.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000094-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Multimodal MCMC: trapping, false reassurance and a global proposal\". Problem family: probability. Reading chapter: validation-mcmc. Published availability label: saved-output. Related execution scope (not a general validation claim): Multimodal MCMC: trapping, false reassurance and a global proposal: Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration.",
        "keywords": [
          "problem",
          "mcmc-bimodal-mixture",
          "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案",
          "Multimodal MCMC: trapping, false reassurance and a global proposal",
          "NMA-P-000094"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Multimodal MCMC: trapping, false reassurance and a global proposal",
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
  "id": "NMA-P-000094",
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
    "mcmc-bimodal-mixture",
    "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案",
    "Multimodal MCMC: trapping, false reassurance and a global proposal",
    "NMA-P-000094"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Multimodal MCMC: trapping, false reassurance and a global proposal",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000094",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000102",
      "target_label": "Multimodal MCMC: trapping, false reassurance and a global proposal",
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

# Multimodal MCMC: trapping, false reassurance and a global proposal

NaN metadata entry for the problem "Multimodal MCMC: trapping, false reassurance and a global proposal". Problem family: probability. Reading chapter: validation-mcmc. Published availability label: saved-output. Related execution scope (not a general validation claim): Multimodal MCMC: trapping, false reassurance and a global proposal: Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration.

## Identity and scope

- Card ID: NMA-P-000094
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/81
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

多峰性MCMC：峰への閉じ込め・偽の安心・大域提案



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000102 — Multimodal MCMC: trapping, false reassurance and a global proposal
