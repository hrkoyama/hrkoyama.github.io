---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Damping Runge–Kutta iterations for steady solutions\". Linked methods: Jameson-type steady multistage Runge–Kutta; Classical RK4; Dual time stepping; Low-Mach PDE preconditioning; Geometric multigrid V-cycle. Linked code: Real-space mode damping with steady multistage RK; Jameson-type steady multistage Runge–Kutta — code and checks. Scope of linked resources: Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "steady-runge-kutta",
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
      "en": "Damping Runge–Kutta iterations for steady solutions",
      "ja": "定常解のためのダンピングRunge–Kutta反復"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter steady-runge-kutta. See the original record for evidence and limitations."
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
        "id": "steady-runge-kutta",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "jameson-steady-linear-modes",
                "method_ids": [
                  "jameson-steady-rk"
                ],
                "name": {
                  "en": "Real-space mode damping with steady multistage RK",
                  "ja": "定常多段RKの実空間モード減衰"
                },
                "note": {
                  "en": "Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control.",
                  "ja": "周期格子の実残差に4段定常反復を適用し、離散モードの減衰・中立・増幅を区別します。 初回の増幅制御では元の絶対残差目標が未達でした。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/jameson-steady-linear-modes/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-jameson-steady-rk",
                "method_ids": [
                  "jameson-steady-rk"
                ],
                "name": {
                  "en": "Jameson-type steady multistage Runge–Kutta — code and checks",
                  "ja": "Jameson型の定常多段Runge–Kutta：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jameson-steady-rk/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jameson-steady-rk/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "jameson-steady-rk",
                "name": {
                  "en": "Jameson-type steady multistage Runge–Kutta",
                  "ja": "Jameson型の定常多段Runge–Kutta"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jameson-steady-rk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/jameson-steady-rk/?lang=ja"
                }
              },
              {
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "id": "dual-time",
                "name": {
                  "en": "Dual time stepping",
                  "ja": "二重時間積分"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dual-time/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dual-time/?lang=ja"
                }
              },
              {
                "id": "low-mach-preconditioning",
                "name": {
                  "en": "Low-Mach PDE preconditioning",
                  "ja": "低Mach数のPDE前処理"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/low-mach-preconditioning/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/low-mach-preconditioning/?lang=ja"
                }
              },
              {
                "id": "multigrid",
                "name": {
                  "en": "Geometric multigrid V-cycle",
                  "ja": "幾何マルチグリッドVサイクル"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/multigrid/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "steady-runge-kutta",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Reading on Jameson-family steady multistage RK iterations. The existing detailed-chapter catalog's related_methods links identify related method definitions only. Existing classical RK4, dual-time, low-Mach preconditioning and multigrid examples do not implement or validate a complete Jameson-type compressible solver. No dedicated solver, fixed-input execution or new measured result is added for this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 Jameson系の定常多段RK反復を読む章です。既存の詳細章カタログのrelated_methodsは関連する手法の定義だけを案内します。古典RK4・二重時間積分・低Mach前処理・多重格子の既存例は、完全なJameson型圧縮性流ソルバーの実装・検証を意味しません。この章専用のソルバー、固定入力実行例、新しい測定結果は追加していません。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/steady-runge-kutta/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/steady-runge-kutta/"
        },
        "title": {
          "en": "Damping Runge–Kutta iterations for steady solutions",
          "ja": "定常解のためのダンピングRunge–Kutta反復"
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
        "pointer": "/chapters/steady-runge-kutta",
        "record_sha256": "1182162553d497618bb93cad941a60b165696d90642772066ed033f753f20f14",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/steady-runge-kutta/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/steady-runge-kutta/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Damping Runge–Kutta iterations for steady solutions\". Linked methods: Jameson-type steady multistage Runge–Kutta; Classical RK4; Dual time stepping; Low-Mach PDE preconditioning; Geometric multigrid V-cycle. Linked code: Real-space mode damping with steady multistage RK; Jameson-type steady multistage Runge–Kutta — code and checks. Scope of linked resources: Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control.",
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
      "title": "Damping Runge–Kutta iterations for steady solutions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-steady-runge-kutta"
    },
    "coverage": "Resource metadata for chapter steady-runge-kutta. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_steady_runge_kutta.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-steady-runge-kutta-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Damping Runge–Kutta iterations for steady solutions\". Linked methods: Jameson-type steady multistage Runge–Kutta; Classical RK4; Dual time stepping; Low-Mach PDE preconditioning; Geometric multigrid V-cycle. Linked code: Real-space mode damping with steady multistage RK; Jameson-type steady multistage Runge–Kutta — code and checks. Scope of linked resources: Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control.",
        "keywords": [
          "chapter",
          "steady-runge-kutta",
          "定常解のためのダンピングRunge–Kutta反復",
          "Damping Runge–Kutta iterations for steady solutions",
          "nma-chapter-steady-runge-kutta"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Damping Runge–Kutta iterations for steady solutions",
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
  "id": "nma-chapter-steady-runge-kutta",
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
    "steady-runge-kutta",
    "定常解のためのダンピングRunge–Kutta反復",
    "Damping Runge–Kutta iterations for steady solutions",
    "nma-chapter-steady-runge-kutta"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Damping Runge–Kutta iterations for steady solutions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-steady-runge-kutta",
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

# Damping Runge–Kutta iterations for steady solutions

NaN metadata entry for the chapter "Damping Runge–Kutta iterations for steady solutions". Linked methods: Jameson-type steady multistage Runge–Kutta; Classical RK4; Dual time stepping; Low-Mach PDE preconditioning; Geometric multigrid V-cycle. Linked code: Real-space mode damping with steady multistage RK; Jameson-type steady multistage Runge–Kutta — code and checks. Scope of linked resources: Apply four steady residual stages on a periodic grid, separating damping, neutrality and amplification of discrete modes. The retained first run missed the original absolute residual goal in the expanding control.

## Identity and scope

- Card ID: nma-chapter-steady-runge-kutta
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/steady-runge-kutta
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

定常解のためのダンピングRunge–Kutta反復



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
