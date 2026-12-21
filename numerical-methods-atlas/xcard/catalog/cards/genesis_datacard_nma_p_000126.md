---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets\". Problem family: approximation. Reading chapter: validation-foundations. Published availability label: saved-output. Related fixed execution: Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots. Related execution scope (not a general validation claim): Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets: Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000055#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000126",
      "kind": "problem",
      "legacy_ids": [
        "quadrature-moments"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000126/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "6c1b5bd6ead700f02283d36507f62e37cae3512be4566938758364ff82ee086f"
            }
          ],
          "label": {
            "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
            "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "quadrature-moments",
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
      "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
      "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem quadrature-moments. See the original record for evidence and limitations."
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
              "id": "gauss-adaptive-quadrature"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/foundations/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json",
            "where": {
              "id": "quadrature-conditioning"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/foundations-conditioning/verification.json"
          }
        ],
        "group": "approximation",
        "id": "quadrature-moments",
        "name": {
          "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
          "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ"
        },
        "reading_section": "gauss-adaptive-quadrature",
        "supplemental_examples": [
          {
            "id": "gauss-adaptive-quadrature",
            "name": {
              "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
              "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ"
            },
            "url": "/numerical-methods-atlas/validation/gauss-adaptive-quadrature/"
          },
          {
            "id": "quadrature-conditioning",
            "name": {
              "en": "Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots",
              "ja": "求積：狭いピーク・相殺・端点・誤差推定の盲点"
            },
            "url": "/numerical-methods-atlas/validation/quadrature-conditioning/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/foundations/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000055",
      "NMA-C-000129"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/69",
        "record_sha256": "c8a1cf4e8ec12fa46ab2cf3b5ce140c595efe04d44a367ea6568f2cd3e934f52",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets\". Problem family: approximation. Reading chapter: validation-foundations. Published availability label: saved-output. Related fixed execution: Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots. Related execution scope (not a general validation claim): Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets: Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK.",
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
      "title": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000126"
    },
    "coverage": "Resource metadata for problem quadrature-moments. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000126.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000126-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets\". Problem family: approximation. Reading chapter: validation-foundations. Published availability label: saved-output. Related fixed execution: Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots. Related execution scope (not a general validation claim): Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets: Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK.",
        "keywords": [
          "problem",
          "quadrature-moments",
          "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ",
          "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
          "NMA-P-000126"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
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
  "id": "NMA-P-000126",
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
    "quadrature-moments",
    "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ",
    "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
    "NMA-P-000126"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000126",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000055",
      "target_label": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
      "type": "references"
    },
    {
      "target": "NMA-C-000129",
      "target_label": "Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots",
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

# Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets

NaN metadata entry for the problem "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets". Problem family: approximation. Reading chapter: validation-foundations. Published availability label: saved-output. Related fixed execution: Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots. Related execution scope (not a general validation claim): Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets: Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK.

## Identity and scope

- Card ID: NMA-P-000126
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/69
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000055 — Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets
- NMA-C-000129 — Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots
