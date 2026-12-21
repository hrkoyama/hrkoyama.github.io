---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Orthogonal polynomials and mesh basis functions\". Linked methods: Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation; Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation; Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Unit-weight interval projection and GLL interpolation, not a PDE. The 32-point projection is checked by a separate Legendre recurrence and 64/96-point rules; example formulas do not add to the 46 model entries. Linked references: Polynomial interpolation and projection of a smooth function — references and comparison conditions; Polynomial interpolation and projection of a jump function — references and comparison conditions; Smooth function: Legendre projection and GLL interpolation — references and checks. Scope of linked resources: Compare Legendre-projection and nodal-interpolation errors against known values of the specified smooth function. These data do not solve a governing equation. Linked code: Smooth function: Legendre projection and GLL interpolation; Legendre modal basis / orthonormal scaling — code and checks; Lagrange nodal basis / GLL collocation — code and checks. Scope of linked resources: L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature. Linked figures: Polynomial interpolation and projection of a smooth function; Polynomial interpolation and projection of a jump function. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "basis-functions",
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
      "en": "Orthogonal polynomials and mesh basis functions",
      "ja": "直交多項式と格子上の基底関数"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter basis-functions. See the original record for evidence and limitations."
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
        "id": "basis-functions",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "smooth-function-projection",
                "method_ids": [
                  "legendre-basis",
                  "nodal-basis"
                ],
                "name": {
                  "en": "Smooth function: Legendre projection and GLL interpolation",
                  "ja": "滑らかな関数：Legendre射影とGLL補間"
                },
                "note": {
                  "en": "L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature.",
                  "ja": "exp(x)を次数2/4/6/8でL2射影し、同じ次数のGLL節点補間と比較する。実装の32点Gaussとは別の64/96点求積と独立Legendre再帰式で係数・直交性・誤差を確認する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/smooth-function-projection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/smooth-function-projection/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-legendre-basis",
                "method_ids": [
                  "legendre-basis"
                ],
                "name": {
                  "en": "Legendre modal basis / orthonormal scaling — code and checks",
                  "ja": "Legendreモード基底・正規直交化：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/legendre-basis/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/legendre-basis/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-nodal-basis",
                "method_ids": [
                  "nodal-basis"
                ],
                "name": {
                  "en": "Lagrange nodal basis / GLL collocation — code and checks",
                  "ja": "Lagrange節点基底・GLL選点法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nodal-basis/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nodal-basis/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [
              {
                "id": "formulation-smooth-function-projection",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Unit-weight interval projection and GLL interpolation, not a PDE. The 32-point projection is checked by a separate Legendre recurrence and 64/96-point rules; example formulas do not add to the 46 model entries.",
                  "ja": "重み1の区間射影とGLL節点補間で、PDEではない。32点求積による射影を、別のLegendre再帰式と64/96点求積で調べる。実行例の式は46モデルの件数に足さない。"
                },
                "role": "approximation",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-smooth-function-projection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-smooth-function-projection-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "smooth-function-projection",
                "image": {
                  "caption": {
                    "en": "Stored degree-8 projection/interpolation and the original function.",
                    "ja": "保存済み8次多項式の射影・補間と元の関数。"
                  },
                  "height": 494,
                  "sha256": "a707ea243ee02d799b972da136505ec673514e89db5f33f948ee405a261648d4",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/smooth-function-projection.png",
                  "width": 832
                },
                "name": {
                  "en": "Polynomial interpolation and projection of a smooth function",
                  "ja": "滑らかな関数の多項式補間・射影"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/smooth-function-projection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/smooth-function-projection/?lang=ja"
                }
              },
              {
                "id": "jump-function-projection",
                "image": {
                  "caption": {
                    "en": "Stored degree-8 projection/interpolation and the original function.",
                    "ja": "保存済み8次多項式の射影・補間と元の関数。"
                  },
                  "height": 494,
                  "sha256": "9b57db39b86fc73cdff20599b67cd29c7c4f0acd05b0f7d407dc6f699b6f88be",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/jump-function-projection.png",
                  "width": 832
                },
                "name": {
                  "en": "Polynomial interpolation and projection of a jump function",
                  "ja": "不連続関数の多項式補間・射影"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/jump-function-projection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/jump-function-projection/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "legendre-basis",
                "name": {
                  "en": "Legendre modal basis / orthonormal scaling",
                  "ja": "Legendreモード基底・正規直交化"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/legendre-basis/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/legendre-basis/?lang=ja"
                }
              },
              {
                "id": "nodal-basis",
                "name": {
                  "en": "Lagrange nodal basis / GLL collocation",
                  "ja": "Lagrange節点基底・GLL選点法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nodal-basis/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nodal-basis/?lang=ja"
                }
              },
              {
                "context_problem_id": "smooth-function-projection",
                "id": "legendre-basis",
                "name": {
                  "en": "Legendre modal basis / orthonormal scaling",
                  "ja": "Legendreモード基底・正規直交化"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/legendre-basis/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/legendre-basis/?lang=ja"
                }
              },
              {
                "context_problem_id": "smooth-function-projection",
                "id": "nodal-basis",
                "name": {
                  "en": "Lagrange nodal basis / GLL collocation",
                  "ja": "Lagrange節点基底・GLL選点法"
                },
                "note": {
                  "en": "Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions.",
                  "ja": "この問題への対応が共通の固定入力・実行例で明示された手法です。図と実行例の条件の違いは入力で確認してください。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nodal-basis/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nodal-basis/?lang=ja"
                }
              },
              {
                "context_problem_id": "jump-function-projection",
                "id": "legendre-basis",
                "name": {
                  "en": "Legendre modal basis / orthonormal scaling",
                  "ja": "Legendreモード基底・正規直交化"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/legendre-basis/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/legendre-basis/?lang=ja"
                }
              },
              {
                "context_problem_id": "jump-function-projection",
                "id": "nodal-basis",
                "name": {
                  "en": "Lagrange nodal basis / GLL collocation",
                  "ja": "Lagrange節点基底・GLL選点法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nodal-basis/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nodal-basis/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-smooth-function-projection",
                "name": {
                  "en": "Polynomial interpolation and projection of a smooth function — references and comparison conditions",
                  "ja": "滑らかな関数の多項式補間・射影：参照・比較条件"
                },
                "note": {
                  "en": "Compare Legendre-projection and nodal-interpolation errors against known values of the specified smooth function. These data do not solve a governing equation.",
                  "ja": "指定された滑らかな対象関数の既知値を基準に、Legendre射影・節点補間の誤差を比較します。方程式を解いたデータではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/smooth-function-projection/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/smooth-function-projection/?lang=ja#references-ja"
                }
              },
              {
                "id": "problem-jump-function-projection",
                "name": {
                  "en": "Polynomial interpolation and projection of a jump function — references and comparison conditions",
                  "ja": "不連続関数の多項式補間・射影：参照・比較条件"
                },
                "note": {
                  "en": "Compare with known values of the specified jump function to inspect projection/interpolation oscillations and convergence, separately from smooth-function error behavior.",
                  "ja": "指定された段差関数の既知値と比較し、射影・補間の振動と収束を確認します。滑らかな関数の誤差評価とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/jump-function-projection/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/jump-function-projection/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-smooth-function-projection",
                "name": {
                  "en": "Smooth function: Legendre projection and GLL interpolation — references and checks",
                  "ja": "滑らかな関数：Legendre射影とGLL補間：参照・検証"
                },
                "note": {
                  "en": "CSV provides 201 aligned projection/interpolation/exp(x) rows per degree. JSON records degree-wise L2 errors, coefficient differences, orthogonality and 64/96-point quadrature agreement.",
                  "ja": "CSVは次数ごとに201点、各行で射影値・GLL補間値・exp(x)を整列。次数別L2誤差、係数差、直交性残差、64/96点求積の差はJSONに記録する。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/smooth-function-projection/?lang=en#smooth-function-projection-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/smooth-function-projection/?lang=ja#smooth-function-projection-ja-validation"
                }
              }
            ]
          },
          "id": "basis-functions",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/basis-functions/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/basis-functions/"
        },
        "title": {
          "en": "Orthogonal polynomials and mesh basis functions",
          "ja": "直交多項式と格子上の基底関数"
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
        "pointer": "/chapters/basis-functions",
        "record_sha256": "280335e3b2d2b2bb2a649f40026caed42708311c903f44be83c00db37037722f",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/basis-functions/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/basis-functions/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Orthogonal polynomials and mesh basis functions\". Linked methods: Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation; Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation; Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Unit-weight interval projection and GLL interpolation, not a PDE. The 32-point projection is checked by a separate Legendre recurrence and 64/96-point rules; example formulas do not add to the 46 model entries. Linked references: Polynomial interpolation and projection of a smooth function — references and comparison conditions; Polynomial interpolation and projection of a jump function — references and comparison conditions; Smooth function: Legendre projection and GLL interpolation — references and checks. Scope of linked resources: Compare Legendre-projection and nodal-interpolation errors against known values of the specified smooth function. These data do not solve a governing equation. Linked code: Smooth function: Legendre projection and GLL interpolation; Legendre modal basis / orthonormal scaling — code and checks; Lagrange nodal basis / GLL collocation — code and checks. Scope of linked resources: L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature. Linked figures: Polynomial interpolation and projection of a smooth function; Polynomial interpolation and projection of a jump function. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Orthogonal polynomials and mesh basis functions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-basis-functions"
    },
    "coverage": "Resource metadata for chapter basis-functions. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_basis_functions.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-basis-functions-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Orthogonal polynomials and mesh basis functions\". Linked methods: Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation; Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation; Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Unit-weight interval projection and GLL interpolation, not a PDE. The 32-point projection is checked by a separate Legendre recurrence and 64/96-point rules; example formulas do not add to the 46 model entries. Linked references: Polynomial interpolation and projection of a smooth function — references and comparison conditions; Polynomial interpolation and projection of a jump function — references and comparison conditions; Smooth function: Legendre projection and GLL interpolation — references and checks. Scope of linked resources: Compare Legendre-projection and nodal-interpolation errors against known values of the specified smooth function. These data do not solve a governing equation. Linked code: Smooth function: Legendre projection and GLL interpolation; Legendre modal basis / orthonormal scaling — code and checks; Lagrange nodal basis / GLL collocation — code and checks. Scope of linked resources: L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature. Linked figures: Polynomial interpolation and projection of a smooth function; Polynomial interpolation and projection of a jump function. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "basis-functions",
          "直交多項式と格子上の基底関数",
          "Orthogonal polynomials and mesh basis functions",
          "nma-chapter-basis-functions"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Orthogonal polynomials and mesh basis functions",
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
  "id": "nma-chapter-basis-functions",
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
    "basis-functions",
    "直交多項式と格子上の基底関数",
    "Orthogonal polynomials and mesh basis functions",
    "nma-chapter-basis-functions"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Orthogonal polynomials and mesh basis functions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-basis-functions",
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

# Orthogonal polynomials and mesh basis functions

NaN metadata entry for the chapter "Orthogonal polynomials and mesh basis functions". Linked methods: Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation; Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation; Legendre modal basis / orthonormal scaling; Lagrange nodal basis / GLL collocation. Scope of linked resources: Methods explicitly bound to this problem by the common fixed-input execution example. Inspect its input for differences from the figure’s conditions. Linked equations: This execution’s formulation and conditions. Scope of linked resources: Unit-weight interval projection and GLL interpolation, not a PDE. The 32-point projection is checked by a separate Legendre recurrence and 64/96-point rules; example formulas do not add to the 46 model entries. Linked references: Polynomial interpolation and projection of a smooth function — references and comparison conditions; Polynomial interpolation and projection of a jump function — references and comparison conditions; Smooth function: Legendre projection and GLL interpolation — references and checks. Scope of linked resources: Compare Legendre-projection and nodal-interpolation errors against known values of the specified smooth function. These data do not solve a governing equation. Linked code: Smooth function: Legendre projection and GLL interpolation; Legendre modal basis / orthonormal scaling — code and checks; Lagrange nodal basis / GLL collocation — code and checks. Scope of linked resources: L2-project exp(x) at degrees 2/4/6/8 and compare GLL interpolation at the same degrees. Check coefficients, orthogonality and errors using separate 64/96-point rules and an independent Legendre recurrence, versus 32-point projection quadrature. Linked figures: Polynomial interpolation and projection of a smooth function; Polynomial interpolation and projection of a jump function. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-basis-functions
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/basis-functions
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

直交多項式と格子上の基底関数



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
