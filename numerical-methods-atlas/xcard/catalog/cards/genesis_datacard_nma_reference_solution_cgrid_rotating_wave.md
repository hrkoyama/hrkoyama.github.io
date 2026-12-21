---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"C-grid: continuous Fourier solution and discrete-symbol exponential\". Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes. Evolve eta0=.01cos[2pi(x+2y)],u0=v0=0 with separate continuous3x3 Fourier-operator and discrete3x3-symbol exponentials. The primary actually advances2D staggered fields. Analytic/linear-algebra references separate continuous-PDE spatial error from discrete-operator time error. Exponentiating the same discrete matrix is not a second spatial PDE engine. Zero-mode inertia and discrete geostrophic balance are separate diagnostics; no nonlinear, spherical or global Williamson claim. Reference type: analytic. Model identifier: linear-rotating-shallow-water. Reference formula: Q(t)=exp(t*L)Q0; ktilde=2*sin(k*h/2)/h; ltilde=2*sin(l*h/2)/h; C=cos(k*h/2)*cos(l*h/2); g=H=f=1. Published parameters: {\"coriolis\": 1, \"gravity\": 1, \"grids\": [16, 32, 64], \"height_amplitude\": 0.01, \"integer_mode\": [1, 2], \"mean_depth\": 1, \"time\": 0.5, \"time_probe_grid\": 16, \"time_probe_steps\": [16, 32, 64]}."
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
    "legacy_id": "cgrid-rotating-wave",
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
      "en": "C-grid: continuous Fourier solution and discrete-symbol exponential",
      "ja": "C-grid：連続Fourier解と離散記号の行列指数"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution cgrid-rotating-wave. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes. Evolve eta0=.01cos[2pi(x+2y)],u0=v0=0 with separate continuous3x3 Fourier-operator and discrete3x3-symbol exponentials. The primary actually advances2D staggered fields.",
          "ja": "線形f-plane、g=H=f=1、周期単位正方形、(k,l)=(1,2)、eta振幅.01、N16/32/64,T.5。別の固定N16時間系列、zero-modeと離散geostrophic診断。η₀=.01cos[2π(x+2y)]、u₀=v₀=0を、連続3×3 Fourier作用素と離散3×3記号の行列指数で別々に発展させます。主計算は実際の2次元staggered場を時間更新します。"
        },
        "bounds": [
          [
            0,
            1
          ],
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Governing linear equations, energy adjoints and AppendixB quadrilateral standard-C symbols/eq19–21 inspected. Use standard square C-grid only, not the paper triangular mimetic schemes. No global Williamson test or original code run.",
            "role": "selected-primary-reference-context",
            "title": "P. Korn and S. Danilov, Elementary dispersion analysis of some mimetic discretizations on triangular C-grids",
            "url": "https://epic.awi.de/id/eprint/42760/1/c-grid_jcp_v5-1.pdf"
          }
        ],
        "components": [
          "eta",
          "staggered u",
          "staggered v"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "Q(t)=exp(t*L)Q0; ktilde=2*sin(k*h/2)/h; ltilde=2*sin(l*h/2)/h; C=cos(k*h/2)*cos(l*h/2); g=H=f=1.",
        "id": "cgrid-rotating-wave",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "linear-rotating-shallow-water",
        "parameters": {
          "coriolis": 1,
          "gravity": 1,
          "grids": [
            16,
            32,
            64
          ],
          "height_amplitude": 0.01,
          "integer_mode": [
            1,
            2
          ],
          "mean_depth": 1,
          "time": 0.5,
          "time_probe_grid": 16,
          "time_probe_steps": [
            16,
            32,
            64
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-moving-waves/#cgrid-rotating-wave",
          "ja": "/numerical-methods-atlas/ja/read/validation-moving-waves/#cgrid-rotating-wave"
        },
        "reference_scope": "Analytic/linear-algebra references separate continuous-PDE spatial error from discrete-operator time error. Exponentiating the same discrete matrix is not a second spatial PDE engine. Zero-mode inertia and discrete geostrophic balance are separate diagnostics; no nonlinear, spherical or global Williamson claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cgrid-rotating-wave/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cgrid-rotating-wave/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=ja"
                },
                "id": "cgrid-rotating-wave",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "centered-difference",
                  "rk4"
                ],
                "name": {
                  "en": "Actual2D C-grid rotating shallow-water time advance",
                  "ja": "2D C-grid回転浅水波の実時間発展"
                },
                "scope": {
                  "en": "Time-advance actual2D staggered fields and distinguish continuous-wave references from semidiscrete symbols.",
                  "ja": "実際の2D staggered場を時間積分し、連続波と離散symbolの参照を分けて比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cgrid-rotating-wave/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cgrid-rotating-wave/?lang=ja"
            },
            "id": "cgrid-rotating-wave",
            "image": {
              "caption": {
                "en": "Validation preview from actual saved PDE arrays and fixed-input refinement measurements.",
                "ja": "実際に保存した計算配列と固定入力の収束指標から描いた検証図。"
              },
              "height": 608,
              "sha256": "363d1ee6a1c02f5fbfff257511b85cc00ef5cf80817cc265eb866847f5609a4c",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave-preview.png",
              "width": 960
            },
            "name": {
              "en": "Actual2D C-grid rotating shallow-water time advance",
              "ja": "2D C-grid回転浅水波の実時間発展"
            },
            "note": {
              "en": "Linear planar periodic square only. Nonlinear SWE,PV,spherical dynamics and Williamson tests remain future work.",
              "ja": "線形・平面・周期squareの限定例。非線形浅水、PV・球面格子・全球dynamical coreやWilliamsonは未実装の後続課題。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://epic.awi.de/id/eprint/42760/1/c-grid_jcp_v5-1.pdf"
        ],
        "title": {
          "en": "C-grid: continuous Fourier solution and discrete-symbol exponential",
          "ja": "C-grid：連続Fourier解と離散記号の行列指数"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=en#cgrid-rotating-wave-en-measurements",
          "ja": "/numerical-methods-atlas/validation/cgrid-rotating-wave/?lang=ja#cgrid-rotating-wave-ja-measurements"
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
        "pointer": "/cases/41",
        "record_sha256": "fe6263f9b91478a013f44939b4457c64b59e36cd6e7abe8d313d6052bddc34bd",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-moving-waves/#cgrid-rotating-wave",
      "ja": "/numerical-methods-atlas/ja/read/validation-moving-waves/#cgrid-rotating-wave"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"C-grid: continuous Fourier solution and discrete-symbol exponential\". Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes. Evolve eta0=.01cos[2pi(x+2y)],u0=v0=0 with separate continuous3x3 Fourier-operator and discrete3x3-symbol exponentials. The primary actually advances2D staggered fields. Analytic/linear-algebra references separate continuous-PDE spatial error from discrete-operator time error. Exponentiating the same discrete matrix is not a second spatial PDE engine. Zero-mode inertia and discrete geostrophic balance are separate diagnostics; no nonlinear, spherical or global Williamson claim. Reference type: analytic. Model identifier: linear-rotating-shallow-water. Reference formula: Q(t)=exp(t*L)Q0; ktilde=2*sin(k*h/2)/h; ltilde=2*sin(l*h/2)/h; C=cos(k*h/2)*cos(l*h/2); g=H=f=1. Published parameters: {\"coriolis\": 1, \"gravity\": 1, \"grids\": [16, 32, 64], \"height_amplitude\": 0.01, \"integer_mode\": [1, 2], \"mean_depth\": 1, \"time\": 0.5, \"time_probe_grid\": 16, \"time_probe_steps\": [16, 32, 64]}.",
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
      "title": "C-grid: continuous Fourier solution and discrete-symbol exponential",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-cgrid-rotating-wave"
    },
    "coverage": "Resource metadata for reference-solution cgrid-rotating-wave. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_cgrid_rotating_wave.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-cgrid-rotating-wave-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"C-grid: continuous Fourier solution and discrete-symbol exponential\". Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes. Evolve eta0=.01cos[2pi(x+2y)],u0=v0=0 with separate continuous3x3 Fourier-operator and discrete3x3-symbol exponentials. The primary actually advances2D staggered fields. Analytic/linear-algebra references separate continuous-PDE spatial error from discrete-operator time error. Exponentiating the same discrete matrix is not a second spatial PDE engine. Zero-mode inertia and discrete geostrophic balance are separate diagnostics; no nonlinear, spherical or global Williamson claim. Reference type: analytic. Model identifier: linear-rotating-shallow-water. Reference formula: Q(t)=exp(t*L)Q0; ktilde=2*sin(k*h/2)/h; ltilde=2*sin(l*h/2)/h; C=cos(k*h/2)*cos(l*h/2); g=H=f=1. Published parameters: {\"coriolis\": 1, \"gravity\": 1, \"grids\": [16, 32, 64], \"height_amplitude\": 0.01, \"integer_mode\": [1, 2], \"mean_depth\": 1, \"time\": 0.5, \"time_probe_grid\": 16, \"time_probe_steps\": [16, 32, 64]}.",
        "keywords": [
          "reference-solution",
          "cgrid-rotating-wave",
          "C-grid：連続Fourier解と離散記号の行列指数",
          "C-grid: continuous Fourier solution and discrete-symbol exponential",
          "nma-reference-solution-cgrid-rotating-wave"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "C-grid: continuous Fourier solution and discrete-symbol exponential",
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
  "id": "nma-reference-solution-cgrid-rotating-wave",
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
    "cgrid-rotating-wave",
    "C-grid：連続Fourier解と離散記号の行列指数",
    "C-grid: continuous Fourier solution and discrete-symbol exponential",
    "nma-reference-solution-cgrid-rotating-wave"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "C-grid: continuous Fourier solution and discrete-symbol exponential",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-cgrid-rotating-wave",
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

# C-grid: continuous Fourier solution and discrete-symbol exponential

NaN metadata entry for the reference solution "C-grid: continuous Fourier solution and discrete-symbol exponential". Linear f-plane,g=H=f=1, periodic unit square, mode(1,2),height amplitude.01,N16/32/64,T.5. Separate N16 time refinement, zero-mode and discrete geostrophic probes. Evolve eta0=.01cos[2pi(x+2y)],u0=v0=0 with separate continuous3x3 Fourier-operator and discrete3x3-symbol exponentials. The primary actually advances2D staggered fields. Analytic/linear-algebra references separate continuous-PDE spatial error from discrete-operator time error. Exponentiating the same discrete matrix is not a second spatial PDE engine. Zero-mode inertia and discrete geostrophic balance are separate diagnostics; no nonlinear, spherical or global Williamson claim. Reference type: analytic. Model identifier: linear-rotating-shallow-water. Reference formula: Q(t)=exp(t*L)Q0; ktilde=2*sin(k*h/2)/h; ltilde=2*sin(l*h/2)/h; C=cos(k*h/2)*cos(l*h/2); g=H=f=1. Published parameters: {"coriolis": 1, "gravity": 1, "grids": [16, 32, 64], "height_amplitude": 0.01, "integer_mode": [1, 2], "mean_depth": 1, "time": 0.5, "time_probe_grid": 16, "time_probe_steps": [16, 32, 64]}.

## Identity and scope

- Card ID: nma-reference-solution-cgrid-rotating-wave
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/41
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

C-grid：連続Fourier解と離散記号の行列指数



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
