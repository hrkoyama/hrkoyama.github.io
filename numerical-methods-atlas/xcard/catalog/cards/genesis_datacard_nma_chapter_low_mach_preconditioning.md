---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Preconditioning matrices, low Mach numbers, sonic points and entropy fixes\". Linked methods: Acoustic Roe entropy correction; Low-Mach PDE preconditioning. Linked code: Acoustic Roe entropy correction — code and checks; Low-Mach isentropic vortex: preconditioned Roe flux verification; Low-Mach PDE preconditioning — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "low-mach-preconditioning",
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
      "en": "Preconditioning matrices, low Mach numbers, sonic points and entropy fixes",
      "ja": "前処理行列・低Mach数・音速点とエントロピー修正"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter low-mach-preconditioning. See the original record for evidence and limitations."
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
        "id": "low-mach-preconditioning",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "id": "method-entropy-fix",
                "method_ids": [
                  "entropy-fix"
                ],
                "name": {
                  "en": "Acoustic Roe entropy correction — code and checks",
                  "ja": "Roe音響波のエントロピー修正：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/entropy-fix/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/entropy-fix/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "low-mach-vortex",
                "method_ids": [
                  "roe",
                  "low-mach-preconditioning",
                  "muscl",
                  "ssprk33"
                ],
                "name": {
                  "en": "Low-Mach isentropic vortex: preconditioned Roe flux verification",
                  "ja": "低Mach等エントロピー渦：前処理Roe流束の軽量検証"
                },
                "note": {
                  "en": "The same nonlinear 2D Euler vortex is evolved to T=0.1 on N=16/32/64 at background Mach 0.1/0.01, comparing ordinary Roe with Miczek spatial flux preconditioning. Twelve fixed runs retain velocity and dynamically scaled pressure errors, conserved budgets, acoustic steps and actual stage states.",
                  "ja": "同じ非線形2次元Euler渦をN=16/32/64、背景Mach数.1/.01でT=.1まで進め、通常RoeとMiczek型の空間流束前処理を比較します。全12計算で、速度・動圧スケールの圧力誤差、保存収支、音響刻み、実段状態を調べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/low-mach-vortex/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/low-mach-vortex/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-low-mach-preconditioning",
                "method_ids": [
                  "low-mach-preconditioning"
                ],
                "name": {
                  "en": "Low-Mach PDE preconditioning — code and checks",
                  "ja": "低Mach数のPDE前処理：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/low-mach-preconditioning/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/low-mach-preconditioning/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "entropy-fix",
                "name": {
                  "en": "Acoustic Roe entropy correction",
                  "ja": "Roe音響波のエントロピー修正"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/entropy-fix/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/entropy-fix/?lang=ja"
                }
              },
              {
                "id": "low-mach-preconditioning",
                "name": {
                  "en": "Low-Mach PDE preconditioning",
                  "ja": "低Mach数のPDE前処理"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/low-mach-preconditioning/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/low-mach-preconditioning/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "low-mach-preconditioning",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/low-mach-preconditioning/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/low-mach-preconditioning/"
        },
        "title": {
          "en": "Preconditioning matrices, low Mach numbers, sonic points and entropy fixes",
          "ja": "前処理行列・低Mach数・音速点とエントロピー修正"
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
        "pointer": "/chapters/low-mach-preconditioning",
        "record_sha256": "54262c42478cc833d0b5e93b250f63ecdd41dca2cbe129bde8143fb5aa785b7e",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/low-mach-preconditioning/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/low-mach-preconditioning/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Preconditioning matrices, low Mach numbers, sonic points and entropy fixes\". Linked methods: Acoustic Roe entropy correction; Low-Mach PDE preconditioning. Linked code: Acoustic Roe entropy correction — code and checks; Low-Mach isentropic vortex: preconditioned Roe flux verification; Low-Mach PDE preconditioning — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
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
      "title": "Preconditioning matrices, low Mach numbers, sonic points and entropy fixes",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-low-mach-preconditioning"
    },
    "coverage": "Resource metadata for chapter low-mach-preconditioning. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_low_mach_preconditioning.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-low-mach-preconditioning-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Preconditioning matrices, low Mach numbers, sonic points and entropy fixes\". Linked methods: Acoustic Roe entropy correction; Low-Mach PDE preconditioning. Linked code: Acoustic Roe entropy correction — code and checks; Low-Mach isentropic vortex: preconditioned Roe flux verification; Low-Mach PDE preconditioning — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
        "keywords": [
          "chapter",
          "low-mach-preconditioning",
          "前処理行列・低Mach数・音速点とエントロピー修正",
          "Preconditioning matrices, low Mach numbers, sonic points and entropy fixes",
          "nma-chapter-low-mach-preconditioning"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Preconditioning matrices, low Mach numbers, sonic points and entropy fixes",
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
  "id": "nma-chapter-low-mach-preconditioning",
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
    "low-mach-preconditioning",
    "前処理行列・低Mach数・音速点とエントロピー修正",
    "Preconditioning matrices, low Mach numbers, sonic points and entropy fixes",
    "nma-chapter-low-mach-preconditioning"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Preconditioning matrices, low Mach numbers, sonic points and entropy fixes",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-low-mach-preconditioning",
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

# Preconditioning matrices, low Mach numbers, sonic points and entropy fixes

NaN metadata entry for the chapter "Preconditioning matrices, low Mach numbers, sonic points and entropy fixes". Linked methods: Acoustic Roe entropy correction; Low-Mach PDE preconditioning. Linked code: Acoustic Roe entropy correction — code and checks; Low-Mach isentropic vortex: preconditioned Roe flux verification; Low-Mach PDE preconditioning — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.

## Identity and scope

- Card ID: nma-chapter-low-mach-preconditioning
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/low-mach-preconditioning
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

前処理行列・低Mach数・音速点とエントロピー修正



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
