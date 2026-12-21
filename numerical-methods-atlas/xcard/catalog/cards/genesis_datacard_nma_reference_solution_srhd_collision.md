---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Relativistic symmetric collision: specialized two-shock Taub reference\". c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Solve the pressure root from Taub adiabat and relative-velocity relations for the identical resting star states and shock speeds, then integrate the piecewise-constant exact conserved field over cells. The contact degenerates; this is not a general three-wave Riemann solver. Distinguish the independently written specialized semi-analytic two-shock reference from separate scalar-pressure SRHD recovery/flux checks of actual final states. E includes rest mass. Mild fixed inputs do not validate generic RMHD shocks,extreme Lorentz factors or original numerical tables. Pictures show1D space-time fields. Model identifier: srhd. Reference formula: h_b^2-h_a^2=(p_b-p_a)*(h_b/rho_b+h_a/rho_a); v0^2=(p_b-p_a)*(e_b-e_a)/((e_a+p_b)*(e_b+p_a)); shock positions=.5 +/- Vs*t. Published parameters: {\"Bx\": 0, \"energy_includes_rest_mass\": true, \"gamma\": 1.6666666666666667, \"grids\": [96, 192, 384], \"jump_position\": 0.5, \"opposite_speed\": 0.3, \"pressure\": 0.1, \"rho\": 1, \"spatial_dimension\": 1, \"time\": 0.3}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "srhd-collision",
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
      "en": "Relativistic symmetric collision: specialized two-shock Taub reference",
      "ja": "相対論的対称衝突：特殊化した二衝撃波Taub参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution srhd-collision. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Solve the pressure root from Taub adiabat and relative-velocity relations for the identical resting star states and shock speeds, then integrate the piecewise-constant exact conserved field over cells. The contact degenerates; this is not a general three-wave Riemann solver.",
          "ja": "c=1、γ=5/3、ρ=1、p=.1、左右v=±.3、B=0。区間[0,1]、初期不連続x=.5、t=.3、96/192/384セル。衝撃波が端へ届く前の外挿境界です。Taub断熱式と相対速度式の圧力根から静止した同一星状態と衝撃波速度を求め、保存変数の区分一定厳密場をセル積分します。接触面は退化し、一般三波Riemannソルバーではありません。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Original arxiv v2 read: sections2–4, equations2.3/2.4,3.1 and4.5; restricted two-shock specialization. No whole-paper or generic Riemann implementation audit.",
            "role": "selected-primary-reference-context",
            "title": "Luciano Rezzolla and Olindo Zanotti (2001), An Improved Exact Riemann Solver for Relativistic Hydrodynamics",
            "url": "https://arxiv.org/abs/gr-qc/0103005"
          },
          {
            "note": "Official article sections3.1–3.2, tensor49–51 and recovery68–69 actually read. Flat-spacetime use only; no whole-review or complete-GRMHD implementation audit.",
            "role": "selected-primary-reference-context",
            "title": "José A. Font (2008), Numerical Hydrodynamics and Magnetohydrodynamics in General Relativity",
            "url": "https://link.springer.com/article/10.12942/lrr-2008-7"
          }
        ],
        "components": [
          "D",
          "Sx",
          "Sy",
          "Sz",
          "E",
          "By",
          "Bz"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "h_b^2-h_a^2=(p_b-p_a)*(h_b/rho_b+h_a/rho_a); v0^2=(p_b-p_a)*(e_b-e_a)/((e_a+p_b)*(e_b+p_a)); shock positions=.5 +/- Vs*t.",
        "id": "srhd-collision",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "srhd",
        "parameters": {
          "Bx": 0,
          "energy_includes_rest_mass": true,
          "gamma": 1.6666666666666667,
          "grids": [
            96,
            192,
            384
          ],
          "jump_position": 0.5,
          "opposite_speed": 0.3,
          "pressure": 0.1,
          "rho": 1,
          "spatial_dimension": 1,
          "time": 0.3
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-relativistic/#srhd-collision",
          "ja": "/numerical-methods-atlas/ja/read/validation-relativistic/#srhd-collision"
        },
        "reference_scope": "Distinguish the independently written specialized semi-analytic two-shock reference from separate scalar-pressure SRHD recovery/flux checks of actual final states. E includes rest mass. Mild fixed inputs do not validate generic RMHD shocks,extreme Lorentz factors or original numerical tables. Pictures show1D space-time fields.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srhd-collision/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srhd-collision/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/srhd-collision/?lang=ja"
                },
                "id": "srhd-collision",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hll",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "SRHD symmetric two-shock collision",
                  "ja": "SRHDの対称二衝撃波衝突"
                },
                "scope": {
                  "en": "Compare a relativistic symmetric collision with independent exact Taub-based conserved cell means; save actual1D x–t fields.",
                  "ja": "相対論的な対称衝突を、独立なTaub関係から得る厳密な保存量セル平均と比較し、実際の1D時空間場を保存します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srhd-collision/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/srhd-collision/?lang=ja"
            },
            "id": "srhd-collision",
            "image": {
              "caption": {
                "en": "Actual finest-grid1D x–t conserved-density field from five stored times; not a two-dimensional flow.",
                "ja": "最細格子の実際の保存密度Dの1D x–t図。5保存時刻を使用し、2D流れではありません。"
              },
              "height": 761,
              "sha256": "ef2df95f225e1a80e231c91b85518a4dd007e85f3e6408e9ccbf29aaac386d3f",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/relativistic/results/srhd-collision-preview.png",
              "width": 1270
            },
            "name": {
              "en": "SRHD symmetric two-shock collision",
              "ja": "SRHDの対称二衝撃波衝突"
            },
            "note": {
              "en": "Custom mild symmetric input; contact degenerates to identical resting states. No general three-wave Riemann,extreme-Lorentz-factor or original-paper numerical-input reproduction claim. E includes rest mass; compare exact conserved cell means.",
              "ja": "独自の穏やかな対称入力で、接触面は同じ静止状態へ退化します。一般三波Riemann解、高Lorentz因子、原著の数値入力は検証しません。Eは静止質量を含み、保存量の厳密セル平均と比較します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/gr-qc/0103005",
          "https://link.springer.com/article/10.12942/lrr-2008-7"
        ],
        "title": {
          "en": "Relativistic symmetric collision: specialized two-shock Taub reference",
          "ja": "相対論的対称衝突：特殊化した二衝撃波Taub参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/srhd-collision/?lang=en#srhd-collision-en-measurements",
          "ja": "/numerical-methods-atlas/validation/srhd-collision/?lang=ja#srhd-collision-ja-measurements"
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
        "pointer": "/cases/46",
        "record_sha256": "057208ab70c876e5df831d59193124a27c5499d125c912c0b858b68ca9594813",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-relativistic/#srhd-collision",
      "ja": "/numerical-methods-atlas/ja/read/validation-relativistic/#srhd-collision"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Relativistic symmetric collision: specialized two-shock Taub reference\". c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Solve the pressure root from Taub adiabat and relative-velocity relations for the identical resting star states and shock speeds, then integrate the piecewise-constant exact conserved field over cells. The contact degenerates; this is not a general three-wave Riemann solver. Distinguish the independently written specialized semi-analytic two-shock reference from separate scalar-pressure SRHD recovery/flux checks of actual final states. E includes rest mass. Mild fixed inputs do not validate generic RMHD shocks,extreme Lorentz factors or original numerical tables. Pictures show1D space-time fields. Model identifier: srhd. Reference formula: h_b^2-h_a^2=(p_b-p_a)*(h_b/rho_b+h_a/rho_a); v0^2=(p_b-p_a)*(e_b-e_a)/((e_a+p_b)*(e_b+p_a)); shock positions=.5 +/- Vs*t. Published parameters: {\"Bx\": 0, \"energy_includes_rest_mass\": true, \"gamma\": 1.6666666666666667, \"grids\": [96, 192, 384], \"jump_position\": 0.5, \"opposite_speed\": 0.3, \"pressure\": 0.1, \"rho\": 1, \"spatial_dimension\": 1, \"time\": 0.3}.",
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
      "title": "Relativistic symmetric collision: specialized two-shock Taub reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-srhd-collision"
    },
    "coverage": "Resource metadata for reference-solution srhd-collision. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_srhd_collision.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-srhd-collision-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Relativistic symmetric collision: specialized two-shock Taub reference\". c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Solve the pressure root from Taub adiabat and relative-velocity relations for the identical resting star states and shock speeds, then integrate the piecewise-constant exact conserved field over cells. The contact degenerates; this is not a general three-wave Riemann solver. Distinguish the independently written specialized semi-analytic two-shock reference from separate scalar-pressure SRHD recovery/flux checks of actual final states. E includes rest mass. Mild fixed inputs do not validate generic RMHD shocks,extreme Lorentz factors or original numerical tables. Pictures show1D space-time fields. Model identifier: srhd. Reference formula: h_b^2-h_a^2=(p_b-p_a)*(h_b/rho_b+h_a/rho_a); v0^2=(p_b-p_a)*(e_b-e_a)/((e_a+p_b)*(e_b+p_a)); shock positions=.5 +/- Vs*t. Published parameters: {\"Bx\": 0, \"energy_includes_rest_mass\": true, \"gamma\": 1.6666666666666667, \"grids\": [96, 192, 384], \"jump_position\": 0.5, \"opposite_speed\": 0.3, \"pressure\": 0.1, \"rho\": 1, \"spatial_dimension\": 1, \"time\": 0.3}.",
        "keywords": [
          "reference-solution",
          "srhd-collision",
          "相対論的対称衝突：特殊化した二衝撃波Taub参照",
          "Relativistic symmetric collision: specialized two-shock Taub reference",
          "nma-reference-solution-srhd-collision"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Relativistic symmetric collision: specialized two-shock Taub reference",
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
  "id": "nma-reference-solution-srhd-collision",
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
    "srhd-collision",
    "相対論的対称衝突：特殊化した二衝撃波Taub参照",
    "Relativistic symmetric collision: specialized two-shock Taub reference",
    "nma-reference-solution-srhd-collision"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Relativistic symmetric collision: specialized two-shock Taub reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-srhd-collision",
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

# Relativistic symmetric collision: specialized two-shock Taub reference

NaN metadata entry for the reference solution "Relativistic symmetric collision: specialized two-shock Taub reference". c=1,gamma5/3,rho1,p.1,opposite normal v±.3,B0. Domain[0,1], initial jump .5,t=.3,96/192/384 cells. Constant extrapolation boundaries before shocks reach endpoints. Solve the pressure root from Taub adiabat and relative-velocity relations for the identical resting star states and shock speeds, then integrate the piecewise-constant exact conserved field over cells. The contact degenerates; this is not a general three-wave Riemann solver. Distinguish the independently written specialized semi-analytic two-shock reference from separate scalar-pressure SRHD recovery/flux checks of actual final states. E includes rest mass. Mild fixed inputs do not validate generic RMHD shocks,extreme Lorentz factors or original numerical tables. Pictures show1D space-time fields. Model identifier: srhd. Reference formula: h_b^2-h_a^2=(p_b-p_a)*(h_b/rho_b+h_a/rho_a); v0^2=(p_b-p_a)*(e_b-e_a)/((e_a+p_b)*(e_b+p_a)); shock positions=.5 +/- Vs*t. Published parameters: {"Bx": 0, "energy_includes_rest_mass": true, "gamma": 1.6666666666666667, "grids": [96, 192, 384], "jump_position": 0.5, "opposite_speed": 0.3, "pressure": 0.1, "rho": 1, "spatial_dimension": 1, "time": 0.3}.

## Identity and scope

- Card ID: nma-reference-solution-srhd-collision
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/46
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

相対論的対称衝突：特殊化した二衝撃波Taub参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
