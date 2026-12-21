---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"DSMC and kinetic transport\". Linked code: Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC Mach2 planar shock; DSMC and kinetic transport — code and checks. Scope of linked resources: Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "dsmc",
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
      "en": "DSMC and kinetic transport",
      "ja": "DSMC・運動論輸送"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter dsmc. See the original record for evidence and limitations."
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
        "id": "dsmc",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "dsmc",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Conservation and Maxwell relaxation in a homogeneous DSMC collision component",
                  "ja": "等質DSMC衝突成分の保存則・Maxwell分布"
                },
                "note": {
                  "en": "Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.",
                  "ja": "等質なMaxwell分子のランダム二体衝突で、保存則と平衡分布への緩和を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-statistics",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "DSMC collision component: finite-N equilibrium, invariants and statistical error",
                  "ja": "DSMC衝突成分：有限N平衡・保存則・統計誤差"
                },
                "note": {
                  "en": "Distinguish finite-particle equilibrium from the Maxwell limit; compare independent sphere samples, analytic anisotropy decay and across-seed uncertainty.",
                  "ja": "有限粒子数の平衡をMaxwell極限と区別し、独立な球面標本、解析的異方性減衰、seed間誤差と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-statistics/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-couette",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Couette flow",
                  "ja": "硬球DSMCの有限Kn Couette流"
                },
                "note": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-couette/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-fourier",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC finite-Kn Fourier heat conduction",
                  "ja": "硬球DSMCの有限Kn Fourier熱伝導"
                },
                "note": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-fourier/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dsmc-planar-shock",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "Hard-sphere DSMC Mach2 planar shock",
                  "ja": "硬球DSMCのMach2平面衝撃波"
                },
                "note": {
                  "en": "Evolve physical-time hard-sphere collisions and molecular streaming; compare actual moments with qualified independent SPARTA fields.",
                  "ja": "物理時間の硬球衝突と実際の分子輸送を計算し、独立SPARTAの資格確認済みモーメント場と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dsmc-planar-shock/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-dsmc",
                "method_ids": [
                  "dsmc"
                ],
                "name": {
                  "en": "DSMC and kinetic transport — code and checks",
                  "ja": "DSMC・運動論輸送：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "dsmc",
                "name": {
                  "en": "DSMC and kinetic transport",
                  "ja": "DSMC・運動論輸送"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dsmc/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "dsmc",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/dsmc/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dsmc/"
        },
        "title": {
          "en": "DSMC and kinetic transport",
          "ja": "DSMC・運動論輸送"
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
        "pointer": "/chapters/dsmc",
        "record_sha256": "51f9f398d07b8d0a8763823c6cf60ca715907b17211bff90b57eee7fdae196f0",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/dsmc/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/dsmc/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"DSMC and kinetic transport\". Linked code: Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC Mach2 planar shock; DSMC and kinetic transport — code and checks. Scope of linked resources: Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.",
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
      "title": "DSMC and kinetic transport",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-dsmc"
    },
    "coverage": "Resource metadata for chapter dsmc. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_dsmc.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-dsmc-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"DSMC and kinetic transport\". Linked code: Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC Mach2 planar shock; DSMC and kinetic transport — code and checks. Scope of linked resources: Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.",
        "keywords": [
          "chapter",
          "dsmc",
          "DSMC・運動論輸送",
          "DSMC and kinetic transport",
          "nma-chapter-dsmc"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "DSMC and kinetic transport",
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
  "id": "nma-chapter-dsmc",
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
    "dsmc",
    "DSMC・運動論輸送",
    "DSMC and kinetic transport",
    "nma-chapter-dsmc"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "DSMC and kinetic transport",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-dsmc",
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

# DSMC and kinetic transport

NaN metadata entry for the chapter "DSMC and kinetic transport". Linked code: Conservation and Maxwell relaxation in a homogeneous DSMC collision component; DSMC collision component: finite-N equilibrium, invariants and statistical error; Hard-sphere DSMC finite-Kn Couette flow; Hard-sphere DSMC finite-Kn Fourier heat conduction; Hard-sphere DSMC Mach2 planar shock; DSMC and kinetic transport — code and checks. Scope of linked resources: Test conservation and relaxation toward equilibrium through randomized pair collisions of homogeneous Maxwell molecules.

## Identity and scope

- Card ID: nma-chapter-dsmc
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/dsmc
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

DSMC・運動論輸送



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
