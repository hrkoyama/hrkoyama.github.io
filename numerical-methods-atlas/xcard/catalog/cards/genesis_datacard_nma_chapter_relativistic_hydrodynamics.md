---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Relativistic hydrodynamics: SRHD, GRHD, and GRMHD\". Linked equations: Special-relativistic hydrodynamics (SRHD); General-relativistic hydrodynamics (GRHD); General-relativistic MHD (GRMHD); Relativistic radiation moments / M1; Causal relativistic viscous fluid. Scope of linked resources: Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations"
    ],
    "legacy_id": "relativistic-hydrodynamics",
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
      "en": "Relativistic hydrodynamics: SRHD, GRHD, and GRMHD",
      "ja": "相対論的流体力学：SRHD、GRHD、GRMHD"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter relativistic-hydrodynamics. See the original record for evidence and limitations."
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
        "id": "relativistic-hydrodynamics",
        "resource_navigation": {
          "groups": {
            "code": [],
            "equations": [
              {
                "id": "srhd",
                "name": {
                  "en": "Special-relativistic hydrodynamics (SRHD)",
                  "ja": "特殊相対論的流体（SRHD）"
                },
                "note": {
                  "en": "Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim.",
                  "ja": "c=1、平坦なCartesian時空の理想流体。γ則EOSと原始変数回復を使う穏やかな対称二衝撃波の固定例を追加。一般三波Riemann解、極端なLorentz因子、一般相対論を検証したとはしません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#srhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#srhd-ja"
                }
              },
              {
                "id": "grhd",
                "name": {
                  "en": "General-relativistic hydrodynamics (GRHD)",
                  "ja": "一般相対論的流体（GRHD）"
                },
                "note": {
                  "en": "Ideal fluid with c=G=1 and signature (−,+,+,+). Distinguish prescribed geometry from an evolved Einstein system. Literature-only.",
                  "ja": "c=G=1、計量符号(−,+,+,+)の理想流体。背景計量を固定する場合と、Einstein方程式も解く場合を区別します。文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#grhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#grhd-ja"
                }
              },
              {
                "id": "grmhd",
                "name": {
                  "en": "General-relativistic MHD (GRMHD)",
                  "ja": "一般相対論的MHD（GRMHD）"
                },
                "note": {
                  "en": "Representative ideal-conductivity form combining matter/EM stress-energy, magnetic constraints and geometry. Consult the chapter for closure and spacetime choices. Literature-only.",
                  "ja": "理想電気伝導の代表形。物質と電磁場の応力エネルギー、磁場制約、計量を組み合わせます。状態方程式・時空の扱いを含む完全系は解説先へ。文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#grmhd-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#grmhd-ja"
                }
              },
              {
                "id": "m1-radiation",
                "name": {
                  "en": "Relativistic radiation moments / M1",
                  "ja": "相対論的輻射モーメント・M1"
                },
                "note": {
                  "en": "Schematic moment system defining Gν as the four-force received by matter. R is radiation stress-energy and P the radiation-pressure tensor. M1 closes angular moments rather than exactly resolving the full distribution. Literature-only.",
                  "ja": "Gνを物質が受け取る四元力と定義した模式形。Rは輻射の応力エネルギー、Pは輻射圧テンソル。M1は角度モーメントの閉包で、輻射分布全体を厳密に解くものではありません。文献解説のみ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#m1-radiation-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#m1-radiation-ja"
                }
              },
              {
                "id": "causal-viscous",
                "name": {
                  "en": "Causal relativistic viscous fluid",
                  "ja": "因果的な相対論的粘性流体"
                },
                "note": {
                  "en": "The second line only sketches Israel–Stewart-type relaxation; it is not a complete constitutive law. Distinguish first-order approaches such as BDNK without extra relaxation variables. Causality depends on the theory and equation of state. Literature-only.",
                  "ja": "下段はIsrael–Stewart型の緩和を示す模式式で、完全な構成則ではありません。追加緩和変数を使わないBDNKなどの一階理論と区別します。因果性の条件は理論・状態方程式に依存し、文献解説のみです。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#causal-viscous-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#causal-viscous-ja"
                }
              }
            ],
            "figures": [],
            "methods": [],
            "references": []
          },
          "id": "relativistic-hydrodynamics",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/relativistic-hydrodynamics/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/relativistic-hydrodynamics/"
        },
        "title": {
          "en": "Relativistic hydrodynamics: SRHD, GRHD, and GRMHD",
          "ja": "相対論的流体力学：SRHD、GRHD、GRMHD"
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
        "pointer": "/chapters/relativistic-hydrodynamics",
        "record_sha256": "a0c7636f70fedaa6d4fee17ae4f95e38517fc7d90c715975e116f93a6e6974ab",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/relativistic-hydrodynamics/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/relativistic-hydrodynamics/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Relativistic hydrodynamics: SRHD, GRHD, and GRMHD\". Linked equations: Special-relativistic hydrodynamics (SRHD); General-relativistic hydrodynamics (GRHD); General-relativistic MHD (GRMHD); Relativistic radiation moments / M1; Causal relativistic viscous fluid. Scope of linked resources: Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim.",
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
      "title": "Relativistic hydrodynamics: SRHD, GRHD, and GRMHD",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-relativistic-hydrodynamics"
    },
    "coverage": "Resource metadata for chapter relativistic-hydrodynamics. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_relativistic_hydrodynamics.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-relativistic-hydrodynamics-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Relativistic hydrodynamics: SRHD, GRHD, and GRMHD\". Linked equations: Special-relativistic hydrodynamics (SRHD); General-relativistic hydrodynamics (GRHD); General-relativistic MHD (GRMHD); Relativistic radiation moments / M1; Causal relativistic viscous fluid. Scope of linked resources: Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim.",
        "keywords": [
          "chapter",
          "relativistic-hydrodynamics",
          "相対論的流体力学：SRHD、GRHD、GRMHD",
          "Relativistic hydrodynamics: SRHD, GRHD, and GRMHD",
          "nma-chapter-relativistic-hydrodynamics"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Relativistic hydrodynamics: SRHD, GRHD, and GRMHD",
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
  "id": "nma-chapter-relativistic-hydrodynamics",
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
    "relativistic-hydrodynamics",
    "相対論的流体力学：SRHD、GRHD、GRMHD",
    "Relativistic hydrodynamics: SRHD, GRHD, and GRMHD",
    "nma-chapter-relativistic-hydrodynamics"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Relativistic hydrodynamics: SRHD, GRHD, and GRMHD",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-relativistic-hydrodynamics",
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

# Relativistic hydrodynamics: SRHD, GRHD, and GRMHD

NaN metadata entry for the chapter "Relativistic hydrodynamics: SRHD, GRHD, and GRMHD". Linked equations: Special-relativistic hydrodynamics (SRHD); General-relativistic hydrodynamics (GRHD); General-relativistic MHD (GRMHD); Relativistic radiation moments / M1; Causal relativistic viscous fluid. Scope of linked resources: Ideal fluid in flat Cartesian spacetime,c=1. Add a mild fixed symmetric two-shock example with gamma-law EOS and primitive recovery; no general three-wave Riemann,extreme-Lorentz-factor or GR claim.

## Identity and scope

- Card ID: nma-chapter-relativistic-hydrodynamics
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/relativistic-hydrodynamics
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

相対論的流体力学：SRHD、GRHD、GRMHD



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
