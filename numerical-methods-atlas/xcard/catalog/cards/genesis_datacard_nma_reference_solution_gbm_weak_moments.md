---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"GBM weak bias and Monte Carlo error\". dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Model identifier: scalar-ito-diffusion. Reference formula: dX_t=\\mu X_t\\,dt+\\sigma X_t\\,dW_t; b_p(h)=\\mathbb E[X_h(T)^p]-\\mathbb E[X(T)^p],\\quad p=1,2; \\mathbb E[X_h(T)]=X_0(1+\\mu h)^n. Published parameters: {\"T\": 1.0, \"initial\": 1.0, \"kind\": \"gbm\", \"mu\": 0.5, \"paths_per_batch\": 1024, \"seeds\": [44001, 44002, 44003, 44004, 44005, 44006, 44007, 44008, 44009, 44010, 44011, 44012, 44013, 44014, 44015, 44016, 44017, 44018, 44019, 44020, 44021, 44022, 44023, 44024, 44025, 44026, 44027, 44028, 44029, 44030, 44031, 44032], \"sigma\": 0.4, \"steps\": [8, 16, 32, 64]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "gbm-weak-moments",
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
      "en": "GBM weak bias and Monte Carlo error",
      "ja": "GBMのweak誤差とMonte Carlo標準誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution gbm-weak-moments. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
          "ja": "dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Read selected original sections4-6 on linear SDEs,strong/weak definitions,EM and Milstein. No full-paper audit or reproduction of its MATLAB/logistic experiment. Its L1strong definition is distinguished from our L2RMS.",
            "role": "selected-primary-definition-or-diagnostic-algorithm",
            "title": "An Algorithmic Introduction to Numerical Simulation of Stochastic Differential Equations",
            "url": "https://epubs.siam.org/doi/10.1137/S0036144500378302"
          }
        ],
        "components": [
          "state X",
          "weak moment bias",
          "paired MCSE"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "dX_t=\\mu X_t\\,dt+\\sigma X_t\\,dW_t; b_p(h)=\\mathbb E[X_h(T)^p]-\\mathbb E[X(T)^p],\\quad p=1,2; \\mathbb E[X_h(T)]=X_0(1+\\mu h)^n",
        "id": "gbm-weak-moments",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "scalar-ito-diffusion",
        "parameters": {
          "T": 1.0,
          "initial": 1.0,
          "kind": "gbm",
          "mu": 0.5,
          "paths_per_batch": 1024,
          "seeds": [
            44001,
            44002,
            44003,
            44004,
            44005,
            44006,
            44007,
            44008,
            44009,
            44010,
            44011,
            44012,
            44013,
            44014,
            44015,
            44016,
            44017,
            44018,
            44019,
            44020,
            44021,
            44022,
            44023,
            44024,
            44025,
            44026,
            44027,
            44028,
            44029,
            44030,
            44031,
            44032
          ],
          "sigma": 0.4,
          "steps": [
            8,
            16,
            32,
            64
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-stochastic-accuracy/#gbm-weak-moments",
          "ja": "/numerical-methods-atlas/ja/read/validation-stochastic-accuracy/#gbm-weak-moments"
        },
        "reference_scope": "Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/model-benchmarks-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/gbm-sde/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/gbm-sde/?lang=ja"
                },
                "id": "gbm-sde",
                "input": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/inputs/gbm-sde.json",
                "kind": "common",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "Itô SDE: strong convergence with coupled Brownian paths",
                  "ja": "Itô SDE：共有Brown運動による強収束"
                },
                "scope": {
                  "en": "Euler–Maruyama for scalar geometric Brownian motion. Coarse/fine steps and analytic endpoints share the same Brownian paths; measure strong RMS error across 4096 paths. Does not validate general SDEs, MCMC or weak convergence order.",
                  "ja": "スカラー幾何Brown運動のEuler–Maruyama。粗細刻みと解析解で同じBrown運動を共有し、4096経路で強RMS誤差を測定。一般SDE・MCMC・弱収束次数は検証しない。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-weak-moments/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-weak-moments/?lang=ja"
                },
                "id": "gbm-weak-moments",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "GBM weak bias and Monte Carlo error",
                  "ja": "GBMのweak誤差とMonte Carlo標準誤差"
                },
                "scope": {
                  "en": "Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE.",
                  "ja": "連続真値、離散EM期待値、同一経路差とMCSEを分離する固定入力です。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=ja"
                },
                "id": "gbm-milstein-strong",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "Milstein and EM on identical Brownian paths",
                  "ja": "同じBrownian経路のMilstein・EM strong比較"
                },
                "scope": {
                  "en": "Compare compensated Milstein and EM endpoint L2RMS against exact endpoints and finite-moment identities.",
                  "ja": "補償項を持つMilsteinとEMの終端L2 RMSを、厳密端点と有限モーメントから検査。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=ja"
            },
            "id": "gbm-sde",
            "image": {
              "caption": {
                "en": "The same public fixed-input calculation. Shows solutions, analytic/independent references or errors; numerical criteria and CSV are linked in the execution entry.",
                "ja": "公開した固定入力と同じ計算結果。解・解析参照または独立参照・誤差を図示。数値条件とCSVを実行ページに保存。"
              },
              "height": 570,
              "sha256": "461bf8078b5c177d33dd8242126da6ede72e71f9a190478c636b61aff3308c05",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/gbm-sde/preview.png",
              "width": 960
            },
            "name": {
              "en": "Itô SDE: strong convergence with coupled Brownian paths",
              "ja": "Itô SDE：共有Brown運動による強収束"
            },
            "note": {
              "en": "dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
              "ja": "dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://epubs.siam.org/doi/10.1137/S0036144500378302"
        ],
        "title": {
          "en": "GBM weak bias and Monte Carlo error",
          "ja": "GBMのweak誤差とMonte Carlo標準誤差"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/gbm-weak-moments/?lang=en#gbm-weak-moments-en-measurements",
          "ja": "/numerical-methods-atlas/validation/gbm-weak-moments/?lang=ja#gbm-weak-moments-ja-measurements"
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
        "pointer": "/cases/69",
        "record_sha256": "3996badb152c2542c67f1b64ede5b98eacd147f45f6b871770f0ee469c5d5704",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-stochastic-accuracy/#gbm-weak-moments",
      "ja": "/numerical-methods-atlas/ja/read/validation-stochastic-accuracy/#gbm-weak-moments"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"GBM weak bias and Monte Carlo error\". dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Model identifier: scalar-ito-diffusion. Reference formula: dX_t=\\mu X_t\\,dt+\\sigma X_t\\,dW_t; b_p(h)=\\mathbb E[X_h(T)^p]-\\mathbb E[X(T)^p],\\quad p=1,2; \\mathbb E[X_h(T)]=X_0(1+\\mu h)^n. Published parameters: {\"T\": 1.0, \"initial\": 1.0, \"kind\": \"gbm\", \"mu\": 0.5, \"paths_per_batch\": 1024, \"seeds\": [44001, 44002, 44003, 44004, 44005, 44006, 44007, 44008, 44009, 44010, 44011, 44012, 44013, 44014, 44015, 44016, 44017, 44018, 44019, 44020, 44021, 44022, 44023, 44024, 44025, 44026, 44027, 44028, 44029, 44030, 44031, 44032], \"sigma\": 0.4, \"steps\": [8, 16, 32, 64]}.",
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
      "title": "GBM weak bias and Monte Carlo error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gbm-weak-moments"
    },
    "coverage": "Resource metadata for reference-solution gbm-weak-moments. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_gbm_weak_moments.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-gbm-weak-moments-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"GBM weak bias and Monte Carlo error\". dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Model identifier: scalar-ito-diffusion. Reference formula: dX_t=\\mu X_t\\,dt+\\sigma X_t\\,dW_t; b_p(h)=\\mathbb E[X_h(T)^p]-\\mathbb E[X(T)^p],\\quad p=1,2; \\mathbb E[X_h(T)]=X_0(1+\\mu h)^n. Published parameters: {\"T\": 1.0, \"initial\": 1.0, \"kind\": \"gbm\", \"mu\": 0.5, \"paths_per_batch\": 1024, \"seeds\": [44001, 44002, 44003, 44004, 44005, 44006, 44007, 44008, 44009, 44010, 44011, 44012, 44013, 44014, 44015, 44016, 44017, 44018, 44019, 44020, 44021, 44022, 44023, 44024, 44025, 44026, 44027, 44028, 44029, 44030, 44031, 44032], \"sigma\": 0.4, \"steps\": [8, 16, 32, 64]}.",
        "keywords": [
          "reference-solution",
          "gbm-weak-moments",
          "GBMのweak誤差とMonte Carlo標準誤差",
          "GBM weak bias and Monte Carlo error",
          "nma-reference-solution-gbm-weak-moments"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "GBM weak bias and Monte Carlo error",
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
  "id": "nma-reference-solution-gbm-weak-moments",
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
    "gbm-weak-moments",
    "GBMのweak誤差とMonte Carlo標準誤差",
    "GBM weak bias and Monte Carlo error",
    "nma-reference-solution-gbm-weak-moments"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "GBM weak bias and Monte Carlo error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gbm-weak-moments",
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

# GBM weak bias and Monte Carlo error

NaN metadata entry for the reference solution "GBM weak bias and Monte Carlo error". dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Model identifier: scalar-ito-diffusion. Reference formula: dX_t=\mu X_t\,dt+\sigma X_t\,dW_t; b_p(h)=\mathbb E[X_h(T)^p]-\mathbb E[X(T)^p],\quad p=1,2; \mathbb E[X_h(T)]=X_0(1+\mu h)^n. Published parameters: {"T": 1.0, "initial": 1.0, "kind": "gbm", "mu": 0.5, "paths_per_batch": 1024, "seeds": [44001, 44002, 44003, 44004, 44005, 44006, 44007, 44008, 44009, 44010, 44011, 44012, 44013, 44014, 44015, 44016, 44017, 44018, 44019, 44020, 44021, 44022, 44023, 44024, 44025, 44026, 44027, 44028, 44029, 44030, 44031, 44032], "sigma": 0.4, "steps": [8, 16, 32, 64]}.

## Identity and scope

- Card ID: nma-reference-solution-gbm-weak-moments
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/69
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

GBMのweak誤差とMonte Carlo標準誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
