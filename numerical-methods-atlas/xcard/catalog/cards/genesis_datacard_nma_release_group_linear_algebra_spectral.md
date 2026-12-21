---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the release group \"Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs\". Small fixed matrices compare factorization and refinement, symmetric-indefinite solves, restarted eigenpairs and a consistent-mass string. Independent references distinguish residual from solution error, algebraic from discretization error, and counted operator actions. Published edition: 2026-11-24-r3. Fixed case identifiers: pivoted-direct-refinement; symmetric-saddle-minres; restarted-shift-invert; fem-mass-eigen. Tests reported by the existing release record: 29."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/intro",
      "/atlas/records/0/edition",
      "/atlas/records/0/case_ids",
      "/atlas/records/0/passed_tests"
    ],
    "legacy_id": "linear-algebra-spectral",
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
      "en": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
      "ja": "線形代数：直接法・鞍点系・再始動と整合質量固有値"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for release-group linear-algebra-spectral. See the original record for evidence and limitations."
    },
    "records": [
      {
        "case_ids": [
          "pivoted-direct-refinement",
          "symmetric-saddle-minres",
          "restarted-shift-invert",
          "fem-mass-eigen"
        ],
        "edition": "2026-11-24-r3",
        "fields": [
          "foundations"
        ],
        "id": "linear-algebra-spectral",
        "independent_rerun_seconds": 0.3654490419976355,
        "intro": {
          "en": "Small fixed matrices compare factorization and refinement, symmetric-indefinite solves, restarted eigenpairs and a consistent-mass string. Independent references distinguish residual from solution error, algebraic from discretization error, and counted operator actions.",
          "ja": "小さい固定行列で、行列分解と反復改良、対称不定値の反復解法、再始動固有値解法、整合質量の弦を比較します。独立参照へ照合し、残差と解誤差・代数誤差と離散化誤差・作用回数を分けます。"
        },
        "passed_tests": 29,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/",
        "title": {
          "en": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
          "ja": "線形代数：直接法・鞍点系・再始動と整合質量固有値"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/50",
        "record_sha256": "f14077fd7a6eb637b87a376e7a817bf9985653aae9d7e13a61ac9810cc4d60cc",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the release group \"Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs\". Small fixed matrices compare factorization and refinement, symmetric-indefinite solves, restarted eigenpairs and a consistent-mass string. Independent references distinguish residual from solution error, algebraic from discretization error, and counted operator actions. Published edition: 2026-11-24-r3. Fixed case identifiers: pivoted-direct-refinement; symmetric-saddle-minres; restarted-shift-invert; fem-mass-eigen. Tests reported by the existing release record: 29.",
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
      "title": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-linear-algebra-spectral"
    },
    "coverage": "Resource metadata for release-group linear-algebra-spectral. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_release_group_linear_algebra_spectral.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-linear-algebra-spectral-metadata"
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
        "dataset_summary": "NaN metadata entry for the release group \"Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs\". Small fixed matrices compare factorization and refinement, symmetric-indefinite solves, restarted eigenpairs and a consistent-mass string. Independent references distinguish residual from solution error, algebraic from discretization error, and counted operator actions. Published edition: 2026-11-24-r3. Fixed case identifiers: pivoted-direct-refinement; symmetric-saddle-minres; restarted-shift-invert; fem-mass-eigen. Tests reported by the existing release record: 29.",
        "keywords": [
          "release-group",
          "linear-algebra-spectral",
          "線形代数：直接法・鞍点系・再始動と整合質量固有値",
          "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
          "nma-release-group-linear-algebra-spectral"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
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
  "id": "nma-release-group-linear-algebra-spectral",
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
    "linear-algebra-spectral",
    "線形代数：直接法・鞍点系・再始動と整合質量固有値",
    "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
    "nma-release-group-linear-algebra-spectral"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-linear-algebra-spectral",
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

# Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs

NaN metadata entry for the release group "Linear algebra: factorizations, saddle systems, restarting and mass eigenpairs". Small fixed matrices compare factorization and refinement, symmetric-indefinite solves, restarted eigenpairs and a consistent-mass string. Independent references distinguish residual from solution error, algebraic from discretization error, and counted operator actions. Published edition: 2026-11-24-r3. Fixed case identifiers: pivoted-direct-refinement; symmetric-saddle-minres; restarted-shift-invert; fem-mass-eigen. Tests reported by the existing release record: 29.

## Identity and scope

- Card ID: nma-release-group-linear-algebra-spectral
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/50
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

線形代数：直接法・鞍点系・再始動と整合質量固有値



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
