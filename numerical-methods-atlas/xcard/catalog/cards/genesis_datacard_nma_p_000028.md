---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Mie scattering width of a two-dimensional dielectric cylinder\". Problem family: electromagnetics. Reading chapter: validation-maxwell-cylinder. Published availability label: saved-output. Related execution scope (not a general validation claim): Mie scattering width of a two-dimensional dielectric cylinder: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000032#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000028",
      "kind": "problem",
      "legacy_ids": [
        "cylinder-mie2d"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000028/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "8cb4749a217119e9d0296df1948a7a5150fc7b9b8c4fe0aaf0fa310588576bc1"
            }
          ],
          "label": {
            "en": "Mie scattering width of a two-dimensional dielectric cylinder",
            "ja": "2D誘電体円柱のMie散乱幅"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "cylinder-mie2d",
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
      "en": "Mie scattering width of a two-dimensional dielectric cylinder",
      "ja": "2D誘電体円柱のMie散乱幅"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem cylinder-mie2d. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-maxwell-cylinder",
        "code_base": "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json",
            "where": {
              "id": "cylinder-mie2d"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json"
          }
        ],
        "group": "electromagnetics",
        "id": "cylinder-mie2d",
        "name": {
          "en": "Mie scattering width of a two-dimensional dielectric cylinder",
          "ja": "2D誘電体円柱のMie散乱幅"
        },
        "reading_section": "cylinder-mie2d",
        "supplemental_examples": [
          {
            "id": "cylinder-mie2d",
            "name": {
              "en": "Mie scattering width of a two-dimensional dielectric cylinder",
              "ja": "2D誘電体円柱のMie散乱幅"
            },
            "url": "/numerical-methods-atlas/validation/cylinder-mie2d/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000032"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/122",
        "record_sha256": "15e89807eba8db67dd66e36def8e62267fe5bb2e5a3dd127ae7265ad99fbba93",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Mie scattering width of a two-dimensional dielectric cylinder\". Problem family: electromagnetics. Reading chapter: validation-maxwell-cylinder. Published availability label: saved-output. Related execution scope (not a general validation claim): Mie scattering width of a two-dimensional dielectric cylinder: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.",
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
      "title": "Mie scattering width of a two-dimensional dielectric cylinder",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000028"
    },
    "coverage": "Resource metadata for problem cylinder-mie2d. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000028.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000028-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Mie scattering width of a two-dimensional dielectric cylinder\". Problem family: electromagnetics. Reading chapter: validation-maxwell-cylinder. Published availability label: saved-output. Related execution scope (not a general validation claim): Mie scattering width of a two-dimensional dielectric cylinder: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.",
        "keywords": [
          "problem",
          "cylinder-mie2d",
          "2D誘電体円柱のMie散乱幅",
          "Mie scattering width of a two-dimensional dielectric cylinder",
          "NMA-P-000028"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mie scattering width of a two-dimensional dielectric cylinder",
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
  "id": "NMA-P-000028",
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
    "cylinder-mie2d",
    "2D誘電体円柱のMie散乱幅",
    "Mie scattering width of a two-dimensional dielectric cylinder",
    "NMA-P-000028"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Mie scattering width of a two-dimensional dielectric cylinder",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000028",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000032",
      "target_label": "Mie scattering width of a two-dimensional dielectric cylinder",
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

# Mie scattering width of a two-dimensional dielectric cylinder

NaN metadata entry for the problem "Mie scattering width of a two-dimensional dielectric cylinder". Problem family: electromagnetics. Reading chapter: validation-maxwell-cylinder. Published availability label: saved-output. Related execution scope (not a general validation claim): Mie scattering width of a two-dimensional dielectric cylinder: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.

## Identity and scope

- Card ID: NMA-P-000028
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/122
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

2D誘電体円柱のMie散乱幅



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000032 — Mie scattering width of a two-dimensional dielectric cylinder
