---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"OU weak moments with joint Brownian coupling\". dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Model identifier: scalar-ito-diffusion. Reference formula: dX_t=\\kappa(\\theta-X_t)\\,dt+\\sigma\\,dW_t; b_p(h)=\\mathbb E[X_h(T)^p]-\\mathbb E[X(T)^p],\\quad p=1,2; \\operatorname{Cov}(J_h,\\Delta W)=(1-e^{-\\kappa h})/\\kappa. Published parameters: {\"T\": 1.0, \"initial\": 0.7, \"kappa\": 1.5, \"kind\": \"ou\", \"paths_per_batch\": 1024, \"seeds\": [44101, 44102, 44103, 44104, 44105, 44106, 44107, 44108, 44109, 44110, 44111, 44112, 44113, 44114, 44115, 44116, 44117, 44118, 44119, 44120, 44121, 44122, 44123, 44124, 44125, 44126, 44127, 44128, 44129, 44130, 44131, 44132], \"sigma\": 0.8, \"steps\": [8, 16, 32, 64], \"theta\": 0.2}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "ou-weak-moments",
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
      "en": "OU weak moments with joint Brownian coupling",
      "ja": "OUのweakモーメントと同時Brownian結合"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution ou-weak-moments. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
          "ja": "dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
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
        "formula": "dX_t=\\kappa(\\theta-X_t)\\,dt+\\sigma\\,dW_t; b_p(h)=\\mathbb E[X_h(T)^p]-\\mathbb E[X(T)^p],\\quad p=1,2; \\operatorname{Cov}(J_h,\\Delta W)=(1-e^{-\\kappa h})/\\kappa",
        "id": "ou-weak-moments",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "scalar-ito-diffusion",
        "parameters": {
          "T": 1.0,
          "initial": 0.7,
          "kappa": 1.5,
          "kind": "ou",
          "paths_per_batch": 1024,
          "seeds": [
            44101,
            44102,
            44103,
            44104,
            44105,
            44106,
            44107,
            44108,
            44109,
            44110,
            44111,
            44112,
            44113,
            44114,
            44115,
            44116,
            44117,
            44118,
            44119,
            44120,
            44121,
            44122,
            44123,
            44124,
            44125,
            44126,
            44127,
            44128,
            44129,
            44130,
            44131,
            44132
          ],
          "sigma": 0.8,
          "steps": [
            8,
            16,
            32,
            64
          ],
          "theta": 0.2
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-stochastic-accuracy/#ou-weak-moments",
          "ja": "/numerical-methods-atlas/ja/read/validation-stochastic-accuracy/#ou-weak-moments"
        },
        "reference_scope": "Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=ja"
                },
                "id": "langevin-harmonic",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
                },
                "scope": {
                  "en": "Compare harmonic BAOAB with canonical and discrete-Lyapunov stationary distributions, and with continuous/discrete time correlations.",
                  "ja": "調和振動子のBAOABを、正準分布と離散Lyapunov定常分布、連続・離散の時間相関へ照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja"
                },
                "id": "csvr-langevin-harmonic",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "stochastic-velocity-rescaling",
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
                  "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
                },
                "scope": {
                  "en": "Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
                  "ja": "異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=ja"
                },
                "id": "ou-weak-moments",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "scope": {
                  "en": "Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE.",
                  "ja": "連続真値、離散EM期待値、同一経路差とMCSEを分離する固定入力です。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=ja"
            },
            "id": "langevin-harmonic",
            "image": {
              "caption": {
                "en": "Stored harmonic-BAOAB steps 0.4/0.2/0.1 separate discrete stationary-covariance bias, sampling error, canonical-CDF errors and position correlation at lag 2.",
                "ja": "調和振動子BAOABの刻み0.4/0.2/0.1。離散定常共分散の偏り、有限標本誤差、正準CDF誤差とlag2の位置相関を保存値から分離表示。"
              },
              "height": 504,
              "sha256": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/langevin-harmonic.png",
              "width": 1680
            },
            "name": {
              "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
              "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
            },
            "note": {
              "en": "dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
              "ja": "dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://epubs.siam.org/doi/10.1137/S0036144500378302"
        ],
        "title": {
          "en": "OU weak moments with joint Brownian coupling",
          "ja": "OUのweakモーメントと同時Brownian結合"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/ou-weak-moments/?lang=en#ou-weak-moments-en-measurements",
          "ja": "/numerical-methods-atlas/validation/ou-weak-moments/?lang=ja#ou-weak-moments-ja-measurements"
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
        "pointer": "/cases/70",
        "record_sha256": "5a0825472a5a85c4ae3ef0d8144ce937d2823f1a1cdb1d2c90be6ba4890827b6",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-stochastic-accuracy/#ou-weak-moments",
      "ja": "/numerical-methods-atlas/ja/read/validation-stochastic-accuracy/#ou-weak-moments"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"OU weak moments with joint Brownian coupling\". dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Model identifier: scalar-ito-diffusion. Reference formula: dX_t=\\kappa(\\theta-X_t)\\,dt+\\sigma\\,dW_t; b_p(h)=\\mathbb E[X_h(T)^p]-\\mathbb E[X(T)^p],\\quad p=1,2; \\operatorname{Cov}(J_h,\\Delta W)=(1-e^{-\\kappa h})/\\kappa. Published parameters: {\"T\": 1.0, \"initial\": 0.7, \"kappa\": 1.5, \"kind\": \"ou\", \"paths_per_batch\": 1024, \"seeds\": [44101, 44102, 44103, 44104, 44105, 44106, 44107, 44108, 44109, 44110, 44111, 44112, 44113, 44114, 44115, 44116, 44117, 44118, 44119, 44120, 44121, 44122, 44123, 44124, 44125, 44126, 44127, 44128, 44129, 44130, 44131, 44132], \"sigma\": 0.8, \"steps\": [8, 16, 32, 64], \"theta\": 0.2}.",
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
      "title": "OU weak moments with joint Brownian coupling",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-ou-weak-moments"
    },
    "coverage": "Resource metadata for reference-solution ou-weak-moments. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_ou_weak_moments.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-ou-weak-moments-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"OU weak moments with joint Brownian coupling\". dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Model identifier: scalar-ito-diffusion. Reference formula: dX_t=\\kappa(\\theta-X_t)\\,dt+\\sigma\\,dW_t; b_p(h)=\\mathbb E[X_h(T)^p]-\\mathbb E[X(T)^p],\\quad p=1,2; \\operatorname{Cov}(J_h,\\Delta W)=(1-e^{-\\kappa h})/\\kappa. Published parameters: {\"T\": 1.0, \"initial\": 0.7, \"kappa\": 1.5, \"kind\": \"ou\", \"paths_per_batch\": 1024, \"seeds\": [44101, 44102, 44103, 44104, 44105, 44106, 44107, 44108, 44109, 44110, 44111, 44112, 44113, 44114, 44115, 44116, 44117, 44118, 44119, 44120, 44121, 44122, 44123, 44124, 44125, 44126, 44127, 44128, 44129, 44130, 44131, 44132], \"sigma\": 0.8, \"steps\": [8, 16, 32, 64], \"theta\": 0.2}.",
        "keywords": [
          "reference-solution",
          "ou-weak-moments",
          "OUのweakモーメントと同時Brownian結合",
          "OU weak moments with joint Brownian coupling",
          "nma-reference-solution-ou-weak-moments"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "OU weak moments with joint Brownian coupling",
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
  "id": "nma-reference-solution-ou-weak-moments",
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
    "ou-weak-moments",
    "OUのweakモーメントと同時Brownian結合",
    "OU weak moments with joint Brownian coupling",
    "nma-reference-solution-ou-weak-moments"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "OU weak moments with joint Brownian coupling",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-ou-weak-moments",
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

# OU weak moments with joint Brownian coupling

NaN metadata entry for the reference solution "OU weak moments with joint Brownian coupling". dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Independent authored analytic continuous/discrete/mixed moments; Decimal80/120 and independent positive integral/covariance qualifiers. Shared Brownian coupling is declared. Scalar state×time, not2Dphysical space; finite stochastic precision is not a deterministic bound. State distributions have unbounded support; listed bounds are time interval or finite viewing windows,not imposed state boundaries. Model identifier: scalar-ito-diffusion. Reference formula: dX_t=\kappa(\theta-X_t)\,dt+\sigma\,dW_t; b_p(h)=\mathbb E[X_h(T)^p]-\mathbb E[X(T)^p],\quad p=1,2; \operatorname{Cov}(J_h,\Delta W)=(1-e^{-\kappa h})/\kappa. Published parameters: {"T": 1.0, "initial": 0.7, "kappa": 1.5, "kind": "ou", "paths_per_batch": 1024, "seeds": [44101, 44102, 44103, 44104, 44105, 44106, 44107, 44108, 44109, 44110, 44111, 44112, 44113, 44114, 44115, 44116, 44117, 44118, 44119, 44120, 44121, 44122, 44123, 44124, 44125, 44126, 44127, 44128, 44129, 44130, 44131, 44132], "sigma": 0.8, "steps": [8, 16, 32, 64], "theta": 0.2}.

## Identity and scope

- Card ID: nma-reference-solution-ou-weak-moments
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/70
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

OUのweakモーメントと同時Brownian結合



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
