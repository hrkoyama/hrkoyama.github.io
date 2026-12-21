---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"ALE: analytic moving-cell integrals and separate time reference\". Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Integrate q(x,t)=1+.2sin[2pi(x-.7t)] between the actual saved primary faces. Separately record geometry error against analytic face positions. Time checks use independent DOP853 at two tolerances for the same FV ODE. Distinguish analytic continuous moving-cell integrals from a time-only independent reference of the same semidiscrete system. Actual nonuniform moving volumes evolve, but this remains a1D scalar problem; its x-t image does not validate2D fluid dynamics or Euler/remap. Model identifier: ale-scalar-transport. Reference formula: x(xi,t)=xi+.2*sin(2*pi*xi)*sin(2*pi*t)/(2*pi); m_i=integral_[x_i,x_(i+1)](1+.2*sin(2*pi*(x-.7*t)))dx. Published parameters: {\"grids\": [40, 80, 160], \"mesh_motion_amplitude\": 0.2, \"spatial_dimension\": 1, \"speed\": 0.7, \"time\": 1, \"time_probe_final_time\": 0.25, \"time_probe_grid\": 40, \"time_probe_steps\": [32, 64, 128]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "ale-nonuniform-transport",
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
      "en": "ALE: analytic moving-cell integrals and separate time reference",
      "ja": "ALE：実際の移動セル上の解析積分と時間参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution ale-nonuniform-transport. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Integrate q(x,t)=1+.2sin[2pi(x-.7t)] between the actual saved primary faces. Separately record geometry error against analytic face positions. Time checks use independent DOP853 at two tolerances for the same FV ODE.",
          "ja": "周期[0,1]、速度.7、q0=1+.2sin(2pi x)、面速度w=.2sin(2pi xi)cos(2pi t)、N40/80/160、T1。時間比較N40,T.25,32/64/128step。解析解q(x,t)=1+.2sin[2π(x−.7t)]を、主計算が保存した実際の面位置の間で積分します。解析面位置との幾何誤差を別記し、時間検査は同じFV ODEを二公差の独立DOP853で解きます。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "NASA TM89890 grid-velocity and GCL discussion around equation11/printedp5 inspected. It attributes GCL to Thomas/Lombard. Original1979 paper not read; no airfoil algorithm or code reproduced. Our 1D scalar moving-volume/Heun derivation is independent.",
            "role": "selected-primary-reference-context",
            "title": "Dennis L. Huff (1987), Numerical Simulations of Unsteady, Viscous, Transonic Flow Over Isolated and Cascaded Airfoils Using a Deforming Grid",
            "url": "https://ntrs.nasa.gov/api/citations/19870015002/downloads/19870015002.pdf"
          }
        ],
        "components": [
          "q",
          "cell mass",
          "moving face position"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "x(xi,t)=xi+.2*sin(2*pi*xi)*sin(2*pi*t)/(2*pi); m_i=integral_[x_i,x_(i+1)](1+.2*sin(2*pi*(x-.7*t)))dx.",
        "id": "ale-nonuniform-transport",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "ale-scalar-transport",
        "parameters": {
          "grids": [
            40,
            80,
            160
          ],
          "mesh_motion_amplitude": 0.2,
          "spatial_dimension": 1,
          "speed": 0.7,
          "time": 1,
          "time_probe_final_time": 0.25,
          "time_probe_grid": 40,
          "time_probe_steps": [
            32,
            64,
            128
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-moving-waves/#ale-nonuniform-transport",
          "ja": "/numerical-methods-atlas/ja/read/validation-moving-waves/#ale-nonuniform-transport"
        },
        "reference_scope": "Distinguish analytic continuous moving-cell integrals from a time-only independent reference of the same semidiscrete system. Actual nonuniform moving volumes evolve, but this remains a1D scalar problem; its x-t image does not validate2D fluid dynamics or Euler/remap.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/ale-nonuniform-transport/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/ale-nonuniform-transport/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=ja"
                },
                "id": "ale-nonuniform-transport",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "ale",
                  "upwind",
                  "heun"
                ],
                "name": {
                  "en": "ALE scalar transport on genuinely nonuniform moving cells",
                  "ja": "非一様移動格子で実際に運ぶALEスカラー"
                },
                "scope": {
                  "en": "Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check.",
                  "ja": "質量と格子面位置を同じHeun段で更新し、一様GCLだけでなく非一様な解析波を運びます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/ale-nonuniform-transport/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/ale-nonuniform-transport/?lang=ja"
            },
            "id": "ale-nonuniform-transport",
            "image": {
              "caption": {
                "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
              },
              "height": 608,
              "sha256": "9d478cec0c80d34b7ea186af511711f8d0fff239eb9e2db18b3b6027563766be",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport-preview.png",
              "width": 960
            },
            "name": {
              "en": "ALE scalar transport on genuinely nonuniform moving cells",
              "ja": "非一様移動格子で実際に運ぶALEスカラー"
            },
            "note": {
              "en": "First-stage1D prescribed mesh motion. The x–t image is not2D physics; Euler Lagrange/remap and Saltzman piston remain future work.",
              "ja": "1D指定格子運動の第一段階です。図のx–tは2D物理計算ではなく、Euler Lagrange/remapやSaltzmanピストンは未実装の後続課題。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://ntrs.nasa.gov/api/citations/19870015002/downloads/19870015002.pdf"
        ],
        "title": {
          "en": "ALE: analytic moving-cell integrals and separate time reference",
          "ja": "ALE：実際の移動セル上の解析積分と時間参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=en#ale-nonuniform-transport-en-measurements",
          "ja": "/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=ja#ale-nonuniform-transport-ja-measurements"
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
        "pointer": "/cases/40",
        "record_sha256": "d8e6941237d336352a2fb36c9cd7d0574df75d4917b6d032cb5daa133a7db121",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-moving-waves/#ale-nonuniform-transport",
      "ja": "/numerical-methods-atlas/ja/read/validation-moving-waves/#ale-nonuniform-transport"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"ALE: analytic moving-cell integrals and separate time reference\". Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Integrate q(x,t)=1+.2sin[2pi(x-.7t)] between the actual saved primary faces. Separately record geometry error against analytic face positions. Time checks use independent DOP853 at two tolerances for the same FV ODE. Distinguish analytic continuous moving-cell integrals from a time-only independent reference of the same semidiscrete system. Actual nonuniform moving volumes evolve, but this remains a1D scalar problem; its x-t image does not validate2D fluid dynamics or Euler/remap. Model identifier: ale-scalar-transport. Reference formula: x(xi,t)=xi+.2*sin(2*pi*xi)*sin(2*pi*t)/(2*pi); m_i=integral_[x_i,x_(i+1)](1+.2*sin(2*pi*(x-.7*t)))dx. Published parameters: {\"grids\": [40, 80, 160], \"mesh_motion_amplitude\": 0.2, \"spatial_dimension\": 1, \"speed\": 0.7, \"time\": 1, \"time_probe_final_time\": 0.25, \"time_probe_grid\": 40, \"time_probe_steps\": [32, 64, 128]}.",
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
      "title": "ALE: analytic moving-cell integrals and separate time reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-ale-nonuniform-transport"
    },
    "coverage": "Resource metadata for reference-solution ale-nonuniform-transport. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_ale_nonuniform_transport.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-ale-nonuniform-transport-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"ALE: analytic moving-cell integrals and separate time reference\". Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Integrate q(x,t)=1+.2sin[2pi(x-.7t)] between the actual saved primary faces. Separately record geometry error against analytic face positions. Time checks use independent DOP853 at two tolerances for the same FV ODE. Distinguish analytic continuous moving-cell integrals from a time-only independent reference of the same semidiscrete system. Actual nonuniform moving volumes evolve, but this remains a1D scalar problem; its x-t image does not validate2D fluid dynamics or Euler/remap. Model identifier: ale-scalar-transport. Reference formula: x(xi,t)=xi+.2*sin(2*pi*xi)*sin(2*pi*t)/(2*pi); m_i=integral_[x_i,x_(i+1)](1+.2*sin(2*pi*(x-.7*t)))dx. Published parameters: {\"grids\": [40, 80, 160], \"mesh_motion_amplitude\": 0.2, \"spatial_dimension\": 1, \"speed\": 0.7, \"time\": 1, \"time_probe_final_time\": 0.25, \"time_probe_grid\": 40, \"time_probe_steps\": [32, 64, 128]}.",
        "keywords": [
          "reference-solution",
          "ale-nonuniform-transport",
          "ALE：実際の移動セル上の解析積分と時間参照",
          "ALE: analytic moving-cell integrals and separate time reference",
          "nma-reference-solution-ale-nonuniform-transport"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "ALE: analytic moving-cell integrals and separate time reference",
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
  "id": "nma-reference-solution-ale-nonuniform-transport",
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
    "ale-nonuniform-transport",
    "ALE：実際の移動セル上の解析積分と時間参照",
    "ALE: analytic moving-cell integrals and separate time reference",
    "nma-reference-solution-ale-nonuniform-transport"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "ALE: analytic moving-cell integrals and separate time reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-ale-nonuniform-transport",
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

# ALE: analytic moving-cell integrals and separate time reference

NaN metadata entry for the reference solution "ALE: analytic moving-cell integrals and separate time reference". Periodic unit interval, speed.7,q0=1+.2sin(2pi x), grid speed .2sin(2pi xi)cos(2pi t),N40/80/160,T1. Separate N40,T.25 time series32/64/128steps. Integrate q(x,t)=1+.2sin[2pi(x-.7t)] between the actual saved primary faces. Separately record geometry error against analytic face positions. Time checks use independent DOP853 at two tolerances for the same FV ODE. Distinguish analytic continuous moving-cell integrals from a time-only independent reference of the same semidiscrete system. Actual nonuniform moving volumes evolve, but this remains a1D scalar problem; its x-t image does not validate2D fluid dynamics or Euler/remap. Model identifier: ale-scalar-transport. Reference formula: x(xi,t)=xi+.2*sin(2*pi*xi)*sin(2*pi*t)/(2*pi); m_i=integral_[x_i,x_(i+1)](1+.2*sin(2*pi*(x-.7*t)))dx. Published parameters: {"grids": [40, 80, 160], "mesh_motion_amplitude": 0.2, "spatial_dimension": 1, "speed": 0.7, "time": 1, "time_probe_final_time": 0.25, "time_probe_grid": 40, "time_probe_steps": [32, 64, 128]}.

## Identity and scope

- Card ID: nma-reference-solution-ale-nonuniform-transport
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/40
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

ALE：実際の移動セル上の解析積分と時間参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
