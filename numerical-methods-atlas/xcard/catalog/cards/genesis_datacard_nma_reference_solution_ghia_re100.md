---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Ghia Re100: original finite-grid velocity centerlines\". Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver. Selected original pages were visually inspected; PDF delivery URL/SHA are recorded separately. No PDF is redistributed. The present centered-FD/Heun/Thom solver differs from original CSI-MG; these data do not reference cavity pressure. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: u_ref(.5,y_j),v_ref(x_j,.5): original TablesI/II Re100; primary vortex(x,y)=(.6172,.7344): TableV. Published parameters: {\"computed_nodes\": [17, 33, 65], \"primary_vortex\": [0.6172, 0.7344], \"reynolds\": 100, \"velocity_points_per_component\": 17}."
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
    "legacy_id": "ghia-re100",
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
      "en": "Ghia Re100: original finite-grid velocity centerlines",
      "ja": "Ghia Re100：原著の有限格子速度中心線"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution ghia-re100. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver.",
          "ja": "単位正方形、Re100、蓋速度1、他壁静止。Ghia原著の表I/IIのRe100列から速度u(0.5,y)とv(x,0.5)各17点を直接確認して転記し、印刷された4桁座標を保持します。表Vの格子上の主渦位置(.6172,.7344)を別に比較します。丸めを含む有限格子数値表で、厳密な連続解でも今回のソルバー出力でもありません。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ],
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Original PDF rendered and visually read:391–392 equations/Fig1;398–399 TablesI/II Re100 columns;408 TableV primary vortex. Publisher abstract/bibliography read; publisher PDF403. Original PDF obtained from recorded public mirror; no full-paper audit.",
            "role": "primary-research-reference",
            "title": "U. Ghia, K. N. Ghia and C. T. Shin (1982), High-Re solutions for incompressible flow using the Navier-Stokes equations and a multigrid method",
            "url": "https://www.sciencedirect.com/science/article/pii/0021999182900584"
          },
          {
            "note": "Original PDF selected printed391–392,398–399,408 visually inspected. PDF SHA2561d76e4636d24d0fad41c7bdb5ed383e9b224b0bfe3aa0317ce7dfc50619f2d93; public mirror is only its delivery location. Transcribed CSV accompanies the immutable release.",
            "role": "actual-original-table-transcription-provenance",
            "title": "Original Ghia TablesI/II andV transcription/source audit",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/references/source-review.json"
          }
        ],
        "components": [
          "u",
          "v"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "u_ref(.5,y_j),v_ref(x_j,.5): original TablesI/II Re100; primary vortex(x,y)=(.6172,.7344): TableV.",
        "id": "ghia-re100",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "navier-stokes",
        "parameters": {
          "computed_nodes": [
            17,
            33,
            65
          ],
          "primary_vortex": [
            0.6172,
            0.7344
          ],
          "reynolds": 100,
          "velocity_points_per_component": 17
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-wall-flow/#cavity-ghia-re100",
          "ja": "/numerical-methods-atlas/ja/read/validation-wall-flow/#cavity-ghia-re100"
        },
        "reference_scope": "Selected original pages were visually inspected; PDF delivery URL/SHA are recorded separately. No PDF is redistributed. The present centered-FD/Heun/Thom solver differs from original CSI-MG; these data do not reference cavity pressure.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=ja"
                },
                "id": "cavity-ghia-re100",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "Re100 lid-driven cavity: Ghia centerline comparison",
                  "ja": "Re=100蓋駆動キャビティ：Ghia中心線との比較"
                },
                "scope": {
                  "en": "March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence.",
                  "ja": "非周期・粘性非圧縮の実際の2D計算を17/33/65点格子で定常化し、Ghia原著の速度中心線と比較します。流線・渦中心・真の残差と発散を同時に保存します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=ja"
                },
                "id": "lbm-cavity-re100",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBM Re100蓋駆動キャビティ：実2D場とGhia中心線"
                },
                "scope": {
                  "en": "Advance genuine four-wall BGK flow on three fixed grids, checking nominal-lid Ghia centerlines, primary vortex, stationarity and wall momentum budgets.",
                  "ja": "4壁のBGK更新を3固定格子で実行し、nominal蓋速度で正規化したGhia中心線、主渦、定常性と壁運動量収支を検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-cavity/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=ja"
            },
            "id": "lid-driven-cavity",
            "image": {
              "caption": {
                "en": "Saved finest Re100 streamlines and speed. Red dot: computed grid primary vortex; hollow dot: original Ghia TableV location.",
                "ja": "保存した最細Re100計算の流線と速さ。赤点は格子上の主渦、白抜き点はGhia表Vの主渦位置です。"
              },
              "height": 909,
              "sha256": "ce88c820d7513d83c054892f36ee234d938cf180428f3a6783899deb3b9f77b5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100-preview.png",
              "width": 1038
            },
            "name": {
              "en": "Re100 lid-driven cavity",
              "ja": "Re100の蓋駆動キャビティ"
            },
            "note": {
              "en": "Educational Re100 checks on three fixed grids. Lid/sidewall corner velocities are discontinuous; stationary corners take precedence. Ghia values are rounded numerical references, not an exact solution, and printed four-decimal coordinates are preserved. No high-Re, turbulence, original-algorithm reproduction or cavity-pressure validation is claimed.",
              "ja": "Re=100・3固定格子の教育用検査です。蓋と側壁の角に速度の不連続があり、角の速度は静止側を優先します。Ghia値は丸めた数値参照で厳密解ではなく、4桁座標をそのまま使います。高Re・乱流・原著アルゴリズムの再現・キャビティ圧力を検証したとは主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.sciencedirect.com/science/article/pii/0021999182900584"
        ],
        "title": {
          "en": "Ghia Re100: original finite-grid velocity centerlines",
          "ja": "Ghia Re100：原著の有限格子速度中心線"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=en#cavity-ghia-re100-en-measurements",
          "ja": "/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=ja#cavity-ghia-re100-ja-measurements"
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
        "pointer": "/cases/29",
        "record_sha256": "3e4c65a66ff4c92c663e3adbf4121e0e7128939ffef753406e5ef6c958dd0fb9",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-wall-flow/#cavity-ghia-re100",
      "ja": "/numerical-methods-atlas/ja/read/validation-wall-flow/#cavity-ghia-re100"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Ghia Re100: original finite-grid velocity centerlines\". Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver. Selected original pages were visually inspected; PDF delivery URL/SHA are recorded separately. No PDF is redistributed. The present centered-FD/Heun/Thom solver differs from original CSI-MG; these data do not reference cavity pressure. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: u_ref(.5,y_j),v_ref(x_j,.5): original TablesI/II Re100; primary vortex(x,y)=(.6172,.7344): TableV. Published parameters: {\"computed_nodes\": [17, 33, 65], \"primary_vortex\": [0.6172, 0.7344], \"reynolds\": 100, \"velocity_points_per_component\": 17}.",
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
      "title": "Ghia Re100: original finite-grid velocity centerlines",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-ghia-re100"
    },
    "coverage": "Resource metadata for reference-solution ghia-re100. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_ghia_re100.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-ghia-re100-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Ghia Re100: original finite-grid velocity centerlines\". Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver. Selected original pages were visually inspected; PDF delivery URL/SHA are recorded separately. No PDF is redistributed. The present centered-FD/Heun/Thom solver differs from original CSI-MG; these data do not reference cavity pressure. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: u_ref(.5,y_j),v_ref(x_j,.5): original TablesI/II Re100; primary vortex(x,y)=(.6172,.7344): TableV. Published parameters: {\"computed_nodes\": [17, 33, 65], \"primary_vortex\": [0.6172, 0.7344], \"reynolds\": 100, \"velocity_points_per_component\": 17}.",
        "keywords": [
          "reference-solution",
          "ghia-re100",
          "Ghia Re100：原著の有限格子速度中心線",
          "Ghia Re100: original finite-grid velocity centerlines",
          "nma-reference-solution-ghia-re100"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Ghia Re100: original finite-grid velocity centerlines",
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
  "id": "nma-reference-solution-ghia-re100",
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
    "ghia-re100",
    "Ghia Re100：原著の有限格子速度中心線",
    "Ghia Re100: original finite-grid velocity centerlines",
    "nma-reference-solution-ghia-re100"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Ghia Re100: original finite-grid velocity centerlines",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-ghia-re100",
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

# Ghia Re100: original finite-grid velocity centerlines

NaN metadata entry for the reference solution "Ghia Re100: original finite-grid velocity centerlines". Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver. Selected original pages were visually inspected; PDF delivery URL/SHA are recorded separately. No PDF is redistributed. The present centered-FD/Heun/Thom solver differs from original CSI-MG; these data do not reference cavity pressure. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: u_ref(.5,y_j),v_ref(x_j,.5): original TablesI/II Re100; primary vortex(x,y)=(.6172,.7344): TableV. Published parameters: {"computed_nodes": [17, 33, 65], "primary_vortex": [0.6172, 0.7344], "reynolds": 100, "velocity_points_per_component": 17}.

## Identity and scope

- Card ID: nma-reference-solution-ghia-re100
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/29
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Ghia Re100：原著の有限格子速度中心線



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
