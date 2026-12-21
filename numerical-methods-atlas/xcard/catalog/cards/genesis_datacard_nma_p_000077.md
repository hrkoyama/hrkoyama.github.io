---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals\". Problem family: approximation. Reading chapter: validation-foundations. Published availability label: saved-output. Related fixed execution: Krylov eigenvalues: cluster subspaces and nonnormal sensitivity. Related execution scope (not a general validation claim): Krylov eigenvalues: cluster subspaces and nonnormal sensitivity: Measure Lanczos and Arnoldi with dimensions4/8/16/32 on 48-dimensional clustered symmetric and strongly nonnormal triangular matrices. Distinguish residual, forward error, eigenvalue condition number and invariant subspace."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000085#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000077",
      "kind": "problem",
      "legacy_ids": [
        "krylov-spectrum"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000077/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "a4236e094d6724005313f8bff00757d1b27b0cb40c9b0da286d39bd2fd4698b0"
            }
          ],
          "label": {
            "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
            "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "krylov-spectrum",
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
      "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
      "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem krylov-spectrum. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-foundations",
        "code_base": "/code/validated-examples/2026-11-22/foundations/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/foundations/results/result.json",
            "where": {
              "id": "krylov-eigenvalues"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/foundations/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json",
            "where": {
              "id": "krylov-eigen-conditioning"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/foundations-conditioning/verification.json"
          }
        ],
        "group": "approximation",
        "id": "krylov-spectrum",
        "name": {
          "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
          "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束"
        },
        "reading_section": "krylov-eigenvalues",
        "supplemental_examples": [
          {
            "id": "krylov-eigenvalues",
            "name": {
              "en": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
              "ja": "Lanczos・Arnoldi：Ritz値と固有対残差の収束"
            },
            "url": "/numerical-methods-atlas/validation/krylov-eigenvalues/"
          },
          {
            "id": "krylov-eigen-conditioning",
            "name": {
              "en": "Krylov eigenvalues: cluster subspaces and nonnormal sensitivity",
              "ja": "Krylov固有値：クラスター部分空間と非正規感度"
            },
            "url": "/numerical-methods-atlas/validation/krylov-eigen-conditioning/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/foundations/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000085",
      "NMA-C-000086"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/68",
        "record_sha256": "f64cd8b4a5ce20ab89741696bd271a444263104a9df9f5de626c8a7700c12223",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals\". Problem family: approximation. Reading chapter: validation-foundations. Published availability label: saved-output. Related fixed execution: Krylov eigenvalues: cluster subspaces and nonnormal sensitivity. Related execution scope (not a general validation claim): Krylov eigenvalues: cluster subspaces and nonnormal sensitivity: Measure Lanczos and Arnoldi with dimensions4/8/16/32 on 48-dimensional clustered symmetric and strongly nonnormal triangular matrices. Distinguish residual, forward error, eigenvalue condition number and invariant subspace.",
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
      "title": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000077"
    },
    "coverage": "Resource metadata for problem krylov-spectrum. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000077.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000077-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals\". Problem family: approximation. Reading chapter: validation-foundations. Published availability label: saved-output. Related fixed execution: Krylov eigenvalues: cluster subspaces and nonnormal sensitivity. Related execution scope (not a general validation claim): Krylov eigenvalues: cluster subspaces and nonnormal sensitivity: Measure Lanczos and Arnoldi with dimensions4/8/16/32 on 48-dimensional clustered symmetric and strongly nonnormal triangular matrices. Distinguish residual, forward error, eigenvalue condition number and invariant subspace.",
        "keywords": [
          "problem",
          "krylov-spectrum",
          "Lanczos・Arnoldi：Ritz値と固有対残差の収束",
          "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
          "NMA-P-000077"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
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
  "id": "NMA-P-000077",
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
    "krylov-spectrum",
    "Lanczos・Arnoldi：Ritz値と固有対残差の収束",
    "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
    "NMA-P-000077"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000077",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000085",
      "target_label": "Krylov eigenvalues: cluster subspaces and nonnormal sensitivity",
      "type": "references"
    },
    {
      "target": "NMA-C-000086",
      "target_label": "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals",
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

# Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals

NaN metadata entry for the problem "Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals". Problem family: approximation. Reading chapter: validation-foundations. Published availability label: saved-output. Related fixed execution: Krylov eigenvalues: cluster subspaces and nonnormal sensitivity. Related execution scope (not a general validation claim): Krylov eigenvalues: cluster subspaces and nonnormal sensitivity: Measure Lanczos and Arnoldi with dimensions4/8/16/32 on 48-dimensional clustered symmetric and strongly nonnormal triangular matrices. Distinguish residual, forward error, eigenvalue condition number and invariant subspace.

## Identity and scope

- Card ID: NMA-P-000077
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/68
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Lanczos・Arnoldi：Ritz値と固有対残差の収束



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000085 — Krylov eigenvalues: cluster subspaces and nonnormal sensitivity
- NMA-C-000086 — Lanczos and Arnoldi: convergence of Ritz values and eigenpair residuals
