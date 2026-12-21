---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Time evolution of axisymmetric spherical shallow-water balance\". Problem family: fluid. Reading chapter: validation-continuum-particle-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Time evolution of axisymmetric spherical shallow-water balance: NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000157#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000148",
      "kind": "problem",
      "legacy_ids": [
        "sphere-zonal-balance"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000148/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "18b04ee267eb166da0788e13c514b05e100774c6ac5e4140ae7d0fe361894d34"
            }
          ],
          "label": {
            "en": "Time evolution of axisymmetric spherical shallow-water balance",
            "ja": "球面浅水波の軸対称定常釣合いを時間積分"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "sphere-zonal-balance",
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
      "en": "Time evolution of axisymmetric spherical shallow-water balance",
      "ja": "球面浅水波の軸対称定常釣合いを時間積分"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem sphere-zonal-balance. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-continuum-particle-controls",
        "code_base": "/code/validated-examples/2026-11-25/continuum-particle-controls/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider test_components.py",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-25/continuum-particle-controls/results/result.json",
            "where": {
              "id": "sphere-zonal-balance"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-25/continuum-particle-controls/results/sphere-zonal-balance.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-25/continuum-particle-controls/verification.json"
          }
        ],
        "group": "fluid",
        "id": "sphere-zonal-balance",
        "name": {
          "en": "Time evolution of axisymmetric spherical shallow-water balance",
          "ja": "球面浅水波の軸対称定常釣合いを時間積分"
        },
        "reading_section": "sphere-zonal-balance",
        "supplemental_examples": [
          {
            "id": "sphere-zonal-balance",
            "name": {
              "en": "Time evolution of axisymmetric spherical shallow-water balance",
              "ja": "球面浅水波の軸対称定常釣合いを時間積分"
            },
            "url": "/numerical-methods-atlas/validation/sphere-zonal-balance/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-25/continuum-particle-controls/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000157"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/170",
        "record_sha256": "9fbdd0ea023c5ff923ff243ca8d5f5df51a9217b5694f20663d451f062630c86",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Time evolution of axisymmetric spherical shallow-water balance\". Problem family: fluid. Reading chapter: validation-continuum-particle-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Time evolution of axisymmetric spherical shallow-water balance: NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim.",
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
      "title": "Time evolution of axisymmetric spherical shallow-water balance",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000148"
    },
    "coverage": "Resource metadata for problem sphere-zonal-balance. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000148.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000148-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Time evolution of axisymmetric spherical shallow-water balance\". Problem family: fluid. Reading chapter: validation-continuum-particle-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Time evolution of axisymmetric spherical shallow-water balance: NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim.",
        "keywords": [
          "problem",
          "sphere-zonal-balance",
          "球面浅水波の軸対称定常釣合いを時間積分",
          "Time evolution of axisymmetric spherical shallow-water balance",
          "NMA-P-000148"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Time evolution of axisymmetric spherical shallow-water balance",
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
  "id": "NMA-P-000148",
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
    "sphere-zonal-balance",
    "球面浅水波の軸対称定常釣合いを時間積分",
    "Time evolution of axisymmetric spherical shallow-water balance",
    "NMA-P-000148"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Time evolution of axisymmetric spherical shallow-water balance",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000148",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000157",
      "target_label": "Time evolution of axisymmetric spherical shallow-water balance",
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

# Time evolution of axisymmetric spherical shallow-water balance

NaN metadata entry for the problem "Time evolution of axisymmetric spherical shallow-water balance". Problem family: fluid. Reading chapter: validation-continuum-particle-controls. Published availability label: saved-output. Related execution scope (not a general validation claim): Time evolution of axisymmetric spherical shallow-water balance: NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim.

## Identity and scope

- Card ID: NMA-P-000148
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/170
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

球面浅水波の軸対称定常釣合いを時間積分



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000157 — Time evolution of axisymmetric spherical shallow-water balance
