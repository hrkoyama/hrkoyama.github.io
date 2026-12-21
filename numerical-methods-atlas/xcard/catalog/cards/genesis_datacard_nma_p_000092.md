---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Conservation and Maxwell relaxation in a homogeneous DSMC collision component\". Problem family: kinetic. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: DSMC collision component: finite-N equilibrium, invariants and statistical error. Related execution scope (not a general validation claim): Conservation and Maxwell relaxation in a homogeneous DSMC collision component: Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000038#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000092",
      "kind": "problem",
      "legacy_ids": [
        "maxwell-collisions"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000092/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "8f4bf15450652b3aaed2545df29152be756c24d0a85542ec58258b35960e714c"
            }
          ],
          "label": {
            "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
            "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "maxwell-collisions",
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
      "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
      "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem maxwell-collisions. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-particles",
        "code_base": "/code/validated-examples/2026-11-22/particles/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particles/results/result.json",
            "where": {
              "id": "dsmc"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particles/results/dsmc.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particles/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/result.json",
            "where": {
              "id": "dsmc-statistics"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particle-transport/verification.json"
          }
        ],
        "group": "kinetic",
        "id": "maxwell-collisions",
        "name": {
          "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
          "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
        },
        "reading_section": "dsmc",
        "supplemental_examples": [
          {
            "id": "dsmc",
            "name": {
              "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
              "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
            },
            "url": "/numerical-methods-atlas/validation/dsmc/"
          },
          {
            "id": "dsmc-statistics",
            "name": {
              "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
              "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
            },
            "url": "/numerical-methods-atlas/validation/dsmc-statistics/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/particles/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000038",
      "NMA-C-000042"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/78",
        "record_sha256": "e0701798ea5926af4e60363c1d3196088d215d063d1c374a9eb0a202aa8f3e21",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Conservation and Maxwell relaxation in a homogeneous DSMC collision component\". Problem family: kinetic. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: DSMC collision component: finite-N equilibrium, invariants and statistical error. Related execution scope (not a general validation claim): Conservation and Maxwell relaxation in a homogeneous DSMC collision component: Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.",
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
      "title": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000092"
    },
    "coverage": "Resource metadata for problem maxwell-collisions. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000092.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000092-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Conservation and Maxwell relaxation in a homogeneous DSMC collision component\". Problem family: kinetic. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: DSMC collision component: finite-N equilibrium, invariants and statistical error. Related execution scope (not a general validation claim): Conservation and Maxwell relaxation in a homogeneous DSMC collision component: Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.",
        "keywords": [
          "problem",
          "maxwell-collisions",
          "等質DSMC衝突成分の保存則・Maxwell分布",
          "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
          "NMA-P-000092"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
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
  "id": "NMA-P-000092",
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
    "maxwell-collisions",
    "等質DSMC衝突成分の保存則・Maxwell分布",
    "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
    "NMA-P-000092"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000092",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000038",
      "target_label": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
      "type": "references"
    },
    {
      "target": "NMA-C-000042",
      "target_label": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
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

# Conservation and Maxwell relaxation in a homogeneous DSMC collision component

NaN metadata entry for the problem "Conservation and Maxwell relaxation in a homogeneous DSMC collision component". Problem family: kinetic. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: DSMC collision component: finite-N equilibrium, invariants and statistical error. Related execution scope (not a general validation claim): Conservation and Maxwell relaxation in a homogeneous DSMC collision component: Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.

## Identity and scope

- Card ID: NMA-P-000092
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/78
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

等質DSMC衝突成分の保存則・Maxwell分布



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000038 — Conservation and Maxwell relaxation in a homogeneous DSMC collision component
- NMA-C-000042 — DSMC collision component: finite-N equilibrium, invariants and statistical error
