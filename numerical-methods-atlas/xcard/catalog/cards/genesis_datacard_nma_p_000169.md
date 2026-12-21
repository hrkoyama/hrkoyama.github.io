---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Van der Pol: an early stiffness transition\". Problem family: time. Reading chapter: validation-ode-adaptivity. Published availability label: saved-output. Related execution scope (not a general validation claim): Van der Pol: an early stiffness transition: Separate local control from global error. The first study met 208 of 209 original targets; the mu = 1 tight adaptive run missed the 2e-5 global goal."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "card:NMA-C-000175#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000169",
      "kind": "problem",
      "legacy_ids": [
        "van-der-pol-stiff-transition"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000169/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "52d36521cdb372e4f130fb7041b64d46df2ff0c2b06cbc091a275adeb8548404"
            }
          ],
          "label": {
            "en": "Van der Pol: an early stiffness transition",
            "ja": "van der Polの短時間剛性遷移"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "van-der-pol-stiff-transition",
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
      "en": "Van der Pol: an early stiffness transition",
      "ja": "van der Polの短時間剛性遷移"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem van-der-pol-stiff-transition. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-ode-adaptivity",
        "code_base": "/code/validated-examples/2026-11-24-r2/ode-adaptivity/",
        "commands": [
          "python -B -W error -m pytest -q -p no:cacheprovider",
          "python -B -W error run.py --input inputs.json --output fresh-output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json",
            "where": {
              "id": "van-der-pol-stiff-transition"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition-preview.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json"
          }
        ],
        "group": "time",
        "id": "van-der-pol-stiff-transition",
        "name": {
          "en": "Van der Pol: an early stiffness transition",
          "ja": "van der Polの短時間剛性遷移"
        },
        "reading_section": "van-der-pol-stiff-transition",
        "supplemental_examples": [
          {
            "id": "van-der-pol-stiff-transition",
            "name": {
              "en": "Van der Pol: an early stiffness transition",
              "ja": "van der Polの短時間剛性遷移"
            },
            "url": "/numerical-methods-atlas/validation/van-der-pol-stiff-transition/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000175"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/142",
        "record_sha256": "b87d74b47361b299fd1bd8dd4e1199c5dc17d2c268794826363c2ccec1f92fb5",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Van der Pol: an early stiffness transition\". Problem family: time. Reading chapter: validation-ode-adaptivity. Published availability label: saved-output. Related execution scope (not a general validation claim): Van der Pol: an early stiffness transition: Separate local control from global error. The first study met 208 of 209 original targets; the mu = 1 tight adaptive run missed the 2e-5 global goal.",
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
      "title": "Van der Pol: an early stiffness transition",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000169"
    },
    "coverage": "Resource metadata for problem van-der-pol-stiff-transition. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000169.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000169-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Van der Pol: an early stiffness transition\". Problem family: time. Reading chapter: validation-ode-adaptivity. Published availability label: saved-output. Related execution scope (not a general validation claim): Van der Pol: an early stiffness transition: Separate local control from global error. The first study met 208 of 209 original targets; the mu = 1 tight adaptive run missed the 2e-5 global goal.",
        "keywords": [
          "problem",
          "van-der-pol-stiff-transition",
          "van der Polの短時間剛性遷移",
          "Van der Pol: an early stiffness transition",
          "NMA-P-000169"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Van der Pol: an early stiffness transition",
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
  "id": "NMA-P-000169",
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
    "van-der-pol-stiff-transition",
    "van der Polの短時間剛性遷移",
    "Van der Pol: an early stiffness transition",
    "NMA-P-000169"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Van der Pol: an early stiffness transition",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000169",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000175",
      "target_label": "Van der Pol: an early stiffness transition",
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

# Van der Pol: an early stiffness transition

NaN metadata entry for the problem "Van der Pol: an early stiffness transition". Problem family: time. Reading chapter: validation-ode-adaptivity. Published availability label: saved-output. Related execution scope (not a general validation claim): Van der Pol: an early stiffness transition: Separate local control from global error. The first study met 208 of 209 original targets; the mu = 1 tight adaptive run missed the 2e-5 global goal.

## Identity and scope

- Card ID: NMA-P-000169
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/142
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

van der Polの短時間剛性遷移



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000175 — Van der Pol: an early stiffness transition
