---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"2D Poisson / single sine mode, including FEM\". Problem family: elliptic. Reading chapter: fem. Published availability label: saved-output. Related fixed execution: Matrix-based AMG: distinguish residual and solution error. Related fixed execution: 2D spectral-element Poisson: P1 FEM comparison and h/p refinement. Related execution scope (not a general validation claim): 2D spectral-element Poisson: P1 FEM comparison and h/p refinement: Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000002#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000002",
      "kind": "problem",
      "legacy_ids": [
        "poisson-2d-sine"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000002/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "062d53d9f2f84a1007008df01e97b88553a73b3f0f62809f0732fa2eb1f9cd09"
            }
          ],
          "label": {
            "en": "2D Poisson / single sine mode, including FEM",
            "ja": "2次元Poisson・正弦単一モード（FEMを含む）"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "poisson-2d-sine",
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
      "en": "2D Poisson / single sine mode, including FEM",
      "ja": "2次元Poisson・正弦単一モード（FEMを含む）"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem poisson-2d-sine. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "fem",
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "numerical-methods-atlas/assets/poisson-comparison/comparison.json",
            "where": {
              "id": "single-mode"
            }
          },
          {
            "json_pointer": "/fem",
            "path": "numerical-methods-atlas/assets/multidimensional-fields.json"
          },
          {
            "json_pointer": "/fem",
            "path": "numerical-methods-atlas/assets/solver-foundations.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-22/foundations/results/result.json",
            "where": {
              "id": "sa-amg"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-22/foundations/results/sa-amg.png"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-22/foundations/verification.json"
          },
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23/sem-fr/results/result.json",
            "where": {
              "id": "sem-poisson-2d"
            }
          },
          {
            "json_pointer": "/cases/sem-poisson-2d",
            "path": "code/validated-examples/2026-11-23/sem-fr/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23/sem-fr/verification.json"
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d-preview.png"
          }
        ],
        "group": "elliptic",
        "id": "poisson-2d-sine",
        "name": {
          "en": "2D Poisson / single sine mode, including FEM",
          "ja": "2次元Poisson・正弦単一モード（FEMを含む）"
        },
        "supplemental_examples": [
          {
            "id": "sa-amg",
            "name": {
              "en": "Matrix-based AMG: distinguish residual and solution error",
              "ja": "行列から粗視化するAMG：残差と解誤差を分ける"
            },
            "url": "/numerical-methods-atlas/validation/sa-amg/"
          },
          {
            "id": "sem-poisson-2d",
            "name": {
              "en": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement",
              "ja": "スペクトル要素法の2D Poisson：P1 FEMとh/p収束を比較"
            },
            "url": "/numerical-methods-atlas/validation/sem-poisson-2d/"
          }
        ]
      }
    ],
    "related_cards": [
      "NMA-C-000002",
      "NMA-C-000142"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/37",
        "record_sha256": "9e205cfc13a5e302365e21fdaf37c9d6b0a31ff3d72b041fcbd62e6faff8295e",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"2D Poisson / single sine mode, including FEM\". Problem family: elliptic. Reading chapter: fem. Published availability label: saved-output. Related fixed execution: Matrix-based AMG: distinguish residual and solution error. Related fixed execution: 2D spectral-element Poisson: P1 FEM comparison and h/p refinement. Related execution scope (not a general validation claim): 2D spectral-element Poisson: P1 FEM comparison and h/p refinement: Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.",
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
      "title": "2D Poisson / single sine mode, including FEM",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000002"
    },
    "coverage": "Resource metadata for problem poisson-2d-sine. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000002.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000002-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"2D Poisson / single sine mode, including FEM\". Problem family: elliptic. Reading chapter: fem. Published availability label: saved-output. Related fixed execution: Matrix-based AMG: distinguish residual and solution error. Related fixed execution: 2D spectral-element Poisson: P1 FEM comparison and h/p refinement. Related execution scope (not a general validation claim): 2D spectral-element Poisson: P1 FEM comparison and h/p refinement: Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.",
        "keywords": [
          "problem",
          "poisson-2d-sine",
          "2次元Poisson・正弦単一モード（FEMを含む）",
          "2D Poisson / single sine mode, including FEM",
          "NMA-P-000002"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "2D Poisson / single sine mode, including FEM",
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
  "id": "NMA-P-000002",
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
    "poisson-2d-sine",
    "2次元Poisson・正弦単一モード（FEMを含む）",
    "2D Poisson / single sine mode, including FEM",
    "NMA-P-000002"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "2D Poisson / single sine mode, including FEM",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000002",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000002",
      "target_label": "2D spectral-element Poisson: P1 FEM comparison and h/p refinement",
      "type": "references"
    },
    {
      "target": "NMA-C-000142",
      "target_label": "Matrix-based AMG: distinguish residual and solution error",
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

# 2D Poisson / single sine mode, including FEM

NaN metadata entry for the problem "2D Poisson / single sine mode, including FEM". Problem family: elliptic. Reading chapter: fem. Published availability label: saved-output. Related fixed execution: Matrix-based AMG: distinguish residual and solution error. Related fixed execution: 2D spectral-element Poisson: P1 FEM comparison and h/p refinement. Related execution scope (not a general validation claim): 2D spectral-element Poisson: P1 FEM comparison and h/p refinement: Solve a sine manufactured solution on the unit square with GLL spectral elements and the existing triangle P1 FEM. Compare matched free-unknown counts under h refinement and p=1..6 at fixed elements.

## Identity and scope

- Card ID: NMA-P-000002
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/37
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

2次元Poisson・正弦単一モード（FEMを含む）



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000002 — 2D spectral-element Poisson: P1 FEM comparison and h/p refinement
- NMA-C-000142 — Matrix-based AMG: distinguish residual and solution error
