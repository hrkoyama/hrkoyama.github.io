---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Periodic moving isentropic vortex\". Problem family: fluid. Reading chapter: validation-low-mach. Published availability label: saved-output. Related fixed execution: Low-Mach isentropic vortex: preconditioned Roe flux verification. Related execution scope (not a general validation claim): Low-Mach isentropic vortex: preconditioned Roe flux verification: The same nonlinear 2D Euler vortex is evolved to T=0.1 on N=16/32/64 at background Mach 0.1/0.01, comparing ordinary Roe with Miczek spatial flux preconditioning. Twelve fixed runs retain velocity and dynamically scaled pressure errors, conserved budgets, acoustic steps and actual stage states."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "card:NMA-C-000097#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000067",
      "kind": "problem",
      "legacy_ids": [
        "isentropic-vortex"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000067/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "0708bd20c9659f26db6f156ee99df3cd010bfadc8f34a1a4919dda654c2aa8d9"
            }
          ],
          "label": {
            "en": "Periodic moving isentropic vortex",
            "ja": "周期移動等エントロピー渦"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "isentropic-vortex",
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
      "en": "Periodic moving isentropic vortex",
      "ja": "周期移動等エントロピー渦"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem isentropic-vortex. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-low-mach",
        "code_base": "/code/validated-examples/2026-11-23/low-mach/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/studies",
            "path": "numerical-methods-atlas/assets/keep-vortex.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/low-mach/results/result.json",
            "where": {
              "id": "low-mach-vortex"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex-preview.png"
          },
          {
            "json_pointer": "/cases/low-mach-vortex",
            "path": "code/validated-examples/2026-11-23/low-mach/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/low-mach/verification.json"
          }
        ],
        "group": "fluid",
        "id": "isentropic-vortex",
        "name": {
          "en": "Periodic moving isentropic vortex",
          "ja": "周期移動等エントロピー渦"
        },
        "reading_section": "low-mach-vortex",
        "supplemental_examples": [
          {
            "id": "low-mach-vortex",
            "name": {
              "en": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
              "ja": "低Mach等エントロピー渦：前処理Roe流束の軽量検証"
            },
            "url": "/numerical-methods-atlas/validation/low-mach-vortex/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23/low-mach/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000097"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/23",
        "record_sha256": "80ed440f0e7c5c7a775e2b9f01513faa3e43b07454612ab7f03d6defcdb5cf18",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Periodic moving isentropic vortex\". Problem family: fluid. Reading chapter: validation-low-mach. Published availability label: saved-output. Related fixed execution: Low-Mach isentropic vortex: preconditioned Roe flux verification. Related execution scope (not a general validation claim): Low-Mach isentropic vortex: preconditioned Roe flux verification: The same nonlinear 2D Euler vortex is evolved to T=0.1 on N=16/32/64 at background Mach 0.1/0.01, comparing ordinary Roe with Miczek spatial flux preconditioning. Twelve fixed runs retain velocity and dynamically scaled pressure errors, conserved budgets, acoustic steps and actual stage states.",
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
      "title": "Periodic moving isentropic vortex",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000067"
    },
    "coverage": "Resource metadata for problem isentropic-vortex. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000067.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000067-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Periodic moving isentropic vortex\". Problem family: fluid. Reading chapter: validation-low-mach. Published availability label: saved-output. Related fixed execution: Low-Mach isentropic vortex: preconditioned Roe flux verification. Related execution scope (not a general validation claim): Low-Mach isentropic vortex: preconditioned Roe flux verification: The same nonlinear 2D Euler vortex is evolved to T=0.1 on N=16/32/64 at background Mach 0.1/0.01, comparing ordinary Roe with Miczek spatial flux preconditioning. Twelve fixed runs retain velocity and dynamically scaled pressure errors, conserved budgets, acoustic steps and actual stage states.",
        "keywords": [
          "problem",
          "isentropic-vortex",
          "周期移動等エントロピー渦",
          "Periodic moving isentropic vortex",
          "NMA-P-000067"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic moving isentropic vortex",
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
  "id": "NMA-P-000067",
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
    "isentropic-vortex",
    "周期移動等エントロピー渦",
    "Periodic moving isentropic vortex",
    "NMA-P-000067"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic moving isentropic vortex",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000067",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000097",
      "target_label": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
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

# Periodic moving isentropic vortex

NaN metadata entry for the problem "Periodic moving isentropic vortex". Problem family: fluid. Reading chapter: validation-low-mach. Published availability label: saved-output. Related fixed execution: Low-Mach isentropic vortex: preconditioned Roe flux verification. Related execution scope (not a general validation claim): Low-Mach isentropic vortex: preconditioned Roe flux verification: The same nonlinear 2D Euler vortex is evolved to T=0.1 on N=16/32/64 at background Mach 0.1/0.01, comparing ordinary Roe with Miczek spatial flux preconditioning. Twelve fixed runs retain velocity and dynamically scaled pressure errors, conserved budgets, acoustic steps and actual stage states.

## Identity and scope

- Card ID: NMA-P-000067
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/23
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

周期移動等エントロピー渦



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000097 — Low-Mach isentropic vortex: preconditioned Roe flux verification
