---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Periodic-He KS-LDA: Gamma, k meshes, basis and SCF\". Problem family: quantum. Reading chapter: periodic-dft. Published availability label: saved-output."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000108",
      "kind": "problem",
      "legacy_ids": [
        "periodic-he-dft"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000108/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "dc5b963b053f62868b43e8e059e33056926caf9ea96ca7582f9e37bd1e286105"
            }
          ],
          "label": {
            "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
            "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "periodic-he-dft",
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
      "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
      "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem periodic-he-dft. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "periodic-dft",
        "code_base": "/code/periodic-dft/2026-11-22/",
        "commands": [
          "python -m pytest -q test_periodic_dft.py",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/metrics",
            "path": "code/periodic-dft/2026-11-22/results/result.json"
          },
          {
            "path": "code/periodic-dft/2026-11-22/test_periodic_dft.py",
            "python_symbol": "test_fixed_input_validation"
          }
        ],
        "group": "quantum",
        "id": "periodic-he-dft",
        "name": {
          "en": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
          "ja": "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF"
        },
        "reading_section": "measured-results",
        "verification": "/code/periodic-dft/2026-11-22/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/65",
        "record_sha256": "ee8050303b2d99b59e2e605bba3bb4d8cd9d213a1116bfc2fed806722db0fa94",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Periodic-He KS-LDA: Gamma, k meshes, basis and SCF\". Problem family: quantum. Reading chapter: periodic-dft. Published availability label: saved-output.",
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
      "title": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000108"
    },
    "coverage": "Resource metadata for problem periodic-he-dft. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000108.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000108-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Periodic-He KS-LDA: Gamma, k meshes, basis and SCF\". Problem family: quantum. Reading chapter: periodic-dft. Published availability label: saved-output.",
        "keywords": [
          "problem",
          "periodic-he-dft",
          "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF",
          "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
          "NMA-P-000108"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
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
  "id": "NMA-P-000108",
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
    "periodic-he-dft",
    "周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF",
    "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
    "NMA-P-000108"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000108",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [],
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

# Periodic-He KS-LDA: Gamma, k meshes, basis and SCF

NaN metadata entry for the problem "Periodic-He KS-LDA: Gamma, k meshes, basis and SCF". Problem family: quantum. Reading chapter: periodic-dft. Published availability label: saved-output.

## Identity and scope

- Card ID: NMA-P-000108
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/65
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

周期HeのKS-LDA：Γ点・kメッシュ・基底・SCF



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
