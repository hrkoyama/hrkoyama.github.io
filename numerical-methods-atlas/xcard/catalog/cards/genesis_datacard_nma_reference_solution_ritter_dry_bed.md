---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Ritter dry-bed dam break: dedicated g9.81 cell-mean reference\". Flat frictionless[-10,10]m, dam x00,hL1m/hR0,zero initial velocity,g9.81,t.5s. Split conserved(h,hu) cell means at the rarefaction head−sqrt(g)t and genuine dry front2sqrt(g)t. Separately track the fixed depth.001m contour. These dedicated gravity/domain/time inputs differ from the historical card, whose values remain unchanged. Analytic Ritter fields integrated as conserved cell means. Preserve actual zero depths and distinguish the fixed-threshold contour from the mathematical dry front. Reference type: analytic. Model identifier: shallow-water. Reference formula: cL=sqrt(g*hL); h=(2*cL-(x-x0)/t)^2/(9*g), u=2*((x-x0)/t+cL)/3 inside fan; hR=0 beyond x0+2*cL*t. Published parameters: {\"dam_position\": 0.0, \"front_depth_threshold\": 0.001, \"g\": 9.81, \"grids\": [1600, 3200, 6400], \"left_depth\": 1.0, \"right_depth\": 0.0, \"time\": 0.5}."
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
    "legacy_id": "ritter-dry-bed",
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
      "en": "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
      "ja": "Ritter乾燥床破堤：g9.81の専用セル平均参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution ritter-dry-bed. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Flat frictionless[-10,10]m, dam x00,hL1m/hR0,zero initial velocity,g9.81,t.5s. Split conserved(h,hu) cell means at the rarefaction head−sqrt(g)t and genuine dry front2sqrt(g)t. Separately track the fixed depth.001m contour. These dedicated gravity/domain/time inputs differ from the historical card, whose values remain unchanged.",
          "ja": "平坦・摩擦なしの[-10,10]m、堰x0=0、hL1m/hR0、初速0、g9.81、t.5s。左波頭−sqrt(g)tと真の乾燥前縁2sqrt(g)tで分割して保存量(h,hu)をセル平均します。固定水深.001mの等値線も区別します。旧参照カードと重力・領域・時刻の異なる専用入力で、旧値は変更しません。"
        },
        "bounds": [
          [
            -10.0,
            10.0
          ]
        ],
        "citations": [
          {
            "note": "Author arXiv v3: sections2,3.1.1-3.1.3,4.1.2. Bump, lakes, Bernoulli and Ritter formulas inspected; no full-library audit or SWASHES execution/source reuse.",
            "role": "analytic formulas and benchmark provenance",
            "title": "O. Delestre et al. (2013), SWASHES: a compilation of shallow water analytic solutions for hydraulic and environmental studies",
            "url": "https://arxiv.org/pdf/1110.0288"
          }
        ],
        "components": [
          "h",
          "hu"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "cL=sqrt(g*hL); h=(2*cL-(x-x0)/t)^2/(9*g), u=2*((x-x0)/t+cL)/3 inside fan; hR=0 beyond x0+2*cL*t.",
        "id": "ritter-dry-bed",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "shallow-water",
        "parameters": {
          "dam_position": 0.0,
          "front_depth_threshold": 0.001,
          "g": 9.81,
          "grids": [
            1600,
            3200,
            6400
          ],
          "left_depth": 1.0,
          "right_depth": 0.0,
          "time": 0.5
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-shallow-water/#dry-bed-dam-break",
          "ja": "/numerical-methods-atlas/ja/read/validation-shallow-water/#dry-bed-dam-break"
        },
        "reference_scope": "Analytic Ritter fields integrated as conserved cell means. Preserve actual zero depths and distinguish the fixed-threshold contour from the mathematical dry front.",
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
              "en": "The .001m mean-depth contour differs from the analytic support edge, which is reported separately. These fixed runs test wetting of initially dry cells. Retreating shorelines, re-drying cycles, real floods, friction and moving fronts over topography are outside scope. The initial100/200/400-cell [-5,5]m attempt passed28 tests and105/109 gates; three retained-dry-cell gates and the .3960m>.25m contour error failed. All original records remain archived; revision2 enlarges/refines the input without changing acceptance. Revision2 then stopped on a binary64 subnormal-tail dry-momentum artifact. Revision3 factors the same HLL update into water packets and adds three regression/equivalence tests; the original28 remain unchanged.",
              "ja": "前線診断はセル平均の.001m等深線で、厳密な支持端を別に保存します。非負性は固定実行の実測です。初期乾セルの濡れを検査し、後退汀線・周期的な再乾燥、実地洪水、摩擦や地形上の移動前線は検証しません。 初回100/200/400セル・[−5,5]mでは28検査と105/109判定が合格し、乾セル残存3判定と前線誤差.3960>.25mが不合格でした。元の全記録を保持し、許容条件を変えず領域・格子を細分化しました。 領域・格子だけを変えた第2回は微小な裾のbinary64 underflowで停止しました。第3回は同じHLL更新の水量packetによる代数的評価を導入し、元の28検査に3検査を追加します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/pdf/1110.0288"
        ],
        "title": {
          "en": "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
          "ja": "Ritter乾燥床破堤：g9.81の専用セル平均参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=en#dry-bed-dam-break-en-measurements",
          "ja": "/numerical-methods-atlas/validation/dry-bed-dam-break/?lang=ja#dry-bed-dam-break-ja-measurements"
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
        "pointer": "/cases/28",
        "record_sha256": "fcc5ff6e50b3d132c43bb2a0c8aaffa3e26395033eecfebf356f444ef099e7e3",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-shallow-water/#dry-bed-dam-break",
      "ja": "/numerical-methods-atlas/ja/read/validation-shallow-water/#dry-bed-dam-break"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Ritter dry-bed dam break: dedicated g9.81 cell-mean reference\". Flat frictionless[-10,10]m, dam x00,hL1m/hR0,zero initial velocity,g9.81,t.5s. Split conserved(h,hu) cell means at the rarefaction head−sqrt(g)t and genuine dry front2sqrt(g)t. Separately track the fixed depth.001m contour. These dedicated gravity/domain/time inputs differ from the historical card, whose values remain unchanged. Analytic Ritter fields integrated as conserved cell means. Preserve actual zero depths and distinguish the fixed-threshold contour from the mathematical dry front. Reference type: analytic. Model identifier: shallow-water. Reference formula: cL=sqrt(g*hL); h=(2*cL-(x-x0)/t)^2/(9*g), u=2*((x-x0)/t+cL)/3 inside fan; hR=0 beyond x0+2*cL*t. Published parameters: {\"dam_position\": 0.0, \"front_depth_threshold\": 0.001, \"g\": 9.81, \"grids\": [1600, 3200, 6400], \"left_depth\": 1.0, \"right_depth\": 0.0, \"time\": 0.5}.",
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
      "title": "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-ritter-dry-bed"
    },
    "coverage": "Resource metadata for reference-solution ritter-dry-bed. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_ritter_dry_bed.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-ritter-dry-bed-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Ritter dry-bed dam break: dedicated g9.81 cell-mean reference\". Flat frictionless[-10,10]m, dam x00,hL1m/hR0,zero initial velocity,g9.81,t.5s. Split conserved(h,hu) cell means at the rarefaction head−sqrt(g)t and genuine dry front2sqrt(g)t. Separately track the fixed depth.001m contour. These dedicated gravity/domain/time inputs differ from the historical card, whose values remain unchanged. Analytic Ritter fields integrated as conserved cell means. Preserve actual zero depths and distinguish the fixed-threshold contour from the mathematical dry front. Reference type: analytic. Model identifier: shallow-water. Reference formula: cL=sqrt(g*hL); h=(2*cL-(x-x0)/t)^2/(9*g), u=2*((x-x0)/t+cL)/3 inside fan; hR=0 beyond x0+2*cL*t. Published parameters: {\"dam_position\": 0.0, \"front_depth_threshold\": 0.001, \"g\": 9.81, \"grids\": [1600, 3200, 6400], \"left_depth\": 1.0, \"right_depth\": 0.0, \"time\": 0.5}.",
        "keywords": [
          "reference-solution",
          "ritter-dry-bed",
          "Ritter乾燥床破堤：g9.81の専用セル平均参照",
          "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
          "nma-reference-solution-ritter-dry-bed"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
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
  "id": "nma-reference-solution-ritter-dry-bed",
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
    "ritter-dry-bed",
    "Ritter乾燥床破堤：g9.81の専用セル平均参照",
    "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
    "nma-reference-solution-ritter-dry-bed"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-ritter-dry-bed",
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

# Ritter dry-bed dam break: dedicated g9.81 cell-mean reference

NaN metadata entry for the reference solution "Ritter dry-bed dam break: dedicated g9.81 cell-mean reference". Flat frictionless[-10,10]m, dam x00,hL1m/hR0,zero initial velocity,g9.81,t.5s. Split conserved(h,hu) cell means at the rarefaction head−sqrt(g)t and genuine dry front2sqrt(g)t. Separately track the fixed depth.001m contour. These dedicated gravity/domain/time inputs differ from the historical card, whose values remain unchanged. Analytic Ritter fields integrated as conserved cell means. Preserve actual zero depths and distinguish the fixed-threshold contour from the mathematical dry front. Reference type: analytic. Model identifier: shallow-water. Reference formula: cL=sqrt(g*hL); h=(2*cL-(x-x0)/t)^2/(9*g), u=2*((x-x0)/t+cL)/3 inside fan; hR=0 beyond x0+2*cL*t. Published parameters: {"dam_position": 0.0, "front_depth_threshold": 0.001, "g": 9.81, "grids": [1600, 3200, 6400], "left_depth": 1.0, "right_depth": 0.0, "time": 0.5}.

## Identity and scope

- Card ID: nma-reference-solution-ritter-dry-bed
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/28
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Ritter乾燥床破堤：g9.81の専用セル平均参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
