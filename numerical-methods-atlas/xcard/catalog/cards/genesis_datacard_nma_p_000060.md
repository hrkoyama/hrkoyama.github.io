---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Helium ground state: closed-shell HF and exchange-only LDA\". Problem family: quantum. Reading chapter: quantum-atoms. Published availability label: saved-output. Related fixed execution: Hydrogenic formulas and immutable finite-basis helium reference cards. Related execution scope (not a general validation claim): Hydrogenic formulas and immutable finite-basis helium reference cards: Map existing H/He formulas and saved finite-basis references to units, normalization and model limits."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "card:NMA-C-000008#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000060",
      "kind": "problem",
      "legacy_ids": [
        "helium-ground-state"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000060/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "2fd18dd6ccc9d7f718eebb6257c3dfb3e8c846873ccbbda0d5049a90c55b67d7"
            }
          ],
          "label": {
            "en": "Helium ground state: closed-shell HF and exchange-only LDA",
            "ja": "He基底状態：閉殻HF・交換のみLDA"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "helium-ground-state",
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
      "en": "Helium ground state: closed-shell HF and exchange-only LDA",
      "ja": "He基底状態：閉殻HF・交換のみLDA"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem helium-ground-state. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "quantum-atoms",
        "code_base": "/code/quantum-atoms/2026-11-21/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output --figures"
        ],
        "evidence": [
          {
            "json_pointer": "/helium/refinement",
            "path": "code/quantum-atoms/2026-11-21/results/results.json"
          },
          {
            "path": "code/quantum-atoms/2026-11-21/test_atomic_radial.py",
            "python_symbol": "test_helium_scf_and_independent_reference"
          }
        ],
        "group": "quantum",
        "id": "helium-ground-state",
        "name": {
          "en": "Helium ground state: closed-shell HF and exchange-only LDA",
          "ja": "He基底状態：閉殻HF・交換のみLDA"
        },
        "reading_section": "helium",
        "supplemental_examples": [
          {
            "id": "atomic-reference-cards",
            "name": {
              "en": "Hydrogenic formulas and immutable finite-basis helium reference cards",
              "ja": "H/Heの式・密度・固定参照カード"
            },
            "url": "/numerical-methods-atlas/validation/atomic-reference-cards/"
          }
        ],
        "verification": "/code/quantum-atoms/2026-11-21/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000008"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/59",
        "record_sha256": "831cab69f06ff93351ac3c725f0a6e6faff0c9b6cc57dbb1b8d02bcf02c27d99",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Helium ground state: closed-shell HF and exchange-only LDA\". Problem family: quantum. Reading chapter: quantum-atoms. Published availability label: saved-output. Related fixed execution: Hydrogenic formulas and immutable finite-basis helium reference cards. Related execution scope (not a general validation claim): Hydrogenic formulas and immutable finite-basis helium reference cards: Map existing H/He formulas and saved finite-basis references to units, normalization and model limits.",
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
      "title": "Helium ground state: closed-shell HF and exchange-only LDA",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000060"
    },
    "coverage": "Resource metadata for problem helium-ground-state. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000060.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000060-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Helium ground state: closed-shell HF and exchange-only LDA\". Problem family: quantum. Reading chapter: quantum-atoms. Published availability label: saved-output. Related fixed execution: Hydrogenic formulas and immutable finite-basis helium reference cards. Related execution scope (not a general validation claim): Hydrogenic formulas and immutable finite-basis helium reference cards: Map existing H/He formulas and saved finite-basis references to units, normalization and model limits.",
        "keywords": [
          "problem",
          "helium-ground-state",
          "He基底状態：閉殻HF・交換のみLDA",
          "Helium ground state: closed-shell HF and exchange-only LDA",
          "NMA-P-000060"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Helium ground state: closed-shell HF and exchange-only LDA",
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
  "id": "NMA-P-000060",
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
    "helium-ground-state",
    "He基底状態：閉殻HF・交換のみLDA",
    "Helium ground state: closed-shell HF and exchange-only LDA",
    "NMA-P-000060"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Helium ground state: closed-shell HF and exchange-only LDA",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000060",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000008",
      "target_label": "Hydrogenic formulas and immutable finite-basis helium reference cards",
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

# Helium ground state: closed-shell HF and exchange-only LDA

NaN metadata entry for the problem "Helium ground state: closed-shell HF and exchange-only LDA". Problem family: quantum. Reading chapter: quantum-atoms. Published availability label: saved-output. Related fixed execution: Hydrogenic formulas and immutable finite-basis helium reference cards. Related execution scope (not a general validation claim): Hydrogenic formulas and immutable finite-basis helium reference cards: Map existing H/He formulas and saved finite-basis references to units, normalization and model limits.

## Identity and scope

- Card ID: NMA-P-000060
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/59
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

He基底状態：閉殻HF・交換のみLDA



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000008 — Hydrogenic formulas and immutable finite-basis helium reference cards
