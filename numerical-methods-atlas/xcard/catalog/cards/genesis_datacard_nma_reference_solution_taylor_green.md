---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Viscous flow / 2D Taylor–Green\". Periodic [0,2π]²; unit density; viscosity 0.1; zero mean pressure. Web profile is an x-slice at y=π/4. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: incompressible Navier–Stokes. Reference formula: (u,v)=(sin x cos y,−cos x sin y)e^(−2νt); p=(cos 2x+cos 2y)e^(−4νt)/4. Published parameters: {\"viscosity\": 0.1}."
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
    "legacy_id": "taylor-green",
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
      "en": "Viscous flow / 2D Taylor–Green",
      "ja": "粘性流／2次元Taylor–Green渦"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution taylor-green. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Periodic [0,2π]²; unit density; viscosity 0.1; zero mean pressure. Web profile is an x-slice at y=π/4.",
          "ja": "周期領域[0,2π]²、単位密度、動粘性係数0.1、圧力平均ゼロ。Webではy=π/4のx方向断面を表示します。"
        },
        "bounds": [
          [
            0.0,
            6.283185307179586
          ],
          [
            0.0,
            6.283185307179586
          ]
        ],
        "citations": [
          {
            "note": "Inherited current bibliography metadata: Original publisher record and author-hosted original checked. Projection source; the independent periodic MAC/SSPRK2 demonstration is not the original boundary/time algorithm. No new full-text reading in this migration; this source is not claimed as the original exact solution.",
            "role": "numerical-method",
            "title": "Chorin, Alexandre Joel (1968), Numerical solution of the Navier-Stokes equations",
            "url": "https://doi.org/10.1090/S0025-5718-1968-0242392-2"
          }
        ],
        "components": [
          "u",
          "v",
          "p"
        ],
        "dimension": 2,
        "field_type": "velocity and pressure",
        "formula": "(u,v)=(sin x cos y,−cos x sin y)e^(−2νt); p=(cos 2x+cos 2y)e^(−4νt)/4",
        "id": "taylor-green",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "incompressible Navier–Stokes",
        "parameters": {
          "viscosity": 0.1
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/reference-solutions/",
          "ja": "/numerical-methods-atlas/ja/read/reference-solutions/"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "class": "continuous-exact",
          "fixed_parameters": {
            "viscosity": 0.1
          },
          "historical_original_solution_verified": false,
          "sampling": {
            "en": "Saved point profile at 401 x coordinates on [0.0, 6.283185307179586], t=0.5. Components: u, v, p. Conserved cell averages are a distinct evaluation. The two-dimensional field is displayed only as the x-slice at y=pi/4.",
            "ja": "保存済みのx方向401点、範囲[0.0, 6.283185307179586]、時刻t=0.5での点値です。保存量のセル平均とは区別します。 2次元の式のうち、表示はy=π/4のx断面だけです。"
          }
        },
        "reference_scope": "Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed.",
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
              "en": "The analytic model shares ν=0.1 and periodic [0,2π]², but the card displays an x-slice at y=π/4, not full 2D velocity/pressure or mesh-error arrays.",
              "ja": "同じν=0.1・周期[0,2π]²の解析モデルですが、参照カードはy=π/4のx断面表示です。2次元速度・圧力場や格子誤差の配列とは一致しません。"
            },
            "relation": "related-model"
          }
        ],
        "sampling_note": {
          "en": "Taylor–Green: x-slice at y = π/4. These are point values, not two-dimensional cell averages.",
          "ja": "Taylor–Green：y = π/4のx方向断面です。2次元セル平均ではなく点値を表示します。"
        },
        "sources": [
          "https://doi.org/10.1090/S0025-5718-1968-0242392-2"
        ],
        "title": {
          "en": "Viscous flow / 2D Taylor–Green",
          "ja": "粘性流／2次元Taylor–Green渦"
        },
        "view": {
          "en": "/numerical-methods-atlas/?lang=en#/exact-solutions?case=taylor-green",
          "ja": "/numerical-methods-atlas/?lang=ja#/exact-solutions?case=taylor-green"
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
        "pointer": "/cases/17",
        "record_sha256": "8b1fd5a1f4b0bf696776be8f4dfebe90b280fb994f1c87354fca46d4452a5471",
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
  "description": "NaN metadata entry for the reference solution \"Viscous flow / 2D Taylor–Green\". Periodic [0,2π]²; unit density; viscosity 0.1; zero mean pressure. Web profile is an x-slice at y=π/4. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: incompressible Navier–Stokes. Reference formula: (u,v)=(sin x cos y,−cos x sin y)e^(−2νt); p=(cos 2x+cos 2y)e^(−4νt)/4. Published parameters: {\"viscosity\": 0.1}.",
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
      "title": "Viscous flow / 2D Taylor–Green",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-taylor-green"
    },
    "coverage": "Resource metadata for reference-solution taylor-green. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_taylor_green.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-taylor-green-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Viscous flow / 2D Taylor–Green\". Periodic [0,2π]²; unit density; viscosity 0.1; zero mean pressure. Web profile is an x-slice at y=π/4. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: incompressible Navier–Stokes. Reference formula: (u,v)=(sin x cos y,−cos x sin y)e^(−2νt); p=(cos 2x+cos 2y)e^(−4νt)/4. Published parameters: {\"viscosity\": 0.1}.",
        "keywords": [
          "reference-solution",
          "taylor-green",
          "粘性流／2次元Taylor–Green渦",
          "Viscous flow / 2D Taylor–Green",
          "nma-reference-solution-taylor-green"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Viscous flow / 2D Taylor–Green",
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
  "id": "nma-reference-solution-taylor-green",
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
    "taylor-green",
    "粘性流／2次元Taylor–Green渦",
    "Viscous flow / 2D Taylor–Green",
    "nma-reference-solution-taylor-green"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Viscous flow / 2D Taylor–Green",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-taylor-green",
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

# Viscous flow / 2D Taylor–Green

NaN metadata entry for the reference solution "Viscous flow / 2D Taylor–Green". Periodic [0,2π]²; unit density; viscosity 0.1; zero mean pressure. Web profile is an x-slice at y=π/4. Immutable historical formula/parameters/saved values retained. Role annotations distinguish textbook background, method sources and educational reference documentation; no new original-paper or numerical qualification is claimed. Reference type: analytic. Model identifier: incompressible Navier–Stokes. Reference formula: (u,v)=(sin x cos y,−cos x sin y)e^(−2νt); p=(cos 2x+cos 2y)e^(−4νt)/4. Published parameters: {"viscosity": 0.1}.

## Identity and scope

- Card ID: nma-reference-solution-taylor-green
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/17
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

粘性流／2次元Taylor–Green渦



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
