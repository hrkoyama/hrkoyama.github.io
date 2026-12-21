---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25\". Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals. Integrate continuous L2 error at additional Gauss points and compare final polynomials with the actual published DG at common points. Check weighted mass at every RK stage and quadratic energy at each completed step. A matrix exponential of the same FR operator separately measures RK3 time error and its timestep-halving response. Model identifier: linear-advection. Reference formula: u(x,t)=0.4+sin(2*pi*(x-t)); speed1, period1, T=.25. Published parameters: {\"acceptance\": {\"dg_difference_max\": 2e-10, \"energy_increase_max\": 2e-12, \"finest_l2_max\": 0.0002, \"halving_ratio_max\": 0.3, \"mass_drift_max\": 2e-12, \"p1_order_max\": 2.5, \"p1_order_min\": 1.7, \"p2_order_max\": 3.5, \"p2_order_min\": 2.6, \"time_error_max\": 1e-06, \"transport_change_min\": 0.5}, \"cfl\": 0.15, \"degrees\": [1, 2], \"grids\": [8, 16, 32], \"speed\": 1, \"time\": 0.25}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "fr-periodic-advection",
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
      "en": "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25",
      "ja": "FRとDGの周期正弦移流：平均0.4・T=.25の解析参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution fr-periodic-advection. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
          "ja": "全て無次元。u_t+u_x=0、区間[0,1)、周期境界、初期値0.4+sin(2πx)。解析解は0.4+sin(2π(x−t))。一定の正速度1、均一なアフィン区間要素。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Locally chosen exact field evaluated in every fixed-input run; not an external Nek/PyFR execution.",
            "role": "executed-reference-implementation",
            "title": "Atlas fr.py: analytic translation",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/fr.py"
          }
        ],
        "components": [
          "u"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "u(x,t)=0.4+sin(2*pi*(x-t)); speed1, period1, T=.25.",
        "id": "fr-periodic-advection",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "linear-advection",
        "parameters": {
          "acceptance": {
            "dg_difference_max": 2e-10,
            "energy_increase_max": 2e-12,
            "finest_l2_max": 0.0002,
            "halving_ratio_max": 0.3,
            "mass_drift_max": 2e-12,
            "p1_order_max": 2.5,
            "p1_order_min": 1.7,
            "p2_order_max": 3.5,
            "p2_order_min": 2.6,
            "time_error_max": 1e-06,
            "transport_change_min": 0.5
          },
          "cfl": 0.15,
          "degrees": [
            1,
            2
          ],
          "grids": [
            8,
            16,
            32
          ],
          "speed": 1,
          "time": 0.25
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/flux-reconstruction/",
          "ja": "/numerical-methods-atlas/ja/read/flux-reconstruction/"
        },
        "reference_scope": "Integrate continuous L2 error at additional Gauss points and compare final polynomials with the actual published DG at common points. Check weighted mass at every RK stage and quadratic energy at each completed step. A matrix exponential of the same FR operator separately measures RK3 time error and its timestep-halving response.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-sine/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-sine/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/advection-sine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/advection-sine/?lang=ja"
                },
                "id": "advection-sine",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/advection-sine.json",
                "kind": "common",
                "method_ids": [
                  "upwind"
                ],
                "name": {
                  "en": "Periodic sine advection: upwind and analytic transport",
                  "ja": "周期正弦波の線形移流：風上法と解析解"
                },
                "scope": {
                  "en": "Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values.",
                  "ja": "長さ1の周期区間でq_t+a q_x=0を1周期進め、64/128点の1次風上法を平行移動した正弦波と比較する。計算値、解析値、誤差をCSVへ出す。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/weno-critical-epsilon/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/weno-critical-epsilon/?lang=ja"
                },
                "id": "weno-critical-epsilon",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/weno-critical/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "weno-js",
                  "weno-z",
                  "rk4"
                ],
                "name": {
                  "en": "WENO-JS/Z: fixed critical-point and epsilon comparison",
                  "ja": "WENO-JS／Z：臨界点とεの固定比較"
                },
                "scope": {
                  "en": "Compare WENO5 JS and Z power-two weights from the same cell means, then evolve actual periodic transport. Retain three regularity classes, three epsilon choices, fixed grids and separate halved-time-step diagnostics.",
                  "ja": "同じセル平均からのWENO5再構成と実際の周期輸送で、JS重みとZ二乗重みを比較します。3種類の臨界性、3種類のε、固定格子と時間刻み半減を分けて保存します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/weno-critical/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=ja"
                },
                "id": "fr-periodic-advection",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "flux-reconstruction",
                  "dg"
                ],
                "name": {
                  "en": "1D periodic FR advection: Radau correction and published DG comparison",
                  "ja": "FR法の1D周期移流：Radau補正と既存DGの比較"
                },
                "scope": {
                  "en": "Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.",
                  "ja": "0.4+sin(2πx)をT=.25まで移流。Gauss点・Radau補正のFRと既存のmodal DGをp=1/2、8/16/32セルで実行し、誤差・質量・時間積分誤差を測ります。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-sine/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-sine/?lang=ja"
            },
            "id": "advection-sine",
            "image": {
              "caption": {
                "en": "Stored CIP, linear-interpolation and exact advection profiles.",
                "ja": "保存済みのCIP・線形補間・厳密な移流波形。"
              },
              "height": 494,
              "sha256": "dbb022150fee1472e54b24dfd3f01363bcfd3998f7e21da9dad6f30e4d224f0a",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/advection-sine.png",
              "width": 832
            },
            "name": {
              "en": "Periodic sine-wave advection",
              "ja": "周期正弦波の線形移流"
            },
            "note": {
              "en": "Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
              "ja": "全て無次元。u_t+u_x=0、区間[0,1)、周期境界、初期値0.4+sin(2πx)。解析解は0.4+sin(2π(x−t))。一定の正速度1、均一なアフィン区間要素。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/fr.py"
        ],
        "title": {
          "en": "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25",
          "ja": "FRとDGの周期正弦移流：平均0.4・T=.25の解析参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/fr-periodic-advection/?lang=en",
          "ja": "/numerical-methods-atlas/validation/fr-periodic-advection/?lang=ja"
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
        "pointer": "/cases/34",
        "record_sha256": "024851a0eadda076318993a5126ae05144fce76a5902ab0de44d0098cf742691",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/flux-reconstruction/",
      "ja": "/numerical-methods-atlas/ja/read/flux-reconstruction/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25\". Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals. Integrate continuous L2 error at additional Gauss points and compare final polynomials with the actual published DG at common points. Check weighted mass at every RK stage and quadratic energy at each completed step. A matrix exponential of the same FR operator separately measures RK3 time error and its timestep-halving response. Model identifier: linear-advection. Reference formula: u(x,t)=0.4+sin(2*pi*(x-t)); speed1, period1, T=.25. Published parameters: {\"acceptance\": {\"dg_difference_max\": 2e-10, \"energy_increase_max\": 2e-12, \"finest_l2_max\": 0.0002, \"halving_ratio_max\": 0.3, \"mass_drift_max\": 2e-12, \"p1_order_max\": 2.5, \"p1_order_min\": 1.7, \"p2_order_max\": 3.5, \"p2_order_min\": 2.6, \"time_error_max\": 1e-06, \"transport_change_min\": 0.5}, \"cfl\": 0.15, \"degrees\": [1, 2], \"grids\": [8, 16, 32], \"speed\": 1, \"time\": 0.25}.",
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
      "title": "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fr-periodic-advection"
    },
    "coverage": "Resource metadata for reference-solution fr-periodic-advection. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_fr_periodic_advection.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-fr-periodic-advection-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25\". Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals. Integrate continuous L2 error at additional Gauss points and compare final polynomials with the actual published DG at common points. Check weighted mass at every RK stage and quadratic energy at each completed step. A matrix exponential of the same FR operator separately measures RK3 time error and its timestep-halving response. Model identifier: linear-advection. Reference formula: u(x,t)=0.4+sin(2*pi*(x-t)); speed1, period1, T=.25. Published parameters: {\"acceptance\": {\"dg_difference_max\": 2e-10, \"energy_increase_max\": 2e-12, \"finest_l2_max\": 0.0002, \"halving_ratio_max\": 0.3, \"mass_drift_max\": 2e-12, \"p1_order_max\": 2.5, \"p1_order_min\": 1.7, \"p2_order_max\": 3.5, \"p2_order_min\": 2.6, \"time_error_max\": 1e-06, \"transport_change_min\": 0.5}, \"cfl\": 0.15, \"degrees\": [1, 2], \"grids\": [8, 16, 32], \"speed\": 1, \"time\": 0.25}.",
        "keywords": [
          "reference-solution",
          "fr-periodic-advection",
          "FRとDGの周期正弦移流：平均0.4・T=.25の解析参照",
          "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25",
          "nma-reference-solution-fr-periodic-advection"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25",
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
  "id": "nma-reference-solution-fr-periodic-advection",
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
    "fr-periodic-advection",
    "FRとDGの周期正弦移流：平均0.4・T=.25の解析参照",
    "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25",
    "nma-reference-solution-fr-periodic-advection"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fr-periodic-advection",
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

# FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25

NaN metadata entry for the reference solution "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25". Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals. Integrate continuous L2 error at additional Gauss points and compare final polynomials with the actual published DG at common points. Check weighted mass at every RK stage and quadratic energy at each completed step. A matrix exponential of the same FR operator separately measures RK3 time error and its timestep-halving response. Model identifier: linear-advection. Reference formula: u(x,t)=0.4+sin(2*pi*(x-t)); speed1, period1, T=.25. Published parameters: {"acceptance": {"dg_difference_max": 2e-10, "energy_increase_max": 2e-12, "finest_l2_max": 0.0002, "halving_ratio_max": 0.3, "mass_drift_max": 2e-12, "p1_order_max": 2.5, "p1_order_min": 1.7, "p2_order_max": 3.5, "p2_order_min": 2.6, "time_error_max": 1e-06, "transport_change_min": 0.5}, "cfl": 0.15, "degrees": [1, 2], "grids": [8, 16, 32], "speed": 1, "time": 0.25}.

## Identity and scope

- Card ID: nma-reference-solution-fr-periodic-advection
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/34
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

FRとDGの周期正弦移流：平均0.4・T=.25の解析参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
