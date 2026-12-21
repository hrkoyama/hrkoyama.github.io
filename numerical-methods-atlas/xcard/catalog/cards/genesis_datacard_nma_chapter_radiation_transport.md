---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Radiation transport and moment methods\". Linked code: Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics; Isotropic scattering in a finite slab; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Radiation transport and moment methods — code and checks. Scope of linked resources: Discretize steady pure-absorption transfer in angle and space, checking Beer–Lambert rays and integrated exit flux."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "radiation-transport",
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
      "en": "Radiation transport and moment methods",
      "ja": "輻射輸送・モーメント法"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter radiation-transport. See the original record for evidence and limitations."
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
        "id": "radiation-transport",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "radiation-transport",
                "method_ids": [
                  "radiation-transport"
                ],
                "name": {
                  "en": "Discrete-ordinate radiation transport through an absorbing slab",
                  "ja": "純吸収平板の離散座標輻射輸送"
                },
                "note": {
                  "en": "Discretize steady pure-absorption transfer in angle and space, checking Beer–Lambert rays and integrated exit flux.",
                  "ja": "純吸収の定常輻射輸送を角度と空間で離散化し、Beer–Lambert解と積分された出射フラックスで検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-transport/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "radiation-convergence",
                "method_ids": [
                  "radiation-transport"
                ],
                "name": {
                  "en": "Radiation transport: space/angle convergence and photon statistics",
                  "ja": "輻射輸送：空間・角度収束と光子統計"
                },
                "note": {
                  "en": "Compare characteristics, independent adaptive integration and photon survival in a pure-absorption slab; separate discrete balance, sampling error and interval coverage.",
                  "ja": "純吸収平板で特性解・独立適応求積・光子生存率を比較し、離散収支と標本誤差・区間被覆を別々に測ります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/radiation-convergence/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "isotropic-scattering-slab",
                "method_ids": [
                  "radiation-transport",
                  "upwind"
                ],
                "name": {
                  "en": "Isotropic scattering in a finite slab",
                  "ja": "等方散乱平板の反射・透過・吸収"
                },
                "note": {
                  "en": "Solve genuinely coupled signed-angle steady transport and compare R/T/A with an independent continuum-angle Fredholm reference.",
                  "ja": "正負の角度を結合した実際の定常輸送を解き、独立な連続角Fredholm参照とR/T/Aを比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/isotropic-scattering-slab/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "su-olson-diffusion1996",
                "method_ids": [
                  "radiation-transport",
                  "backward-euler"
                ],
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion",
                  "ja": "Su–Olson1996非平衡拡散"
                },
                "note": {
                  "en": "Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals.",
                  "ja": "実際の輻射・物質2場とMarshak境界を進め、固定版ExactPackの独立積分参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "su-olson-transport1997",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun"
                ],
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較"
                },
                "note": {
                  "en": "Evolve actual signed-angle transport/material exchange and compare with pinned analytical benchmark tables provided by the2023primary author.",
                  "ja": "物質交換を含む実際の正負角度輸送を進め、2023原著者公開の解析benchmark表と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "shadow-absorber2d",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun",
                  "rusanov"
                ],
                "name": {
                  "en": "Two-dimensional absorber shadow and M1 transport",
                  "ja": "2D吸収影と保存的M1輸送"
                },
                "note": {
                  "en": "Compare the actual evolved circular-absorber shadow with characteristic chord attenuation, signed-angle transport and nonlinear M1.",
                  "ja": "実際の円形吸収体の影を、特性線の円弦減衰・角度輸送・M1で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shadow-absorber2d/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "opposing-beams2d",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun",
                  "rusanov"
                ],
                "name": {
                  "en": "Opposing beams and information loss in the M1 closure",
                  "ja": "2D反向beamとM1閉包の情報損失"
                },
                "note": {
                  "en": "Show the M1 limitation in actual opposing-packet evolution; validate the same closed M1 solver independently with a manufactured solution.",
                  "ja": "保存した反向packetの実進行からM1の限界を示し、別の閉M1MMSで数値実装を検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/opposing-beams2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/opposing-beams2d/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-radiation-transport",
                "method_ids": [
                  "radiation-transport"
                ],
                "name": {
                  "en": "Radiation transport and moment methods — code and checks",
                  "ja": "輻射輸送・モーメント法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "radiation-transport",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/radiation-transport/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/radiation-transport/"
        },
        "title": {
          "en": "Radiation transport and moment methods",
          "ja": "輻射輸送・モーメント法"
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
        "pointer": "/chapters/radiation-transport",
        "record_sha256": "9d38d876be7803f3a136ef805e4ef4abffeff4ffb7de2cba2c0bba0e5f8e4054",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/radiation-transport/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/radiation-transport/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Radiation transport and moment methods\". Linked code: Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics; Isotropic scattering in a finite slab; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Radiation transport and moment methods — code and checks. Scope of linked resources: Discretize steady pure-absorption transfer in angle and space, checking Beer–Lambert rays and integrated exit flux.",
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
      "title": "Radiation transport and moment methods",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-radiation-transport"
    },
    "coverage": "Resource metadata for chapter radiation-transport. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_radiation_transport.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-radiation-transport-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Radiation transport and moment methods\". Linked code: Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics; Isotropic scattering in a finite slab; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Radiation transport and moment methods — code and checks. Scope of linked resources: Discretize steady pure-absorption transfer in angle and space, checking Beer–Lambert rays and integrated exit flux.",
        "keywords": [
          "chapter",
          "radiation-transport",
          "輻射輸送・モーメント法",
          "Radiation transport and moment methods",
          "nma-chapter-radiation-transport"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Radiation transport and moment methods",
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
  "id": "nma-chapter-radiation-transport",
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
    "radiation-transport",
    "輻射輸送・モーメント法",
    "Radiation transport and moment methods",
    "nma-chapter-radiation-transport"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Radiation transport and moment methods",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-radiation-transport",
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

# Radiation transport and moment methods

NaN metadata entry for the chapter "Radiation transport and moment methods". Linked code: Discrete-ordinate radiation transport through an absorbing slab; Radiation transport: space/angle convergence and photon statistics; Isotropic scattering in a finite slab; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Two-dimensional absorber shadow and M1 transport; Opposing beams and information loss in the M1 closure; Radiation transport and moment methods — code and checks. Scope of linked resources: Discretize steady pure-absorption transfer in angle and space, checking Beer–Lambert rays and integrated exit flux.

## Identity and scope

- Card ID: nma-chapter-radiation-transport
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/radiation-transport
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

輻射輸送・モーメント法



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
