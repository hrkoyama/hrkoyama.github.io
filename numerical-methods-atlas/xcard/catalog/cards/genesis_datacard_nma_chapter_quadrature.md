---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Gaussian and adaptive quadrature\". Linked code: Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; Gaussian and adaptive quadrature — code and checks. Scope of linked resources: Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "quadrature",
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
      "en": "Gaussian and adaptive quadrature",
      "ja": "Gauss求積・適応積分"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter quadrature. See the original record for evidence and limitations."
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
        "id": "quadrature",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "gauss-adaptive-quadrature",
                "method_ids": [
                  "quadrature"
                ],
                "name": {
                  "en": "Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets",
                  "ja": "Gauss–Legendreと適応求積：厳密次数・推定誤差・予算切れ"
                },
                "note": {
                  "en": "Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK.",
                  "ja": "Legendreの3項漸化式からGauss節点と重みを構成し、2n−1次までの多項式モーメントと指数関数を検査します。適応Simpsonは指数関数とLorentz型ピークを積分し、解析積分・独立QUADPACKと比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gauss-adaptive-quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gauss-adaptive-quadrature/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "quadrature-conditioning",
                "method_ids": [
                  "quadrature"
                ],
                "name": {
                  "en": "Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots",
                  "ja": "求積：狭いピーク・相殺・端点・誤差推定の盲点"
                },
                "note": {
                  "en": "Vary Gauss order and adaptive tolerance on narrow Lorentz peaks, a square-root endpoint, severe cancellation, a zero integral and a deliberately missed compact bump, using analytic integrals and QUADPACK.",
                  "ja": "Gauss次数と適応公差を走査し、狭いLorentzピーク、平方根端点、巨大な相殺、零積分、見逃すcompact bumpを解析積分とQUADPACKで検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadrature-conditioning/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadrature-conditioning/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "quadpack-domain-selection",
                "method_ids": [
                  "quadrature"
                ],
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions",
                  "ja": "領域別QUADPACKと有限Simpson対照"
                },
                "note": {
                  "en": "Fifteen specialized quadratures and fifteen Simpson companions use fixed inputs.",
                  "ja": "15本の特殊化求積と15本のSimpson対照を固定入力で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "gk15-double-exponential",
                "method_ids": [
                  "quadrature",
                  "gauss-kronrod",
                  "tanh-sinh"
                ],
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh",
                  "ja": "G7/K15と有限区間tanh-sinh"
                },
                "note": {
                  "en": "Nine adaptive GK rows and twenty-four fixed DE sums are compared.",
                  "ja": "9本の適応GKと24本の固定DE和を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "tensor-smolyak-dimensions",
                "method_ids": [
                  "quadrature",
                  "smolyak-sparse-grid"
                ],
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions",
                  "ja": "2〜4次元テンソル・Smolyak対照"
                },
                "note": {
                  "en": "Forty-two fixed cubatures compare a smooth product and an interaction product.",
                  "ja": "滑らかな積と相互作用積の42本の固定cubatureを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-quadrature",
                "method_ids": [
                  "quadrature"
                ],
                "name": {
                  "en": "Gaussian and adaptive quadrature — code and checks",
                  "ja": "Gauss求積・適応積分：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "quadrature",
                "name": {
                  "en": "Gaussian and adaptive quadrature",
                  "ja": "Gauss求積・適応積分"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/quadrature/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "quadrature",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quadrature/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quadrature/"
        },
        "title": {
          "en": "Gaussian and adaptive quadrature",
          "ja": "Gauss求積・適応積分"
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
        "pointer": "/chapters/quadrature",
        "record_sha256": "56be2abd536e6b8271a637e748dcb4cfb460fdc25182dddfae1d12a21c05a9b5",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/quadrature/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/quadrature/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Gaussian and adaptive quadrature\". Linked code: Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; Gaussian and adaptive quadrature — code and checks. Scope of linked resources: Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK.",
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
      "title": "Gaussian and adaptive quadrature",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-quadrature"
    },
    "coverage": "Resource metadata for chapter quadrature. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_quadrature.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-quadrature-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Gaussian and adaptive quadrature\". Linked code: Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; Gaussian and adaptive quadrature — code and checks. Scope of linked resources: Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK.",
        "keywords": [
          "chapter",
          "quadrature",
          "Gauss求積・適応積分",
          "Gaussian and adaptive quadrature",
          "nma-chapter-quadrature"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Gaussian and adaptive quadrature",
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
  "id": "nma-chapter-quadrature",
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
    "quadrature",
    "Gauss求積・適応積分",
    "Gaussian and adaptive quadrature",
    "nma-chapter-quadrature"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Gaussian and adaptive quadrature",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-quadrature",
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

# Gaussian and adaptive quadrature

NaN metadata entry for the chapter "Gaussian and adaptive quadrature". Linked code: Gauss–Legendre and adaptive quadrature: exactness, error estimates and budgets; Quadrature: narrow peaks, cancellation, endpoints and estimator blind spots; QUADPACK dispatch and finite Simpson companions; G7/K15 and finite-interval tanh-sinh; Tensor and Smolyak controls in two to four dimensions; Gaussian and adaptive quadrature — code and checks. Scope of linked resources: Construct Gaussian nodes/weights from the Legendre recurrence and test polynomial moments through degree 2n−1 and an exponential. Adaptive Simpson integrates exponential and Lorentzian peaks, against analytic integrals and independent QUADPACK.

## Identity and scope

- Card ID: nma-chapter-quadrature
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/quadrature
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Gauss求積・適応積分



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
