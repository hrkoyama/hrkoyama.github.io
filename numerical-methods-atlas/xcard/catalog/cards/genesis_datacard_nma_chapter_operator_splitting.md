---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Operator splitting: Lie–Trotter and Strang\". Linked methods: Lie–Trotter splitting; Strang splitting; Implicit midpoint. Linked equations: Linear reaction-diffusion with inhomogeneous boundaries. Scope of linked resources: Separate temporal errors relative to the same nonperiodic finite-difference system from spatial errors relative to the continuous exact family. Linked code: Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input; Strang splitting: Dirichlet boundary order reduction and correction; Lie–Trotter splitting — code and checks; Coupled frequencies and finite-window resonance; Schnakenberg:2D boundaries and initial modes; Strang splitting — code and checks. Scope of linked resources: Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "operator-splitting",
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
      "en": "Operator splitting: Lie–Trotter and Strang",
      "ja": "作用素分割：Lie–Trotter と Strang の比較"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter operator-splitting. See the original record for evidence and limitations."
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
        "id": "operator-splitting",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "reaction-diffusion-splitting",
                "method_ids": [
                  "lie-trotter",
                  "strang-splitting"
                ],
                "name": {
                  "en": "Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input",
                  "ja": "同じ非線形反応拡散でLie–TrotterとStrangを比較する"
                },
                "note": {
                  "en": "Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison.",
                  "ja": "32格子・終了時刻1のSchnakenberg反応拡散を、同じ入力・部分ソルバーでLie–TrotterとStrangにより進めます。4段階の時間刻みで1次／2次の収束、参照の感度、反応収支と未収束時の失敗を確かめる軽量な比較例です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reaction-diffusion-splitting/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "strang-boundary-order-reduction",
                "method_ids": [
                  "strang-splitting",
                  "lie-trotter",
                  "centered-difference"
                ],
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction",
                  "ja": "Dirichlet境界でのStrang次数低下と補正"
                },
                "note": {
                  "en": "Evolve actual one-dimensional nonperiodic fields and compare unmodified and boundary-corrected Strang splitting against the same spatial discretization.",
                  "ja": "実1D非周期場で、未補正/境界補正Strangを同じFD参照へ比較し、時間誤差と空間誤差を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-lie-trotter",
                "method_ids": [
                  "lie-trotter"
                ],
                "name": {
                  "en": "Lie–Trotter splitting — code and checks",
                  "ja": "Lie–Trotter分割：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "multifrequency-resonance",
                "method_ids": [
                  "verlet",
                  "strang-splitting"
                ],
                "name": {
                  "en": "Coupled frequencies and finite-window resonance",
                  "ja": "結合した2周波数系と共鳴の有限窓"
                },
                "note": {
                  "en": "A genuinely coupled two-degree-of-freedom system uses twelve 64-step probes and six accuracy trajectories to separate normal modes, coordinate exchange, discrete maps and roundoff.",
                  "ja": "2自由度の実結合系で、12の64刻みprobeと6の精度軌道を使い、真のモード、座標間交換、離散写像と丸めを分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "schnakenberg-2d-boundary-modes",
                "method_ids": [
                  "crank-nicolson",
                  "strang-splitting",
                  "rk45"
                ],
                "name": {
                  "en": "Schnakenberg:2D boundaries and initial modes",
                  "ja": "Schnakenberg：2D境界と初期モード"
                },
                "note": {
                  "en": "Compare two Neumann perturbations and a Dirichlet perturbation against nonlinear Galerkin references.",
                  "ja": "2つのNeumann摂動とDirichlet摂動を独立な非線形Galerkin参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/schnakenberg-2d-boundary-modes/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-strang-splitting",
                "method_ids": [
                  "strang-splitting"
                ],
                "name": {
                  "en": "Strang splitting — code and checks",
                  "ja": "Strang分割：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [
              {
                "id": "inhomogeneous-reaction-diffusion",
                "name": {
                  "en": "Linear reaction-diffusion with inhomogeneous boundaries",
                  "ja": "非同次境界を持つ線形反応拡散"
                },
                "note": {
                  "en": "Separate temporal errors relative to the same nonperiodic finite-difference system from spatial errors relative to the continuous exact family.",
                  "ja": "同じ非周期有限差分系に対する時間誤差と、連続厳密解に対する空間誤差を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#inhomogeneous-reaction-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#inhomogeneous-reaction-diffusion-ja"
                }
              }
            ],
            "figures": [],
            "methods": [
              {
                "id": "lie-trotter",
                "name": {
                  "en": "Lie–Trotter splitting",
                  "ja": "Lie–Trotter分割"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/lie-trotter/?lang=ja"
                }
              },
              {
                "id": "strang-splitting",
                "name": {
                  "en": "Strang splitting",
                  "ja": "Strang分割"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja"
                }
              },
              {
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "operator-splitting",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/operator-splitting/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/operator-splitting/"
        },
        "title": {
          "en": "Operator splitting: Lie–Trotter and Strang",
          "ja": "作用素分割：Lie–Trotter と Strang の比較"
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
        "pointer": "/chapters/operator-splitting",
        "record_sha256": "52299436ed64e1933fce5a21acd4cc7d5f2e426d5fd4290a8290b86d7ef660e2",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/operator-splitting/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/operator-splitting/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Operator splitting: Lie–Trotter and Strang\". Linked methods: Lie–Trotter splitting; Strang splitting; Implicit midpoint. Linked equations: Linear reaction-diffusion with inhomogeneous boundaries. Scope of linked resources: Separate temporal errors relative to the same nonperiodic finite-difference system from spatial errors relative to the continuous exact family. Linked code: Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input; Strang splitting: Dirichlet boundary order reduction and correction; Lie–Trotter splitting — code and checks; Coupled frequencies and finite-window resonance; Schnakenberg:2D boundaries and initial modes; Strang splitting — code and checks. Scope of linked resources: Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison.",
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
      "title": "Operator splitting: Lie–Trotter and Strang",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-operator-splitting"
    },
    "coverage": "Resource metadata for chapter operator-splitting. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_operator_splitting.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-operator-splitting-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Operator splitting: Lie–Trotter and Strang\". Linked methods: Lie–Trotter splitting; Strang splitting; Implicit midpoint. Linked equations: Linear reaction-diffusion with inhomogeneous boundaries. Scope of linked resources: Separate temporal errors relative to the same nonperiodic finite-difference system from spatial errors relative to the continuous exact family. Linked code: Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input; Strang splitting: Dirichlet boundary order reduction and correction; Lie–Trotter splitting — code and checks; Coupled frequencies and finite-window resonance; Schnakenberg:2D boundaries and initial modes; Strang splitting — code and checks. Scope of linked resources: Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison.",
        "keywords": [
          "chapter",
          "operator-splitting",
          "作用素分割：Lie–Trotter と Strang の比較",
          "Operator splitting: Lie–Trotter and Strang",
          "nma-chapter-operator-splitting"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Operator splitting: Lie–Trotter and Strang",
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
  "id": "nma-chapter-operator-splitting",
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
    "operator-splitting",
    "作用素分割：Lie–Trotter と Strang の比較",
    "Operator splitting: Lie–Trotter and Strang",
    "nma-chapter-operator-splitting"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Operator splitting: Lie–Trotter and Strang",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-operator-splitting",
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

# Operator splitting: Lie–Trotter and Strang

NaN metadata entry for the chapter "Operator splitting: Lie–Trotter and Strang". Linked methods: Lie–Trotter splitting; Strang splitting; Implicit midpoint. Linked equations: Linear reaction-diffusion with inhomogeneous boundaries. Scope of linked resources: Separate temporal errors relative to the same nonperiodic finite-difference system from spatial errors relative to the continuous exact family. Linked code: Lie–Trotter versus Strang on the same nonlinear reaction–diffusion input; Strang splitting: Dirichlet boundary order reduction and correction; Lie–Trotter splitting — code and checks; Coupled frequencies and finite-window resonance; Schnakenberg:2D boundaries and initial modes; Strang splitting — code and checks. Scope of linked resources: Advance a 32-point Schnakenberg reaction–diffusion problem to T=1 with matched inputs and subsolvers. Four step sizes check first-/second-order temporal convergence, reference sensitivity, reaction balance and failure on nonconvergence in a lightweight comparison.

## Identity and scope

- Card ID: nma-chapter-operator-splitting
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/operator-splitting
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

作用素分割：Lie–Trotter と Strang の比較



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
