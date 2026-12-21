---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Advection of a level-set circle\". Problem family: transport. Published availability label: saved-output. Related fixed execution: 2D level-set circle translation: interface, area and redistancing. Related fixed execution: 2D rigid rotation of an off-center level-set circle. Related execution scope (not a general validation claim): 2D rigid rotation of an off-center level-set circle: Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000092#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000083",
      "kind": "problem",
      "legacy_ids": [
        "level-set-circle"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000083/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "9a6e7f73f8a42c4b85c6f67b997df017300791f17b6a256c533fcef4460d3d06"
            }
          ],
          "label": {
            "en": "Advection of a level-set circle",
            "ja": "レベルセットで表した円の移流"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "level-set-circle",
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
      "en": "Advection of a level-set circle",
      "ja": "レベルセットで表した円の移流"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem level-set-circle. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "level-set",
        "code_base": "/code/validated-examples/2026-11-23/level-set/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/level-set/results/result.json",
            "where": {
              "id": "level-set-translation"
            }
          },
          {
            "json_pointer": "/cases/level-set-translation",
            "path": "code/validated-examples/2026-11-23/level-set/inputs.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/level-set/results/result.json",
            "where": {
              "id": "level-set-rotation"
            }
          },
          {
            "json_pointer": "/cases/level-set-rotation",
            "path": "code/validated-examples/2026-11-23/level-set/inputs.json"
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/level-set/results/level-set-overview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/level-set/verification.json"
          }
        ],
        "group": "transport",
        "id": "level-set-circle",
        "name": {
          "en": "Advection of a level-set circle",
          "ja": "レベルセットで表した円の移流"
        },
        "supplemental_examples": [
          {
            "id": "level-set-translation",
            "name": {
              "en": "2D level-set circle translation: interface, area and redistancing",
              "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
            },
            "url": "/numerical-methods-atlas/validation/level-set-translation/"
          },
          {
            "id": "level-set-rotation",
            "name": {
              "en": "2D rigid rotation of an off-center level-set circle",
              "ja": "偏心したレベルセット円の2D剛体回転"
            },
            "url": "/numerical-methods-atlas/validation/level-set-rotation/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23/level-set/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000092",
      "NMA-C-000093"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/91",
        "record_sha256": "bdbe9500de5b91abc1248d698201081d40c53ef709da9783dc340308213074bd",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Advection of a level-set circle\". Problem family: transport. Published availability label: saved-output. Related fixed execution: 2D level-set circle translation: interface, area and redistancing. Related fixed execution: 2D rigid rotation of an off-center level-set circle. Related execution scope (not a general validation claim): 2D rigid rotation of an off-center level-set circle: Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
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
      "title": "Advection of a level-set circle",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000083"
    },
    "coverage": "Resource metadata for problem level-set-circle. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000083.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000083-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Advection of a level-set circle\". Problem family: transport. Published availability label: saved-output. Related fixed execution: 2D level-set circle translation: interface, area and redistancing. Related fixed execution: 2D rigid rotation of an off-center level-set circle. Related execution scope (not a general validation claim): 2D rigid rotation of an off-center level-set circle: Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
        "keywords": [
          "problem",
          "level-set-circle",
          "レベルセットで表した円の移流",
          "Advection of a level-set circle",
          "NMA-P-000083"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Advection of a level-set circle",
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
  "id": "NMA-P-000083",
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
    "level-set-circle",
    "レベルセットで表した円の移流",
    "Advection of a level-set circle",
    "NMA-P-000083"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Advection of a level-set circle",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000083",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000092",
      "target_label": "2D rigid rotation of an off-center level-set circle",
      "type": "references"
    },
    {
      "target": "NMA-C-000093",
      "target_label": "2D level-set circle translation: interface, area and redistancing",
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

# Advection of a level-set circle

NaN metadata entry for the problem "Advection of a level-set circle". Problem family: transport. Published availability label: saved-output. Related fixed execution: 2D level-set circle translation: interface, area and redistancing. Related fixed execution: 2D rigid rotation of an off-center level-set circle. Related execution scope (not a general validation claim): 2D rigid rotation of an off-center level-set circle: Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.

## Identity and scope

- Card ID: NMA-P-000083
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/91
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

レベルセットで表した円の移流



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000092 — 2D rigid rotation of an off-center level-set circle
- NMA-C-000093 — 2D level-set circle translation: interface, area and redistancing
