---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Periodic Fourier-mode heat decay\". Problem family: transport. Reading chapter: elliptic. Published availability label: saved-output. Related fixed execution: Tiny FNO on held-out heat problems. Related execution scope (not a general validation claim): Tiny FNO on held-out heat problems: Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "card:NMA-C-000053#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000059",
      "kind": "problem",
      "legacy_ids": [
        "heat-periodic"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000059/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "b3e89adbdccd5ee6f832d5a51b869af35586b90d3eec008f92d6ea8f5ca21dc4"
            }
          ],
          "label": {
            "en": "Periodic Fourier-mode heat decay",
            "ja": "周期Fourierモードの熱拡散"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "heat-periodic",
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
      "en": "Periodic Fourier-mode heat decay",
      "ja": "周期Fourierモードの熱拡散"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem heat-periodic. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "elliptic",
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "numerical-methods-atlas/equation-gallery.json",
            "where": {
              "id": "heat"
            }
          },
          {
            "path": "code/numerical-methods-atlas/2026-11-21/tests/test_linear.py",
            "python_symbol": "test_spectral_heat_exact_mode_decay"
          }
        ],
        "group": "transport",
        "id": "heat-periodic",
        "name": {
          "en": "Periodic Fourier-mode heat decay",
          "ja": "周期Fourierモードの熱拡散"
        },
        "supplemental_examples": [
          {
            "id": "fno-periodic-heat",
            "name": {
              "en": "Tiny FNO on held-out heat problems",
              "ja": "小型FNOの問題単位検証"
            },
            "url": "/numerical-methods-atlas/validation/fno-periodic-heat/"
          }
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000053"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/6",
        "record_sha256": "9214ef07b4cb0d09bdabd6ac2cab34798ac04ebeb9d0e44ef7aea4dd6f091381",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Periodic Fourier-mode heat decay\". Problem family: transport. Reading chapter: elliptic. Published availability label: saved-output. Related fixed execution: Tiny FNO on held-out heat problems. Related execution scope (not a general validation claim): Tiny FNO on held-out heat problems: Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.",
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
      "title": "Periodic Fourier-mode heat decay",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000059"
    },
    "coverage": "Resource metadata for problem heat-periodic. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000059.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000059-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Periodic Fourier-mode heat decay\". Problem family: transport. Reading chapter: elliptic. Published availability label: saved-output. Related fixed execution: Tiny FNO on held-out heat problems. Related execution scope (not a general validation claim): Tiny FNO on held-out heat problems: Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.",
        "keywords": [
          "problem",
          "heat-periodic",
          "周期Fourierモードの熱拡散",
          "Periodic Fourier-mode heat decay",
          "NMA-P-000059"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic Fourier-mode heat decay",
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
  "id": "NMA-P-000059",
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
    "heat-periodic",
    "周期Fourierモードの熱拡散",
    "Periodic Fourier-mode heat decay",
    "NMA-P-000059"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic Fourier-mode heat decay",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000059",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000053",
      "target_label": "Tiny FNO on held-out heat problems",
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

# Periodic Fourier-mode heat decay

NaN metadata entry for the problem "Periodic Fourier-mode heat decay". Problem family: transport. Reading chapter: elliptic. Published availability label: saved-output. Related fixed execution: Tiny FNO on held-out heat problems. Related execution scope (not a general validation claim): Tiny FNO on held-out heat problems: Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.

## Identity and scope

- Card ID: NMA-P-000059
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/6
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

周期Fourierモードの熱拡散



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000053 — Tiny FNO on held-out heat problems
