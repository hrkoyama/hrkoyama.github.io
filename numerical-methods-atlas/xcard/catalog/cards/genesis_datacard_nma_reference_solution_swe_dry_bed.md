---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Shallow water / dry-bed fan\". Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: shallow-water. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [0.0, 0.0]}."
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
    "legacy_id": "swe-dry-bed",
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
      "en": "Shallow water / dry-bed fan",
      "ja": "浅水／乾床への膨張波"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution swe-dry-bed. See the original record for evidence and limitations."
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
        "id": "swe-dry-bed",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "shallow-water",
        "parameters": {
          "left": [
            1.0,
            0.0
          ],
          "origin": 0.5,
          "parameter": 1.0,
          "right": [
            0.0,
            0.0
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/reference-solutions/",
          "ja": "/numerical-methods-atlas/ja/read/reference-solutions/"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "class": "continuous-exact",
          "fixed_parameters": {
            "left": [
              1.0,
              0.0
            ],
            "origin": 0.5,
            "parameter": 1.0,
            "right": [
              0.0,
              0.0
            ]
          },
          "historical_original_solution_verified": false,
          "sampling": {
            "en": "Saved point profile at 401 x coordinates on [0.0, 1.0], t=0.15. Components: h, h u. Conserved cell averages are a distinct evaluation.",
            "ja": "保存済みのx方向401点、範囲[0.0, 1.0]、時刻t=0.15での点値です。保存量のセル平均とは区別します。"
          }
        },
        "reference_scope": "Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dry-bed-dam-break/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dry-bed-dam-break/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=ja"
                },
                "id": "dry-bed-dam-break",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "godunov",
                  "hll",
                  "forward-euler"
                ],
                "name": {
                  "en": "Dry-bed dam break: actual wetting and dry states",
                  "ja": "乾いた河床のダム破壊：実際のwetting/drying"
                },
                "scope": {
                  "en": "Start the right half at exactly h=q=0 and compare wetting-front advance, conservation and conservative errors with the Ritter analytic solution.",
                  "ja": "右半分を厳密にh=q=0として開始する浅水方程式を解き、実際の乾湿前線の進行と保存をRitter解析解と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dry-bed-dam-break/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/dry-bed-dam-break/?lang=ja"
            },
            "id": "dry-bed-dam-break",
            "image": {
              "caption": {
                "en": "Preview from actual saved 1D shallow-water depth/discharge arrays. The space-time panel shows five saved times, not a 2D flow.",
                "ja": "実際の1次元浅水計算の保存配列による水深・流量と乾湿前線のプレビュー。時空間図は1次元の5保存時刻です。"
              },
              "height": 576,
              "sha256": "84a63409b927c0ee6214d1c2519e5727493f121cc835340e509d997e3eff32e2",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break-preview.png",
              "width": 960
            },
            "name": {
              "en": "Ritter dam break onto a dry bed",
              "ja": "乾燥床へのRitter破堤流"
            },
            "note": {
              "en": "Retain the historical dry-bed reference gravity/domain/time unchanged. The new g9.81,[-10,10],t.5 computation uses its dedicated Ritter reference.",
              "ja": "既存の乾燥床浅水参照は元の重力・領域・時刻を保持します。今回のg9.81・[-10,10]・t.5は専用Ritter参照で照合します。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://www.clawpack.org/riemann_book/html/Shallow_water.html"
        ],
        "title": {
          "en": "Shallow water / dry-bed fan",
          "ja": "浅水／乾床への膨張波"
        },
        "view": {
          "en": "/numerical-methods-atlas/?lang=en#/exact-solutions?case=swe-dry-bed",
          "ja": "/numerical-methods-atlas/?lang=ja#/exact-solutions?case=swe-dry-bed"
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
        "pointer": "/cases/11",
        "record_sha256": "6c2713c1b2baaac6991c50cc0eacf7a77df99f5ec33625458afcf922e172b5bc",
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
  "description": "NaN metadata entry for the reference solution \"Shallow water / dry-bed fan\". Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: shallow-water. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [0.0, 0.0]}.",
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
      "title": "Shallow water / dry-bed fan",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-swe-dry-bed"
    },
    "coverage": "Resource metadata for reference-solution swe-dry-bed. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_swe_dry_bed.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-swe-dry-bed-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Shallow water / dry-bed fan\". Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: shallow-water. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [0.0, 0.0]}.",
        "keywords": [
          "reference-solution",
          "swe-dry-bed",
          "浅水／乾床への膨張波",
          "Shallow water / dry-bed fan",
          "nma-reference-solution-swe-dry-bed"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Shallow water / dry-bed fan",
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
  "id": "nma-reference-solution-swe-dry-bed",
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
    "swe-dry-bed",
    "浅水／乾床への膨張波",
    "Shallow water / dry-bed fan",
    "nma-reference-solution-swe-dry-bed"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Shallow water / dry-bed fan",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-swe-dry-bed",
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

# Shallow water / dry-bed fan

NaN metadata entry for the reference solution "Shallow water / dry-bed fan". Flat bottom; constant g; dry states allowed in the reference only, not the existing FV solver. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: shallow-water. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {"left": [1.0, 0.0], "origin": 0.5, "parameter": 1.0, "right": [0.0, 0.0]}.

## Identity and scope

- Card ID: nma-reference-solution-swe-dry-bed
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/11
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

浅水／乾床への膨張波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
