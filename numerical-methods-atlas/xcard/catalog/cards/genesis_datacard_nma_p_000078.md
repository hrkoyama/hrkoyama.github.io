---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Langevin thermostat: canonical distributions, timestep bias and correlation\". Reading chapter: validation-models. Published availability label: saved-output. Related fixed execution: CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes. Related fixed execution: OU weak moments with joint Brownian coupling. Related execution scope (not a general validation claim): CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes: Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "/atlas/records/0/supplemental_examples/2/name",
      "card:NMA-C-000026#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000078",
      "kind": "problem",
      "legacy_ids": [
        "langevin-harmonic"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000078/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "02391064c6989103c29d5a616db1127c1fad299445ac5be7b37b5c6a49f3593f"
            }
          ],
          "label": {
            "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
            "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "langevin-harmonic",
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
      "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
      "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem langevin-harmonic. See the original record for evidence and limitations."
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
              "id": "langevin-harmonic"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/models/results/langevin-harmonic.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/models/verification.json"
          }
        ],
        "group": "time",
        "id": "langevin-harmonic",
        "name": {
          "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
          "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
        },
        "reading_section": "langevin-harmonic",
        "supplemental_examples": [
          {
            "id": "langevin-harmonic",
            "name": {
              "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
              "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
            },
            "url": "/numerical-methods-atlas/validation/langevin-harmonic/"
          },
          {
            "id": "csvr-langevin-harmonic",
            "name": {
              "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
              "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
            },
            "url": "/numerical-methods-atlas/validation/csvr-langevin-harmonic/"
          },
          {
            "id": "ou-weak-moments",
            "name": {
              "en": "OU weak moments with joint Brownian coupling",
              "ja": "OUのweakモーメントと同時Brownian結合"
            },
            "url": "/numerical-methods-atlas/validation/ou-weak-moments/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/models/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000026",
      "NMA-C-000087",
      "NMA-C-000109"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/71",
        "record_sha256": "bb933adeece9938ea680dc891b862410c621132fced889748d9dca1a9b3e4b4f",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Langevin thermostat: canonical distributions, timestep bias and correlation\". Reading chapter: validation-models. Published availability label: saved-output. Related fixed execution: CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes. Related fixed execution: OU weak moments with joint Brownian coupling. Related execution scope (not a general validation claim): CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes: Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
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
      "title": "Langevin thermostat: canonical distributions, timestep bias and correlation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000078"
    },
    "coverage": "Resource metadata for problem langevin-harmonic. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000078.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000078-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Langevin thermostat: canonical distributions, timestep bias and correlation\". Reading chapter: validation-models. Published availability label: saved-output. Related fixed execution: CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes. Related fixed execution: OU weak moments with joint Brownian coupling. Related execution scope (not a general validation claim): CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes: Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
        "keywords": [
          "problem",
          "langevin-harmonic",
          "Langevin温度制御：正準分布・刻み偏り・時間相関",
          "Langevin thermostat: canonical distributions, timestep bias and correlation",
          "NMA-P-000078"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Langevin thermostat: canonical distributions, timestep bias and correlation",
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
  "id": "NMA-P-000078",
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
    "langevin-harmonic",
    "Langevin温度制御：正準分布・刻み偏り・時間相関",
    "Langevin thermostat: canonical distributions, timestep bias and correlation",
    "NMA-P-000078"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Langevin thermostat: canonical distributions, timestep bias and correlation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000078",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000026",
      "target_label": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
      "type": "references"
    },
    {
      "target": "NMA-C-000087",
      "target_label": "Langevin thermostat: canonical distributions, timestep bias and correlation",
      "type": "references"
    },
    {
      "target": "NMA-C-000109",
      "target_label": "OU weak moments with joint Brownian coupling",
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

# Langevin thermostat: canonical distributions, timestep bias and correlation

NaN metadata entry for the problem "Langevin thermostat: canonical distributions, timestep bias and correlation". Reading chapter: validation-models. Published availability label: saved-output. Related fixed execution: CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes. Related fixed execution: OU weak moments with joint Brownian coupling. Related execution scope (not a general validation claim): CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes: Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.

## Identity and scope

- Card ID: NMA-P-000078
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/71
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Langevin温度制御：正準分布・刻み偏り・時間相関



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000026 — CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes
- NMA-C-000087 — Langevin thermostat: canonical distributions, timestep bias and correlation
- NMA-C-000109 — OU weak moments with joint Brownian coupling
