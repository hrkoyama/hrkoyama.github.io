---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"NASA 2D verification and validation case catalog\". Linked methods: HLL; MUSCL reconstruction; Minmod; Monotonized central / MC. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 15-degree wedge shock (Mach variants merged) — references and comparison conditions. Scope of linked resources: Use analytic weak-branch oblique-shock angles and state ratios together with mesh refinement. Inspect the conditions separately for each Mach-number variant. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "nasa-2d",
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
      "en": "NASA 2D verification and validation case catalog",
      "ja": "NASAの2次元検証・妥当性確認問題集"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter nasa-2d. See the original record for evidence and limitations."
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
        "id": "nasa-2d",
        "resource_navigation": {
          "groups": {
            "code": [],
            "equations": [
              {
                "context_problem_id": "nasa-wedge",
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "nasa-wedge",
                "image": {
                  "caption": {
                    "en": "Stored Mach-2 example from the merged wedge Mach variants.",
                    "ja": "同一問題に統合したMach数違いのうち、Mach 2の保存図を代表表示。"
                  },
                  "height": 624,
                  "sha256": "05289a877f8a6798fb091f7bfef9baeaf0e6e0825c9bb3c51081929de0d032da",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/comparisons/wedge-m2-mc.png",
                  "width": 1430
                },
                "name": {
                  "en": "15-degree wedge shock (Mach variants merged)",
                  "ja": "15度楔の斜め衝撃波（Mach数の違いを統合）"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nasa-wedge/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nasa-wedge/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "nasa-wedge",
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "context_problem_id": "nasa-wedge",
                "id": "muscl",
                "name": {
                  "en": "MUSCL reconstruction",
                  "ja": "MUSCL再構成"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/muscl/?lang=ja"
                }
              },
              {
                "context_problem_id": "nasa-wedge",
                "id": "minmod",
                "name": {
                  "en": "Minmod",
                  "ja": "Minmod"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/minmod/?lang=ja"
                }
              },
              {
                "context_problem_id": "nasa-wedge",
                "id": "mc",
                "name": {
                  "en": "Monotonized central / MC",
                  "ja": "単調中心勾配制限／MC"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mc/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-nasa-wedge",
                "name": {
                  "en": "15-degree wedge shock (Mach variants merged) — references and comparison conditions",
                  "ja": "15度楔の斜め衝撃波（Mach数の違いを統合）：参照・比較条件"
                },
                "note": {
                  "en": "Use analytic weak-branch oblique-shock angles and state ratios together with mesh refinement. Inspect the conditions separately for each Mach-number variant.",
                  "ja": "斜め衝撃波の弱い枝に対する衝撃波角・状態比の解析関係と、格子収束を用います。Mach数別の条件は統合せず確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nasa-wedge/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/nasa-wedge/?lang=ja#references-ja"
                }
              }
            ]
          },
          "id": "nasa-2d",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/nasa-2d/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nasa-2d/"
        },
        "title": {
          "en": "NASA 2D verification and validation case catalog",
          "ja": "NASAの2次元検証・妥当性確認問題集"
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
        "pointer": "/chapters/nasa-2d",
        "record_sha256": "0a8131acbc8f22c475bf5a723d15cc0cf4f4b20b691eb20095ed219ec6463032",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/nasa-2d/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/nasa-2d/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"NASA 2D verification and validation case catalog\". Linked methods: HLL; MUSCL reconstruction; Minmod; Monotonized central / MC. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 15-degree wedge shock (Mach variants merged) — references and comparison conditions. Scope of linked resources: Use analytic weak-branch oblique-shock angles and state ratios together with mesh refinement. Inspect the conditions separately for each Mach-number variant. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "NASA 2D verification and validation case catalog",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-nasa-2d"
    },
    "coverage": "Resource metadata for chapter nasa-2d. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_nasa_2d.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-nasa-2d-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"NASA 2D verification and validation case catalog\". Linked methods: HLL; MUSCL reconstruction; Minmod; Monotonized central / MC. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 15-degree wedge shock (Mach variants merged) — references and comparison conditions. Scope of linked resources: Use analytic weak-branch oblique-shock angles and state ratios together with mesh refinement. Inspect the conditions separately for each Mach-number variant. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "nasa-2d",
          "NASAの2次元検証・妥当性確認問題集",
          "NASA 2D verification and validation case catalog",
          "nma-chapter-nasa-2d"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "NASA 2D verification and validation case catalog",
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
  "id": "nma-chapter-nasa-2d",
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
    "nasa-2d",
    "NASAの2次元検証・妥当性確認問題集",
    "NASA 2D verification and validation case catalog",
    "nma-chapter-nasa-2d"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "NASA 2D verification and validation case catalog",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-nasa-2d",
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

# NASA 2D verification and validation case catalog

NaN metadata entry for the chapter "NASA 2D verification and validation case catalog". Linked methods: HLL; MUSCL reconstruction; Minmod; Monotonized central / MC. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 15-degree wedge shock (Mach variants merged) — references and comparison conditions. Scope of linked resources: Use analytic weak-branch oblique-shock angles and state ratios together with mesh refinement. Inspect the conditions separately for each Mach-number variant. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-nasa-2d
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/nasa-2d
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

NASAの2次元検証・妥当性確認問題集



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
