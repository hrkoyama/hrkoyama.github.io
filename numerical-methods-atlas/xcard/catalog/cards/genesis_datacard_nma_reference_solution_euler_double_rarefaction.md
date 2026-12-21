---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Euler / double rarefaction\". Ideal gas; gamma>1; planar 1D waves; vacuum has zero conserved state and undefined velocity. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: euler. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, -2.0, 0.4], \"origin\": 0.5, \"parameter\": 1.4, \"right\": [1.0, 2.0, 0.4]}."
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
    "legacy_id": "euler-double-rarefaction",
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
      "en": "Euler / double rarefaction",
      "ja": "Euler／二重膨張波"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution euler-double-rarefaction. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Ideal gas; gamma>1; planar 1D waves; vacuum has zero conserved state and undefined velocity.",
          "ja": "比熱比gamma>1の理想気体、平面1次元波。真空の保存変数はゼロ、速度は未定義です。"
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
            "title": "Clawpack Riemann book: Euler equations",
            "url": "https://www.clawpack.org/riemann_book/html/Euler.html"
          }
        ],
        "components": [
          "rho",
          "rho u",
          "E"
        ],
        "dimension": 1,
        "field_type": "conserved",
        "formula": "U(x,t) = R((x−x0)/t)",
        "id": "euler-double-rarefaction",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "euler",
        "parameters": {
          "left": [
            1.0,
            -2.0,
            0.4
          ],
          "origin": 0.5,
          "parameter": 1.4,
          "right": [
            1.0,
            2.0,
            0.4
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
              -2.0,
              0.4
            ],
            "origin": 0.5,
            "parameter": 1.4,
            "right": [
              1.0,
              2.0,
              0.4
            ]
          },
          "historical_original_solution_verified": false,
          "sampling": {
            "en": "Saved point profile at 401 x coordinates on [0.0, 1.0], t=0.15. Components: rho, rho u, E. Conserved cell averages are a distinct evaluation.",
            "ja": "保存済みのx方向401点、範囲[0.0, 1.0]、時刻t=0.15での点値です。保存量のセル平均とは区別します。"
          }
        },
        "reference_scope": "Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/double-rarefaction/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/double-rarefaction/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/euler-double-rarefaction-positivity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/euler-double-rarefaction-positivity/?lang=ja"
                },
                "id": "euler-double-rarefaction-positivity",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/euler-positivity/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "lax-friedrichs",
                  "muscl",
                  "positive-scaling",
                  "ssprk33"
                ],
                "name": {
                  "en": "Euler double rarefaction: positivity at every stage",
                  "ja": "Euler二重膨張波：段階ごとの正値性"
                },
                "scope": {
                  "en": "Evolve the existing strong double rarefaction on 128/256/512 cells, connecting mean-preserving positivity scaling to MUSCL, global LF fluxes and SSPRK(3,3). Log density, pressure and boundary budgets for every FE substep and SSP convex combination.",
                  "ja": "既存の強い二重希薄波を128/256/512セルで計算し、平均保存型の正値性スケーリングをMUSCL・大域LF流束・SSPRK(3,3)へ接続します。各前進Euler段と各SSP凸結合の密度・圧力・境界保存収支を記録します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/euler-positivity/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/double-rarefaction/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/double-rarefaction/?lang=ja"
            },
            "id": "double-rarefaction",
            "image": {
              "caption": {
                "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
              },
              "height": 494,
              "sha256": "2a843bf673dc414287780b54bea9f5a5bd48644c98c43630caa00a32b891ee6f",
              "source_kind": "computed-preview",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/double-rarefaction.png",
              "width": 832
            },
            "name": {
              "en": "Euler double rarefaction",
              "ja": "Euler二重膨張波"
            },
            "note": {
              "en": "γ=1.4, states (1,-2,0.4)/(1,2,0.4), [0,1], x0=0.5 and t=0.15 match the saved preview. Physical inputs match, but the card’s point samples and the saved computation’s finite-volume cell averages/discrete grid are different representations.",
              "ja": "γ=1.4、左右(1,-2,0.4)/(1,2,0.4)、[0,1]、x0=0.5、t=0.15が保存プレビューと一致します。 物理的な入力は一致しますが、参照カードの点値標本と保存計算の有限体積セル平均・離散格子は別表現です。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://www.clawpack.org/riemann_book/html/Euler.html"
        ],
        "title": {
          "en": "Euler / double rarefaction",
          "ja": "Euler／二重膨張波"
        },
        "view": {
          "en": "/numerical-methods-atlas/?lang=en#/exact-solutions?case=euler-double-rarefaction",
          "ja": "/numerical-methods-atlas/?lang=ja#/exact-solutions?case=euler-double-rarefaction"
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
        "pointer": "/cases/8",
        "record_sha256": "3b93dda834abf9f0af96089742c512360cb7ce68c6c1123212d80ac818237ae0",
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
  "description": "NaN metadata entry for the reference solution \"Euler / double rarefaction\". Ideal gas; gamma>1; planar 1D waves; vacuum has zero conserved state and undefined velocity. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: euler. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, -2.0, 0.4], \"origin\": 0.5, \"parameter\": 1.4, \"right\": [1.0, 2.0, 0.4]}.",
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
      "title": "Euler / double rarefaction",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-euler-double-rarefaction"
    },
    "coverage": "Resource metadata for reference-solution euler-double-rarefaction. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_euler_double_rarefaction.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-euler-double-rarefaction-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Euler / double rarefaction\". Ideal gas; gamma>1; planar 1D waves; vacuum has zero conserved state and undefined velocity. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: euler. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {\"left\": [1.0, -2.0, 0.4], \"origin\": 0.5, \"parameter\": 1.4, \"right\": [1.0, 2.0, 0.4]}.",
        "keywords": [
          "reference-solution",
          "euler-double-rarefaction",
          "Euler／二重膨張波",
          "Euler / double rarefaction",
          "nma-reference-solution-euler-double-rarefaction"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Euler / double rarefaction",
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
  "id": "nma-reference-solution-euler-double-rarefaction",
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
    "euler-double-rarefaction",
    "Euler／二重膨張波",
    "Euler / double rarefaction",
    "nma-reference-solution-euler-double-rarefaction"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Euler / double rarefaction",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-euler-double-rarefaction",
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

# Euler / double rarefaction

NaN metadata entry for the reference solution "Euler / double rarefaction". Ideal gas; gamma>1; planar 1D waves; vacuum has zero conserved state and undefined velocity. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: semi-analytic. Model identifier: euler. Reference formula: U(x,t) = R((x−x0)/t). Published parameters: {"left": [1.0, -2.0, 0.4], "origin": 0.5, "parameter": 1.4, "right": [1.0, 2.0, 0.4]}.

## Identity and scope

- Card ID: nma-reference-solution-euler-double-rarefaction
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/8
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Euler／二重膨張波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
