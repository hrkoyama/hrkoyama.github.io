---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the release group \"Particles and transport: independent references, conservation and statistical error\". Extend existing periodic-force, FMM, PIC, collision and radiation problems in a separate release. Separate deterministic discretization, conservation, finite-particle bias and statistical error. Published edition: 2026-11-22. Fixed case identifiers: ewald-convergence; spme-convergence; fmm-convergence; pic-conservation; dsmc-statistics; radiation-convergence. Tests reported by the existing release record: 75."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/intro",
      "/atlas/records/0/edition",
      "/atlas/records/0/case_ids",
      "/atlas/records/0/passed_tests"
    ],
    "legacy_id": "particle-transport",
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
      "en": "Particles and transport: independent references, conservation and statistical error",
      "ja": "粒子・輸送：独立参照・保存則・統計誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for release-group particle-transport. See the original record for evidence and limitations."
    },
    "records": [
      {
        "case_ids": [
          "ewald-convergence",
          "spme-convergence",
          "fmm-convergence",
          "pic-conservation",
          "dsmc-statistics",
          "radiation-convergence"
        ],
        "edition": "2026-11-22",
        "fields": [
          "particles",
          "transport"
        ],
        "id": "particle-transport",
        "independent_rerun_seconds": 1.1258491249973304,
        "intro": {
          "en": "Extend existing periodic-force, FMM, PIC, collision and radiation problems in a separate release. Separate deterministic discretization, conservation, finite-particle bias and statistical error.",
          "ja": "周期力、FMM、PIC、衝突、輻射輸送の既存問題を別版で検証します。決定論的な離散誤差、保存則、有限粒子数の偏りと統計誤差を分けます。"
        },
        "passed_tests": 75,
        "release_base": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/",
        "title": {
          "en": "Particles and transport: independent references, conservation and statistical error",
          "ja": "粒子・輸送：独立参照・保存則・統計誤差"
        },
        "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/verification.json"
      }
    ],
    "related_cards": [],
    "resource_kind": "release-group",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/groups/9",
        "record_sha256": "00f27f3ec509be0828a77fd64abf15079ed0c5bb7ef785d4cdc339d307e418c0",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {},
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the release group \"Particles and transport: independent references, conservation and statistical error\". Extend existing periodic-force, FMM, PIC, collision and radiation problems in a separate release. Separate deterministic discretization, conservation, finite-particle bias and statistical error. Published edition: 2026-11-22. Fixed case identifiers: ewald-convergence; spme-convergence; fmm-convergence; pic-conservation; dsmc-statistics; radiation-convergence. Tests reported by the existing release record: 75.",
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
      "title": "Particles and transport: independent references, conservation and statistical error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-particle-transport"
    },
    "coverage": "Resource metadata for release-group particle-transport. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_release_group_particle_transport.md",
        "id": {
          "type": "local",
          "value": "nma-release-group-particle-transport-metadata"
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
        "dataset_summary": "NaN metadata entry for the release group \"Particles and transport: independent references, conservation and statistical error\". Extend existing periodic-force, FMM, PIC, collision and radiation problems in a separate release. Separate deterministic discretization, conservation, finite-particle bias and statistical error. Published edition: 2026-11-22. Fixed case identifiers: ewald-convergence; spme-convergence; fmm-convergence; pic-conservation; dsmc-statistics; radiation-convergence. Tests reported by the existing release record: 75.",
        "keywords": [
          "release-group",
          "particle-transport",
          "粒子・輸送：独立参照・保存則・統計誤差",
          "Particles and transport: independent references, conservation and statistical error",
          "nma-release-group-particle-transport"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Particles and transport: independent references, conservation and statistical error",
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
  "id": "nma-release-group-particle-transport",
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
    "particle-transport",
    "粒子・輸送：独立参照・保存則・統計誤差",
    "Particles and transport: independent references, conservation and statistical error",
    "nma-release-group-particle-transport"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Particles and transport: independent references, conservation and statistical error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-release-group-particle-transport",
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

# Particles and transport: independent references, conservation and statistical error

NaN metadata entry for the release group "Particles and transport: independent references, conservation and statistical error". Extend existing periodic-force, FMM, PIC, collision and radiation problems in a separate release. Separate deterministic discretization, conservation, finite-particle bias and statistical error. Published edition: 2026-11-22. Fixed case identifiers: ewald-convergence; spme-convergence; fmm-convergence; pic-conservation; dsmc-statistics; radiation-convergence. Tests reported by the existing release record: 75.

## Identity and scope

- Card ID: nma-release-group-particle-transport
- Record type: release-group
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /groups/9
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

粒子・輸送：独立参照・保存則・統計誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
