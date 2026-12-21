---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Automatic differentiation: derivatives for numerical solvers\". Linked code: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions; Automatic differentiation — code and checks. Scope of linked resources: Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "automatic-differentiation",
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
      "en": "Automatic differentiation: derivatives for numerical solvers",
      "ja": "自動微分：数値ソルバーのための微分計算"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter automatic-differentiation. See the original record for evidence and limitations."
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
        "id": "automatic-differentiation",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "bratu-matrix-free-jfnk",
                "method_ids": [
                  "jacobian-free-newton-krylov",
                  "gmres",
                  "thomas",
                  "automatic-differentiation",
                  "centered-difference"
                ],
                "name": {
                  "en": "Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products",
                  "ja": "解析・中央差分・方向ADによるJacobian不要Newton–Krylov"
                },
                "note": {
                  "en": "Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts.",
                  "ja": "非線形Jacobianを組み立てずにBratuの上下枝を3種類のJvで解き、forcingと実際の残差・評価回数を保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-matrix-free-jfnk/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "reverse-vjp-duality",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Original reverse-mode VJP and JVP/VJP duality",
                  "ja": "独自逆モードVJPとJVP/VJP双対性"
                },
                "note": {
                  "en": "Check a genuine reverse tape, including repeated-index gather and broadcast, against independent Jacobians.",
                  "ja": "重複gatherとbroadcastを含む真の逆tapeを独立Jacobianと照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "hessian-vector-products",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Hessian-vector products and fixed-state versus implicit derivatives",
                  "ja": "HVPと状態固定・陰関数全微分の区別"
                },
                "note": {
                  "en": "Check forward-over-reverse HVPs and second-order implicit rules against separate independent references.",
                  "ja": "forward-over-reverse HVPと二階陰関数則を別々の独立参照へ照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "kink-branch-derivatives",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Derivative scope at kinks, branches and stopping decisions",
                  "ja": "非滑らか点・分岐・停止条件の微分範囲"
                },
                "note": {
                  "en": "Distinguish classical, one-sided directional and executed-trace derivatives at fixed kinks and stopping switches.",
                  "ja": "古典微分・一方向微分・実行trace微分を、kinkと停止分岐の固定例で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kink-branch-derivatives/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-automatic-differentiation",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Automatic differentiation — code and checks",
                  "ja": "自動微分：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "automatic-differentiation",
                "name": {
                  "en": "Automatic differentiation",
                  "ja": "自動微分"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/automatic-differentiation/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "automatic-differentiation",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/automatic-differentiation/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/automatic-differentiation/"
        },
        "title": {
          "en": "Automatic differentiation: derivatives for numerical solvers",
          "ja": "自動微分：数値ソルバーのための微分計算"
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
        "pointer": "/chapters/automatic-differentiation",
        "record_sha256": "b1714bb878147e846a204af5a2e5190f163ca3a6c8f40bc132da0925734293e9",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/automatic-differentiation/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/automatic-differentiation/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Automatic differentiation: derivatives for numerical solvers\". Linked code: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions; Automatic differentiation — code and checks. Scope of linked resources: Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts.",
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
      "title": "Automatic differentiation: derivatives for numerical solvers",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-automatic-differentiation"
    },
    "coverage": "Resource metadata for chapter automatic-differentiation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_automatic_differentiation.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-automatic-differentiation-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Automatic differentiation: derivatives for numerical solvers\". Linked code: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions; Automatic differentiation — code and checks. Scope of linked resources: Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts.",
        "keywords": [
          "chapter",
          "automatic-differentiation",
          "自動微分：数値ソルバーのための微分計算",
          "Automatic differentiation: derivatives for numerical solvers",
          "nma-chapter-automatic-differentiation"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Automatic differentiation: derivatives for numerical solvers",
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
  "id": "nma-chapter-automatic-differentiation",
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
    "automatic-differentiation",
    "自動微分：数値ソルバーのための微分計算",
    "Automatic differentiation: derivatives for numerical solvers",
    "nma-chapter-automatic-differentiation"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Automatic differentiation: derivatives for numerical solvers",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-automatic-differentiation",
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

# Automatic differentiation: derivatives for numerical solvers

NaN metadata entry for the chapter "Automatic differentiation: derivatives for numerical solvers". Linked code: Jacobian-free Newton–Krylov with analytic, central-FD and directional-AD products; Original reverse-mode VJP and JVP/VJP duality; Hessian-vector products and fixed-state versus implicit derivatives; Derivative scope at kinks, branches and stopping decisions; Automatic differentiation — code and checks. Scope of linked resources: Solve both Bratu branches with three Jv choices without assembling the nonlinear Jacobian; retain forcing, actual residuals and evaluation counts.

## Identity and scope

- Card ID: nma-chapter-automatic-differentiation
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/automatic-differentiation
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

自動微分：数値ソルバーのための微分計算



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
