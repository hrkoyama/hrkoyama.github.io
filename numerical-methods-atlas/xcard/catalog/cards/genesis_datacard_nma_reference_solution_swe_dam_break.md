---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Shallow water / wet dam break\". Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: shallow-water. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [2.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [1.0, 0.0]}."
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
    "legacy_id": "swe-dam-break",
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
      "en": "Shallow water / wet dam break",
      "ja": "浅水流／水深が正のダム崩壊"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution swe-dam-break. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver.",
          "ja": "平坦な底面と一定の重力g。乾床は参照解のみの対応で、既存の有限体積ソルバーでは扱えません。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Existing official educational reference link retained. The present audit reads the saved Atlas formula/code metadata, not a newly downloaded original article or full documentation body; historical original-problem attribution remains unverified here.",
            "role": "reference-documentation",
            "title": "Clawpack Riemann book: Shallow-water equations",
            "url": "https://www.clawpack.org/riemann_book/html/Shallow_water.html"
          }
        ],
        "components": [
          "h",
          "h u"
        ],
        "dimension": 1,
        "field_type": "conserved",
        "formula": "U(x,t) = R((x−x0)/t)",
        "id": "swe-dam-break",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "shallow-water",
        "parameters": {
          "left": [
            2.0,
            0.0
          ],
          "origin": 0.5,
          "parameter": 1.0,
          "right": [
            1.0,
            0.0
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/reference-solutions/",
          "ja": "/numerical-methods-atlas/ja/read/reference-solutions/"
        },
        "reference_class": "semi-analytic",
        "reference_contract": {
          "class": "semi-analytic",
          "fixed_parameters": {
            "left": [
              2.0,
              0.0
            ],
            "origin": 0.5,
            "parameter": 1.0,
            "right": [
              1.0,
              0.0
            ]
          },
          "historical_original_solution_verified": false,
          "sampling": {
            "en": "Saved point profile at 401 x coordinates on [0.0, 1.0], t=0.1. Components: h, h u. Conserved cell averages are a distinct evaluation.",
            "ja": "保存済みのx方向401点、範囲[0.0, 1.0]、時刻t=0.1での点値です。保存量のセル平均とは区別します。"
          }
        },
        "reference_scope": "Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dam-break/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dam-break/?lang=ja#code-ja"
            },
            "executions": [],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dam-break/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dam-break/?lang=ja"
            },
            "id": "dam-break",
            "image": {
              "caption": {
                "en": "Stored final-time numerical profile and reference.",
                "ja": "保存した最終時刻の数値波形と参照解。"
              },
              "height": 494,
              "sha256": "d421be0da4b3519a340c28da2242fc8048fe41a64b6782a7a8820c37ccd54f1d",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/dam-break.png",
              "width": 832
            },
            "name": {
              "en": "Wet-bed dam break",
              "ja": "湿潤床ダム崩壊"
            },
            "note": {
              "en": "Wet bed, g=1, depths (2,1), zero velocities and x0=0.5 match; this is not a dry-bed correspondence. Physical inputs match, but the card’s point samples and the saved computation’s finite-volume cell averages/discrete grid are different representations.",
              "ja": "湿潤河床、g=1、左右水深(2,1)・速度0、x0=0.5が一致します。乾燥河床例への対応ではありません。 物理的な入力は一致しますが、参照カードの点値標本と保存計算の有限体積セル平均・離散格子は別表現です。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://www.clawpack.org/riemann_book/html/Shallow_water.html"
        ],
        "title": {
          "en": "Shallow water / wet dam break",
          "ja": "浅水流／水深が正のダム崩壊"
        },
        "view": {
          "en": "/numerical-methods-atlas/?lang=en#/exact-solutions?case=swe-dam-break",
          "ja": "/numerical-methods-atlas/?lang=ja#/exact-solutions?case=swe-dam-break"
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
        "pointer": "/cases/10",
        "record_sha256": "ba438931e08d683dc8dbf499faa17371e43526167ce1b6a4df5bf13f6f7330f1",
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
  "description": "NaN metadata entry for the reference solution \"Shallow water / wet dam break\". Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: shallow-water. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [2.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [1.0, 0.0]}.",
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
      "title": "Shallow water / wet dam break",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-swe-dam-break"
    },
    "coverage": "Resource metadata for reference-solution swe-dam-break. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_swe_dam_break.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-swe-dam-break-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Shallow water / wet dam break\". Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: shallow-water. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [2.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [1.0, 0.0]}.",
        "keywords": [
          "reference-solution",
          "swe-dam-break",
          "浅水流／水深が正のダム崩壊",
          "Shallow water / wet dam break",
          "nma-reference-solution-swe-dam-break"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Shallow water / wet dam break",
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
  "id": "nma-reference-solution-swe-dam-break",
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
    "swe-dam-break",
    "浅水流／水深が正のダム崩壊",
    "Shallow water / wet dam break",
    "nma-reference-solution-swe-dam-break"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Shallow water / wet dam break",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-swe-dam-break",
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

# Shallow water / wet dam break

NaN metadata entry for the reference solution "Shallow water / wet dam break". Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: shallow-water. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {"left": [2.0, 0.0], "origin": 0.5, "parameter": 1.0, "right": [1.0, 0.0]}.

## Identity and scope

- Card ID: nma-reference-solution-swe-dam-break
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/10
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

浅水流／水深が正のダム崩壊



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
