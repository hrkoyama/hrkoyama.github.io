---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"The carbuncle phenomenon\". Linked methods: Roe; Acoustic Roe entropy correction; HLL; HLLE / Einfeldt wave speeds; AUSM-family flux splitting. Scope of linked resources: Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL. Linked equations: Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Stationary-shock odd–even diagnostic — references and comparison conditions. Scope of linked resources: Compare analytic downstream states of a stationary Mach-6 normal shock with seeded row-decoupling diagnostics and unperturbed controls. This is not validation of every transverse instability. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "carbuncle",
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
      "en": "The carbuncle phenomenon",
      "ja": "カーバンクル現象"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter carbuncle. See the original record for evidence and limitations."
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
        "id": "carbuncle",
        "resource_navigation": {
          "groups": {
            "code": [],
            "equations": [
              {
                "context_problem_id": "odd-even",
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
                "id": "odd-even",
                "image": {
                  "caption": {
                    "en": "Stored odd–even diagnostic for a stationary planar shock.",
                    "ja": "保存済み定常平面衝撃波のodd–even診断。"
                  },
                  "height": 1040,
                  "sha256": "bd795bce6943a209b564e085844c53b372d77e33c597d213a39fa9f9f3c3cfcf",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/shock-methods/planar-128-0.png",
                  "width": 1820
                },
                "name": {
                  "en": "Stationary-shock odd–even diagnostic",
                  "ja": "定常平面衝撃波のodd–even診断"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/odd-even/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/odd-even/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "odd-even",
                "id": "roe",
                "name": {
                  "en": "Roe",
                  "ja": "Roe法"
                },
                "note": {
                  "en": "Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL.",
                  "ja": "保存された垂直衝撃波診断の流束とRoe音響エントロピー平滑化です。圧力センサー混合法をRotated-RHLLと同一視しません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=ja"
                }
              },
              {
                "context_problem_id": "odd-even",
                "id": "entropy-fix",
                "name": {
                  "en": "Acoustic Roe entropy correction",
                  "ja": "Roe音響波のエントロピー修正"
                },
                "note": {
                  "en": "Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL.",
                  "ja": "保存された垂直衝撃波診断の流束とRoe音響エントロピー平滑化です。圧力センサー混合法をRotated-RHLLと同一視しません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/entropy-fix/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/entropy-fix/?lang=ja"
                }
              },
              {
                "context_problem_id": "odd-even",
                "id": "hll",
                "name": {
                  "en": "HLL",
                  "ja": "HLL"
                },
                "note": {
                  "en": "Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL.",
                  "ja": "保存された垂直衝撃波診断の流束とRoe音響エントロピー平滑化です。圧力センサー混合法をRotated-RHLLと同一視しません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hll/?lang=ja"
                }
              },
              {
                "context_problem_id": "odd-even",
                "id": "hlle",
                "name": {
                  "en": "HLLE / Einfeldt wave speeds",
                  "ja": "HLLE／Einfeldt波速"
                },
                "note": {
                  "en": "Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL.",
                  "ja": "保存された垂直衝撃波診断の流束とRoe音響エントロピー平滑化です。圧力センサー混合法をRotated-RHLLと同一視しません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja"
                }
              },
              {
                "context_problem_id": "odd-even",
                "id": "ausm",
                "name": {
                  "en": "AUSM-family flux splitting",
                  "ja": "AUSM系列の流束分割"
                },
                "note": {
                  "en": "Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL.",
                  "ja": "保存された垂直衝撃波診断の流束とRoe音響エントロピー平滑化です。圧力センサー混合法をRotated-RHLLと同一視しません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-odd-even",
                "name": {
                  "en": "Stationary-shock odd–even diagnostic — references and comparison conditions",
                  "ja": "定常平面衝撃波のodd–even診断：参照・比較条件"
                },
                "note": {
                  "en": "Compare analytic downstream states of a stationary Mach-6 normal shock with seeded row-decoupling diagnostics and unperturbed controls. This is not validation of every transverse instability.",
                  "ja": "Mach-6定常垂直衝撃波の解析的下流状態と、種を与えた行デカップリング指標・無擾乱対照を比較します。一般的な横方向不安定性全体の検証ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/odd-even/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/odd-even/?lang=ja#references-ja"
                }
              }
            ]
          },
          "id": "carbuncle",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/carbuncle/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/carbuncle/"
        },
        "title": {
          "en": "The carbuncle phenomenon",
          "ja": "カーバンクル現象"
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
        "pointer": "/chapters/carbuncle",
        "record_sha256": "f7ca97b895f94391bcdca91b9ae844f88197aef051fbb113550207239520b9a9",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/carbuncle/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/carbuncle/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"The carbuncle phenomenon\". Linked methods: Roe; Acoustic Roe entropy correction; HLL; HLLE / Einfeldt wave speeds; AUSM-family flux splitting. Scope of linked resources: Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL. Linked equations: Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Stationary-shock odd–even diagnostic — references and comparison conditions. Scope of linked resources: Compare analytic downstream states of a stationary Mach-6 normal shock with seeded row-decoupling diagnostics and unperturbed controls. This is not validation of every transverse instability. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "The carbuncle phenomenon",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-carbuncle"
    },
    "coverage": "Resource metadata for chapter carbuncle. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_carbuncle.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-carbuncle-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"The carbuncle phenomenon\". Linked methods: Roe; Acoustic Roe entropy correction; HLL; HLLE / Einfeldt wave speeds; AUSM-family flux splitting. Scope of linked resources: Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL. Linked equations: Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Stationary-shock odd–even diagnostic — references and comparison conditions. Scope of linked resources: Compare analytic downstream states of a stationary Mach-6 normal shock with seeded row-decoupling diagnostics and unperturbed controls. This is not validation of every transverse instability. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "carbuncle",
          "カーバンクル現象",
          "The carbuncle phenomenon",
          "nma-chapter-carbuncle"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "The carbuncle phenomenon",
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
  "id": "nma-chapter-carbuncle",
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
    "carbuncle",
    "カーバンクル現象",
    "The carbuncle phenomenon",
    "nma-chapter-carbuncle"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "The carbuncle phenomenon",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-carbuncle",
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

# The carbuncle phenomenon

NaN metadata entry for the chapter "The carbuncle phenomenon". Linked methods: Roe; Acoustic Roe entropy correction; HLL; HLLE / Einfeldt wave speeds; AUSM-family flux splitting. Scope of linked resources: Fluxes and Roe acoustic entropy smoothing used in the stored normal-shock diagnostic. The pressure-sensor blend is not identified as Rotated-RHLL. Linked equations: Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Stationary-shock odd–even diagnostic — references and comparison conditions. Scope of linked resources: Compare analytic downstream states of a stationary Mach-6 normal shock with seeded row-decoupling diagnostics and unperturbed controls. This is not validation of every transverse instability. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-carbuncle
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/carbuncle
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

カーバンクル現象



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
