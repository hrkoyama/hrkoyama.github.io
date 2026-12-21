---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Circular Alfven wave: analytic full-state conserved cell means\". gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. Analytic conserved means qualified by independent point-function quadrature. Pressure recovered from averaged U differs from constant pointwise p.1. The selected aligned wave has last observed order1.62943; no exact second-order or general-MHD order claim. Model identifier: mhd. Reference formula: sinc(h)=sin(pi*h)/(pi*h); theta=2*pi*(x-t); (Bybar,Bzbar)=.1*sinc(h)*(cos(theta),sin(theta)); (mybar,mzbar)=-(Bybar,Bzbar); rhobar=Bxbar=1; Ebar=.66. Published parameters: {\"amplitude\": 0.1, \"finest_time_probe_steps\": 1024, \"gamma\": 1.6666666666666667, \"grids\": [32, 64, 128], \"representation\": \"analytic conserved cell means\", \"spatial_dimension\": 1, \"steps\": 512, \"time\": 1}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "circular-alfven-refinement",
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
      "en": "Circular Alfven wave: analytic full-state conserved cell means",
      "ja": "円偏波Alfvén波：全保存変数の解析セル平均"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution circular-alfven-refinement. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation.",
          "ja": "γ=5/3、[0,1]周期、ρ=1、p=.1、Bx=1、振幅.1、速度1、T=1、32/64/128セル。初期値と参照は保存変数の解析セル平均であり、セル平均から復元する圧力は点の定圧と区別します。横磁場と横運動量にはsinc(h)を掛け、E=.66を保ちます。独立Gauss16求積と照合します。図のx–tは1次元空間と保存時刻であり、斜め2次元伝播ではありません。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Official archive SHA verified; selected src/pgen/field_loop.cpp and orszag_tang.cpp, PLM/RK2/output configuration and actual conserved tab headers inspected; not a full Athena code audit",
            "role": "Actually inspected independent engine and fixed initial conditions; finite-grid numerical reference only",
            "title": "Athena++ collaboration (2026), Athena++ official field_loop and orszag_tang problem generators, pinned source",
            "url": "https://github.com/PrincetonUniversity/athena/tree/1395e2f543f4368d448cb1a2cf92ba1f910e3416"
          },
          {
            "note": "Author arXiv PDF selected section2.2 equations13–20,3.3.1–3.3.2 and5.1–5.2 inspected; not the full paper or original experiment replication",
            "role": "Primary CT-contact, magnetic-loop and circular-polarization background; selected sections only",
            "title": "Thomas A. Gardiner and James M. Stone (2005), An unsplit Godunov method for ideal MHD via constrained transport",
            "url": "https://arxiv.org/abs/astro-ph/0501557"
          },
          {
            "note": "Bibliographic metadata checked; publisher full text returned403. This addition did not newly audit original equations or experiments",
            "role": "Original HLLD attribution; implementation inherited from previously validated Atlas source",
            "title": "Takahiro Miyoshi and Kanya Kusano (2005), A multi-state HLL approximate Riemann solver for ideal magnetohydrodynamics",
            "url": "https://doi.org/10.1016/j.jcp.2005.02.017"
          }
        ],
        "components": [
          "rho",
          "mx",
          "my",
          "mz",
          "E",
          "Bx",
          "By",
          "Bz"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "sinc(h)=sin(pi*h)/(pi*h); theta=2*pi*(x-t); (Bybar,Bzbar)=.1*sinc(h)*(cos(theta),sin(theta)); (mybar,mzbar)=-(Bybar,Bzbar); rhobar=Bxbar=1; Ebar=.66.",
        "id": "circular-alfven-refinement",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "mhd",
        "parameters": {
          "amplitude": 0.1,
          "finest_time_probe_steps": 1024,
          "gamma": 1.6666666666666667,
          "grids": [
            32,
            64,
            128
          ],
          "representation": "analytic conserved cell means",
          "spatial_dimension": 1,
          "steps": 512,
          "time": 1
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-mhd-transport/#circular-alfven-refinement",
          "ja": "/numerical-methods-atlas/ja/read/validation-mhd-transport/#circular-alfven-refinement"
        },
        "reference_scope": "Analytic conserved means qualified by independent point-function quadrature. Pressure recovered from averaged U differs from constant pointwise p.1. The selected aligned wave has last observed order1.62943; no exact second-order or general-MHD order claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=ja"
                },
                "id": "circular-alfven-refinement",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hlld",
                  "muscl",
                  "heun"
                ],
                "name": {
                  "en": "Circular Alfven wave: full-state refinement",
                  "ja": "円偏波Alfvén波：全成分の格子収束"
                },
                "scope": {
                  "en": "Evolve all eight conserved variables and compare circular polarization, including nonzero Bz/vz, against analytic cell means.",
                  "ja": "全8保存変数を進め、非零のBz・vzを含む円偏波を解析セル平均と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/mhd-transport/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/circular-alfven/?lang=ja"
            },
            "id": "circular-alfven",
            "image": {
              "caption": {
                "en": "Stored circularly polarized Alfvén-wave comparison.",
                "ja": "保存済み円偏波Alfvén波の誤差・収束比較。"
              },
              "height": 630,
              "sha256": "59a8cd9131e3b5ea278b3bda97b9995f7324315c11c9a6606eb411cca3917e9e",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/mhd-tests/alfven.png",
              "width": 1400
            },
            "name": {
              "en": "Circularly polarized Alfvén wave",
              "ja": "円偏波Alfvén波"
            },
            "note": {
              "en": "gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure.",
              "ja": "γ=5/3、[0,1]周期、ρ=1、p=.1、Bx=1、振幅.1、速度1、T=1、32/64/128セル。初期値と参照は保存変数の解析セル平均であり、セル平均から復元する圧力は点の定圧と区別します。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://github.com/PrincetonUniversity/athena/tree/1395e2f543f4368d448cb1a2cf92ba1f910e3416",
          "https://arxiv.org/abs/astro-ph/0501557",
          "https://doi.org/10.1016/j.jcp.2005.02.017"
        ],
        "title": {
          "en": "Circular Alfven wave: analytic full-state conserved cell means",
          "ja": "円偏波Alfvén波：全保存変数の解析セル平均"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=en#circular-alfven-refinement-en-measurements",
          "ja": "/numerical-methods-atlas/validation/circular-alfven-refinement/?lang=ja#circular-alfven-refinement-ja-measurements"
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
        "pointer": "/cases/37",
        "record_sha256": "d42ff7f3427cb1d6e80d241fef7126960922ab871b07b2a1328b21254472ce9c",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-mhd-transport/#circular-alfven-refinement",
      "ja": "/numerical-methods-atlas/ja/read/validation-mhd-transport/#circular-alfven-refinement"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Circular Alfven wave: analytic full-state conserved cell means\". gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. Analytic conserved means qualified by independent point-function quadrature. Pressure recovered from averaged U differs from constant pointwise p.1. The selected aligned wave has last observed order1.62943; no exact second-order or general-MHD order claim. Model identifier: mhd. Reference formula: sinc(h)=sin(pi*h)/(pi*h); theta=2*pi*(x-t); (Bybar,Bzbar)=.1*sinc(h)*(cos(theta),sin(theta)); (mybar,mzbar)=-(Bybar,Bzbar); rhobar=Bxbar=1; Ebar=.66. Published parameters: {\"amplitude\": 0.1, \"finest_time_probe_steps\": 1024, \"gamma\": 1.6666666666666667, \"grids\": [32, 64, 128], \"representation\": \"analytic conserved cell means\", \"spatial_dimension\": 1, \"steps\": 512, \"time\": 1}.",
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
      "title": "Circular Alfven wave: analytic full-state conserved cell means",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-circular-alfven-refinement"
    },
    "coverage": "Resource metadata for reference-solution circular-alfven-refinement. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_circular_alfven_refinement.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-circular-alfven-refinement-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Circular Alfven wave: analytic full-state conserved cell means\". gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. Analytic conserved means qualified by independent point-function quadrature. Pressure recovered from averaged U differs from constant pointwise p.1. The selected aligned wave has last observed order1.62943; no exact second-order or general-MHD order claim. Model identifier: mhd. Reference formula: sinc(h)=sin(pi*h)/(pi*h); theta=2*pi*(x-t); (Bybar,Bzbar)=.1*sinc(h)*(cos(theta),sin(theta)); (mybar,mzbar)=-(Bybar,Bzbar); rhobar=Bxbar=1; Ebar=.66. Published parameters: {\"amplitude\": 0.1, \"finest_time_probe_steps\": 1024, \"gamma\": 1.6666666666666667, \"grids\": [32, 64, 128], \"representation\": \"analytic conserved cell means\", \"spatial_dimension\": 1, \"steps\": 512, \"time\": 1}.",
        "keywords": [
          "reference-solution",
          "circular-alfven-refinement",
          "円偏波Alfvén波：全保存変数の解析セル平均",
          "Circular Alfven wave: analytic full-state conserved cell means",
          "nma-reference-solution-circular-alfven-refinement"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Circular Alfven wave: analytic full-state conserved cell means",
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
  "id": "nma-reference-solution-circular-alfven-refinement",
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
    "circular-alfven-refinement",
    "円偏波Alfvén波：全保存変数の解析セル平均",
    "Circular Alfven wave: analytic full-state conserved cell means",
    "nma-reference-solution-circular-alfven-refinement"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Circular Alfven wave: analytic full-state conserved cell means",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-circular-alfven-refinement",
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

# Circular Alfven wave: analytic full-state conserved cell means

NaN metadata entry for the reference solution "Circular Alfven wave: analytic full-state conserved cell means". gamma5/3, periodic[0,1], rho1,p.1,Bx1,amplitude.1, speed1,T1,32/64/128 cells. Initialize/reference conserved analytic cell means; pressure recovered from means differs from constant pointwise pressure. Apply sinc(h) to transverse magnetic fields and momenta, retaining E=.66, and qualify against independent Gauss16 quadrature. The x-t picture shows one spatial dimension and saved times, not oblique2D propagation. Analytic conserved means qualified by independent point-function quadrature. Pressure recovered from averaged U differs from constant pointwise p.1. The selected aligned wave has last observed order1.62943; no exact second-order or general-MHD order claim. Model identifier: mhd. Reference formula: sinc(h)=sin(pi*h)/(pi*h); theta=2*pi*(x-t); (Bybar,Bzbar)=.1*sinc(h)*(cos(theta),sin(theta)); (mybar,mzbar)=-(Bybar,Bzbar); rhobar=Bxbar=1; Ebar=.66. Published parameters: {"amplitude": 0.1, "finest_time_probe_steps": 1024, "gamma": 1.6666666666666667, "grids": [32, 64, 128], "representation": "analytic conserved cell means", "spatial_dimension": 1, "steps": 512, "time": 1}.

## Identity and scope

- Card ID: nma-reference-solution-circular-alfven-refinement
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/37
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

円偏波Alfvén波：全保存変数の解析セル平均



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
