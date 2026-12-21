---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Constrained time integration: DAE, SHAKE and RATTLE\". Linked methods: Differential-algebraic equations / DAE; SHAKE constrained integration; RATTLE constrained integration. Linked code: Robertson conservation DAE and stored official IDA values; Consistent initialization and discrete residuals for an index-one DAE; Index reduction, constraint drift and explicit stabilization for a pendulum; Differential-algebraic equations / DAE — code and checks; SHAKE and RATTLE: constraints and momentum ownership; SHAKE constrained integration — code and checks; RATTLE constrained integration — code and checks. Scope of linked resources: Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "constrained-time-steps",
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
      "en": "Constrained time integration: DAE, SHAKE and RATTLE",
      "ja": "拘束時間積分：DAE・SHAKE・RATTLE"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter constrained-time-steps. See the original record for evidence and limitations."
    },
    "records": [
      {
        "association_status": "registered",
        "directories": {
          "code": {
            "name": {
              "en": "Code, inputs and validation",
              "ja": "コード・入力・検証"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=ja"
            }
          },
          "equations": {
            "name": {
              "en": "Equations",
              "ja": "方程式"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja"
            }
          },
          "figures": {
            "name": {
              "en": "Test problems by name and figure",
              "ja": "テスト問題の名前と図"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja"
            }
          },
          "methods": {
            "name": {
              "en": "Methods and code reference",
              "ja": "手法・コードの対応表"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=ja"
            }
          },
          "references": {
            "name": {
              "en": "Exact and reference solutions",
              "ja": "厳密解・参照解"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja"
            }
          }
        },
        "id": "constrained-time-steps",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "robertson-conservation-dae",
                "method_ids": [
                  "dae",
                  "backward-euler",
                  "newton"
                ],
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "note": {
                  "en": "Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals.",
                  "ja": "Robertsonの保存制約DAEと全ODEを同じ固定時間格子で比較し、公式IDA保存値を別に照合します。 初回は元の時間精度・細分化目標4件が未達でした。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "index1-dae-consistent-initialization",
                "method_ids": [
                  "dae",
                  "backward-euler",
                  "newton"
                ],
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "note": {
                  "en": "Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch.",
                  "ja": "既知の正枝を持つindex-1 DAEで初期化と後退Eulerの誤差・残差を分離します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "high-index-pendulum",
                "method_ids": [
                  "dae",
                  "rk4"
                ],
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts.",
                  "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-dae",
                "method_ids": [
                  "dae"
                ],
                "name": {
                  "en": "Differential-algebraic equations / DAE — code and checks",
                  "ja": "微分代数方程式（DAE）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "shake-rattle-pendulum",
                "method_ids": [
                  "shake",
                  "rattle"
                ],
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "Ten fixed pendulum evolutions distinguish position constraints, full-time tangent momentum and interior centered momentum.",
                  "ja": "単振り子の10固定軌道で、位置拘束、全時刻の接線運動量と内部点の中心化運動量を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-shake",
                "method_ids": [
                  "shake"
                ],
                "name": {
                  "en": "SHAKE constrained integration — code and checks",
                  "ja": "SHAKE拘束積分：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/shake/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/shake/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-rattle",
                "method_ids": [
                  "rattle"
                ],
                "name": {
                  "en": "RATTLE constrained integration — code and checks",
                  "ja": "RATTLE拘束積分：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rattle/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rattle/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "dae",
                "name": {
                  "en": "Differential-algebraic equations / DAE",
                  "ja": "微分代数方程式（DAE）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dae/?lang=ja"
                }
              },
              {
                "id": "shake",
                "name": {
                  "en": "SHAKE constrained integration",
                  "ja": "SHAKE拘束積分"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/shake/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/shake/?lang=ja"
                }
              },
              {
                "id": "rattle",
                "name": {
                  "en": "RATTLE constrained integration",
                  "ja": "RATTLE拘束積分"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rattle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rattle/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "constrained-time-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/constrained-time-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/constrained-time-steps/"
        },
        "title": {
          "en": "Constrained time integration: DAE, SHAKE and RATTLE",
          "ja": "拘束時間積分：DAE・SHAKE・RATTLE"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "chapter",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/reading-resources.json",
        "pointer": "/chapters/constrained-time-steps",
        "record_sha256": "4dfe4240d703e16c02e1412b54a086de7f4327394d7ee0c8a1567da8a95cc042",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/constrained-time-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/constrained-time-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Constrained time integration: DAE, SHAKE and RATTLE\". Linked methods: Differential-algebraic equations / DAE; SHAKE constrained integration; RATTLE constrained integration. Linked code: Robertson conservation DAE and stored official IDA values; Consistent initialization and discrete residuals for an index-one DAE; Index reduction, constraint drift and explicit stabilization for a pendulum; Differential-algebraic equations / DAE — code and checks; SHAKE and RATTLE: constraints and momentum ownership; SHAKE constrained integration — code and checks; RATTLE constrained integration — code and checks. Scope of linked resources: Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Constrained time integration: DAE, SHAKE and RATTLE",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-constrained-time-steps"
    },
    "coverage": "Resource metadata for chapter constrained-time-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_constrained_time_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-constrained-time-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Constrained time integration: DAE, SHAKE and RATTLE\". Linked methods: Differential-algebraic equations / DAE; SHAKE constrained integration; RATTLE constrained integration. Linked code: Robertson conservation DAE and stored official IDA values; Consistent initialization and discrete residuals for an index-one DAE; Index reduction, constraint drift and explicit stabilization for a pendulum; Differential-algebraic equations / DAE — code and checks; SHAKE and RATTLE: constraints and momentum ownership; SHAKE constrained integration — code and checks; RATTLE constrained integration — code and checks. Scope of linked resources: Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals.",
        "keywords": [
          "chapter",
          "constrained-time-steps",
          "拘束時間積分：DAE・SHAKE・RATTLE",
          "Constrained time integration: DAE, SHAKE and RATTLE",
          "nma-chapter-constrained-time-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Constrained time integration: DAE, SHAKE and RATTLE",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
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
  "id": "nma-chapter-constrained-time-steps",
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
    "chapter",
    "constrained-time-steps",
    "拘束時間積分：DAE・SHAKE・RATTLE",
    "Constrained time integration: DAE, SHAKE and RATTLE",
    "nma-chapter-constrained-time-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Constrained time integration: DAE, SHAKE and RATTLE",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-constrained-time-steps",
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

# Constrained time integration: DAE, SHAKE and RATTLE

NaN metadata entry for the chapter "Constrained time integration: DAE, SHAKE and RATTLE". Linked methods: Differential-algebraic equations / DAE; SHAKE constrained integration; RATTLE constrained integration. Linked code: Robertson conservation DAE and stored official IDA values; Consistent initialization and discrete residuals for an index-one DAE; Index reduction, constraint drift and explicit stabilization for a pendulum; Differential-algebraic equations / DAE — code and checks; SHAKE and RATTLE: constraints and momentum ownership; SHAKE constrained integration — code and checks; RATTLE constrained integration — code and checks. Scope of linked resources: Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals.

## Identity and scope

- Card ID: nma-chapter-constrained-time-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/constrained-time-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

拘束時間積分：DAE・SHAKE・RATTLE



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
