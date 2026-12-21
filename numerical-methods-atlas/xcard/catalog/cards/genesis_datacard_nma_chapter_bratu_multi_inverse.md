---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Multi-parameter Bratu inversion: regularization and identifiability\". Linked methods: Gradient and quasi-Newton optimization; Implicit differentiation and adjoint methods; Automatic differentiation; QR, SVD and least squares; Armijo-damped Newton. Linked code: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Gradient and quasi-Newton optimization — code and checks; Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Implicit differentiation and adjoint methods — code and checks. Scope of linked resources: Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "bratu-multi-inverse",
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
      "en": "Multi-parameter Bratu inversion: regularization and identifiability",
      "ja": "Bratu逆問題の複数パラメータ化：正則化と識別可能性"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter bratu-multi-inverse. See the original record for evidence and limitations."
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
        "id": "bratu-multi-inverse",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "bratu-gn-lm-bounds",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "Bratu comparisons of GN, LM and bounded least squares",
                  "ja": "GN・LMと有界最小二乗のBratu比較"
                },
                "note": {
                  "en": "Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions.",
                  "ja": "同じ観測からの17固定fitで、変数尺度・重み・境界と物理座標の停止条件を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bfgs-lbfgs-controls",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "BFGS and three-pair L-BFGS at known minima",
                  "ja": "既知最小点でのBFGSと3組L-BFGS"
                },
                "note": {
                  "en": "An eight-dimensional SPD quadratic and three Rosenbrock starts test curvature, strong Wolfe conditions and the current finite-memory action.",
                  "ja": "8次元SPD二次関数と3初期値のRosenbrockを用い、曲率・strong Wolfe・現在の有限記憶作用を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bfgs-lbfgs-controls/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bratu-noise-regularization",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "Noise, model discrepancy and finite gamma paths",
                  "ja": "雑音・モデル差と有限γ経路の正則化"
                },
                "note": {
                  "en": "Two independent noise vectors are reused across scales and data contexts. Forty-two fixed fits separate finite-list gamma selection from fixed-gamma local covariance.",
                  "ja": "2独立ノイズベクトルを尺度・データ文脈で共有し、42固定fitから有限γ選択と固定γの局所共分散を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-optimization",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "Gradient and quasi-Newton optimization — code and checks",
                  "ja": "勾配法・準Newton法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "diffusion-discrete-adjoint",
                "method_ids": [
                  "adjoint",
                  "backward-euler",
                  "thomas"
                ],
                "name": {
                  "en": "Discrete diffusion adjoint and checkpoint replay",
                  "ja": "時間離散拡散の随伴とcheckpoint"
                },
                "note": {
                  "en": "Reverse the actual backward-Euler map and compare tangent derivatives, independent high-precision modes and block replay.",
                  "ja": "後退Eulerの離散写像を実際に逆伝播し、接線・独立高精度mode解・block replayと比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bratu-fold-sensitivity",
                "method_ids": [
                  "adjoint",
                  "gmres",
                  "centered-difference",
                  "newton"
                ],
                "name": {
                  "en": "Bratu sensitivity near the discrete fold",
                  "ja": "離散fold近傍のBratu感度"
                },
                "note": {
                  "en": "At six fixed points approaching the discrete Bratu fold, separate state error from linear-solve tolerance and compare against independent shooting gradients.",
                  "ja": "離散Bratuのfoldへ近づく6固定点で、状態誤差と線形許容差の影響を分け、独立shooting勾配と照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-fold-sensitivity/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "bratu-distributed-vjp",
                "method_ids": [
                  "adjoint",
                  "gmres",
                  "centered-difference",
                  "newton"
                ],
                "name": {
                  "en": "Matrix-free VJP for distributed Bratu coefficients",
                  "ja": "分布係数Bratuの行列非形成VJP"
                },
                "note": {
                  "en": "Represent8/16/32 spatial controls with two local hat weights per node; compare objective-wise adjoint VJPs with a separate full-sensitivity reference.",
                  "ja": "2重みだけの局所hat作用で8/16/32個の空間係数を表し、目的関数ごとの随伴VJPを全感度参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-distributed-vjp/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-adjoint",
                "method_ids": [
                  "adjoint"
                ],
                "name": {
                  "en": "Implicit differentiation and adjoint methods — code and checks",
                  "ja": "陰関数微分・随伴法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "optimization",
                "name": {
                  "en": "Gradient and quasi-Newton optimization",
                  "ja": "勾配法・準Newton法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/optimization/?lang=ja"
                }
              },
              {
                "id": "adjoint",
                "name": {
                  "en": "Implicit differentiation and adjoint methods",
                  "ja": "陰関数微分・随伴法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/adjoint/?lang=ja"
                }
              },
              {
                "id": "automatic-differentiation",
                "name": {
                  "en": "Automatic differentiation",
                  "ja": "自動微分"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=ja"
                }
              },
              {
                "id": "qr-svd",
                "name": {
                  "en": "QR, SVD and least squares",
                  "ja": "QR・SVD・最小二乗"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/qr-svd/?lang=ja"
                }
              },
              {
                "id": "newton",
                "name": {
                  "en": "Armijo-damped Newton",
                  "ja": "Armijo減衰Newton法"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/newton/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "bratu-multi-inverse",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/bratu-multi-inverse/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/bratu-multi-inverse/"
        },
        "title": {
          "en": "Multi-parameter Bratu inversion: regularization and identifiability",
          "ja": "Bratu逆問題の複数パラメータ化：正則化と識別可能性"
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
        "pointer": "/chapters/bratu-multi-inverse",
        "record_sha256": "bbfc9ed532f56308c8b36440bb89ec781e1a3345b1350c478263153f1d9964a2",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/bratu-multi-inverse/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/bratu-multi-inverse/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Multi-parameter Bratu inversion: regularization and identifiability\". Linked methods: Gradient and quasi-Newton optimization; Implicit differentiation and adjoint methods; Automatic differentiation; QR, SVD and least squares; Armijo-damped Newton. Linked code: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Gradient and quasi-Newton optimization — code and checks; Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Implicit differentiation and adjoint methods — code and checks. Scope of linked resources: Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions.",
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
      "title": "Multi-parameter Bratu inversion: regularization and identifiability",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-bratu-multi-inverse"
    },
    "coverage": "Resource metadata for chapter bratu-multi-inverse. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_bratu_multi_inverse.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-bratu-multi-inverse-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Multi-parameter Bratu inversion: regularization and identifiability\". Linked methods: Gradient and quasi-Newton optimization; Implicit differentiation and adjoint methods; Automatic differentiation; QR, SVD and least squares; Armijo-damped Newton. Linked code: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Gradient and quasi-Newton optimization — code and checks; Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Implicit differentiation and adjoint methods — code and checks. Scope of linked resources: Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions.",
        "keywords": [
          "chapter",
          "bratu-multi-inverse",
          "Bratu逆問題の複数パラメータ化：正則化と識別可能性",
          "Multi-parameter Bratu inversion: regularization and identifiability",
          "nma-chapter-bratu-multi-inverse"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Multi-parameter Bratu inversion: regularization and identifiability",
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
  "id": "nma-chapter-bratu-multi-inverse",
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
    "bratu-multi-inverse",
    "Bratu逆問題の複数パラメータ化：正則化と識別可能性",
    "Multi-parameter Bratu inversion: regularization and identifiability",
    "nma-chapter-bratu-multi-inverse"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Multi-parameter Bratu inversion: regularization and identifiability",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-bratu-multi-inverse",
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

# Multi-parameter Bratu inversion: regularization and identifiability

NaN metadata entry for the chapter "Multi-parameter Bratu inversion: regularization and identifiability". Linked methods: Gradient and quasi-Newton optimization; Implicit differentiation and adjoint methods; Automatic differentiation; QR, SVD and least squares; Armijo-damped Newton. Linked code: Bratu comparisons of GN, LM and bounded least squares; BFGS and three-pair L-BFGS at known minima; Noise, model discrepancy and finite gamma paths; Gradient and quasi-Newton optimization — code and checks; Discrete diffusion adjoint and checkpoint replay; Bratu sensitivity near the discrete fold; Matrix-free VJP for distributed Bratu coefficients; Implicit differentiation and adjoint methods — code and checks. Scope of linked resources: Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions.

## Identity and scope

- Card ID: nma-chapter-bratu-multi-inverse
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/bratu-multi-inverse
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Bratu逆問題の複数パラメータ化：正則化と識別可能性



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
