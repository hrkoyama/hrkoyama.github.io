---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Advanced limiters: TVB and positivity preservation\". Linked methods: TVB modified minmod; Mean-preserving positive-state scaling. Linked code: TVB modified minmod — code and checks; Euler double rarefaction: positivity at every stage; Mean-preserving positive-state scaling — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "advanced-limiters",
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
      "en": "Advanced limiters: TVB and positivity preservation",
      "ja": "発展的な勾配制限：TVBと正値性保存"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter advanced-limiters. See the original record for evidence and limitations."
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
        "id": "advanced-limiters",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "id": "method-tvb",
                "method_ids": [
                  "tvb"
                ],
                "name": {
                  "en": "TVB modified minmod — code and checks",
                  "ja": "TVB修正minmod：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tvb/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tvb/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "euler-double-rarefaction-positivity",
                "method_ids": [
                  "lax-friedrichs",
                  "muscl",
                  "positive-scaling",
                  "ssprk33"
                ],
                "name": {
                  "en": "Euler double rarefaction: positivity at every stage",
                  "ja": "Euler二重膨張波：段階ごとの正値性"
                },
                "note": {
                  "en": "Evolve the existing strong double rarefaction on 128/256/512 cells, connecting mean-preserving positivity scaling to MUSCL, global LF fluxes and SSPRK(3,3). Log density, pressure and boundary budgets for every FE substep and SSP convex combination.",
                  "ja": "既存の強い二重希薄波を128/256/512セルで計算し、平均保存型の正値性スケーリングをMUSCL・大域LF流束・SSPRK(3,3)へ接続します。各前進Euler段と各SSP凸結合の密度・圧力・境界保存収支を記録します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/euler-double-rarefaction-positivity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/euler-double-rarefaction-positivity/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-positive-scaling",
                "method_ids": [
                  "positive-scaling"
                ],
                "name": {
                  "en": "Mean-preserving positive-state scaling — code and checks",
                  "ja": "平均を保つ正値状態スケーリング：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/positive-scaling/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/positive-scaling/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "tvb",
                "name": {
                  "en": "TVB modified minmod",
                  "ja": "TVB修正minmod"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tvb/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/tvb/?lang=ja"
                }
              },
              {
                "id": "positive-scaling",
                "name": {
                  "en": "Mean-preserving positive-state scaling",
                  "ja": "平均を保つ正値状態スケーリング"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/positive-scaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/positive-scaling/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "advanced-limiters",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/advanced-limiters/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced-limiters/"
        },
        "title": {
          "en": "Advanced limiters: TVB and positivity preservation",
          "ja": "発展的な勾配制限：TVBと正値性保存"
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
        "pointer": "/chapters/advanced-limiters",
        "record_sha256": "0275a05fd79aabd6697e0a9a8e58dd47f9b04f10a94c6b3155fe613d225c2538",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/advanced-limiters/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/advanced-limiters/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Advanced limiters: TVB and positivity preservation\". Linked methods: TVB modified minmod; Mean-preserving positive-state scaling. Linked code: TVB modified minmod — code and checks; Euler double rarefaction: positivity at every stage; Mean-preserving positive-state scaling — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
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
      "title": "Advanced limiters: TVB and positivity preservation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-advanced-limiters"
    },
    "coverage": "Resource metadata for chapter advanced-limiters. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_advanced_limiters.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-advanced-limiters-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Advanced limiters: TVB and positivity preservation\". Linked methods: TVB modified minmod; Mean-preserving positive-state scaling. Linked code: TVB modified minmod — code and checks; Euler double rarefaction: positivity at every stage; Mean-preserving positive-state scaling — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
        "keywords": [
          "chapter",
          "advanced-limiters",
          "発展的な勾配制限：TVBと正値性保存",
          "Advanced limiters: TVB and positivity preservation",
          "nma-chapter-advanced-limiters"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Advanced limiters: TVB and positivity preservation",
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
  "id": "nma-chapter-advanced-limiters",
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
    "advanced-limiters",
    "発展的な勾配制限：TVBと正値性保存",
    "Advanced limiters: TVB and positivity preservation",
    "nma-chapter-advanced-limiters"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Advanced limiters: TVB and positivity preservation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-advanced-limiters",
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

# Advanced limiters: TVB and positivity preservation

NaN metadata entry for the chapter "Advanced limiters: TVB and positivity preservation". Linked methods: TVB modified minmod; Mean-preserving positive-state scaling. Linked code: TVB modified minmod — code and checks; Euler double rarefaction: positivity at every stage; Mean-preserving positive-state scaling — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.

## Identity and scope

- Card ID: nma-chapter-advanced-limiters
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/advanced-limiters
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

発展的な勾配制限：TVBと正値性保存



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
