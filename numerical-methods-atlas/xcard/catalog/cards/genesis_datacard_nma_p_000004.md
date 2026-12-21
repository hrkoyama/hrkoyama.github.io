---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Discrete-ordinate radiation transport through an absorbing slab\". Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: Radiation transport: space/angle convergence and photon statistics. Related execution scope (not a general validation claim): Radiation transport: space/angle convergence and photon statistics: Compare characteristics, independent adaptive integration and photon survival in a pure-absorption slab; separate discrete balance, sampling error and interval coverage."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000130#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000004",
      "kind": "problem",
      "legacy_ids": [
        "absorbing-slab"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000004/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "f759cdb545844208a7547e1e096404f10e2521a1193abdd68e4eade5418d7464"
            }
          ],
          "label": {
            "en": "Discrete-ordinate radiation transport through an absorbing slab",
            "ja": "純吸収平板の離散座標輻射輸送"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "absorbing-slab",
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
      "en": "Discrete-ordinate radiation transport through an absorbing slab",
      "ja": "純吸収平板の離散座標輻射輸送"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem absorbing-slab. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-particles",
        "code_base": "/code/validated-examples/2026-11-22/particles/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particles/results/result.json",
            "where": {
              "id": "radiation-transport"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particles/results/radiation-transport.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particles/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/result.json",
            "where": {
              "id": "radiation-convergence"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particle-transport/verification.json"
          }
        ],
        "group": "transport",
        "id": "absorbing-slab",
        "name": {
          "en": "Discrete-ordinate radiation transport through an absorbing slab",
          "ja": "純吸収平板の離散座標輻射輸送"
        },
        "reading_section": "radiation-transport",
        "supplemental_examples": [
          {
            "id": "radiation-transport",
            "name": {
              "en": "Discrete-ordinate radiation transport through an absorbing slab",
              "ja": "純吸収平板の離散座標輻射輸送"
            },
            "url": "/numerical-methods-atlas/validation/radiation-transport/"
          },
          {
            "id": "radiation-convergence",
            "name": {
              "en": "Radiation transport: space/angle convergence and photon statistics",
              "ja": "輻射輸送：空間・角度収束と光子統計"
            },
            "url": "/numerical-methods-atlas/validation/radiation-convergence/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/particles/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000130",
      "NMA-C-000131"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/79",
        "record_sha256": "fd42251fd21fcc9a39edea55ba2ed76f9b93251244a471a89aac4bfc8b4df8d7",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Discrete-ordinate radiation transport through an absorbing slab\". Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: Radiation transport: space/angle convergence and photon statistics. Related execution scope (not a general validation claim): Radiation transport: space/angle convergence and photon statistics: Compare characteristics, independent adaptive integration and photon survival in a pure-absorption slab; separate discrete balance, sampling error and interval coverage.",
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
      "title": "Discrete-ordinate radiation transport through an absorbing slab",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000004"
    },
    "coverage": "Resource metadata for problem absorbing-slab. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000004.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000004-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Discrete-ordinate radiation transport through an absorbing slab\". Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: Radiation transport: space/angle convergence and photon statistics. Related execution scope (not a general validation claim): Radiation transport: space/angle convergence and photon statistics: Compare characteristics, independent adaptive integration and photon survival in a pure-absorption slab; separate discrete balance, sampling error and interval coverage.",
        "keywords": [
          "problem",
          "absorbing-slab",
          "純吸収平板の離散座標輻射輸送",
          "Discrete-ordinate radiation transport through an absorbing slab",
          "NMA-P-000004"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Discrete-ordinate radiation transport through an absorbing slab",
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
  "id": "NMA-P-000004",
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
    "absorbing-slab",
    "純吸収平板の離散座標輻射輸送",
    "Discrete-ordinate radiation transport through an absorbing slab",
    "NMA-P-000004"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Discrete-ordinate radiation transport through an absorbing slab",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000004",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000130",
      "target_label": "Radiation transport: space/angle convergence and photon statistics",
      "type": "references"
    },
    {
      "target": "NMA-C-000131",
      "target_label": "Discrete-ordinate radiation transport through an absorbing slab",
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

# Discrete-ordinate radiation transport through an absorbing slab

NaN metadata entry for the problem "Discrete-ordinate radiation transport through an absorbing slab". Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: Radiation transport: space/angle convergence and photon statistics. Related execution scope (not a general validation claim): Radiation transport: space/angle convergence and photon statistics: Compare characteristics, independent adaptive integration and photon survival in a pure-absorption slab; separate discrete balance, sampling error and interval coverage.

## Identity and scope

- Card ID: NMA-P-000004
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/79
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

純吸収平板の離散座標輻射輸送



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000130 — Radiation transport: space/angle convergence and photon statistics
- NMA-C-000131 — Discrete-ordinate radiation transport through an absorbing slab
