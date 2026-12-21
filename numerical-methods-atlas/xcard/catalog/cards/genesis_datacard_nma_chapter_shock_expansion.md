---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Traced PPM, AUSM variants and curved bow shocks\". Linked methods: Limited PPM reconstruction; HLLC; HLLE / Einfeldt wave speeds; AUSM-family flux splitting; Roe; HLLE / Einfeldt wave speeds; AUSM-family flux splitting; Rotated-hybrid Riemann solver. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Compressible Euler equations; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: One-dimensional strong pressure jump — references and comparison conditions; Cylinder-forebody bow shock — references and comparison conditions. Scope of linked resources: A semi-analytic Riemann reference is stored for this strong pressure jump. Its initial states differ from the library's standard Sod problem. Linked figures: One-dimensional strong pressure jump; Cylinder-forebody bow shock. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "shock-expansion",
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
      "en": "Traced PPM, AUSM variants and curved bow shocks",
      "ja": "波追跡PPM、AUSM系と曲面前方の衝撃波"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter shock-expansion. See the original record for evidence and limitations."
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
        "id": "shock-expansion",
        "resource_navigation": {
          "groups": {
            "code": [],
            "equations": [
              {
                "context_problem_id": "strong-shock",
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
              },
              {
                "context_problem_id": "cylinder-forebody",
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
                "id": "strong-shock",
                "image": {
                  "caption": {
                    "en": "Stored density from a completed PPM run, distinct from variants that stopped.",
                    "ja": "完了したPPM計算の保存密度。停止した他の変種とは区別しています。"
                  },
                  "height": 494,
                  "sha256": "50ec1a3a9f99ff8a6c3d0a45f77b89f15237ac3ed8eb3b083bcd8df1686becd8",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/strong-shock.png",
                  "width": 832
                },
                "name": {
                  "en": "One-dimensional strong pressure jump",
                  "ja": "1次元の強い圧力ジャンプ"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strong-shock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strong-shock/?lang=ja"
                }
              },
              {
                "id": "cylinder-forebody",
                "image": {
                  "caption": {
                    "en": "Stored finite-time forebody density comparison; not steady-state certification.",
                    "ja": "保存済み円柱前面の密度比較。有限時刻の結果で、定常収束の認定ではありません。"
                  },
                  "height": 1215,
                  "sha256": "a5889e8683e3bbb451234074da81773e32210d7d349523d2611fac2c90414595",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/assets/shock-expansion/forebody-48-0-density.png",
                  "width": 1755
                },
                "name": {
                  "en": "Cylinder-forebody bow shock",
                  "ja": "円柱前面の弓形衝撃波"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-forebody/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-forebody/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "strong-shock",
                "id": "ppm",
                "name": {
                  "en": "Limited PPM reconstruction",
                  "ja": "制限付きPPM再構成"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ppm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ppm/?lang=ja"
                }
              },
              {
                "context_problem_id": "strong-shock",
                "id": "hllc",
                "name": {
                  "en": "HLLC",
                  "ja": "HLLC"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hllc/?lang=ja"
                }
              },
              {
                "context_problem_id": "strong-shock",
                "id": "hlle",
                "name": {
                  "en": "HLLE / Einfeldt wave speeds",
                  "ja": "HLLE／Einfeldt波速"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja"
                }
              },
              {
                "context_problem_id": "strong-shock",
                "id": "ausm",
                "name": {
                  "en": "AUSM-family flux splitting",
                  "ja": "AUSM系列の流束分割"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=ja"
                }
              },
              {
                "context_problem_id": "cylinder-forebody",
                "id": "roe",
                "name": {
                  "en": "Roe",
                  "ja": "Roe法"
                },
                "note": {
                  "en": "Flux comparisons stored for the body-fitted bow shock. The rotated entry is the educational directional HLLE/Roe experiment, not completed validation of optimized Rotated-RHLL.",
                  "ja": "保存された曲面前方衝撃波の流束比較です。Rotated項目は方向別HLLE/Roeの教育用実験で、最適化Rotated-RHLLの完成検証ではありません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/roe/?lang=ja"
                }
              },
              {
                "context_problem_id": "cylinder-forebody",
                "id": "hlle",
                "name": {
                  "en": "HLLE / Einfeldt wave speeds",
                  "ja": "HLLE／Einfeldt波速"
                },
                "note": {
                  "en": "Flux comparisons stored for the body-fitted bow shock. The rotated entry is the educational directional HLLE/Roe experiment, not completed validation of optimized Rotated-RHLL.",
                  "ja": "保存された曲面前方衝撃波の流束比較です。Rotated項目は方向別HLLE/Roeの教育用実験で、最適化Rotated-RHLLの完成検証ではありません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hlle/?lang=ja"
                }
              },
              {
                "context_problem_id": "cylinder-forebody",
                "id": "ausm",
                "name": {
                  "en": "AUSM-family flux splitting",
                  "ja": "AUSM系列の流束分割"
                },
                "note": {
                  "en": "Flux comparisons stored for the body-fitted bow shock. The rotated entry is the educational directional HLLE/Roe experiment, not completed validation of optimized Rotated-RHLL.",
                  "ja": "保存された曲面前方衝撃波の流束比較です。Rotated項目は方向別HLLE/Roeの教育用実験で、最適化Rotated-RHLLの完成検証ではありません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=ja"
                }
              },
              {
                "context_problem_id": "cylinder-forebody",
                "id": "rotated-hybrid",
                "name": {
                  "en": "Rotated-hybrid Riemann solver",
                  "ja": "回転ハイブリッド・リーマンソルバー"
                },
                "note": {
                  "en": "Flux comparisons stored for the body-fitted bow shock. The rotated entry is the educational directional HLLE/Roe experiment, not completed validation of optimized Rotated-RHLL.",
                  "ja": "保存された曲面前方衝撃波の流束比較です。Rotated項目は方向別HLLE/Roeの教育用実験で、最適化Rotated-RHLLの完成検証ではありません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rotated-hybrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rotated-hybrid/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-strong-shock",
                "name": {
                  "en": "One-dimensional strong pressure jump — references and comparison conditions",
                  "ja": "1次元の強い圧力ジャンプ：参照・比較条件"
                },
                "note": {
                  "en": "A semi-analytic Riemann reference is stored for this strong pressure jump. Its initial states differ from the library's standard Sod problem.",
                  "ja": "この強い圧力段差の初期値を使った半解析的Riemann参照を保存しています。参照解一覧の標準Sodとは初期値が異なります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strong-shock/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strong-shock/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-cylinder-forebody",
                "name": {
                  "en": "Cylinder-forebody bow shock — references and comparison conditions",
                  "ja": "円柱前面の弓形衝撃波：参照・比較条件"
                },
                "note": {
                  "en": "Reference material consists of stored body-fitted fields, wall pressure and histories for two grids with and without perturbations. It certifies neither a steady state nor elimination of carbuncles.",
                  "ja": "曲面適合格子上の保存済み数値場、壁面圧力、2格子・擾乱ありなしの履歴が基準資料です。定常収束やカーバンクル消失の認定ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-forebody/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/cylinder-forebody/?lang=ja#references-ja"
                }
              }
            ]
          },
          "id": "shock-expansion",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/shock-expansion/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/shock-expansion/"
        },
        "title": {
          "en": "Traced PPM, AUSM variants and curved bow shocks",
          "ja": "波追跡PPM、AUSM系と曲面前方の衝撃波"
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
        "pointer": "/chapters/shock-expansion",
        "record_sha256": "5f80227274c9ea89e16b175e8a7ffb077b881ea64ddb52c86d0b818a3dc23ef2",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/shock-expansion/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/shock-expansion/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Traced PPM, AUSM variants and curved bow shocks\". Linked methods: Limited PPM reconstruction; HLLC; HLLE / Einfeldt wave speeds; AUSM-family flux splitting; Roe; HLLE / Einfeldt wave speeds; AUSM-family flux splitting; Rotated-hybrid Riemann solver. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Compressible Euler equations; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: One-dimensional strong pressure jump — references and comparison conditions; Cylinder-forebody bow shock — references and comparison conditions. Scope of linked resources: A semi-analytic Riemann reference is stored for this strong pressure jump. Its initial states differ from the library's standard Sod problem. Linked figures: One-dimensional strong pressure jump; Cylinder-forebody bow shock. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Traced PPM, AUSM variants and curved bow shocks",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-shock-expansion"
    },
    "coverage": "Resource metadata for chapter shock-expansion. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_shock_expansion.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-shock-expansion-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Traced PPM, AUSM variants and curved bow shocks\". Linked methods: Limited PPM reconstruction; HLLC; HLLE / Einfeldt wave speeds; AUSM-family flux splitting; Roe; HLLE / Einfeldt wave speeds; AUSM-family flux splitting; Rotated-hybrid Riemann solver. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Compressible Euler equations; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: One-dimensional strong pressure jump — references and comparison conditions; Cylinder-forebody bow shock — references and comparison conditions. Scope of linked resources: A semi-analytic Riemann reference is stored for this strong pressure jump. Its initial states differ from the library's standard Sod problem. Linked figures: One-dimensional strong pressure jump; Cylinder-forebody bow shock. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "shock-expansion",
          "波追跡PPM、AUSM系と曲面前方の衝撃波",
          "Traced PPM, AUSM variants and curved bow shocks",
          "nma-chapter-shock-expansion"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Traced PPM, AUSM variants and curved bow shocks",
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
  "id": "nma-chapter-shock-expansion",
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
    "shock-expansion",
    "波追跡PPM、AUSM系と曲面前方の衝撃波",
    "Traced PPM, AUSM variants and curved bow shocks",
    "nma-chapter-shock-expansion"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Traced PPM, AUSM variants and curved bow shocks",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-shock-expansion",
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

# Traced PPM, AUSM variants and curved bow shocks

NaN metadata entry for the chapter "Traced PPM, AUSM variants and curved bow shocks". Linked methods: Limited PPM reconstruction; HLLC; HLLE / Einfeldt wave speeds; AUSM-family flux splitting; Roe; HLLE / Einfeldt wave speeds; AUSM-family flux splitting; Rotated-hybrid Riemann solver. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Compressible Euler equations; Compressible Euler equations. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: One-dimensional strong pressure jump — references and comparison conditions; Cylinder-forebody bow shock — references and comparison conditions. Scope of linked resources: A semi-analytic Riemann reference is stored for this strong pressure jump. Its initial states differ from the library's standard Sod problem. Linked figures: One-dimensional strong pressure jump; Cylinder-forebody bow shock. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-shock-expansion
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/shock-expansion
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

波追跡PPM、AUSM系と曲面前方の衝撃波



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
