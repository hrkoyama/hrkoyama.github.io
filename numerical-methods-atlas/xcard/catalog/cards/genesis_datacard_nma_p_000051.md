---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Unsoftened Kepler two-body time error\". Problem family: gravity. Reading chapter: validation-gravity-dynamics. Published availability label: saved-output. Related fixed execution: Kepler eccentricity and time-step controls. Related execution scope (not a general validation claim): Unsoftened Kepler two-body time error: Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000063#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000051",
      "kind": "problem",
      "legacy_ids": [
        "gravity-kepler"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000051/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "7a20c6b923583165962577433800261718b788d3e9ac0b8049fa3c9cc133224a"
            }
          ],
          "label": {
            "en": "Unsoftened Kepler two-body time error",
            "ja": "無軟化Kepler二体の時間誤差"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "gravity-kepler",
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
      "en": "Unsoftened Kepler two-body time error",
      "ja": "無軟化Kepler二体の時間誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem gravity-kepler. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-gravity-dynamics",
        "code_base": "/code/validated-examples/2026-11-23/gravity-dynamics/",
        "commands": [
          "python -W error -m pytest -q -p no:cacheprovider",
          "python -W error run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json",
            "where": {
              "id": "gravity-kepler"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/gravity-dynamics/verification.json"
          }
        ],
        "group": "gravity",
        "id": "gravity-kepler",
        "name": {
          "en": "Unsoftened Kepler two-body time error",
          "ja": "無軟化Kepler二体の時間誤差"
        },
        "reading_section": "gravity-kepler",
        "supplemental_examples": [
          {
            "id": "gravity-kepler",
            "name": {
              "en": "Unsoftened Kepler two-body time error",
              "ja": "無軟化Kepler二体の時間誤差"
            },
            "url": "/numerical-methods-atlas/validation/gravity-kepler/"
          },
          {
            "id": "kepler-eccentricity",
            "name": {
              "en": "Kepler eccentricity and time-step controls",
              "ja": "離心率を変えたKepler軌道と時間刻み"
            },
            "url": "/numerical-methods-atlas/validation/kepler-eccentricity/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23/gravity-dynamics/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000063",
      "NMA-C-000082"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/106",
        "record_sha256": "6d89f729757eb80087729752ef9452a104d72596e27a3b49db8513f77d7351c3",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Unsoftened Kepler two-body time error\". Problem family: gravity. Reading chapter: validation-gravity-dynamics. Published availability label: saved-output. Related fixed execution: Kepler eccentricity and time-step controls. Related execution scope (not a general validation claim): Unsoftened Kepler two-body time error: Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation.",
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
      "title": "Unsoftened Kepler two-body time error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000051"
    },
    "coverage": "Resource metadata for problem gravity-kepler. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000051.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000051-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Unsoftened Kepler two-body time error\". Problem family: gravity. Reading chapter: validation-gravity-dynamics. Published availability label: saved-output. Related fixed execution: Kepler eccentricity and time-step controls. Related execution scope (not a general validation claim): Unsoftened Kepler two-body time error: Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation.",
        "keywords": [
          "problem",
          "gravity-kepler",
          "無軟化Kepler二体の時間誤差",
          "Unsoftened Kepler two-body time error",
          "NMA-P-000051"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Unsoftened Kepler two-body time error",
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
  "id": "NMA-P-000051",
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
    "gravity-kepler",
    "無軟化Kepler二体の時間誤差",
    "Unsoftened Kepler two-body time error",
    "NMA-P-000051"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Unsoftened Kepler two-body time error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000051",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000063",
      "target_label": "Unsoftened Kepler two-body time error",
      "type": "references"
    },
    {
      "target": "NMA-C-000082",
      "target_label": "Kepler eccentricity and time-step controls",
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

# Unsoftened Kepler two-body time error

NaN metadata entry for the problem "Unsoftened Kepler two-body time error". Problem family: gravity. Reading chapter: validation-gravity-dynamics. Published availability label: saved-output. Related fixed execution: Kepler eccentricity and time-step controls. Related execution scope (not a general validation claim): Unsoftened Kepler two-body time error: Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation.

## Identity and scope

- Card ID: NMA-P-000051
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/106
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

無軟化Kepler二体の時間誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000063 — Unsoftened Kepler two-body time error
- NMA-C-000082 — Kepler eccentricity and time-step controls
