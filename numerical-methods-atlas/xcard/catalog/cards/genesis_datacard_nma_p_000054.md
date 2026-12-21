---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"H₂ molecular RHF: independent reference, SCF and s-basis refinement\". Problem family: quantum. Reading chapter: h2-hf. Published availability label: saved-output. Related fixed execution: Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI. Related execution scope (not a general validation claim): Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI: Compare RHF, broken-spin UHF and finite-basis FCI for H2 at two fixed geometries in the same minimal basis."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "card:NMA-C-000068#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000054",
      "kind": "problem",
      "legacy_ids": [
        "h2-rhf"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000054/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "76651766ab387a1ad4fce3da99bec5766e1bfca70627f637bb31f152aebf63b1"
            }
          ],
          "label": {
            "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
            "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "h2-rhf",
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
      "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
      "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem h2-rhf. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "h2-hf",
        "code_base": "/code/molecular-hf/2026-11-22/",
        "commands": [
          "python -m pytest -q test_molecular_hf.py",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/metrics",
            "path": "code/molecular-hf/2026-11-22/results/result.json"
          },
          {
            "path": "code/molecular-hf/2026-11-22/test_molecular_hf.py",
            "python_symbol": "test_fixed_input_validation"
          }
        ],
        "group": "quantum",
        "id": "h2-rhf",
        "name": {
          "en": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
          "ja": "H₂分子RHF：独立参照・SCF・s型基底拡大"
        },
        "reading_section": "measured-results",
        "supplemental_examples": [
          {
            "id": "h2-rhf-uhf-fci",
            "name": {
              "en": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
              "ja": "最小基底H2のRHF/UHF/FCI・2固定幾何"
            },
            "url": "/numerical-methods-atlas/validation/h2-rhf-uhf-fci/"
          }
        ],
        "verification": "/code/molecular-hf/2026-11-22/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000068"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/64",
        "record_sha256": "f7c56a9e8fb5cd51cdffed7e52aa2ca6c8f04d10ef7383bba9047e6a42d8510f",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"H₂ molecular RHF: independent reference, SCF and s-basis refinement\". Problem family: quantum. Reading chapter: h2-hf. Published availability label: saved-output. Related fixed execution: Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI. Related execution scope (not a general validation claim): Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI: Compare RHF, broken-spin UHF and finite-basis FCI for H2 at two fixed geometries in the same minimal basis.",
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
      "title": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000054"
    },
    "coverage": "Resource metadata for problem h2-rhf. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000054.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000054-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"H₂ molecular RHF: independent reference, SCF and s-basis refinement\". Problem family: quantum. Reading chapter: h2-hf. Published availability label: saved-output. Related fixed execution: Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI. Related execution scope (not a general validation claim): Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI: Compare RHF, broken-spin UHF and finite-basis FCI for H2 at two fixed geometries in the same minimal basis.",
        "keywords": [
          "problem",
          "h2-rhf",
          "H₂分子RHF：独立参照・SCF・s型基底拡大",
          "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
          "NMA-P-000054"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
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
  "id": "NMA-P-000054",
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
    "h2-rhf",
    "H₂分子RHF：独立参照・SCF・s型基底拡大",
    "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
    "NMA-P-000054"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "H₂ molecular RHF: independent reference, SCF and s-basis refinement",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000054",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000068",
      "target_label": "Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI",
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

# H₂ molecular RHF: independent reference, SCF and s-basis refinement

NaN metadata entry for the problem "H₂ molecular RHF: independent reference, SCF and s-basis refinement". Problem family: quantum. Reading chapter: h2-hf. Published availability label: saved-output. Related fixed execution: Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI. Related execution scope (not a general validation claim): Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI: Compare RHF, broken-spin UHF and finite-basis FCI for H2 at two fixed geometries in the same minimal basis.

## Identity and scope

- Card ID: NMA-P-000054
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/64
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

H₂分子RHF：独立参照・SCF・s型基底拡大



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000068 — Minimal-basis H2: RHF, broken-spin UHF and finite-basis FCI
