---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Nishikawa's hyperbolic diffusion: iterate a first-order system\". Linked methods: First-order hyperbolic diffusion baseline; First-order hyperbolic diffusion baseline. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Auxiliary hyperbolic diffusion system; Auxiliary hyperbolic diffusion system. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 1D periodic Poisson / pseudo-time steady solution — references and comparison conditions. Scope of linked resources: Check pseudo-time residual, zero mean and mesh refinement toward the periodic sine manufactured solution of the auxiliary hyperbolic system. Linked code: First-order hyperbolic diffusion baseline — code and checks; 1D periodic Poisson / pseudo-time steady solution — code and validation status. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "hyperbolic-diffusion",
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
      "en": "Nishikawa's hyperbolic diffusion: iterate a first-order system",
      "ja": "西川の双曲型拡散法：1階系を反復する"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter hyperbolic-diffusion. See the original record for evidence and limitations."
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
        "id": "hyperbolic-diffusion",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "id": "method-hyperbolic-diffusion",
                "method_ids": [
                  "hyperbolic-diffusion"
                ],
                "name": {
                  "en": "First-order hyperbolic diffusion baseline — code and checks",
                  "ja": "1次の双曲型拡散ベースライン：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hyperbolic-diffusion/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hyperbolic-diffusion/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-poisson-1d-periodic",
                "name": {
                  "en": "1D periodic Poisson / pseudo-time steady solution — code and validation status",
                  "ja": "1次元周期Poisson・擬似時間による定常解：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-periodic/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-periodic/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "poisson-1d-periodic",
                "id": "poisson-laplace",
                "name": {
                  "en": "Poisson / Laplace equations",
                  "ja": "Poisson・Laplace方程式"
                },
                "note": {
                  "en": "Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "楕円型境界値問題。符号規約を確認し、反復解法・疎行列・境界条件をたどる。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#poisson-laplace-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#poisson-laplace-ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-periodic",
                "id": "hyperbolic-diffusion",
                "name": {
                  "en": "Auxiliary hyperbolic diffusion system",
                  "ja": "補助的な双曲型拡散系"
                },
                "note": {
                  "en": "τ is pseudo-time and Tr a relaxation time. At steady state p=uₓ and −νuₓₓ=f are recovered; this is distinct from physical-time heat diffusion. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "τは擬似時間、Trは緩和時間。定常でp=uₓ、−νuₓₓ=fを回復します。物理時間の熱拡散とは区別します。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hyperbolic-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hyperbolic-diffusion-ja"
                }
              },
              {
                "id": "hyperbolic-diffusion",
                "name": {
                  "en": "Auxiliary hyperbolic diffusion system",
                  "ja": "補助的な双曲型拡散系"
                },
                "note": {
                  "en": "τ is pseudo-time and Tr a relaxation time. At steady state p=uₓ and −νuₓₓ=f are recovered; this is distinct from physical-time heat diffusion.",
                  "ja": "τは擬似時間、Trは緩和時間。定常でp=uₓ、−νuₓₓ=fを回復します。物理時間の熱拡散とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hyperbolic-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hyperbolic-diffusion-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "poisson-1d-periodic",
                "image": {
                  "caption": {
                    "en": "Stored error refinement of the pseudo-time steady solution.",
                    "ja": "保存済み擬似時間定常解の誤差・格子収束。"
                  },
                  "height": 494,
                  "sha256": "712e2d9b12bc96d1885729c94aaeef02fc2d66998a56c7e0a771132e2cbbcc57",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-periodic.png",
                  "width": 832
                },
                "name": {
                  "en": "1D periodic Poisson / pseudo-time steady solution",
                  "ja": "1次元周期Poisson・擬似時間による定常解"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-periodic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-periodic/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "hyperbolic-diffusion",
                "name": {
                  "en": "First-order hyperbolic diffusion baseline",
                  "ja": "1次の双曲型拡散ベースライン"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hyperbolic-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hyperbolic-diffusion/?lang=ja"
                }
              },
              {
                "context_problem_id": "poisson-1d-periodic",
                "id": "hyperbolic-diffusion",
                "name": {
                  "en": "First-order hyperbolic diffusion baseline",
                  "ja": "1次の双曲型拡散ベースライン"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hyperbolic-diffusion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/hyperbolic-diffusion/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-poisson-1d-periodic",
                "name": {
                  "en": "1D periodic Poisson / pseudo-time steady solution — references and comparison conditions",
                  "ja": "1次元周期Poisson・擬似時間による定常解：参照・比較条件"
                },
                "note": {
                  "en": "Check pseudo-time residual, zero mean and mesh refinement toward the periodic sine manufactured solution of the auxiliary hyperbolic system.",
                  "ja": "周期正弦製造解に向かう補助双曲系の擬似時間残差、零平均と格子収束を確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-periodic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-periodic/?lang=ja#references-ja"
                }
              }
            ]
          },
          "id": "hyperbolic-diffusion",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/hyperbolic-diffusion/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hyperbolic-diffusion/"
        },
        "title": {
          "en": "Nishikawa's hyperbolic diffusion: iterate a first-order system",
          "ja": "西川の双曲型拡散法：1階系を反復する"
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
        "pointer": "/chapters/hyperbolic-diffusion",
        "record_sha256": "2e7ca12ff76423f2684735f1ccafcaab4765c65832c7a2671cf3f8c65e39eb46",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/hyperbolic-diffusion/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/hyperbolic-diffusion/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Nishikawa's hyperbolic diffusion: iterate a first-order system\". Linked methods: First-order hyperbolic diffusion baseline; First-order hyperbolic diffusion baseline. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Auxiliary hyperbolic diffusion system; Auxiliary hyperbolic diffusion system. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 1D periodic Poisson / pseudo-time steady solution — references and comparison conditions. Scope of linked resources: Check pseudo-time residual, zero mean and mesh refinement toward the periodic sine manufactured solution of the auxiliary hyperbolic system. Linked code: First-order hyperbolic diffusion baseline — code and checks; 1D periodic Poisson / pseudo-time steady solution — code and validation status. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Nishikawa's hyperbolic diffusion: iterate a first-order system",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-hyperbolic-diffusion"
    },
    "coverage": "Resource metadata for chapter hyperbolic-diffusion. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_hyperbolic_diffusion.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-hyperbolic-diffusion-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Nishikawa's hyperbolic diffusion: iterate a first-order system\". Linked methods: First-order hyperbolic diffusion baseline; First-order hyperbolic diffusion baseline. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Auxiliary hyperbolic diffusion system; Auxiliary hyperbolic diffusion system. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 1D periodic Poisson / pseudo-time steady solution — references and comparison conditions. Scope of linked resources: Check pseudo-time residual, zero mean and mesh refinement toward the periodic sine manufactured solution of the auxiliary hyperbolic system. Linked code: First-order hyperbolic diffusion baseline — code and checks; 1D periodic Poisson / pseudo-time steady solution — code and validation status. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "hyperbolic-diffusion",
          "西川の双曲型拡散法：1階系を反復する",
          "Nishikawa's hyperbolic diffusion: iterate a first-order system",
          "nma-chapter-hyperbolic-diffusion"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Nishikawa's hyperbolic diffusion: iterate a first-order system",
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
  "id": "nma-chapter-hyperbolic-diffusion",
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
    "hyperbolic-diffusion",
    "西川の双曲型拡散法：1階系を反復する",
    "Nishikawa's hyperbolic diffusion: iterate a first-order system",
    "nma-chapter-hyperbolic-diffusion"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Nishikawa's hyperbolic diffusion: iterate a first-order system",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-hyperbolic-diffusion",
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

# Nishikawa's hyperbolic diffusion: iterate a first-order system

NaN metadata entry for the chapter "Nishikawa's hyperbolic diffusion: iterate a first-order system". Linked methods: First-order hyperbolic diffusion baseline; First-order hyperbolic diffusion baseline. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Poisson / Laplace equations; Auxiliary hyperbolic diffusion system; Auxiliary hyperbolic diffusion system. Scope of linked resources: Elliptic boundary-value problems: check sign conventions, iterative solvers, sparse matrices and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: 1D periodic Poisson / pseudo-time steady solution — references and comparison conditions. Scope of linked resources: Check pseudo-time residual, zero mean and mesh refinement toward the periodic sine manufactured solution of the auxiliary hyperbolic system. Linked code: First-order hyperbolic diffusion baseline — code and checks; 1D periodic Poisson / pseudo-time steady solution — code and validation status. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-hyperbolic-diffusion
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/hyperbolic-diffusion
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

西川の双曲型拡散法：1階系を反復する



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
