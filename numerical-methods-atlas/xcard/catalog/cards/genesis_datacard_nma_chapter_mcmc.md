---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Markov-chain Monte Carlo / MCMC\". Linked code: Gaussian-target MCMC: distribution, autocorrelation and ESS; Multimodal MCMC: trapping, false reassurance and a global proposal; Joint target and MCSE for a correlated bivariate Gaussian; Markov-chain Monte Carlo / MCMC — code and checks. Scope of linked resources: Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "mcmc",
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
      "en": "Markov-chain Monte Carlo / MCMC",
      "ja": "Markov連鎖Monte Carlo"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter mcmc. See the original record for evidence and limitations."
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
        "id": "mcmc",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "gaussian-mcmc",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Gaussian-target MCMC: distribution, autocorrelation and ESS",
                  "ja": "Gaussian標的のMCMC：分布・自己相関・ESS"
                },
                "note": {
                  "en": "Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence.",
                  "ja": "32本のMetropolis連鎖を既知の標準正規分布へ照合し、平均・分散・CDF、自己相関時間、ESSと標本予算依存を記録します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gaussian-mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gaussian-mcmc/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "mcmc-multimodal-mixing",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Multimodal MCMC: trapping, false reassurance and a global proposal",
                  "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案"
                },
                "note": {
                  "en": "Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration.",
                  "ja": "同じ2峰密度を、分散初期値の局所MH・同じ峰からの局所MH・対称reflectionを混ぜるMHで比較。期待した混合不良の検出と、実際の峰間移動を分けて検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-multimodal-mixing/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-multimodal-mixing/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "correlated-gaussian-mcmc",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE"
                },
                "note": {
                  "en": "Test actual2D MH paths against known joint moments and same-data ArviZ diagnostics.",
                  "ja": "実2D MH軌道を既知のjointモーメントと同一データArviZ診断で検査。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-mcmc",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Markov-chain Monte Carlo / MCMC — code and checks",
                  "ja": "Markov連鎖Monte Carlo：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "mcmc",
                "name": {
                  "en": "Markov-chain Monte Carlo / MCMC",
                  "ja": "Markov連鎖Monte Carlo"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "mcmc",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/mcmc/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mcmc/"
        },
        "title": {
          "en": "Markov-chain Monte Carlo / MCMC",
          "ja": "Markov連鎖Monte Carlo"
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
        "pointer": "/chapters/mcmc",
        "record_sha256": "647a6a4fca634a7bb0087af01b5e62a9b41d82a5cfc6417cc1dc60b192582c0c",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/mcmc/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mcmc/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Markov-chain Monte Carlo / MCMC\". Linked code: Gaussian-target MCMC: distribution, autocorrelation and ESS; Multimodal MCMC: trapping, false reassurance and a global proposal; Joint target and MCSE for a correlated bivariate Gaussian; Markov-chain Monte Carlo / MCMC — code and checks. Scope of linked resources: Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence.",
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
      "title": "Markov-chain Monte Carlo / MCMC",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-mcmc"
    },
    "coverage": "Resource metadata for chapter mcmc. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_mcmc.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-mcmc-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Markov-chain Monte Carlo / MCMC\". Linked code: Gaussian-target MCMC: distribution, autocorrelation and ESS; Multimodal MCMC: trapping, false reassurance and a global proposal; Joint target and MCSE for a correlated bivariate Gaussian; Markov-chain Monte Carlo / MCMC — code and checks. Scope of linked resources: Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence.",
        "keywords": [
          "chapter",
          "mcmc",
          "Markov連鎖Monte Carlo",
          "Markov-chain Monte Carlo / MCMC",
          "nma-chapter-mcmc"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Markov-chain Monte Carlo / MCMC",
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
  "id": "nma-chapter-mcmc",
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
    "mcmc",
    "Markov連鎖Monte Carlo",
    "Markov-chain Monte Carlo / MCMC",
    "nma-chapter-mcmc"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Markov-chain Monte Carlo / MCMC",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-mcmc",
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

# Markov-chain Monte Carlo / MCMC

NaN metadata entry for the chapter "Markov-chain Monte Carlo / MCMC". Linked code: Gaussian-target MCMC: distribution, autocorrelation and ESS; Multimodal MCMC: trapping, false reassurance and a global proposal; Joint target and MCSE for a correlated bivariate Gaussian; Markov-chain Monte Carlo / MCMC — code and checks. Scope of linked resources: Check 32 Metropolis chains against a known standard-normal target; record mean, variance, CDF, autocorrelation time, ESS and sample-budget dependence.

## Identity and scope

- Card ID: nma-chapter-mcmc
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/mcmc
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Markov連鎖Monte Carlo



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
