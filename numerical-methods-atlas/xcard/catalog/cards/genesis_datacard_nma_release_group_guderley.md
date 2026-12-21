---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the release group \"Guderley converging shock: lightweight spherical-radial verification\". HLL plus Heun follows a Guderley shock into stationary zero-pressure upstream gas at gamma=1.4, r in [0,0.75], t=-1 to -0.85 on 128/256/512 shells. Initialize the similarity field with Rs(-1)=0.6 and compare the pre-collapse trajectory, conserved shell means and budgets with a semi-analytic reference. The figure is a 2D section display of 1D radial results. Published edition: 2026-11-23-r3. Fixed case identifiers: guderley-implosion. Tests reported by the existing release record: 33."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/intro",
      "/atlas/records/0/edition",
      "/atlas/records/0/case_ids",
      "/atlas/records/0/passed_tests"
    ],
    "legacy_id": "guderley",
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
      "en": "Guderley converging shock: lightweight spherical-radial verification",
      "ja": "Guderley収束衝撃波：球対称の軽量検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for release-group guderley. See the original record for evidence and limitations."
    },
    "records": [
      {
        "case_ids": [
          "guderley-implosion"
        ],
        "edition": "2026-11-23-r3",
        "fields": [
          "fluid"
        ],
        "id": "guderley",
        "independent_rerun_seconds": 0.4241122500025085,
        "intro": {
          "en": "HLL plus Heun follows a Guderley shock into stationary zero-pressure upstream gas at gamma=1.4, r in [0,0.75], t=-1 to -0.85 on 128/256/512 shells. Initialize the similarity field with Rs(-1)=0.6 and compare the pre-collapse trajectory, conserved shell means and budgets with a semi-analytic reference. The figure is a 2D section display of 1D radial results.",
          "ja": "圧力ゼロの静止上流へ進むGuderley収束衝撃波を、γ=1.4、r∈[0,.75]、t=-1から-.85、128/256/512球殻のHLL＋Heunで計算します。R_s(-1)=.6の相似場から初期化し、原点到達前の衝撃軌道・保存量の球殻平均・保存収支を半解析参照と比較します。図は1D半径結果の2D断面表示です。"
        },
        "passed_tests": 33,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/",
        "title": {
          "en": "Guderley converging shock: lightweight spherical-radial verification",
          "ja": "Guderley収束衝撃波：球対称の軽量検証"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/17",
        "record_sha256": "efcf5513ecb5359d1bfb39e947a3c0ade22fd72ba4f2aff20b8e48bff9e868ed",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the release group \"Guderley converging shock: lightweight spherical-radial verification\". HLL plus Heun follows a Guderley shock into stationary zero-pressure upstream gas at gamma=1.4, r in [0,0.75], t=-1 to -0.85 on 128/256/512 shells. Initialize the similarity field with Rs(-1)=0.6 and compare the pre-collapse trajectory, conserved shell means and budgets with a semi-analytic reference. The figure is a 2D section display of 1D radial results. Published edition: 2026-11-23-r3. Fixed case identifiers: guderley-implosion. Tests reported by the existing release record: 33.",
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
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Guderley converging shock: lightweight spherical-radial verification",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-guderley"
    },
    "coverage": "Resource metadata for release-group guderley. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_release_group_guderley.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-guderley-metadata"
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
        "dataset_summary": "NaN metadata entry for the release group \"Guderley converging shock: lightweight spherical-radial verification\". HLL plus Heun follows a Guderley shock into stationary zero-pressure upstream gas at gamma=1.4, r in [0,0.75], t=-1 to -0.85 on 128/256/512 shells. Initialize the similarity field with Rs(-1)=0.6 and compare the pre-collapse trajectory, conserved shell means and budgets with a semi-analytic reference. The figure is a 2D section display of 1D radial results. Published edition: 2026-11-23-r3. Fixed case identifiers: guderley-implosion. Tests reported by the existing release record: 33.",
        "keywords": [
          "release-group",
          "guderley",
          "Guderley収束衝撃波：球対称の軽量検証",
          "Guderley converging shock: lightweight spherical-radial verification",
          "nma-release-group-guderley"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Guderley converging shock: lightweight spherical-radial verification",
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
  "id": "nma-release-group-guderley",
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
    "guderley",
    "Guderley収束衝撃波：球対称の軽量検証",
    "Guderley converging shock: lightweight spherical-radial verification",
    "nma-release-group-guderley"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Guderley converging shock: lightweight spherical-radial verification",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-guderley",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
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

# Guderley converging shock: lightweight spherical-radial verification

NaN metadata entry for the release group "Guderley converging shock: lightweight spherical-radial verification". HLL plus Heun follows a Guderley shock into stationary zero-pressure upstream gas at gamma=1.4, r in [0,0.75], t=-1 to -0.85 on 128/256/512 shells. Initialize the similarity field with Rs(-1)=0.6 and compare the pre-collapse trajectory, conserved shell means and budgets with a semi-analytic reference. The figure is a 2D section display of 1D radial results. Published edition: 2026-11-23-r3. Fixed case identifiers: guderley-implosion. Tests reported by the existing release record: 33.

## Identity and scope

- Card ID: nma-release-group-guderley
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/17
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

Guderley収束衝撃波：球対称の軽量検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
