---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Variable Eddington factors and tensors: closing moments with angular transport\". Linked methods: Variable Eddington factor (1D VEF); Variable Eddington tensor (VET). Linked equations: Static grey VEF/VET moment closure. Scope of linked resources: c=1 with angular measure dOmega/(4pi). The scalar 1D factor and full tensor in 2D space/3D angle are variants of the same moment system. Released examples are limited to positive isotropic sources, constant coefficients and periodic boundaries. Linked code: Variable Eddington factor: a periodic 1D scattering-source control; Variable Eddington factor (1D VEF) — code and checks; Variable Eddington tensor: a periodic 2D nonparallel-source control; Variable Eddington tensor (VET) — code and checks. Scope of linked resources: Iteratively couple formal angular transport to independent moment equations and compare the spatially varying factor f with a closed-form reference."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "variable-eddington",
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
      "en": "Variable Eddington factors and tensors: closing moments with angular transport",
      "ja": "可変Eddington因子・テンソル：角度輸送でモーメントを閉じる"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter variable-eddington. See the original record for evidence and limitations."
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
        "id": "variable-eddington",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "vef-fourier-scattering1d",
                "method_ids": [
                  "variable-eddington-factor"
                ],
                "name": {
                  "en": "Variable Eddington factor: a periodic 1D scattering-source control",
                  "ja": "可変エディントン因子：周期1D散乱源の固定検証"
                },
                "note": {
                  "en": "Iteratively couple formal angular transport to independent moment equations and compare the spatially varying factor f with a closed-form reference.",
                  "ja": "形式的な角度輸送と独立なモーメント方程式を反復結合し、位置で変わる因子fを閉形式参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/vef-fourier-scattering1d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/vef-fourier-scattering1d/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-variable-eddington-factor",
                "method_ids": [
                  "variable-eddington-factor"
                ],
                "name": {
                  "en": "Variable Eddington factor (1D VEF) — code and checks",
                  "ja": "可変Eddington因子（1D VEF）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/variable-eddington-factor/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/variable-eddington-factor/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "vet-fourier-source2d",
                "method_ids": [
                  "variable-eddington-tensor"
                ],
                "name": {
                  "en": "Variable Eddington tensor: a periodic 2D nonparallel-source control",
                  "ja": "可変エディントンテンソル：周期2D非平行源の固定検証"
                },
                "note": {
                  "en": "Use two nonparallel source modes to compute full-S2 angular moments and a3x3 tensor, then compare conservative moment equations including Dxy with a closed-form reference.",
                  "ja": "非平行な2つの源モードから全S²角度分布と3×3テンソルを求め、Dxyを含む保存的モーメント式と閉形式参照を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/vet-fourier-source2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/vet-fourier-source2d/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-variable-eddington-tensor",
                "method_ids": [
                  "variable-eddington-tensor"
                ],
                "name": {
                  "en": "Variable Eddington tensor (VET) — code and checks",
                  "ja": "可変Eddingtonテンソル（VET）：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/variable-eddington-tensor/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/variable-eddington-tensor/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [
              {
                "id": "static-grey-variable-eddington-moments",
                "name": {
                  "en": "Static grey VEF/VET moment closure",
                  "ja": "静止灰色輻射のVEF・VETモーメント閉包"
                },
                "note": {
                  "en": "c=1 with angular measure dOmega/(4pi). The scalar 1D factor and full tensor in 2D space/3D angle are variants of the same moment system. Released examples are limited to positive isotropic sources, constant coefficients and periodic boundaries.",
                  "ja": "c=1、角度平均はdΩ/(4π)。1Dのスカラー因子と、2D空間・3D角度の全テンソルを同じモーメント系の変種として扱います。公開例は正の等方輻射源・一定係数・周期境界に限定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#static-grey-variable-eddington-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#static-grey-variable-eddington-moments-ja"
                }
              }
            ],
            "figures": [],
            "methods": [
              {
                "id": "variable-eddington-factor",
                "name": {
                  "en": "Variable Eddington factor (1D VEF)",
                  "ja": "可変Eddington因子（1D VEF）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/variable-eddington-factor/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/variable-eddington-factor/?lang=ja"
                }
              },
              {
                "id": "variable-eddington-tensor",
                "name": {
                  "en": "Variable Eddington tensor (VET)",
                  "ja": "可変Eddingtonテンソル（VET）"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/variable-eddington-tensor/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/variable-eddington-tensor/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "variable-eddington",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/variable-eddington/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/variable-eddington/"
        },
        "title": {
          "en": "Variable Eddington factors and tensors: closing moments with angular transport",
          "ja": "可変Eddington因子・テンソル：角度輸送でモーメントを閉じる"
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
        "pointer": "/chapters/variable-eddington",
        "record_sha256": "e07f392c9ec00561327360e57e34c6587d8dc8e1af26ae196019414b27f17612",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/variable-eddington/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/variable-eddington/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Variable Eddington factors and tensors: closing moments with angular transport\". Linked methods: Variable Eddington factor (1D VEF); Variable Eddington tensor (VET). Linked equations: Static grey VEF/VET moment closure. Scope of linked resources: c=1 with angular measure dOmega/(4pi). The scalar 1D factor and full tensor in 2D space/3D angle are variants of the same moment system. Released examples are limited to positive isotropic sources, constant coefficients and periodic boundaries. Linked code: Variable Eddington factor: a periodic 1D scattering-source control; Variable Eddington factor (1D VEF) — code and checks; Variable Eddington tensor: a periodic 2D nonparallel-source control; Variable Eddington tensor (VET) — code and checks. Scope of linked resources: Iteratively couple formal angular transport to independent moment equations and compare the spatially varying factor f with a closed-form reference.",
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
      "title": "Variable Eddington factors and tensors: closing moments with angular transport",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-variable-eddington"
    },
    "coverage": "Resource metadata for chapter variable-eddington. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_variable_eddington.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-variable-eddington-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Variable Eddington factors and tensors: closing moments with angular transport\". Linked methods: Variable Eddington factor (1D VEF); Variable Eddington tensor (VET). Linked equations: Static grey VEF/VET moment closure. Scope of linked resources: c=1 with angular measure dOmega/(4pi). The scalar 1D factor and full tensor in 2D space/3D angle are variants of the same moment system. Released examples are limited to positive isotropic sources, constant coefficients and periodic boundaries. Linked code: Variable Eddington factor: a periodic 1D scattering-source control; Variable Eddington factor (1D VEF) — code and checks; Variable Eddington tensor: a periodic 2D nonparallel-source control; Variable Eddington tensor (VET) — code and checks. Scope of linked resources: Iteratively couple formal angular transport to independent moment equations and compare the spatially varying factor f with a closed-form reference.",
        "keywords": [
          "chapter",
          "variable-eddington",
          "可変Eddington因子・テンソル：角度輸送でモーメントを閉じる",
          "Variable Eddington factors and tensors: closing moments with angular transport",
          "nma-chapter-variable-eddington"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Variable Eddington factors and tensors: closing moments with angular transport",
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
  "id": "nma-chapter-variable-eddington",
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
    "variable-eddington",
    "可変Eddington因子・テンソル：角度輸送でモーメントを閉じる",
    "Variable Eddington factors and tensors: closing moments with angular transport",
    "nma-chapter-variable-eddington"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Variable Eddington factors and tensors: closing moments with angular transport",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-variable-eddington",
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

# Variable Eddington factors and tensors: closing moments with angular transport

NaN metadata entry for the chapter "Variable Eddington factors and tensors: closing moments with angular transport". Linked methods: Variable Eddington factor (1D VEF); Variable Eddington tensor (VET). Linked equations: Static grey VEF/VET moment closure. Scope of linked resources: c=1 with angular measure dOmega/(4pi). The scalar 1D factor and full tensor in 2D space/3D angle are variants of the same moment system. Released examples are limited to positive isotropic sources, constant coefficients and periodic boundaries. Linked code: Variable Eddington factor: a periodic 1D scattering-source control; Variable Eddington factor (1D VEF) — code and checks; Variable Eddington tensor: a periodic 2D nonparallel-source control; Variable Eddington tensor (VET) — code and checks. Scope of linked resources: Iteratively couple formal angular transport to independent moment equations and compare the spatially varying factor f with a closed-form reference.

## Identity and scope

- Card ID: nma-chapter-variable-eddington
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/variable-eddington
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

可変Eddington因子・テンソル：角度輸送でモーメントを閉じる



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
