---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Unsoftened Kepler two-body time error\". G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. Exact fixed-parameter two-body Kepler ephemeris with independent bracketed scalar root; no planetary element fit and no softening. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: analytic. Model identifier: particle-gravity. Reference formula: E-e*sin(E)=n*t; r=a*(cos(E)-e,sqrt(1-e^2)*sin(E),0); v=a*n/(1-e*cos(E))*(-sin(E),sqrt(1-e^2)*cos(E),0). Published parameters: {\"G\": 1, \"a\": 1, \"duration\": \"2pi\", \"eccentricity\": 0.4, \"epsilon\": 0, \"masses\": [0.6, 0.4], \"steps\": [128, 256, 512]}."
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
    "legacy_id": "gravity-kepler",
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
      "en": "Unsoftened Kepler two-body time error",
      "ja": "無軟化Kepler二体の時間誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution gravity-kepler. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0.",
          "ja": "G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。"
        },
        "bounds": [
          [
            -1,
            1
          ],
          [
            -1,
            1
          ],
          [
            -1,
            1
          ]
        ],
        "citations": [
          {
            "note": "Kepler equation and orbital-plane Cartesian conversion inspected only. No planetary fitting coefficients or approximate planetary ephemeris used. Fixed two-body positions/velocities are independently derived.",
            "role": "reference-formula-or-scoped-context",
            "title": "JPL Keplerian-element formulas",
            "url": "https://ssd.jpl.nasa.gov/planets/approx_pos.html"
          },
          {
            "note": "Author/publisher metadata only; author PDF unavailable. KDK composition and reversibility are independently derived here; no original full-text audit or BH symplecticity claim.",
            "role": "reference-formula-or-scoped-context",
            "title": "Geometric numerical integration illustrated by the Störmer–Verlet method",
            "url": "https://doi.org/10.1017/S0962492902000144"
          }
        ],
        "components": [
          "position",
          "velocity"
        ],
        "dimension": 3,
        "field_type": "system",
        "formula": "E-e*sin(E)=n*t; r=a*(cos(E)-e,sqrt(1-e^2)*sin(E),0); v=a*n/(1-e*cos(E))*(-sin(E),sqrt(1-e^2)*cos(E),0).",
        "id": "gravity-kepler",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "particle-gravity",
        "parameters": {
          "G": 1,
          "a": 1,
          "duration": "2pi",
          "eccentricity": 0.4,
          "epsilon": 0,
          "masses": [
            0.6,
            0.4
          ],
          "steps": [
            128,
            256,
            512
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-gravity-dynamics/#gravity-kepler",
          "ja": "/numerical-methods-atlas/ja/read/validation-gravity-dynamics/#gravity-kepler"
        },
        "reference_scope": "Exact fixed-parameter two-body Kepler ephemeris with independent bracketed scalar root; no planetary element fit and no softening. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=ja"
                },
                "id": "gravity-kepler",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "scope": {
                  "en": "Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation.",
                  "ja": "非等質量二体をKDKで1周し、独立Kepler方程式の位置・速度とエネルギー/角運動量を照合。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=ja"
                },
                "id": "kepler-eccentricity",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "scope": {
                  "en": "Sixteen fixed evolutions at e=0.1/0.7 compare invariants, same-time phase error, physical periapsis times and reversal.",
                  "ja": "e=0.1/0.7の16固定軌道で、保存量と同時刻の位相誤差、実際の近日点時刻と逆積分を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=ja"
            },
            "id": "gravity-kepler",
            "image": {
              "caption": {
                "en": "Validation figure from actual saved fixed-input calculation arrays.",
                "ja": "固定入力を実際に計算した保存配列からの検証図。"
              },
              "height": 592,
              "sha256": "12b3902c4f90faa30226cf0ca1c14e35c9f1de85339c09acbb7818a47a8ae758",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler-preview.png",
              "width": 920
            },
            "name": {
              "en": "Unsoftened Kepler two-body time error",
              "ja": "無軟化Kepler二体の時間誤差"
            },
            "note": {
              "en": "One orbit at fixed eccentricity only; softened binaries and long-time behavior are outside this exact reference.",
              "ja": "1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://ssd.jpl.nasa.gov/planets/approx_pos.html",
          "https://doi.org/10.1017/S0962492902000144"
        ],
        "title": {
          "en": "Unsoftened Kepler two-body time error",
          "ja": "無軟化Kepler二体の時間誤差"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/gravity-kepler/?lang=en#gravity-kepler-en-measurements",
          "ja": "/numerical-methods-atlas/validation/gravity-kepler/?lang=ja#gravity-kepler-ja-measurements"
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
        "pointer": "/cases/52",
        "record_sha256": "e4f39e9af6e6cdc50cae4317f7d86c3c1fed7d1333500a19d6974bd52a75ed1d",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-gravity-dynamics/#gravity-kepler",
      "ja": "/numerical-methods-atlas/ja/read/validation-gravity-dynamics/#gravity-kepler"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Unsoftened Kepler two-body time error\". G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. Exact fixed-parameter two-body Kepler ephemeris with independent bracketed scalar root; no planetary element fit and no softening. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: analytic. Model identifier: particle-gravity. Reference formula: E-e*sin(E)=n*t; r=a*(cos(E)-e,sqrt(1-e^2)*sin(E),0); v=a*n/(1-e*cos(E))*(-sin(E),sqrt(1-e^2)*cos(E),0). Published parameters: {\"G\": 1, \"a\": 1, \"duration\": \"2pi\", \"eccentricity\": 0.4, \"epsilon\": 0, \"masses\": [0.6, 0.4], \"steps\": [128, 256, 512]}.",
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
      "title": "Unsoftened Kepler two-body time error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gravity-kepler"
    },
    "coverage": "Resource metadata for reference-solution gravity-kepler. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_gravity_kepler.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-gravity-kepler-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Unsoftened Kepler two-body time error\". G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. Exact fixed-parameter two-body Kepler ephemeris with independent bracketed scalar root; no planetary element fit and no softening. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: analytic. Model identifier: particle-gravity. Reference formula: E-e*sin(E)=n*t; r=a*(cos(E)-e,sqrt(1-e^2)*sin(E),0); v=a*n/(1-e*cos(E))*(-sin(E),sqrt(1-e^2)*cos(E),0). Published parameters: {\"G\": 1, \"a\": 1, \"duration\": \"2pi\", \"eccentricity\": 0.4, \"epsilon\": 0, \"masses\": [0.6, 0.4], \"steps\": [128, 256, 512]}.",
        "keywords": [
          "reference-solution",
          "gravity-kepler",
          "無軟化Kepler二体の時間誤差",
          "Unsoftened Kepler two-body time error",
          "nma-reference-solution-gravity-kepler"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Unsoftened Kepler two-body time error",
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
  "id": "nma-reference-solution-gravity-kepler",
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
    "gravity-kepler",
    "無軟化Kepler二体の時間誤差",
    "Unsoftened Kepler two-body time error",
    "nma-reference-solution-gravity-kepler"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Unsoftened Kepler two-body time error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gravity-kepler",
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

# Unsoftened Kepler two-body time error

NaN metadata entry for the reference solution "Unsoftened Kepler two-body time error". G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. Exact fixed-parameter two-body Kepler ephemeris with independent bracketed scalar root; no planetary element fit and no softening. Fixed protocol executed successfully; per-case acceptance and independently scoped reference qualifications are retained in the scientific result. Reference type: analytic. Model identifier: particle-gravity. Reference formula: E-e*sin(E)=n*t; r=a*(cos(E)-e,sqrt(1-e^2)*sin(E),0); v=a*n/(1-e*cos(E))*(-sin(E),sqrt(1-e^2)*cos(E),0). Published parameters: {"G": 1, "a": 1, "duration": "2pi", "eccentricity": 0.4, "epsilon": 0, "masses": [0.6, 0.4], "steps": [128, 256, 512]}.

## Identity and scope

- Card ID: nma-reference-solution-gravity-kepler
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/52
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

無軟化Kepler二体の時間誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
