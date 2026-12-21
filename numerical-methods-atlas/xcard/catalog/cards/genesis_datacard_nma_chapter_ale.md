---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Arbitrary Lagrangian–Eulerian methods\". Linked methods: ALE uniform-state / geometric-conservation model. Linked code: ALE scalar transport on genuinely nonuniform moving cells; Saltzman-type skew-grid piston: 2D Euler and ALE; ALE uniform-state / geometric-conservation model — code and checks. Scope of linked resources: Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "ale",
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
      "en": "Arbitrary Lagrangian–Eulerian methods",
      "ja": "任意Lagrange–Euler法"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter ale. See the original record for evidence and limitations."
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
        "id": "ale",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "ale-nonuniform-transport",
                "method_ids": [
                  "ale",
                  "upwind",
                  "heun"
                ],
                "name": {
                  "en": "ALE scalar transport on genuinely nonuniform moving cells",
                  "ja": "非一様移動格子で実際に運ぶALEスカラー"
                },
                "note": {
                  "en": "Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check.",
                  "ja": "質量と格子面位置を同じHeun段で更新し、一様GCLだけでなく非一様な解析波を運びます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ale-nonuniform-transport/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "saltzman-ale-piston",
                "method_ids": [
                  "ale",
                  "rusanov"
                ],
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "note": {
                  "en": "Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages.",
                  "ja": "2023年版の歪み格子と有限初期圧力を明示した、所与の格子移動による2次元Eulerピストン計算。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ale",
                "method_ids": [
                  "ale"
                ],
                "name": {
                  "en": "ALE uniform-state / geometric-conservation model — code and checks",
                  "ja": "ALE一様状態・幾何保存モデル：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "ale",
                "name": {
                  "en": "ALE uniform-state / geometric-conservation model",
                  "ja": "ALE一様状態・幾何保存モデル"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "ale",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/ale/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/ale/"
        },
        "title": {
          "en": "Arbitrary Lagrangian–Eulerian methods",
          "ja": "任意Lagrange–Euler法"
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
        "pointer": "/chapters/ale",
        "record_sha256": "5740c8d7f3218325d2715683b4f633954f6b01444c877b07935f8ddc4c6374a9",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/ale/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/ale/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Arbitrary Lagrangian–Eulerian methods\". Linked methods: ALE uniform-state / geometric-conservation model. Linked code: ALE scalar transport on genuinely nonuniform moving cells; Saltzman-type skew-grid piston: 2D Euler and ALE; ALE uniform-state / geometric-conservation model — code and checks. Scope of linked resources: Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check.",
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
      "title": "Arbitrary Lagrangian–Eulerian methods",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-ale"
    },
    "coverage": "Resource metadata for chapter ale. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_ale.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-ale-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Arbitrary Lagrangian–Eulerian methods\". Linked methods: ALE uniform-state / geometric-conservation model. Linked code: ALE scalar transport on genuinely nonuniform moving cells; Saltzman-type skew-grid piston: 2D Euler and ALE; ALE uniform-state / geometric-conservation model — code and checks. Scope of linked resources: Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check.",
        "keywords": [
          "chapter",
          "ale",
          "任意Lagrange–Euler法",
          "Arbitrary Lagrangian–Eulerian methods",
          "nma-chapter-ale"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Arbitrary Lagrangian–Eulerian methods",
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
  "id": "nma-chapter-ale",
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
    "ale",
    "任意Lagrange–Euler法",
    "Arbitrary Lagrangian–Eulerian methods",
    "nma-chapter-ale"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Arbitrary Lagrangian–Eulerian methods",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-ale",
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

# Arbitrary Lagrangian–Eulerian methods

NaN metadata entry for the chapter "Arbitrary Lagrangian–Eulerian methods". Linked methods: ALE uniform-state / geometric-conservation model. Linked code: ALE scalar transport on genuinely nonuniform moving cells; Saltzman-type skew-grid piston: 2D Euler and ALE; ALE uniform-state / geometric-conservation model — code and checks. Scope of linked resources: Advance cell integrals and face positions with identical Heun stages, transporting a nonuniform analytic wave beyond a uniform GCL check.

## Identity and scope

- Card ID: nma-chapter-ale
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/ale
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

任意Lagrange–Euler法



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
