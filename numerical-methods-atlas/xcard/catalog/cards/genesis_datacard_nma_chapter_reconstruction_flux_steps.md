---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Separate reconstruction and flux: PPM, characteristics, AUSM and rotation\". Linked methods: Rotated-hybrid Riemann solver; Limited PPM reconstruction; Euler characteristic reconstruction; AUSM-family flux splitting. Linked code: Rotated-hybrid Riemann solver — code and checks; Limited PPM reconstruction — code and checks; Euler characteristic reconstruction — code and checks; AUSM-family flux splitting — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "reconstruction-flux-steps",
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
      "en": "Separate reconstruction and flux: PPM, characteristics, AUSM and rotation",
      "ja": "再構成と流束を式で分ける：PPM・特性基底・AUSM・回転"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter reconstruction-flux-steps. See the original record for evidence and limitations."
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
        "id": "reconstruction-flux-steps",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "id": "method-rotated-hybrid",
                "method_ids": [
                  "rotated-hybrid"
                ],
                "name": {
                  "en": "Rotated-hybrid Riemann solver — code and checks",
                  "ja": "回転ハイブリッド・リーマンソルバー：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rotated-hybrid/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rotated-hybrid/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ppm",
                "method_ids": [
                  "ppm"
                ],
                "name": {
                  "en": "Limited PPM reconstruction — code and checks",
                  "ja": "制限付きPPM再構成：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ppm/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ppm/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-characteristic-reconstruction",
                "method_ids": [
                  "characteristic-reconstruction"
                ],
                "name": {
                  "en": "Euler characteristic reconstruction — code and checks",
                  "ja": "Eulerの特性変数再構成：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/characteristic-reconstruction/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/characteristic-reconstruction/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-ausm",
                "method_ids": [
                  "ausm"
                ],
                "name": {
                  "en": "AUSM-family flux splitting — code and checks",
                  "ja": "AUSM系列の流束分割：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "rotated-hybrid",
                "name": {
                  "en": "Rotated-hybrid Riemann solver",
                  "ja": "回転ハイブリッド・リーマンソルバー"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rotated-hybrid/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rotated-hybrid/?lang=ja"
                }
              },
              {
                "id": "ppm",
                "name": {
                  "en": "Limited PPM reconstruction",
                  "ja": "制限付きPPM再構成"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ppm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ppm/?lang=ja"
                }
              },
              {
                "id": "characteristic-reconstruction",
                "name": {
                  "en": "Euler characteristic reconstruction",
                  "ja": "Eulerの特性変数再構成"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/characteristic-reconstruction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/characteristic-reconstruction/?lang=ja"
                }
              },
              {
                "id": "ausm",
                "name": {
                  "en": "AUSM-family flux splitting",
                  "ja": "AUSM系列の流束分割"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ausm/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "reconstruction-flux-steps",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/reconstruction-flux-steps/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/"
        },
        "title": {
          "en": "Separate reconstruction and flux: PPM, characteristics, AUSM and rotation",
          "ja": "再構成と流束を式で分ける：PPM・特性基底・AUSM・回転"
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
        "pointer": "/chapters/reconstruction-flux-steps",
        "record_sha256": "e6eb9119cb3e21521cf147c0b7acda4da54693f700c8fdcf6facd5b042ab5f9c",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/reconstruction-flux-steps/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction-flux-steps/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Separate reconstruction and flux: PPM, characteristics, AUSM and rotation\". Linked methods: Rotated-hybrid Riemann solver; Limited PPM reconstruction; Euler characteristic reconstruction; AUSM-family flux splitting. Linked code: Rotated-hybrid Riemann solver — code and checks; Limited PPM reconstruction — code and checks; Euler characteristic reconstruction — code and checks; AUSM-family flux splitting — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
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
      "title": "Separate reconstruction and flux: PPM, characteristics, AUSM and rotation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-reconstruction-flux-steps"
    },
    "coverage": "Resource metadata for chapter reconstruction-flux-steps. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_reconstruction_flux_steps.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-reconstruction-flux-steps-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Separate reconstruction and flux: PPM, characteristics, AUSM and rotation\". Linked methods: Rotated-hybrid Riemann solver; Limited PPM reconstruction; Euler characteristic reconstruction; AUSM-family flux splitting. Linked code: Rotated-hybrid Riemann solver — code and checks; Limited PPM reconstruction — code and checks; Euler characteristic reconstruction — code and checks; AUSM-family flux splitting — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.",
        "keywords": [
          "chapter",
          "reconstruction-flux-steps",
          "再構成と流束を式で分ける：PPM・特性基底・AUSM・回転",
          "Separate reconstruction and flux: PPM, characteristics, AUSM and rotation",
          "nma-chapter-reconstruction-flux-steps"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Separate reconstruction and flux: PPM, characteristics, AUSM and rotation",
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
  "id": "nma-chapter-reconstruction-flux-steps",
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
    "reconstruction-flux-steps",
    "再構成と流束を式で分ける：PPM・特性基底・AUSM・回転",
    "Separate reconstruction and flux: PPM, characteristics, AUSM and rotation",
    "nma-chapter-reconstruction-flux-steps"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Separate reconstruction and flux: PPM, characteristics, AUSM and rotation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-reconstruction-flux-steps",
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

# Separate reconstruction and flux: PPM, characteristics, AUSM and rotation

NaN metadata entry for the chapter "Separate reconstruction and flux: PPM, characteristics, AUSM and rotation". Linked methods: Rotated-hybrid Riemann solver; Limited PPM reconstruction; Euler characteristic reconstruction; AUSM-family flux splitting. Linked code: Rotated-hybrid Riemann solver — code and checks; Limited PPM reconstruction — code and checks; Euler characteristic reconstruction — code and checks; AUSM-family flux splitting — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately.

## Identity and scope

- Card ID: nma-chapter-reconstruction-flux-steps
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/reconstruction-flux-steps
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

再構成と流束を式で分ける：PPM・特性基底・AUSM・回転



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
