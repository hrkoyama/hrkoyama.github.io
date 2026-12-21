---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"SRMHD finite-amplitude circularly polarized Alfvén wave\". Problem family: mhd. Reading chapter: validation-relativistic. Published availability label: saved-output. Related execution scope (not a general validation claim): SRMHD finite-amplitude circularly polarized Alfvén wave: Evolve a nonlinear finite-amplitude wave for one period with full SRMHD magnetic stress and induction; check exact cell means,phase,amplitude and refinement."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000162#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000151",
      "kind": "problem",
      "legacy_ids": [
        "srmhd-alfven"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000151/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "1fc450e029bbed2535506f345647c889fd66ace48facdc6a88d9d068193ada82"
            }
          ],
          "label": {
            "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
            "ja": "SRMHDの有限振幅円偏極Alfvén波"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "srmhd-alfven",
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
      "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
      "ja": "SRMHDの有限振幅円偏極Alfvén波"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem srmhd-alfven. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-relativistic",
        "code_base": "/code/validated-examples/2026-11-23/relativistic/",
        "commands": [
          "python -W error -m pytest -q",
          "python -W error run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/relativistic/results/result.json",
            "where": {
              "id": "srmhd-alfven"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/relativistic/verification.json"
          }
        ],
        "group": "mhd",
        "id": "srmhd-alfven",
        "name": {
          "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
          "ja": "SRMHDの有限振幅円偏極Alfvén波"
        },
        "reading_section": "srmhd-alfven",
        "supplemental_examples": [
          {
            "id": "srmhd-alfven",
            "name": {
              "en": "SRMHD finite-amplitude circularly polarized Alfvén wave",
              "ja": "SRMHDの有限振幅円偏極Alfvén波"
            },
            "url": "/numerical-methods-atlas/validation/srmhd-alfven/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23/relativistic/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000162"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/101",
        "record_sha256": "531b20551101be63bd4e424f0100a18d6e46cba9556fd8b8740bc39726c26b50",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"SRMHD finite-amplitude circularly polarized Alfvén wave\". Problem family: mhd. Reading chapter: validation-relativistic. Published availability label: saved-output. Related execution scope (not a general validation claim): SRMHD finite-amplitude circularly polarized Alfvén wave: Evolve a nonlinear finite-amplitude wave for one period with full SRMHD magnetic stress and induction; check exact cell means,phase,amplitude and refinement.",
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
      "title": "SRMHD finite-amplitude circularly polarized Alfvén wave",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000151"
    },
    "coverage": "Resource metadata for problem srmhd-alfven. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000151.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000151-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"SRMHD finite-amplitude circularly polarized Alfvén wave\". Problem family: mhd. Reading chapter: validation-relativistic. Published availability label: saved-output. Related execution scope (not a general validation claim): SRMHD finite-amplitude circularly polarized Alfvén wave: Evolve a nonlinear finite-amplitude wave for one period with full SRMHD magnetic stress and induction; check exact cell means,phase,amplitude and refinement.",
        "keywords": [
          "problem",
          "srmhd-alfven",
          "SRMHDの有限振幅円偏極Alfvén波",
          "SRMHD finite-amplitude circularly polarized Alfvén wave",
          "NMA-P-000151"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "SRMHD finite-amplitude circularly polarized Alfvén wave",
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
  "id": "NMA-P-000151",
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
    "srmhd-alfven",
    "SRMHDの有限振幅円偏極Alfvén波",
    "SRMHD finite-amplitude circularly polarized Alfvén wave",
    "NMA-P-000151"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "SRMHD finite-amplitude circularly polarized Alfvén wave",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000151",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000162",
      "target_label": "SRMHD finite-amplitude circularly polarized Alfvén wave",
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

# SRMHD finite-amplitude circularly polarized Alfvén wave

NaN metadata entry for the problem "SRMHD finite-amplitude circularly polarized Alfvén wave". Problem family: mhd. Reading chapter: validation-relativistic. Published availability label: saved-output. Related execution scope (not a general validation claim): SRMHD finite-amplitude circularly polarized Alfvén wave: Evolve a nonlinear finite-amplitude wave for one period with full SRMHD magnetic stress and induction; check exact cell means,phase,amplitude and refinement.

## Identity and scope

- Card ID: NMA-P-000151
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/101
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

SRMHDの有限振幅円偏極Alfvén波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000162 — SRMHD finite-amplitude circularly polarized Alfvén wave
