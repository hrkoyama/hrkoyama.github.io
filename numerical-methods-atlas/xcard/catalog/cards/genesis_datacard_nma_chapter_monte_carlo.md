---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Monte Carlo integration\". Linked methods: Monte Carlo integration; Monte Carlo integration. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Linked references: Monte Carlo: integral errors and interval coverage across 256 seeds — references and comparison conditions; Monte Carlo: integral errors and interval coverage across 256 seeds — references and checks. Scope of linked resources: Check errors, standard errors and interval coverage across 256 seeds against the known integral. This does not compare individual random realizations with a deterministic trajectory. Linked code: Monte Carlo: integral errors and interval coverage across 256 seeds; Ordinary importance sampling of a normal rare tail; Monte Carlo integration — code and checks; Monte Carlo: integral errors and interval coverage across 256 seeds — code and validation status. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "monte-carlo",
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
      "en": "Monte Carlo integration",
      "ja": "Monte Carlo積分"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter monte-carlo. See the original record for evidence and limitations."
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
        "id": "monte-carlo",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "mc-integral",
                "method_ids": [
                  "monte-carlo"
                ],
                "name": {
                  "en": "Monte Carlo: integral errors and interval coverage across 256 seeds",
                  "ja": "Monte Carlo：256 seedの積分誤差と区間被覆"
                },
                "note": {
                  "en": "Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
                  "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/mc-integral/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/mc-integral/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "normal-tail-importance",
                "method_ids": [
                  "monte-carlo"
                ],
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail",
                  "ja": "正規稀少尾の通常importance sampling"
                },
                "note": {
                  "en": "Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics.",
                  "ja": "通常の尤度比平均を解析モーメント・独立seed分散・有限被覆診断で確認。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-monte-carlo",
                "method_ids": [
                  "monte-carlo"
                ],
                "name": {
                  "en": "Monte Carlo integration — code and checks",
                  "ja": "Monte Carlo積分：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-mc-integral",
                "name": {
                  "en": "Monte Carlo: integral errors and interval coverage across 256 seeds — code and validation status",
                  "ja": "Monte Carlo：256 seedの積分誤差と区間被覆：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mc-integral/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mc-integral/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "id": "formulation-mc-integral",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
                  "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-mc-integral-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-mc-integral-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "mc-integral",
                "image": {
                  "caption": {
                    "en": "The same public fixed-input calculation. Shows solutions, analytic/independent references or errors; numerical criteria and CSV are linked in the execution entry.",
                    "ja": "公開した固定入力と同じ計算結果。解・解析参照または独立参照・誤差を図示。数値条件とCSVを実行ページに保存。"
                  },
                  "height": 570,
                  "sha256": "4cf13e6caa8b077ba142098a66b8a065a8fae2aee3f24f06fcd8d0ef1bce6cf9",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/mc-integral/preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Monte Carlo: integral errors and interval coverage across 256 seeds",
                  "ja": "Monte Carlo：256 seedの積分誤差と区間被覆"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mc-integral/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mc-integral/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "monte-carlo",
                "name": {
                  "en": "Monte Carlo integration",
                  "ja": "Monte Carlo積分"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=ja"
                }
              },
              {
                "context_problem_id": "mc-integral",
                "id": "monte-carlo",
                "name": {
                  "en": "Monte Carlo integration",
                  "ja": "Monte Carlo積分"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-mc-integral",
                "name": {
                  "en": "Monte Carlo: integral errors and interval coverage across 256 seeds — references and comparison conditions",
                  "ja": "Monte Carlo：256 seedの積分誤差と区間被覆：参照・比較条件"
                },
                "note": {
                  "en": "Check errors, standard errors and interval coverage across 256 seeds against the known integral. This does not compare individual random realizations with a deterministic trajectory.",
                  "ja": "既知の積分値を基準に256 seedの誤差・標準誤差・区間被覆を確認します。個々の乱数軌道の決定論的な解との比較ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mc-integral/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mc-integral/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-mc-integral",
                "name": {
                  "en": "Monte Carlo: integral errors and interval coverage across 256 seeds — references and checks",
                  "ja": "Monte Carlo：256 seedの積分誤差と区間被覆：参照・検証"
                },
                "note": {
                  "en": "Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events.",
                  "ja": "U[0,1]でx²を積分。256の独立seedで解析積分・分散と比較し、Nの平方根に反比例するRMS誤差と区間被覆を確認。MCMC・希少事象は対象外。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/mc-integral/?lang=en#mc-integral-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/mc-integral/?lang=ja#mc-integral-ja-validation"
                }
              }
            ]
          },
          "id": "monte-carlo",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/monte-carlo/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/monte-carlo/"
        },
        "title": {
          "en": "Monte Carlo integration",
          "ja": "Monte Carlo積分"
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
        "pointer": "/chapters/monte-carlo",
        "record_sha256": "d89fd83dac0b6a14a79d2184728cff3a874950daf8c6aa3faf76206c0662e999",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/monte-carlo/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/monte-carlo/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Monte Carlo integration\". Linked methods: Monte Carlo integration; Monte Carlo integration. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Linked references: Monte Carlo: integral errors and interval coverage across 256 seeds — references and comparison conditions; Monte Carlo: integral errors and interval coverage across 256 seeds — references and checks. Scope of linked resources: Check errors, standard errors and interval coverage across 256 seeds against the known integral. This does not compare individual random realizations with a deterministic trajectory. Linked code: Monte Carlo: integral errors and interval coverage across 256 seeds; Ordinary importance sampling of a normal rare tail; Monte Carlo integration — code and checks; Monte Carlo: integral errors and interval coverage across 256 seeds — code and validation status. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Monte Carlo integration",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-monte-carlo"
    },
    "coverage": "Resource metadata for chapter monte-carlo. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_monte_carlo.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-monte-carlo-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Monte Carlo integration\". Linked methods: Monte Carlo integration; Monte Carlo integration. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Linked references: Monte Carlo: integral errors and interval coverage across 256 seeds — references and comparison conditions; Monte Carlo: integral errors and interval coverage across 256 seeds — references and checks. Scope of linked resources: Check errors, standard errors and interval coverage across 256 seeds against the known integral. This does not compare individual random realizations with a deterministic trajectory. Linked code: Monte Carlo: integral errors and interval coverage across 256 seeds; Ordinary importance sampling of a normal rare tail; Monte Carlo integration — code and checks; Monte Carlo: integral errors and interval coverage across 256 seeds — code and validation status. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "monte-carlo",
          "Monte Carlo積分",
          "Monte Carlo integration",
          "nma-chapter-monte-carlo"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Monte Carlo integration",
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
  "id": "nma-chapter-monte-carlo",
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
    "monte-carlo",
    "Monte Carlo積分",
    "Monte Carlo integration",
    "nma-chapter-monte-carlo"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Monte Carlo integration",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-monte-carlo",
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

# Monte Carlo integration

NaN metadata entry for the chapter "Monte Carlo integration". Linked methods: Monte Carlo integration; Monte Carlo integration. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Integrate x² under U[0,1]. Compare 256 independent seeds with analytic integral and variance, checking N^-1/2 RMS scaling and interval coverage. Excludes MCMC and rare events. Linked references: Monte Carlo: integral errors and interval coverage across 256 seeds — references and comparison conditions; Monte Carlo: integral errors and interval coverage across 256 seeds — references and checks. Scope of linked resources: Check errors, standard errors and interval coverage across 256 seeds against the known integral. This does not compare individual random realizations with a deterministic trajectory. Linked code: Monte Carlo: integral errors and interval coverage across 256 seeds; Ordinary importance sampling of a normal rare tail; Monte Carlo integration — code and checks; Monte Carlo: integral errors and interval coverage across 256 seeds — code and validation status. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-monte-carlo
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/monte-carlo
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Monte Carlo積分



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
