---
{
  "atlas": {
    "description": {
      "en": "Source-preserving metadata for problem thermostatted-quartic. See the original record for evidence and limitations."
    },
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000163",
      "kind": "problem",
      "legacy_ids": [
        "thermostatted-quartic"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000163/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "a9513dccce8d3f448a6ecc5b9f54dff2f35a86bfd366c3fc7d7d8c98e9837e81"
            }
          ],
          "label": {
            "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
            "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "thermostatted-quartic",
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
      "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
      "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-thermostats",
        "code_base": "/code/validated-examples/2026-11-22/thermostats/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/thermostats/results/result.json",
            "where": {
              "id": "csvr-langevin-quartic"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png"
          },
          {
            "json_pointer": "/cases/csvr-langevin-quartic",
            "path": "code/validated-examples/2026-11-22/thermostats/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/thermostats/verification.json"
          }
        ],
        "group": "time",
        "id": "thermostatted-quartic",
        "name": {
          "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
          "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
        },
        "reading_section": "csvr-langevin-quartic",
        "supplemental_examples": [
          {
            "id": "csvr-langevin-quartic",
            "name": {
              "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
              "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
            },
            "url": "/numerical-methods-atlas/validation/csvr-langevin-quartic/"
          },
          {
            "id": "deterministic-thermostat-contrasts",
            "name": {
              "en": "NH,chains,weak coupling and fixed-speed contrasts",
              "ja": "NH・chain・弱結合・速度固定の比較"
            },
            "url": "/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/thermostats/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000027",
      "NMA-C-000033"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/80",
        "record_sha256": "a9cadde70a91686b812792480639258ae5ca9b525b9748185a2efb2127181aa2",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas problem resource. Source-preserving metadata for problem thermostatted-quartic. See the original record for evidence and limitations.",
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
        "filename": "genesis_datacard_nma_p_000163.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000163-metadata"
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
        "dataset_summary": "Metadata record for problem thermostatted-quartic. Original scientific scope and rights are retained.",
        "keywords": [
          "problem",
          "thermostatted-quartic",
          "非調和CSVRとLangevin：Boltzmann求積との分布比較",
          "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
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
  "id": "NMA-P-000163",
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
    "thermostatted-quartic",
    "非調和CSVRとLangevin：Boltzmann求積との分布比較",
    "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature"
  ],
  "last_updated": "2026-12-21",
  "name": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000163",
  "relationships": [
    {
      "target": "NMA-C-000027",
      "target_label": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
      "type": "references"
    },
    {
      "target": "NMA-C-000033",
      "target_label": "NH,chains,weak coupling and fixed-speed contrasts",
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

# Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature

Metadata record describing an atlas problem resource. Source-preserving metadata for problem thermostatted-quartic. See the original record for evidence and limitations.

## Identity and scope

- Card ID: NMA-P-000163
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/80
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

非調和CSVRとLangevin：Boltzmann求積との分布比較



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000027 — Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature
- NMA-C-000033 — NH,chains,weak coupling and fixed-speed contrasts
