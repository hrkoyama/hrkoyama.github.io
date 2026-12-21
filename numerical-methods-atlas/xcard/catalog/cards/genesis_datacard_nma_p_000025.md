---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Joint target and MCSE for a correlated bivariate Gaussian\". Problem family: probability. Reading chapter: validation-stochastic-estimation. Published availability label: saved-output. Related execution scope (not a general validation claim): Joint target and MCSE for a correlated bivariate Gaussian: Test actual2D MH paths against known joint moments and same-data ArviZ diagnostics."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000024#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000025",
      "kind": "problem",
      "legacy_ids": [
        "correlated-gaussian-mcmc"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000025/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "28940750d54d2bc6de9e44f02030b18662305b09d8f35e490e6081e32d34499c"
            }
          ],
          "label": {
            "en": "Joint target and MCSE for a correlated bivariate Gaussian",
            "ja": "相関2変量Gaussianのjoint標的とMCSE"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "correlated-gaussian-mcmc",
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
      "en": "Joint target and MCSE for a correlated bivariate Gaussian",
      "ja": "相関2変量Gaussianのjoint標的とMCSE"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem correlated-gaussian-mcmc. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-stochastic-estimation",
        "code_base": "/code/validated-examples/2026-11-24/stochastic-estimation/",
        "commands": [
          "python -W error -m pytest -q -p no:cacheprovider",
          "python -W error run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json",
            "where": {
              "id": "correlated-gaussian-mcmc"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-24/stochastic-estimation/verification.json"
          }
        ],
        "group": "probability",
        "id": "correlated-gaussian-mcmc",
        "name": {
          "en": "Joint target and MCSE for a correlated bivariate Gaussian",
          "ja": "相関2変量Gaussianのjoint標的とMCSE"
        },
        "reading_section": "correlated-gaussian-mcmc",
        "supplemental_examples": [
          {
            "id": "correlated-gaussian-mcmc",
            "name": {
              "en": "Joint target and MCSE for a correlated bivariate Gaussian",
              "ja": "相関2変量Gaussianのjoint標的とMCSE"
            },
            "url": "/numerical-methods-atlas/validation/correlated-gaussian-mcmc/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-24/stochastic-estimation/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000024"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/121",
        "record_sha256": "839fadc6d2e4350e7558d27b43f3d0ad8c388c3c36529256905140ffded72d79",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Joint target and MCSE for a correlated bivariate Gaussian\". Problem family: probability. Reading chapter: validation-stochastic-estimation. Published availability label: saved-output. Related execution scope (not a general validation claim): Joint target and MCSE for a correlated bivariate Gaussian: Test actual2D MH paths against known joint moments and same-data ArviZ diagnostics.",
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
      "title": "Joint target and MCSE for a correlated bivariate Gaussian",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000025"
    },
    "coverage": "Resource metadata for problem correlated-gaussian-mcmc. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000025.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000025-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Joint target and MCSE for a correlated bivariate Gaussian\". Problem family: probability. Reading chapter: validation-stochastic-estimation. Published availability label: saved-output. Related execution scope (not a general validation claim): Joint target and MCSE for a correlated bivariate Gaussian: Test actual2D MH paths against known joint moments and same-data ArviZ diagnostics.",
        "keywords": [
          "problem",
          "correlated-gaussian-mcmc",
          "相関2変量Gaussianのjoint標的とMCSE",
          "Joint target and MCSE for a correlated bivariate Gaussian",
          "NMA-P-000025"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Joint target and MCSE for a correlated bivariate Gaussian",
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
  "id": "NMA-P-000025",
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
    "correlated-gaussian-mcmc",
    "相関2変量Gaussianのjoint標的とMCSE",
    "Joint target and MCSE for a correlated bivariate Gaussian",
    "NMA-P-000025"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Joint target and MCSE for a correlated bivariate Gaussian",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000025",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000024",
      "target_label": "Joint target and MCSE for a correlated bivariate Gaussian",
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

# Joint target and MCSE for a correlated bivariate Gaussian

NaN metadata entry for the problem "Joint target and MCSE for a correlated bivariate Gaussian". Problem family: probability. Reading chapter: validation-stochastic-estimation. Published availability label: saved-output. Related execution scope (not a general validation claim): Joint target and MCSE for a correlated bivariate Gaussian: Test actual2D MH paths against known joint moments and same-data ArviZ diagnostics.

## Identity and scope

- Card ID: NMA-P-000025
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/121
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

相関2変量Gaussianのjoint標的とMCSE



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000024 — Joint target and MCSE for a correlated bivariate Gaussian
