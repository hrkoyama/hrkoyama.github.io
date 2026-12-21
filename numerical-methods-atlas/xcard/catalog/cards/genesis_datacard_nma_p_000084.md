---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the problem \"Re100 lid-driven cavity\". Problem family: viscous. Reading chapter: validation-wall-flow. Published availability label: saved-output. Related fixed execution: Re100 lid-driven cavity: Ghia centerline comparison. Related fixed execution: LBM Re100 cavity: actual2D fields and Ghia centerlines. Related execution scope (not a general validation claim): Re100 lid-driven cavity: Ghia centerline comparison: March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/group",
      "/atlas/records/0/chapter",
      "/atlas/records/0/availability",
      "/atlas/records/0/supplemental_examples/0/name",
      "/atlas/records/0/supplemental_examples/1/name",
      "card:NMA-C-000020#/atlas/original_metadata_description/en"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-P-000084",
      "kind": "problem",
      "legacy_ids": [
        "lid-driven-cavity"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-P-000084/00.json",
              "pointer": "",
              "role": "problem",
              "sha256": "a8cdbdf3999fce60f5ecb3558d574949e14b1db7f9b65634856fcd1d03954f95"
            }
          ],
          "label": {
            "en": "Re100 lid-driven cavity",
            "ja": "Re100の蓋駆動キャビティ"
          },
          "problem_refs": [],
          "revision": "00",
          "source_refs": []
        }
      ]
    },
    "legacy_id": "lid-driven-cavity",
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
      "en": "Re100 lid-driven cavity",
      "ja": "Re100の蓋駆動キャビティ"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for problem lid-driven-cavity. See the original record for evidence and limitations."
    },
    "records": [
      {
        "availability": "saved-output",
        "chapter": "validation-wall-flow",
        "code_base": "/code/validated-examples/2026-11-23-r2/wall-flow/",
        "commands": [
          "python -m pytest -q",
          "python run.py --input inputs.json --output output"
        ],
        "evidence": [
          {
            "json_pointer": "/cases",
            "path": "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json",
            "where": {
              "id": "cavity-ghia-re100"
            }
          },
          {
            "artifact": "image",
            "path": "code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100-preview.png"
          },
          {
            "json_pointer": "/nodes",
            "path": "code/validated-examples/2026-11-23-r2/wall-flow/inputs.json"
          },
          {
            "json_pointer": "/all_cases_rerun",
            "path": "code/validated-examples/2026-11-23-r2/wall-flow/verification.json"
          }
        ],
        "group": "viscous",
        "id": "lid-driven-cavity",
        "name": {
          "en": "Re100 lid-driven cavity",
          "ja": "Re100の蓋駆動キャビティ"
        },
        "reading_section": "cavity-ghia-re100",
        "supplemental_examples": [
          {
            "id": "cavity-ghia-re100",
            "name": {
              "en": "Re100 lid-driven cavity: Ghia centerline comparison",
              "ja": "Re=100蓋駆動キャビティ：Ghia中心線との比較"
            },
            "url": "/numerical-methods-atlas/validation/cavity-ghia-re100/"
          },
          {
            "id": "lbm-cavity-re100",
            "name": {
              "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
              "ja": "LBM Re100蓋駆動キャビティ：実2D場とGhia中心線"
            },
            "url": "/numerical-methods-atlas/validation/lbm-cavity-re100/"
          }
        ],
        "verification": "/code/validated-examples/2026-11-23-r2/wall-flow/verification.json"
      }
    ],
    "related_cards": [
      "NMA-C-000020",
      "NMA-C-000089"
    ],
    "resource_kind": "problem",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-test-problems.json",
        "pointer": "/problems/89",
        "record_sha256": "d5355d2ab2b4ab561aabea54c887f87c5340331f8dc8d15f6627d03037040788",
        "sha256": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
        "url": "https://hrkoyama.github.io/catalog/atlas-test-problems.json"
      }
    ],
    "status": "saved-output",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the problem \"Re100 lid-driven cavity\". Problem family: viscous. Reading chapter: validation-wall-flow. Published availability label: saved-output. Related fixed execution: Re100 lid-driven cavity: Ghia centerline comparison. Related fixed execution: LBM Re100 cavity: actual2D fields and Ghia centerlines. Related execution scope (not a general validation claim): Re100 lid-driven cavity: Ghia centerline comparison: March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence.",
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
      "title": "Re100 lid-driven cavity",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000084"
    },
    "coverage": "Resource metadata for problem lid-driven-cavity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_p_000084.md",
        "id": {
          "type": "local",
          "value": "NMA-P-000084-metadata"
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
        "dataset_summary": "NaN metadata entry for the problem \"Re100 lid-driven cavity\". Problem family: viscous. Reading chapter: validation-wall-flow. Published availability label: saved-output. Related fixed execution: Re100 lid-driven cavity: Ghia centerline comparison. Related fixed execution: LBM Re100 cavity: actual2D fields and Ghia centerlines. Related execution scope (not a general validation claim): Re100 lid-driven cavity: Ghia centerline comparison: March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence.",
        "keywords": [
          "problem",
          "lid-driven-cavity",
          "Re100の蓋駆動キャビティ",
          "Re100 lid-driven cavity",
          "NMA-P-000084"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Re100 lid-driven cavity",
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
  "id": "NMA-P-000084",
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
    "lid-driven-cavity",
    "Re100の蓋駆動キャビティ",
    "Re100 lid-driven cavity",
    "NMA-P-000084"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Re100 lid-driven cavity",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-P-000084",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-C-000020",
      "target_label": "Re100 lid-driven cavity: Ghia centerline comparison",
      "type": "references"
    },
    {
      "target": "NMA-C-000089",
      "target_label": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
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

# Re100 lid-driven cavity

NaN metadata entry for the problem "Re100 lid-driven cavity". Problem family: viscous. Reading chapter: validation-wall-flow. Published availability label: saved-output. Related fixed execution: Re100 lid-driven cavity: Ghia centerline comparison. Related fixed execution: LBM Re100 cavity: actual2D fields and Ghia centerlines. Related execution scope (not a general validation claim): Re100 lid-driven cavity: Ghia centerline comparison: March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence.

## Identity and scope

- Card ID: NMA-P-000084
- Record type: problem
- Status: saved-output

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-test-problems.json

- JSON pointer: /problems/89
- Source SHA256: a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c

## 日本語

Re100の蓋駆動キャビティ



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-C-000020 — Re100 lid-driven cavity: Ghia centerline comparison
- NMA-C-000089 — LBM Re100 cavity: actual2D fields and Ghia centerlines
