---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Sedov–Taylor point blast\". Problem family: fluid. Reading chapter: validation-sedov. Published availability label: saved-output. Related fixed execution: Sedov–Taylor point blast: lightweight spherical-radial validation. Related execution scope (not a general validation claim): Sedov–Taylor point blast: lightweight spherical-radial validation: A lightweight spherical-radial Euler finite-volume example deposits unit energy inside fixed radius0.03. Three grids of128/256/512 radial cells measure differences from a point-blast similarity reference and conservation budgets. The picture is a section display of1D spherical data, not a2D Cartesian calculation."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "card:NMA-C-000147#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000138",
      "kind": "problem",
      "legacy_ids": [
        "sedov"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000138/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "12851bd93a9352b45e8c5081239222ccb4619fd7ef495f09f0163ee1d49a4b59"
            }
          ],
          "label": {
            "en": "Sedov–Taylor point blast",
            "ja": "Sedov–Taylorの点爆発"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "sedov",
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
      "en": "Sedov–Taylor point blast",
      "ja": "Sedov–Taylorの点爆発"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem sedov. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-sedov",
        "code_base": "/code/validated-examples/2026-11-23-r2/sedov/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/sedov/results/result.json",
            "where": {
              "id": "sedov-blast"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/sedov/results/sedov-blast-preview.png"
          },
          {
            "json_pointer": "/cases/sedov-blast",
            "path": "code/validated-examples/2026-11-23/sedov/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/sedov/verification.json"
          },
          {
            "json_pointer": "/passed",
            "path": "code/validated-examples/2026-11-23/sedov/exactpack-receipt.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23-r2/sedov/results/result.json",
            "where": {
              "id": "sedov-blast"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast-preview.png"
          },
          {
            "json_pointer": "/cases/sedov-blast",
            "path": "code/validated-examples/2026-11-23-r2/sedov/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23-r2/sedov/verification.json"
          },
          {
            "json_pointer": "/passed",
            "path": "code/validated-examples/2026-11-23-r2/sedov/exactpack-receipt.json"
          }
        ],
        "group": "fluid",
        "id": "sedov",
        "name": {
          "en": "Sedov–Taylor point blast",
          "ja": "Sedov–Taylorの点爆発"
        },
        "reading_section": "sedov-blast",
        "supplemental_examples": [
          {
            "id": "sedov-blast",
            "name": {
              "en": "Sedov–Taylor point blast: lightweight spherical-radial validation",
              "ja": "Sedov–Taylor点爆発：球対称の軽量検証"
            },
            "url": "/numerical-methods-atlas/validation/sedov-blast/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23-r2/sedov/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000147"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/84",
        "record_sha256": "377fe1d0a32c9efea1bae86618b4b9fc6d0d75c38a882909891adcb2cc47e993",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Sedov–Taylor point blast\". Problem family: fluid. Reading chapter: validation-sedov. Published availability label: saved-output. Related fixed execution: Sedov–Taylor point blast: lightweight spherical-radial validation. Related execution scope (not a general validation claim): Sedov–Taylor point blast: lightweight spherical-radial validation: A lightweight spherical-radial Euler finite-volume example deposits unit energy inside fixed radius0.03. Three grids of128/256/512 radial cells measure differences from a point-blast similarity reference and conservation budgets. The picture is a section display of1D spherical data, not a2D Cartesian calculation.",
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
      "title": "Sedov–Taylor point blast",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000138"
    },
    "coverage": "Resource metadata for problem sedov. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000138.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000138-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Sedov–Taylor point blast\". Problem family: fluid. Reading chapter: validation-sedov. Published availability label: saved-output. Related fixed execution: Sedov–Taylor point blast: lightweight spherical-radial validation. Related execution scope (not a general validation claim): Sedov–Taylor point blast: lightweight spherical-radial validation: A lightweight spherical-radial Euler finite-volume example deposits unit energy inside fixed radius0.03. Three grids of128/256/512 radial cells measure differences from a point-blast similarity reference and conservation budgets. The picture is a section display of1D spherical data, not a2D Cartesian calculation.",
        "keywords": [
          "problem",
          "sedov",
          "Sedov–Taylorの点爆発",
          "Sedov–Taylor point blast",
          "NMA-P-000138"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Sedov–Taylor point blast",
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
  "id": "NMA-P-000138",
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
    "sedov",
    "Sedov–Taylorの点爆発",
    "Sedov–Taylor point blast",
    "NMA-P-000138"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Sedov–Taylor point blast",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000138",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000147",
      "target_label": "Sedov–Taylor point blast: lightweight spherical-radial validation",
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

# Sedov–Taylor point blast

NaN metadata entry for the problem "Sedov–Taylor point blast". Problem family: fluid. Reading chapter: validation-sedov. Published availability label: saved-output. Related fixed execution: Sedov–Taylor point blast: lightweight spherical-radial validation. Related execution scope (not a general validation claim): Sedov–Taylor point blast: lightweight spherical-radial validation: A lightweight spherical-radial Euler finite-volume example deposits unit energy inside fixed radius0.03. Three grids of128/256/512 radial cells measure differences from a point-blast similarity reference and conservation budgets. The picture is a section display of1D spherical data, not a2D Cartesian calculation.

## Identity and scope

- Card ID: NMA-P-000138
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/84
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Sedov–Taylorの点爆発



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000147 — Sedov–Taylor point blast: lightweight spherical-radial validation
