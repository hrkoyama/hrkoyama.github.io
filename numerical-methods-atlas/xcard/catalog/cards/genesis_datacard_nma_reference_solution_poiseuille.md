---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Viscous channel / Poiseuille\". Fully developed planar steady channel, no slip, unit density; −dp/dx=G or body acceleration G. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: steady incompressible channel. Reference formula: u(y) = G y(1−y)/(2ν); G=1, ν=0.1. Published parameters: {}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "poiseuille",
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
      "en": "Viscous channel / Poiseuille",
      "ja": "粘性チャネル／Poiseuille流"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution poiseuille. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Fully developed planar steady channel, no slip, unit density; −dp/dx=G or body acceleration G.",
          "ja": "十分に発達した平面定常チャネル、no-slip、単位密度。−dp/dx=G、または体積力加速度G。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Inherited current bibliography metadata: Publisher edition metadata and contents checked. Uses the fourth-edition copyright year 2020; the publisher lists electronic publication in August 2019. Broad CFD reading reference, including incompressible flow and solution procedures; not a validation claim for all listed applications. No new full-text reading in this migration; this source is not claimed as the original exact solution.",
            "role": "textbook-background",
            "title": "Ferziger, Joel H. and Perić, Milovan and Street, Robert L. (2020), Computational Methods for Fluid Dynamics",
            "url": "https://doi.org/10.1007/978-3-319-99693-6"
          }
        ],
        "components": [
          "u"
        ],
        "dimension": 1,
        "field_type": "velocity profile",
        "formula": "u(y) = G y(1−y)/(2ν); G=1, ν=0.1",
        "id": "poiseuille",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "steady incompressible channel",
        "parameters": {},
        "reading": {
          "en": "/numerical-methods-atlas/en/read/reference-solutions/",
          "ja": "/numerical-methods-atlas/ja/read/reference-solutions/"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "class": "continuous-exact",
          "fixed_parameters": {},
          "historical_original_solution_verified": false,
          "sampling": {
            "en": "Saved point profile at 401 y coordinates on [0.0, 1.0], t=0.0. Components: u. Conserved cell averages are a distinct evaluation.",
            "ja": "保存済みのy方向401点、範囲[0.0, 1.0]、時刻t=0.0での点値です。保存量のセル平均とは区別します。"
          }
        },
        "reference_scope": "Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=ja#code-ja"
            },
            "executions": [],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=ja"
            },
            "id": "channel-poiseuille",
            "image": {
              "caption": {
                "en": "Stored half-way-wall Poiseuille velocity profile and reference.",
                "ja": "保存済み半格子壁Poiseuille速度分布と参照値。"
              },
              "height": 494,
              "sha256": "b660e19b000519cd226ae544c25a716a2a943df34a7e3865c6fe5918ab7a6a8b",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/channel-poiseuille.png",
              "width": 832
            },
            "name": {
              "en": "Plane Poiseuille channel flow",
              "ja": "平行平板Poiseuille流"
            },
            "note": {
              "en": "Both have parabolic profiles, but the computation uses lattice height ny and forcing for peak speed 0.01; the card uses unit width, G=1 and ν=0.1.",
              "ja": "放物線形は共通ですが、計算は格子幅ny・目標最大速度0.01に応じた体積力、カードは単位幅・G=1・ν=0.1です。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://doi.org/10.1007/978-3-319-99693-6"
        ],
        "title": {
          "en": "Viscous channel / Poiseuille",
          "ja": "粘性チャネル／Poiseuille流"
        },
        "view": {
          "en": "/numerical-methods-atlas/?lang=en#/exact-solutions?case=poiseuille",
          "ja": "/numerical-methods-atlas/?lang=ja#/exact-solutions?case=poiseuille"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "reference-solution",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/solutions/index.json",
        "pointer": "/cases/16",
        "record_sha256": "2889bf2fa64ae148a4e68f2388adf980f8a851de27a28996c97aa39551daae20",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/reference-solutions/",
      "ja": "/numerical-methods-atlas/ja/read/reference-solutions/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Viscous channel / Poiseuille\". Fully developed planar steady channel, no slip, unit density; −dp/dx=G or body acceleration G. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: steady incompressible channel. Reference formula: u(y) = G y(1−y)/(2ν); G=1, ν=0.1. Published parameters: {}.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Viscous channel / Poiseuille",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-poiseuille"
    },
    "coverage": "Resource metadata for reference-solution poiseuille. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_poiseuille.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-poiseuille-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Viscous channel / Poiseuille\". Fully developed planar steady channel, no slip, unit density; −dp/dx=G or body acceleration G. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: steady incompressible channel. Reference formula: u(y) = G y(1−y)/(2ν); G=1, ν=0.1. Published parameters: {}.",
        "keywords": [
          "reference-solution",
          "poiseuille",
          "粘性チャネル／Poiseuille流",
          "Viscous channel / Poiseuille",
          "nma-reference-solution-poiseuille"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Viscous channel / Poiseuille",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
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
  "id": "nma-reference-solution-poiseuille",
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
    "reference-solution",
    "poiseuille",
    "粘性チャネル／Poiseuille流",
    "Viscous channel / Poiseuille",
    "nma-reference-solution-poiseuille"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Viscous channel / Poiseuille",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-poiseuille",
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

# Viscous channel / Poiseuille

NaN metadata entry for the reference solution "Viscous channel / Poiseuille". Fully developed planar steady channel, no slip, unit density; −dp/dx=G or body acceleration G. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: steady incompressible channel. Reference formula: u(y) = G y(1−y)/(2ν); G=1, ν=0.1. Published parameters: {}.

## Identity and scope

- Card ID: nma-reference-solution-poiseuille
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/16
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

粘性チャネル／Poiseuille流



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
