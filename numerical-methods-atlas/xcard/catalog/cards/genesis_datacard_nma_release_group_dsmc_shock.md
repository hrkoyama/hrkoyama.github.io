---
{
  "atlas": {
    "description": {
      "en": "Source-preserving metadata for release-group dsmc-shock. See the original record for evidence and limitations."
    },
    "legacy_id": "dsmc-shock",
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
      "en": "Mach2 planar shock with hard-sphere DSMC",
      "ja": "剛体球DSMCのMach2平面衝撃波"
    },
    "records": [
      {
        "case_ids": [
          "dsmc-planar-shock"
        ],
        "edition": "2026-11-24",
        "fields": [
          "particles"
        ],
        "id": "dsmc-shock",
        "independent_rerun_seconds": 52.50588783299463,
        "intro": {
          "en": "For a1D-space,3D-velocity open-reservoir shock,distinguish RH far states from independent numerical internal-profile references.",
          "ja": "流入出を持つ1D空間・3D速度の衝撃波で、RH遠方状態と内部の独立な数値参照を区別します。"
        },
        "passed_tests": 20,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dsmc-shock/",
        "title": {
          "en": "Mach2 planar shock with hard-sphere DSMC",
          "ja": "剛体球DSMCのMach2平面衝撃波"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dsmc-shock/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/37",
        "record_sha256": "9e0cc4a16f5669c26629f76da81e6ebfc2bb48e3ae8764be4c1187531c62df63",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas release-group resource. Source-preserving metadata for release-group dsmc-shock. See the original record for evidence and limitations.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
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
        "filename": "genesis_datacard_nma_release_group_dsmc_shock.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-dsmc-shock-metadata"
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
        "dataset_summary": "Metadata record for release-group dsmc-shock. Original scientific scope and rights are retained.",
        "keywords": [
          "release-group",
          "dsmc-shock",
          "剛体球DSMCのMach2平面衝撃波",
          "Mach2 planar shock with hard-sphere DSMC"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mach2 planar shock with hard-sphere DSMC",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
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
    "supports_accessibility": "Yes",
    "supports_ai_usability": "No",
    "supports_discoverability": "Yes",
    "supports_governed_use": "No",
    "supports_interoperability": "No",
    "supports_reusability": "No"
  },
  "id": "nma-release-group-dsmc-shock",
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
    "release-group",
    "dsmc-shock",
    "剛体球DSMCのMach2平面衝撃波",
    "Mach2 planar shock with hard-sphere DSMC"
  ],
  "last_updated": "2026-12-21",
  "name": "Mach2 planar shock with hard-sphere DSMC",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-dsmc-shock",
  "relationships": [],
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

# Mach2 planar shock with hard-sphere DSMC

Metadata record describing an atlas release-group resource. Source-preserving metadata for release-group dsmc-shock. See the original record for evidence and limitations.

## Identity and scope

- Card ID: nma-release-group-dsmc-shock
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/37
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

剛体球DSMCのMach2平面衝撃波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
