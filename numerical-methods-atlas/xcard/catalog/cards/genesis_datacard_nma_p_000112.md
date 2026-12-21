---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"1D Poisson / smooth Dirichlet manufactured solutions\". Problem family: elliptic. Published availability label: saved-output. Related fixed execution: Poisson PINN: independent grid error. Related execution scope (not a general validation claim): Poisson PINN: independent grid error: Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "card:NMA-C-000118#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000112",
      "kind": "problem",
      "legacy_ids": [
        "poisson-1d-dirichlet"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000112/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "c32f59b05133608ebfbdf01a9b1449db24891c3b99ce9e17a88bf58a800e9476"
            }
          ],
          "label": {
            "en": "1D Poisson / smooth Dirichlet manufactured solutions",
            "ja": "1次元Poisson・Dirichlet製造解"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "poisson-1d-dirichlet",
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
      "en": "1D Poisson / smooth Dirichlet manufactured solutions",
      "ja": "1次元Poisson・Dirichlet製造解"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem poisson-1d-dirichlet. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "elliptic",
        "evidence": [
          {
            "json_pointer": "/one_dimensional",
            "path": "numerical-methods-atlas/assets/poisson-comparison/comparison.json"
          },
          {
            "path": "code/numerical-methods-atlas/2026-11-21/tests/test_linear.py",
            "python_symbol": "test_poisson_second_order"
          }
        ],
        "group": "elliptic",
        "id": "poisson-1d-dirichlet",
        "name": {
          "en": "1D Poisson / smooth Dirichlet manufactured solutions",
          "ja": "1次元Poisson・Dirichlet製造解"
        },
        "supplemental_examples": [
          {
            "id": "pinn-poisson",
            "name": {
              "en": "Poisson PINN: independent grid error",
              "ja": "1D Poisson PINNと独立格子誤差"
            },
            "url": "/numerical-methods-atlas/validation/pinn-poisson/"
          }
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000118"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/31",
        "record_sha256": "1ce28c781005d0f01bc89a8ff101f24e4162b3f1dd055d95ef6d5a0662e963ca",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"1D Poisson / smooth Dirichlet manufactured solutions\". Problem family: elliptic. Published availability label: saved-output. Related fixed execution: Poisson PINN: independent grid error. Related execution scope (not a general validation claim): Poisson PINN: independent grid error: Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions.",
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
      "title": "1D Poisson / smooth Dirichlet manufactured solutions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000112"
    },
    "coverage": "Resource metadata for problem poisson-1d-dirichlet. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000112.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000112-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"1D Poisson / smooth Dirichlet manufactured solutions\". Problem family: elliptic. Published availability label: saved-output. Related fixed execution: Poisson PINN: independent grid error. Related execution scope (not a general validation claim): Poisson PINN: independent grid error: Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions.",
        "keywords": [
          "problem",
          "poisson-1d-dirichlet",
          "1次元Poisson・Dirichlet製造解",
          "1D Poisson / smooth Dirichlet manufactured solutions",
          "NMA-P-000112"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "1D Poisson / smooth Dirichlet manufactured solutions",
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
  "id": "NMA-P-000112",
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
    "poisson-1d-dirichlet",
    "1次元Poisson・Dirichlet製造解",
    "1D Poisson / smooth Dirichlet manufactured solutions",
    "NMA-P-000112"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "1D Poisson / smooth Dirichlet manufactured solutions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000112",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000118",
      "target_label": "Poisson PINN: independent grid error",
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

# 1D Poisson / smooth Dirichlet manufactured solutions

NaN metadata entry for the problem "1D Poisson / smooth Dirichlet manufactured solutions". Problem family: elliptic. Published availability label: saved-output. Related fixed execution: Poisson PINN: independent grid error. Related execution scope (not a general validation claim): Poisson PINN: independent grid error: Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions.

## Identity and scope

- Card ID: NMA-P-000112
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/31
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

1次元Poisson・Dirichlet製造解



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000118 — Poisson PINN: independent grid error
