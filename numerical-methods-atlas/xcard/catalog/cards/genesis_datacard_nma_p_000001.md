---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Periodic sine-wave advection\". Problem family: transport. Reading chapter: stability. Published availability label: saved-output. Related fixed execution: WENO-JS/Z: fixed critical-point and epsilon comparison. Related fixed execution: 1D periodic FR advection: Radau correction and published DG comparison. Related execution scope (not a general validation claim): 1D periodic FR advection: Radau correction and published DG comparison: Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000001#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000001",
      "kind": "problem",
      "legacy_ids": [
        "advection-sine"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000001/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "7fb246abf7a161a642ff2aadea29429d2e0629ca54a5ac8fc54de60173a8deff"
            }
          ],
          "label": {
            "en": "Periodic sine-wave advection",
            "ja": "周期正弦波の線形移流"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "advection-sine",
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
      "en": "Periodic sine-wave advection",
      "ja": "周期正弦波の線形移流"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem advection-sine. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "stability",
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "numerical-methods-atlas/equation-gallery.json",
            "where": {
              "id": "advection"
            }
          },
          {
            "json_pointer": "/cases",
            "path": "numerical-methods-atlas/cip.json",
            "where": {
              "profile": "sine"
            }
          },
          {
            "json_pointer": "/cases",
            "path": "numerical-methods-atlas/limiters.json",
            "where": {
              "profile": "sine"
            }
          },
          {
            "json_pointer": "/dg",
            "path": "numerical-methods-atlas/experiments.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/weno-critical/results/result.json",
            "where": {
              "id": "weno-critical-epsilon"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/weno-critical/results/weno-critical-epsilon-preview.png"
          },
          {
            "json_pointer": "/cases/weno-critical-epsilon",
            "path": "code/validated-examples/2026-11-23/weno-critical/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/weno-critical/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/sem-fr/results/result.json",
            "where": {
              "id": "fr-periodic-advection"
            }
          },
          {
            "json_pointer": "/cases/fr-periodic-advection",
            "path": "code/validated-examples/2026-11-23/sem-fr/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/sem-fr/verification.json"
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/sem-fr/results/fr-periodic-advection-preview.png"
          }
        ],
        "group": "transport",
        "id": "advection-sine",
        "name": {
          "en": "Periodic sine-wave advection",
          "ja": "周期正弦波の線形移流"
        },
        "supplemental_examples": [
          {
            "id": "weno-critical-epsilon",
            "name": {
              "en": "WENO-JS/Z: fixed critical-point and epsilon comparison",
              "ja": "WENO-JS／Z：臨界点とεの固定比較"
            },
            "url": "/numerical-methods-atlas/validation/weno-critical-epsilon/"
          },
          {
            "id": "fr-periodic-advection",
            "name": {
              "en": "1D periodic FR advection: Radau correction and published DG comparison",
              "ja": "FR法の1D周期移流：Radau補正と既存DGの比較"
            },
            "url": "/numerical-methods-atlas/validation/fr-periodic-advection/"
          }
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000001",
      "NMA-C-000179"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/0",
        "record_sha256": "d1d9d1485c102d6cc7d8ae147e321387cbfe975899eb02761845e37cb1479b12",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Periodic sine-wave advection\". Problem family: transport. Reading chapter: stability. Published availability label: saved-output. Related fixed execution: WENO-JS/Z: fixed critical-point and epsilon comparison. Related fixed execution: 1D periodic FR advection: Radau correction and published DG comparison. Related execution scope (not a general validation claim): 1D periodic FR advection: Radau correction and published DG comparison: Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.",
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
      "title": "Periodic sine-wave advection",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000001"
    },
    "coverage": "Resource metadata for problem advection-sine. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000001.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000001-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Periodic sine-wave advection\". Problem family: transport. Reading chapter: stability. Published availability label: saved-output. Related fixed execution: WENO-JS/Z: fixed critical-point and epsilon comparison. Related fixed execution: 1D periodic FR advection: Radau correction and published DG comparison. Related execution scope (not a general validation claim): 1D periodic FR advection: Radau correction and published DG comparison: Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.",
        "keywords": [
          "problem",
          "advection-sine",
          "周期正弦波の線形移流",
          "Periodic sine-wave advection",
          "NMA-P-000001"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic sine-wave advection",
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
  "id": "NMA-P-000001",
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
    "advection-sine",
    "周期正弦波の線形移流",
    "Periodic sine-wave advection",
    "NMA-P-000001"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic sine-wave advection",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000001",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000001",
      "target_label": "1D periodic FR advection: Radau correction and published DG comparison",
      "type": "references"
    },
    {
      "target": "NMA-C-000179",
      "target_label": "WENO-JS/Z: fixed critical-point and epsilon comparison",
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

# Periodic sine-wave advection

NaN metadata entry for the problem "Periodic sine-wave advection". Problem family: transport. Reading chapter: stability. Published availability label: saved-output. Related fixed execution: WENO-JS/Z: fixed critical-point and epsilon comparison. Related fixed execution: 1D periodic FR advection: Radau correction and published DG comparison. Related execution scope (not a general validation claim): 1D periodic FR advection: Radau correction and published DG comparison: Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.

## Identity and scope

- Card ID: NMA-P-000001
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/0
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

周期正弦波の線形移流



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000001 — 1D periodic FR advection: Radau correction and published DG comparison
- NMA-C-000179 — WENO-JS/Z: fixed critical-point and epsilon comparison
