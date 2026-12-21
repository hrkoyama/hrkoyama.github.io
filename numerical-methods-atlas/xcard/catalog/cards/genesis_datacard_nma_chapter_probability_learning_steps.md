---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Stochastic processes and learning: transitions, losses and updates\". Linked methods: PINNs and neural operators; Gillespie direct stochastic simulation (SSA). Linked code: Tiny FNO on held-out heat problems; Poisson PINN: independent grid error; PINNs and neural operators — code and checks; Immigration–death SSA: exact transient laws; Gillespie direct stochastic simulation (SSA) — code and checks. Scope of linked resources: Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "probability-learning-steps",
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
      "en": "Stochastic processes and learning: transitions, losses and updates",
      "ja": "確率過程と学習：遷移則・損失・更新を明示する"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter probability-learning-steps. See the original record for evidence and limitations."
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
        "id": "probability-learning-steps",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "fno-periodic-heat",
                "method_ids": [
                  "pinn-operators"
                ],
                "name": {
                  "en": "Tiny FNO on held-out heat problems",
                  "ja": "小型FNOの問題単位検証"
                },
                "note": {
                  "en": "Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.",
                  "ja": "同じ重みで32/64点・未見関数・OODを分けて評価します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "pinn-poisson",
                "method_ids": [
                  "pinn-operators",
                  "thomas"
                ],
                "name": {
                  "en": "Poisson PINN: independent grid error",
                  "ja": "1D Poisson PINNと独立格子誤差"
                },
                "note": {
                  "en": "Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions.",
                  "ja": "3固定seedの49パラメータPINNを解析解・FDと比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-pinn-operators",
                "method_ids": [
                  "pinn-operators"
                ],
                "name": {
                  "en": "PINNs and neural operators — code and checks",
                  "ja": "PINN・ニューラル演算子：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "immigration-death-ssa",
                "method_ids": [
                  "gillespie-ssa"
                ],
                "name": {
                  "en": "Immigration–death SSA: exact transient laws",
                  "ja": "移入–死亡SSA：有限時刻の厳密分布"
                },
                "note": {
                  "en": "Separate one displayed path from12,288fixed ensemble paths.",
                  "ja": "1本の軌跡と12,288本の固定アンサンブルを分けて検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/immigration-death-ssa/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-gillespie-ssa",
                "method_ids": [
                  "gillespie-ssa"
                ],
                "name": {
                  "en": "Gillespie direct stochastic simulation (SSA) — code and checks",
                  "ja": "Gillespie直接確率シミュレーション（SSA）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "pinn-operators",
                "name": {
                  "en": "PINNs and neural operators",
                  "ja": "PINN・ニューラル演算子"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/pinn-operators/?lang=ja"
                }
              },
              {
                "id": "gillespie-ssa",
                "name": {
                  "en": "Gillespie direct stochastic simulation (SSA)",
                  "ja": "Gillespie直接確率シミュレーション（SSA）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gillespie-ssa/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "probability-learning-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/probability-learning-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/"
        },
        "title": {
          "en": "Stochastic processes and learning: transitions, losses and updates",
          "ja": "確率過程と学習：遷移則・損失・更新を明示する"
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
        "pointer": "/chapters/probability-learning-steps",
        "record_sha256": "20a024175bda9e0d3216456cd2109d49dd44c873f6c154fed3a3bb2a0b8f6fdb",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/probability-learning-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/probability-learning-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Stochastic processes and learning: transitions, losses and updates\". Linked methods: PINNs and neural operators; Gillespie direct stochastic simulation (SSA). Linked code: Tiny FNO on held-out heat problems; Poisson PINN: independent grid error; PINNs and neural operators — code and checks; Immigration–death SSA: exact transient laws; Gillespie direct stochastic simulation (SSA) — code and checks. Scope of linked resources: Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.",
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
      "title": "Stochastic processes and learning: transitions, losses and updates",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-probability-learning-steps"
    },
    "coverage": "Resource metadata for chapter probability-learning-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_probability_learning_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-probability-learning-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Stochastic processes and learning: transitions, losses and updates\". Linked methods: PINNs and neural operators; Gillespie direct stochastic simulation (SSA). Linked code: Tiny FNO on held-out heat problems; Poisson PINN: independent grid error; PINNs and neural operators — code and checks; Immigration–death SSA: exact transient laws; Gillespie direct stochastic simulation (SSA) — code and checks. Scope of linked resources: Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.",
        "keywords": [
          "chapter",
          "probability-learning-steps",
          "確率過程と学習：遷移則・損失・更新を明示する",
          "Stochastic processes and learning: transitions, losses and updates",
          "nma-chapter-probability-learning-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Stochastic processes and learning: transitions, losses and updates",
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
  "id": "nma-chapter-probability-learning-steps",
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
    "probability-learning-steps",
    "確率過程と学習：遷移則・損失・更新を明示する",
    "Stochastic processes and learning: transitions, losses and updates",
    "nma-chapter-probability-learning-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Stochastic processes and learning: transitions, losses and updates",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-probability-learning-steps",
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

# Stochastic processes and learning: transitions, losses and updates

NaN metadata entry for the chapter "Stochastic processes and learning: transitions, losses and updates". Linked methods: PINNs and neural operators; Gillespie direct stochastic simulation (SSA). Linked code: Tiny FNO on held-out heat problems; Poisson PINN: independent grid error; PINNs and neural operators — code and checks; Immigration–death SSA: exact transient laws; Gillespie direct stochastic simulation (SSA) — code and checks. Scope of linked resources: Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.

## Identity and scope

- Card ID: nma-chapter-probability-learning-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/probability-learning-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

確率過程と学習：遷移則・損失・更新を明示する



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
