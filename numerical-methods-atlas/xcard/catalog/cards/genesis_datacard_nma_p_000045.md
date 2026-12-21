---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Actual3D1/r FMM: multilevel translations, force and ownership\". Problem family: gravity. Reading chapter: validation-fmm3d. Published availability label: saved-output. Related execution scope (not a general validation claim): Actual3D1/r FMM: multilevel translations, force and ownership: Run uncompressed Chebyshev FMM at actual leaf levels2/3 and a separate adaptive configuration; compare independent direct potentials and accelerations."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000052#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000045",
      "kind": "problem",
      "legacy_ids": [
        "fmm3d-inverse-r"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000045/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "97508351f82040859ca0e0dd4a33766c351d0405546715152af273a3e8a92390"
            }
          ],
          "label": {
            "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
            "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "fmm3d-inverse-r",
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
      "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
      "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem fmm3d-inverse-r. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-fmm3d",
        "code_base": "/code/validated-examples/2026-11-23/fmm3d/",
        "commands": [
          "python -W error -m pytest -q -p no:cacheprovider",
          "python -W error run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/fmm3d/results/result.json",
            "where": {
              "id": "fmm3d-inverse-r"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/fmm3d/results/fmm3d-inverse-r-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/fmm3d/verification.json"
          }
        ],
        "group": "gravity",
        "id": "fmm3d-inverse-r",
        "name": {
          "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
          "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
        },
        "reading_section": "fmm3d-inverse-r",
        "supplemental_examples": [
          {
            "id": "fmm3d-inverse-r",
            "name": {
              "en": "Actual3D1/r FMM: multilevel translations, force and ownership",
              "ja": "真3D 1/r FMM：多段変換・力・適応所有権"
            },
            "url": "/numerical-methods-atlas/validation/fmm3d-inverse-r/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23/fmm3d/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000052"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/105",
        "record_sha256": "c9c627cf9ca4820125619139da6b9d0016d0781473b27b4e1f502a3a5132db80",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Actual3D1/r FMM: multilevel translations, force and ownership\". Problem family: gravity. Reading chapter: validation-fmm3d. Published availability label: saved-output. Related execution scope (not a general validation claim): Actual3D1/r FMM: multilevel translations, force and ownership: Run uncompressed Chebyshev FMM at actual leaf levels2/3 and a separate adaptive configuration; compare independent direct potentials and accelerations.",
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
      "title": "Actual3D1/r FMM: multilevel translations, force and ownership",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000045"
    },
    "coverage": "Resource metadata for problem fmm3d-inverse-r. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000045.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000045-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Actual3D1/r FMM: multilevel translations, force and ownership\". Problem family: gravity. Reading chapter: validation-fmm3d. Published availability label: saved-output. Related execution scope (not a general validation claim): Actual3D1/r FMM: multilevel translations, force and ownership: Run uncompressed Chebyshev FMM at actual leaf levels2/3 and a separate adaptive configuration; compare independent direct potentials and accelerations.",
        "keywords": [
          "problem",
          "fmm3d-inverse-r",
          "真3D 1/r FMM：多段変換・力・適応所有権",
          "Actual3D1/r FMM: multilevel translations, force and ownership",
          "NMA-P-000045"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Actual3D1/r FMM: multilevel translations, force and ownership",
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
  "id": "NMA-P-000045",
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
    "fmm3d-inverse-r",
    "真3D 1/r FMM：多段変換・力・適応所有権",
    "Actual3D1/r FMM: multilevel translations, force and ownership",
    "NMA-P-000045"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Actual3D1/r FMM: multilevel translations, force and ownership",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000045",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000052",
      "target_label": "Actual3D1/r FMM: multilevel translations, force and ownership",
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

# Actual3D1/r FMM: multilevel translations, force and ownership

NaN metadata entry for the problem "Actual3D1/r FMM: multilevel translations, force and ownership". Problem family: gravity. Reading chapter: validation-fmm3d. Published availability label: saved-output. Related execution scope (not a general validation claim): Actual3D1/r FMM: multilevel translations, force and ownership: Run uncompressed Chebyshev FMM at actual leaf levels2/3 and a separate adaptive configuration; compare independent direct potentials and accelerations.

## Identity and scope

- Card ID: NMA-P-000045
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/105
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

真3D 1/r FMM：多段変換・力・適応所有権



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000052 — Actual3D1/r FMM: multilevel translations, force and ownership
