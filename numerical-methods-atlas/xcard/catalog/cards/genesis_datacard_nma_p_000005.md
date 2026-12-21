---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium\". Problem family: mhd. Reading chapter: validation-mhd-convergence. Published availability label: saved-output. Related execution scope (not a general validation claim): CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000031#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000005",
      "kind": "problem",
      "legacy_ids": [
        "advected-magnetostatic-equilibrium"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000005/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "bec2eb56856083fcd85d22549ff10e9564ac7b45cd3a45df9b2b4d07421258d4"
            }
          ],
          "label": {
            "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
            "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "advected-magnetostatic-equilibrium",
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
      "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
      "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem advected-magnetostatic-equilibrium. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-mhd-convergence",
        "code_base": "/code/validated-examples/2026-11-22/mhd-convergence/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/mhd-convergence/results/result.json",
            "where": {
              "id": "ct-glm-smooth-convergence"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png"
          },
          {
            "json_pointer": "/smooth",
            "path": "code/validated-examples/2026-11-22/mhd-convergence/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/mhd-convergence/verification.json"
          }
        ],
        "group": "mhd",
        "id": "advected-magnetostatic-equilibrium",
        "name": {
          "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
          "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束"
        },
        "reading_section": "ct-glm-smooth-convergence",
        "supplemental_examples": [
          {
            "id": "ct-glm-smooth-convergence",
            "name": {
              "en": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
              "ja": "CT・GLM：移動する磁気静力学平衡の格子・時間収束"
            },
            "url": "/numerical-methods-atlas/validation/ct-glm-smooth-convergence/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/mhd-convergence/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000031"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/82",
        "record_sha256": "da823965fea78d4397922deaa212872c070c67e1aae89462036d0c4a6173c7ad",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium\". Problem family: mhd. Reading chapter: validation-mhd-convergence. Published availability label: saved-output. Related execution scope (not a general validation claim): CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence.",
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
      "title": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000005"
    },
    "coverage": "Resource metadata for problem advected-magnetostatic-equilibrium. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000005.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000005-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium\". Problem family: mhd. Reading chapter: validation-mhd-convergence. Published availability label: saved-output. Related execution scope (not a general validation claim): CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence.",
        "keywords": [
          "problem",
          "advected-magnetostatic-equilibrium",
          "CT・GLM：移動する磁気静力学平衡の格子・時間収束",
          "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
          "NMA-P-000005"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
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
  "id": "NMA-P-000005",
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
    "advected-magnetostatic-equilibrium",
    "CT・GLM：移動する磁気静力学平衡の格子・時間収束",
    "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
    "NMA-P-000005"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000005",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000031",
      "target_label": "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium",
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

# CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium

NaN metadata entry for the problem "CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium". Problem family: mhd. Reading chapter: validation-mhd-convergence. Published availability label: saved-output. Related execution scope (not a general validation claim): CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium: Use a constructed exact equilibrium with nonzero magnetic force balanced by a pressure gradient, matching CT/GLM initial cell states, flux speed bound and time-step sequence.

## Identity and scope

- Card ID: NMA-P-000005
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/82
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

CT・GLM：移動する磁気静力学平衡の格子・時間収束



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000031 — CT and GLM: mesh/time convergence of a moving magnetostatic equilibrium
