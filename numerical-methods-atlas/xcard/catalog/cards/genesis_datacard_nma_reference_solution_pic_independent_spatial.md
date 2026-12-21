---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Independently coded PIC spatial pipeline\". Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Independent discrete spatial implementation; Independent coding check of discrete spatial operators. It does not change the time integrator/continuum model, establish continuum convergence, or reproduce the cold-plasma oscillation reference. A related supplement of cold-plasma-pic; the finite warm velocity spread is explicit. Reference type: numerical-reference. Model identifier: vlasov-poisson. Reference formula: rho=-.5cos(2x) => E=-.25sin(2x), electron a=+.25sin(2x); independent scalar CIC + dense DFT owns its self-consistent field every kick. Published parameters: {\"dt\": 0.02, \"final_time\": 0.24, \"grids\": [8, 16, 32], \"particles\": 256, \"seed_count\": 2, \"trajectories\": 12}."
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
    "legacy_id": "pic-independent-spatial",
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
      "en": "Independently coded PIC spatial pipeline",
      "ja": "PIC空間演算の独立実装照合"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution pic-independent-spatial. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories.",
          "ja": "周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。 19 pytestと58/58固定判定が合格。6組＝12の自己無撞着軌道を13時刻全てで照合し、最大差は位置8.88e−16・速度3.33e−16・電場8.33e−16・電荷2.89e−15。pytest+mainは0.392秒。最初の小pytestは周期端点の添字不具合で17/18となり、元記録を保持して修正後に全計算を実行しました。 離散演算の独立したコーディング照合です。時間積分法や連続方程式を変えた独立エンジン、連続極限の収束、冷たいプラズマの振動参照の再現を意味しません。既存cold-plasma-picの関連補助検証として扱い、温かい初期速度の軌道を冷たい解と同一視しません。"
        },
        "bounds": [
          [
            0,
            6.283185307179586
          ]
        ],
        "citations": [
          {
            "note": "Read selected original arXiv v2 sections2 (normalized1D1V Vlasov–Poisson),4 and5.2/5.4 (recurrence/noise and linear-window distinction). No whole-paper review, copied reference table, or original-run reproduction. Our positive-weight quiet loading and two-stream inputs differ.",
            "role": "selected-primary-context",
            "title": "On the velocity space discretization for the Vlasov–Poisson system: comparison between Hermite spectral and Particle-in-Cell methods. Part 1: semi-implicit scheme",
            "url": "https://arxiv.org/abs/1311.2098"
          }
        ],
        "components": [
          "electron particles",
          "electric field",
          "charge density"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "rho=-.5cos(2x) => E=-.25sin(2x), electron a=+.25sin(2x); independent scalar CIC + dense DFT owns its self-consistent field every kick.",
        "id": "pic-independent-spatial",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "vlasov-poisson",
        "parameters": {
          "dt": 0.02,
          "final_time": 0.24,
          "grids": [
            8,
            16,
            32
          ],
          "particles": 256,
          "seed_count": 2,
          "trajectories": 12
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-pic-spatial/#pic-independent-spatial",
          "ja": "/numerical-methods-atlas/ja/read/validation-pic-spatial/#pic-independent-spatial"
        },
        "reference_scope": "Independent discrete spatial implementation; Independent coding check of discrete spatial operators. It does not change the time integrator/continuum model, establish continuum convergence, or reproduce the cold-plasma oscillation reference. A related supplement of cold-plasma-pic; the finite warm velocity spread is explicit.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic/?lang=ja"
                },
                "id": "pic",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "pic"
                ],
                "name": {
                  "en": "Cold-plasma oscillation with electrostatic CIC PIC",
                  "ja": "CIC静電PICの冷たいプラズマ振動"
                },
                "scope": {
                  "en": "Couple electrons to a 1D periodic grid by CIC, solving Poisson and particle motion self-consistently.",
                  "ja": "1次元周期セルの電子をCICで格子と結び、Poisson方程式と粒子運動を自洽に進めます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-conservation/?lang=ja"
                },
                "id": "pic-conservation",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "pic"
                ],
                "name": {
                  "en": "PIC: mesh/time convergence, invariants and particle noise",
                  "ja": "PIC：格子・時間収束、保存量と粒子雑音"
                },
                "scope": {
                  "en": "Separate quiet-start refinement of a cold 1D periodic plasma from independent-seed initial particle noise; record charge, momentum, Gauss diagnostics and energy error.",
                  "ja": "冷たい1次元周期プラズマのquiet-start収束と、独立seedでの初期粒子雑音を分け、電荷・運動量・Gauss則・エネルギー誤差を保存します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particle-transport/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja"
                },
                "id": "pic-independent-spatial",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/pic-spatial/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "scope": {
                  "en": "Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick.",
                  "ja": "ベクトル化CIC/FFTと、別に書いた粒子ループCIC・密なDFTを、それぞれが自己無撞着な場を毎kick計算する軌道全体で照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/pic-spatial/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cold-plasma-pic/?lang=ja"
            },
            "id": "cold-plasma-pic",
            "image": {
              "caption": {
                "en": "One-dimensional periodic cold electrons, amplitude 0.001: stored CIC electrostatic-PIC displacement versus cos(t), with separate grid and timestep error sweeps.",
                "ja": "1次元周期・振幅0.001の冷たい電子プラズマ。CIC静電PICの変位モードとcos(t)、別々の格子・時間刻み走査の保存誤差を表示。"
              },
              "height": 510,
              "sha256": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/particles/results/pic.png",
              "width": 2250
            },
            "name": {
              "en": "Cold-plasma oscillation with electrostatic CIC PIC",
              "ja": "CIC静電PICの冷たいプラズマ振動"
            },
            "note": {
              "en": "Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories.",
              "ja": "周期[0,2π]、256粒子、格子8/16/32、シード35001/35002、dt=.02、T=.24。位置は一様乱数、v=.2 Normal+.1 sin x。6組は別々に進めた12軌道です。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/1311.2098"
        ],
        "title": {
          "en": "Independently coded PIC spatial pipeline",
          "ja": "PIC空間演算の独立実装照合"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en#pic-independent-spatial-en-measurements",
          "ja": "/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja#pic-independent-spatial-ja-measurements"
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
        "pointer": "/cases/56",
        "record_sha256": "97c0a6017b4b433cb7e11b41a144a40c9a84d9e2c977dde27fc77fff0c2c07d0",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-pic-spatial/#pic-independent-spatial",
      "ja": "/numerical-methods-atlas/ja/read/validation-pic-spatial/#pic-independent-spatial"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Independently coded PIC spatial pipeline\". Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Independent discrete spatial implementation; Independent coding check of discrete spatial operators. It does not change the time integrator/continuum model, establish continuum convergence, or reproduce the cold-plasma oscillation reference. A related supplement of cold-plasma-pic; the finite warm velocity spread is explicit. Reference type: numerical-reference. Model identifier: vlasov-poisson. Reference formula: rho=-.5cos(2x) => E=-.25sin(2x), electron a=+.25sin(2x); independent scalar CIC + dense DFT owns its self-consistent field every kick. Published parameters: {\"dt\": 0.02, \"final_time\": 0.24, \"grids\": [8, 16, 32], \"particles\": 256, \"seed_count\": 2, \"trajectories\": 12}.",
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
      "title": "Independently coded PIC spatial pipeline",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-pic-independent-spatial"
    },
    "coverage": "Resource metadata for reference-solution pic-independent-spatial. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_pic_independent_spatial.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-pic-independent-spatial-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Independently coded PIC spatial pipeline\". Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Independent discrete spatial implementation; Independent coding check of discrete spatial operators. It does not change the time integrator/continuum model, establish continuum convergence, or reproduce the cold-plasma oscillation reference. A related supplement of cold-plasma-pic; the finite warm velocity spread is explicit. Reference type: numerical-reference. Model identifier: vlasov-poisson. Reference formula: rho=-.5cos(2x) => E=-.25sin(2x), electron a=+.25sin(2x); independent scalar CIC + dense DFT owns its self-consistent field every kick. Published parameters: {\"dt\": 0.02, \"final_time\": 0.24, \"grids\": [8, 16, 32], \"particles\": 256, \"seed_count\": 2, \"trajectories\": 12}.",
        "keywords": [
          "reference-solution",
          "pic-independent-spatial",
          "PIC空間演算の独立実装照合",
          "Independently coded PIC spatial pipeline",
          "nma-reference-solution-pic-independent-spatial"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Independently coded PIC spatial pipeline",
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
  "id": "nma-reference-solution-pic-independent-spatial",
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
    "pic-independent-spatial",
    "PIC空間演算の独立実装照合",
    "Independently coded PIC spatial pipeline",
    "nma-reference-solution-pic-independent-spatial"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Independently coded PIC spatial pipeline",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-pic-independent-spatial",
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

# Independently coded PIC spatial pipeline

NaN metadata entry for the reference solution "Independently coded PIC spatial pipeline". Periodic[0,2pi],256particles,grids8/16/32,seeds35001/35002,dt.02,T.24. Uniform random positions,v=.2Normal+.1sin(x). Six pairs mean twelve separately evolved trajectories. Independent discrete spatial implementation; Independent coding check of discrete spatial operators. It does not change the time integrator/continuum model, establish continuum convergence, or reproduce the cold-plasma oscillation reference. A related supplement of cold-plasma-pic; the finite warm velocity spread is explicit. Reference type: numerical-reference. Model identifier: vlasov-poisson. Reference formula: rho=-.5cos(2x) => E=-.25sin(2x), electron a=+.25sin(2x); independent scalar CIC + dense DFT owns its self-consistent field every kick. Published parameters: {"dt": 0.02, "final_time": 0.24, "grids": [8, 16, 32], "particles": 256, "seed_count": 2, "trajectories": 12}.

## Identity and scope

- Card ID: nma-reference-solution-pic-independent-spatial
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/56
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

PIC空間演算の独立実装照合



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
