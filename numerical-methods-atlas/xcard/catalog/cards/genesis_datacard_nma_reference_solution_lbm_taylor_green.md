---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity\". Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Exact continuous incompressible NS vortex; Fourier divergence/momentum/energy qualifications. Finite-Mach BGK is compared with its continuum limit,not called an exact kinetic solution. Grid/time/Mach refinement is coupled; order uses finestN32/N64pair. Reference type: analytic. Model identifier: navier-stokes. Reference formula: u=U sin(x)cos(y) exp(-2nu t), v=-U cos(x)sin(y) exp(-2nu t); p=U^2 exp(-4nu t)[cos(2x)+cos(2y)]/4. Published parameters: {\"group\": \"lbm-taylor-green\", \"schema_version\": 1, \"tgv\": {\"N\": [24, 32, 64], \"T_over_pi2\": 0.2, \"U\": 0.2, \"amplitude_U\": [0.4, 0.8], \"nu\": 0.1}}."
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
    "legacy_id": "lbm-taylor-green",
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
      "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
      "ja": "LBMのTaylor–Green渦：格子・時間・Mach数が結び付く感度"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution lbm-taylor-green. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density.",
          "ja": "[0,2pi)²、ν.1、基本U.2、N24/32/64、dt=.2dx²、tau.56、T=.2pi²、144/256/1024steps。N32/U.4,.8とN32/U.2/dt=.1dx²/tau.53/512stepsを追加。初期圧力整合rhoを使用。"
        },
        "bounds": [
          [
            0,
            6.283185307179586
          ],
          [
            0,
            6.283185307179586
          ]
        ],
        "citations": [
          {
            "note": "Selected original preprint pp2-7: standard equilibrium, moment-based flat velocity/density boundaries and corner/finite-Mach limitations. No full-paper audit; special d2q9i accuracy is not credited to this standard BGK.",
            "role": "case-method-or-independent-reference",
            "title": "On pressure and velocity flow boundary conditions and bounceback for the lattice Boltzmann BGK model",
            "url": "https://arxiv.org/abs/comp-gas/9611001"
          },
          {
            "note": "Original article sec3 printed410-414 via author-content mirror; quadratic interpolation paths, q=.5, wall correction, momentum exchange and compromised mass conservation. Our two-point linear implementation is separately derived and qualified; original2001BFL full text was inaccessible.",
            "role": "case-method-or-independent-reference",
            "title": "Lattice Boltzmann method for moving boundaries",
            "url": "https://doi.org/10.1016/S0021-9991(02)00022-0"
          }
        ],
        "components": [
          "velocity u",
          "velocity v",
          "pressure"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "u=U sin(x)cos(y) exp(-2nu t), v=-U cos(x)sin(y) exp(-2nu t); p=U^2 exp(-4nu t)[cos(2x)+cos(2y)]/4.",
        "id": "lbm-taylor-green",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "navier-stokes",
        "parameters": {
          "group": "lbm-taylor-green",
          "schema_version": 1,
          "tgv": {
            "N": [
              24,
              32,
              64
            ],
            "T_over_pi2": 0.2,
            "U": 0.2,
            "amplitude_U": [
              0.4,
              0.8
            ],
            "nu": 0.1
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-lbm-taylor-green/#lbm-taylor-green",
          "ja": "/numerical-methods-atlas/ja/read/validation-lbm-taylor-green/#lbm-taylor-green"
        },
        "reference_scope": "Exact continuous incompressible NS vortex; Fourier divergence/momentum/energy qualifications. Finite-Mach BGK is compared with its continuum limit,not called an exact kinetic solution. Grid/time/Mach refinement is coupled; order uses finestN32/N64pair.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/taylor-green/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/taylor-green/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/taylor-green/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/taylor-green/?lang=ja"
                },
                "id": "taylor-green",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/taylor-green.json",
                "kind": "common",
                "method_ids": [
                  "projection"
                ],
                "name": {
                  "en": "Periodic Taylor–Green vortex: velocity, decay and divergence",
                  "ja": "周期Taylor–Green渦：速度・散逸・発散"
                },
                "scope": {
                  "en": "Use existing two-dimensional MAC projection, centered convection and explicit SSPRK2. Compare analytic decaying vortex on 16²/32²/64² grids and halve CFL on the finest grid.",
                  "ja": "既存の2次元MAC投影法・中心対流項・明示SSPRK2を使用。16²/32²/64²で解析的減衰渦と比較し、最細格子はCFL半減でも確認。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=ja"
                },
                "id": "lbm-taylor-green",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-taylor-green/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
                  "ja": "LBM Taylor–Green渦：格子・刻み・Machの結合感度"
                },
                "scope": {
                  "en": "Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe.",
                  "ja": "周期2Dの非線形渦を実際に時間発展し、連続解析場への速度・圧力・エネルギー誤差を保存します。amplitude感度と同格子のcoupled刻み感度も分けて示します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-taylor-green/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/taylor-green/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/taylor-green/?lang=ja"
            },
            "id": "taylor-green",
            "image": {
              "caption": {
                "en": "Stored Taylor–Green velocity and pressure fields.",
                "ja": "保存済みTaylor–Green渦の速度と圧力。"
              },
              "height": 690,
              "sha256": "89d51b4bdc8650fd270de49d92f3109e0d2b0feb27f3e62ae509ea550fe33a19",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/field-taylor-green.png",
              "width": 1575
            },
            "name": {
              "en": "Periodic Taylor–Green vortex",
              "ja": "周期Taylor–Green渦"
            },
            "note": {
              "en": "Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density.",
              "ja": "[0,2pi)²、ν.1、基本U.2、N24/32/64、dt=.2dx²、tau.56、T=.2pi²、144/256/1024steps。N32/U.4,.8とN32/U.2/dt=.1dx²/tau.53/512stepsを追加。初期圧力整合rhoを使用。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/comp-gas/9611001",
          "https://doi.org/10.1016/S0021-9991(02)00022-0"
        ],
        "title": {
          "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
          "ja": "LBMのTaylor–Green渦：格子・時間・Mach数が結び付く感度"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/lbm-taylor-green/?lang=en#lbm-taylor-green-en-measurements",
          "ja": "/numerical-methods-atlas/validation/lbm-taylor-green/?lang=ja#lbm-taylor-green-ja-measurements"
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
        "pointer": "/cases/61",
        "record_sha256": "2aaa6428ff96d5690b691bdf9591895b2737a6e3b4771fd8629939081a2b9654",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-lbm-taylor-green/#lbm-taylor-green",
      "ja": "/numerical-methods-atlas/ja/read/validation-lbm-taylor-green/#lbm-taylor-green"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity\". Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Exact continuous incompressible NS vortex; Fourier divergence/momentum/energy qualifications. Finite-Mach BGK is compared with its continuum limit,not called an exact kinetic solution. Grid/time/Mach refinement is coupled; order uses finestN32/N64pair. Reference type: analytic. Model identifier: navier-stokes. Reference formula: u=U sin(x)cos(y) exp(-2nu t), v=-U cos(x)sin(y) exp(-2nu t); p=U^2 exp(-4nu t)[cos(2x)+cos(2y)]/4. Published parameters: {\"group\": \"lbm-taylor-green\", \"schema_version\": 1, \"tgv\": {\"N\": [24, 32, 64], \"T_over_pi2\": 0.2, \"U\": 0.2, \"amplitude_U\": [0.4, 0.8], \"nu\": 0.1}}.",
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
      "title": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lbm-taylor-green"
    },
    "coverage": "Resource metadata for reference-solution lbm-taylor-green. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_lbm_taylor_green.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-lbm-taylor-green-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity\". Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Exact continuous incompressible NS vortex; Fourier divergence/momentum/energy qualifications. Finite-Mach BGK is compared with its continuum limit,not called an exact kinetic solution. Grid/time/Mach refinement is coupled; order uses finestN32/N64pair. Reference type: analytic. Model identifier: navier-stokes. Reference formula: u=U sin(x)cos(y) exp(-2nu t), v=-U cos(x)sin(y) exp(-2nu t); p=U^2 exp(-4nu t)[cos(2x)+cos(2y)]/4. Published parameters: {\"group\": \"lbm-taylor-green\", \"schema_version\": 1, \"tgv\": {\"N\": [24, 32, 64], \"T_over_pi2\": 0.2, \"U\": 0.2, \"amplitude_U\": [0.4, 0.8], \"nu\": 0.1}}.",
        "keywords": [
          "reference-solution",
          "lbm-taylor-green",
          "LBMのTaylor–Green渦：格子・時間・Mach数が結び付く感度",
          "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
          "nma-reference-solution-lbm-taylor-green"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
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
  "id": "nma-reference-solution-lbm-taylor-green",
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
    "lbm-taylor-green",
    "LBMのTaylor–Green渦：格子・時間・Mach数が結び付く感度",
    "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
    "nma-reference-solution-lbm-taylor-green"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lbm-taylor-green",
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

# LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity

NaN metadata entry for the reference solution "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity". Periodic[0,2pi)²,nu.1,baseU.2,N24/32/64,dt=.2dx²,tau.56,T=.2pi²and144/256/1024steps. Add N32/U.4,.8andN32/U.2/dt=.1dx²/tau.53/512steps. Use pressure-consistent initial density. Exact continuous incompressible NS vortex; Fourier divergence/momentum/energy qualifications. Finite-Mach BGK is compared with its continuum limit,not called an exact kinetic solution. Grid/time/Mach refinement is coupled; order uses finestN32/N64pair. Reference type: analytic. Model identifier: navier-stokes. Reference formula: u=U sin(x)cos(y) exp(-2nu t), v=-U cos(x)sin(y) exp(-2nu t); p=U^2 exp(-4nu t)[cos(2x)+cos(2y)]/4. Published parameters: {"group": "lbm-taylor-green", "schema_version": 1, "tgv": {"N": [24, 32, 64], "T_over_pi2": 0.2, "U": 0.2, "amplitude_U": [0.4, 0.8], "nu": 0.1}}.

## Identity and scope

- Card ID: nma-reference-solution-lbm-taylor-green
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/61
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

LBMのTaylor–Green渦：格子・時間・Mach数が結び付く感度



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
