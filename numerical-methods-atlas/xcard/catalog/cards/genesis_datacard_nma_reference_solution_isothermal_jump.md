---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Isothermal / density jump\". p = c_s² rho; constant c_s; strictly positive initial density; no vacuum state or energy equation. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: isothermal. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [0.125, 0.0]}."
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
    "legacy_id": "isothermal-jump",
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
      "en": "Isothermal / density jump",
      "ja": "等温流／密度跳躍"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution isothermal-jump. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "p = c_s² rho; constant c_s; strictly positive initial density; no vacuum state or energy equation.",
          "ja": "p = c_s² rho、一定の音速c_s。初期密度は厳密に正とし、真空状態とエネルギー方程式はありません。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Original card URL retained. PDF authorship/body/equations were not newly verified; this link is background, not a claim of an inspected original exact-solution paper.",
            "role": "solution-background",
            "title": "Existing linked isothermal Riemann-invariant background",
            "url": "https://www.sfu.ca/~van/papers/Riemann-inv.pdf"
          }
        ],
        "components": [
          "rho",
          "rho u"
        ],
        "dimension": 1,
        "field_type": "conserved",
        "formula": "U(x,t) = R((x−x0)/t)",
        "id": "isothermal-jump",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "isothermal",
        "parameters": {
          "left": [
            1.0,
            0.0
          ],
          "origin": 0.5,
          "parameter": 1.0,
          "right": [
            0.125,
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
              1.0,
              0.0
            ],
            "origin": 0.5,
            "parameter": 1.0,
            "right": [
              0.125,
              0.0
            ]
          },
          "historical_original_solution_verified": false,
          "sampling": {
            "en": "Saved point profile at 401 x coordinates on [0.0, 1.0], t=0.1. Components: rho, rho u. Conserved cell averages are a distinct evaluation.",
            "ja": "保存済みのx方向401点、範囲[0.0, 1.0]、時刻t=0.1での点値です。保存量のセル平均とは区別します。"
          }
        },
        "reference_scope": "Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isothermal-jump/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isothermal-jump/?lang=ja#code-ja"
            },
            "executions": [],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isothermal-jump/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/isothermal-jump/?lang=ja"
            },
            "id": "isothermal-jump",
            "image": {
              "caption": {
                "en": "Stored final-time numerical profile and reference.",
                "ja": "保存した最終時刻の数値波形と参照解。"
              },
              "height": 494,
              "sha256": "e4b832033480e04e62d75ca73accd6e38d131a391bc9d1214be14c4b98101175",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/isothermal-jump.png",
              "width": 832
            },
            "name": {
              "en": "Isothermal density jump",
              "ja": "等温流体の密度ジャンプ"
            },
            "note": {
              "en": "p=ρ, sound speed one, densities (1,0.125), zero velocities and x0=0.5 match. Physical inputs match, but the card’s point samples and the saved computation’s finite-volume cell averages/discrete grid are different representations.",
              "ja": "p=ρ、音速1、左右密度(1,0.125)・速度0、x0=0.5が一致します。 物理的な入力は一致しますが、参照カードの点値標本と保存計算の有限体積セル平均・離散格子は別表現です。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://www.sfu.ca/~van/papers/Riemann-inv.pdf"
        ],
        "title": {
          "en": "Isothermal / density jump",
          "ja": "等温流／密度跳躍"
        },
        "view": {
          "en": "/numerical-methods-atlas/?lang=en#/exact-solutions?case=isothermal-jump",
          "ja": "/numerical-methods-atlas/?lang=ja#/exact-solutions?case=isothermal-jump"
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
        "pointer": "/cases/13",
        "record_sha256": "93c62005b473014de5f40326e4460404770740dfccf85cae83e8bf9224a33ce9",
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
  "description": "NaN metadata entry for the reference solution \"Isothermal / density jump\". p = c_s² rho; constant c_s; strictly positive initial density; no vacuum state or energy equation. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: isothermal. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [0.125, 0.0]}.",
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
      "title": "Isothermal / density jump",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-isothermal-jump"
    },
    "coverage": "Resource metadata for reference-solution isothermal-jump. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_isothermal_jump.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-isothermal-jump-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Isothermal / density jump\". p = c_s² rho; constant c_s; strictly positive initial density; no vacuum state or energy equation. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: isothermal. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, 0.0], \"origin\": 0.5, \"parameter\": 1.0, \"right\": [0.125, 0.0]}.",
        "keywords": [
          "reference-solution",
          "isothermal-jump",
          "等温流／密度跳躍",
          "Isothermal / density jump",
          "nma-reference-solution-isothermal-jump"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Isothermal / density jump",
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
  "id": "nma-reference-solution-isothermal-jump",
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
    "isothermal-jump",
    "等温流／密度跳躍",
    "Isothermal / density jump",
    "nma-reference-solution-isothermal-jump"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Isothermal / density jump",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-isothermal-jump",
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

# Isothermal / density jump

NaN metadata entry for the reference solution "Isothermal / density jump". p = c_s² rho; constant c_s; strictly positive initial density; no vacuum state or energy equation. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: isothermal. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {"left": [1.0, 0.0], "origin": 0.5, "parameter": 1.0, "right": [0.125, 0.0]}.

## Identity and scope

- Card ID: nma-reference-solution-isothermal-jump
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/13
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

等温流／密度跳躍



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
