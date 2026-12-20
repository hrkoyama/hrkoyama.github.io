---
{
  "atlas": {
    "description": {
      "en": "Source-preserving metadata for release-group mhd-convergence. See the original record for evidence and limitations."
    },
    "legacy_id": "mhd-convergence",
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
      "en": "CT and GLM: matched controls, independent checks and grid/time convergence",
      "ja": "CTとGLM：同条件の独立照合・格子・時間収束"
    },
    "records": [
      {
        "case_ids": [
          "ct-glm-smooth-convergence",
          "ct-glm-ot-convergence",
          "ct-glm-constraint-control"
        ],
        "edition": "2026-11-22",
        "fields": [
          "fluid",
          "mhd"
        ],
        "id": "mhd-convergence",
        "independent_rerun_seconds": 6.494947082999715,
        "intro": {
          "en": "Compare CT and GLM discretizations with a matched flux family, LLF coefficient, time steps and fixed physical damping. Use a constructed smooth exact solution and independent Athena++ results to separate spatial, time-integration and reference differences.",
          "ja": "数値流束族・LLF係数・時間刻み・物理減衰率を固定し、CTとGLMの離散化を比較します。構成した滑らかな厳密解と独立Athena++参照を使い、格子誤差・時間積分誤差・参照自身の差を分けて確かめます。"
        },
        "passed_tests": 46,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/",
        "title": {
          "en": "CT and GLM: matched controls, independent checks and grid/time convergence",
          "ja": "CTとGLM：同条件の独立照合・格子・時間収束"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mhd-convergence/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/7",
        "record_sha256": "4968d7e83ae54610630e5b5f69b8f64e54daf8f96ddb3a3b9fd7e7d9f2103310",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas release-group resource. Source-preserving metadata for release-group mhd-convergence. See the original record for evidence and limitations.",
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
        "filename": "genesis_datacard_nma_release_group_mhd_convergence.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-mhd-convergence-metadata"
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
        "dataset_summary": "Metadata record for release-group mhd-convergence. Original scientific scope and rights are retained.",
        "keywords": [
          "release-group",
          "mhd-convergence",
          "CTとGLM：同条件の独立照合・格子・時間収束",
          "CT and GLM: matched controls, independent checks and grid/time convergence"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "CT and GLM: matched controls, independent checks and grid/time convergence",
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
  "id": "nma-release-group-mhd-convergence",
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
    "mhd-convergence",
    "CTとGLM：同条件の独立照合・格子・時間収束",
    "CT and GLM: matched controls, independent checks and grid/time convergence"
  ],
  "last_updated": "2026-12-21",
  "name": "CT and GLM: matched controls, independent checks and grid/time convergence",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-mhd-convergence",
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

# CT and GLM: matched controls, independent checks and grid/time convergence

Metadata record describing an atlas release-group resource. Source-preserving metadata for release-group mhd-convergence. See the original record for evidence and limitations.

## Identity and scope

- Card ID: nma-release-group-mhd-convergence
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/7
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

CTとGLM：同条件の独立照合・格子・時間収束



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
