---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Cold-plasma oscillation with electrostatic CIC PIC\". Problem family: kinetic. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: PIC: mesh/time convergence, invariants and particle noise. Related fixed execution: Independently coded PIC spatial pipeline. Related execution scope (not a general validation claim): Cold-plasma oscillation with electrostatic CIC PIC: Couple electrons to a 1D periodic grid by CIC, solving Poisson and particle motion self-consistently."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/1/name",
      "/atlas/records/0/supplemental_examples/2/name",
      "card:NMA-C-000115#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000024",
      "kind": "problem",
      "legacy_ids": [
        "cold-plasma-pic"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000024/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "922dc290df3287a67c3c15fc4f359893faacf5898c77e72bf20b42d3aa189b16"
            }
          ],
          "label": {
            "en": "Cold-plasma oscillation with electrostatic CIC PIC",
            "ja": "CIC静電PICの冷たいプラズマ振動"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "cold-plasma-pic",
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
      "en": "Cold-plasma oscillation with electrostatic CIC PIC",
      "ja": "CIC静電PICの冷たいプラズマ振動"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem cold-plasma-pic. See the original record for evidence and limitations."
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
              "id": "pic"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particles/results/pic.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particles/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/result.json",
            "where": {
              "id": "pic-conservation"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/particle-transport/verification.json"
          }
        ],
        "group": "kinetic",
        "id": "cold-plasma-pic",
        "name": {
          "en": "Cold-plasma oscillation with electrostatic CIC PIC",
          "ja": "CIC静電PICの冷たいプラズマ振動"
        },
        "reading_section": "pic",
        "supplemental_examples": [
          {
            "id": "pic",
            "name": {
              "en": "Cold-plasma oscillation with electrostatic CIC PIC",
              "ja": "CIC静電PICの冷たいプラズマ振動"
            },
            "url": "/numerical-methods-atlas/validation/pic/"
          },
          {
            "id": "pic-conservation",
            "name": {
              "en": "PIC: mesh/time convergence, invariants and particle noise",
              "ja": "PIC：格子・時間収束、保存量と粒子雑音"
            },
            "url": "/numerical-methods-atlas/validation/pic-conservation/"
          },
          {
            "id": "pic-independent-spatial",
            "name": {
              "en": "Independently coded PIC spatial pipeline",
              "ja": "PIC空間演算の独立実装照合"
            },
            "url": "/numerical-methods-atlas/validation/pic-independent-spatial/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-22/particles/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000115",
      "NMA-C-000116",
      "NMA-C-000117"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/77",
        "record_sha256": "0561bbf34586f94231285aa38ee76f402ad9e6d4f14315d5ae62376a954c1654",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Cold-plasma oscillation with electrostatic CIC PIC\". Problem family: kinetic. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: PIC: mesh/time convergence, invariants and particle noise. Related fixed execution: Independently coded PIC spatial pipeline. Related execution scope (not a general validation claim): Cold-plasma oscillation with electrostatic CIC PIC: Couple electrons to a 1D periodic grid by CIC, solving Poisson and particle motion self-consistently.",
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
      "title": "Cold-plasma oscillation with electrostatic CIC PIC",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000024"
    },
    "coverage": "Resource metadata for problem cold-plasma-pic. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000024.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000024-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Cold-plasma oscillation with electrostatic CIC PIC\". Problem family: kinetic. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: PIC: mesh/time convergence, invariants and particle noise. Related fixed execution: Independently coded PIC spatial pipeline. Related execution scope (not a general validation claim): Cold-plasma oscillation with electrostatic CIC PIC: Couple electrons to a 1D periodic grid by CIC, solving Poisson and particle motion self-consistently.",
        "keywords": [
          "problem",
          "cold-plasma-pic",
          "CIC静電PICの冷たいプラズマ振動",
          "Cold-plasma oscillation with electrostatic CIC PIC",
          "NMA-P-000024"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Cold-plasma oscillation with electrostatic CIC PIC",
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
  "id": "NMA-P-000024",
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
    "cold-plasma-pic",
    "CIC静電PICの冷たいプラズマ振動",
    "Cold-plasma oscillation with electrostatic CIC PIC",
    "NMA-P-000024"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Cold-plasma oscillation with electrostatic CIC PIC",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000024",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000115",
      "target_label": "Cold-plasma oscillation with electrostatic CIC PIC",
      "type": "references"
    },
    {
      "target": "NMA-C-000116",
      "target_label": "PIC: mesh/time convergence, invariants and particle noise",
      "type": "references"
    },
    {
      "target": "NMA-C-000117",
      "target_label": "Independently coded PIC spatial pipeline",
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

# Cold-plasma oscillation with electrostatic CIC PIC

NaN metadata entry for the problem "Cold-plasma oscillation with electrostatic CIC PIC". Problem family: kinetic. Reading chapter: validation-particles. Published availability label: saved-output. Related fixed execution: PIC: mesh/time convergence, invariants and particle noise. Related fixed execution: Independently coded PIC spatial pipeline. Related execution scope (not a general validation claim): Cold-plasma oscillation with electrostatic CIC PIC: Couple electrons to a 1D periodic grid by CIC, solving Poisson and particle motion self-consistently.

## Identity and scope

- Card ID: NMA-P-000024
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/77
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

CIC静電PICの冷たいプラズマ振動



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000115 — Cold-plasma oscillation with electrostatic CIC PIC
- NMA-C-000116 — PIC: mesh/time convergence, invariants and particle noise
- NMA-C-000117 — Independently coded PIC spatial pipeline
