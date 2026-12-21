---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Yee FDTD: foundations and verified examples\". Linked methods: Yee finite-difference time-domain method. Linked code: Mie scattering width of a two-dimensional dielectric cylinder; Oblique s/p incidence on a Lorentz-dispersive slab; Long-time grazing PML in a dispersive medium; Yee finite-difference time-domain method — code and checks. Scope of linked resources: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "fdtd",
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
      "en": "Yee FDTD: foundations and verified examples",
      "ja": "Yee FDTD：基礎と検証例"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter fdtd. See the original record for evidence and limitations."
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
        "id": "fdtd",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "cylinder-mie2d",
                "method_ids": [
                  "fdtd",
                  "leapfrog"
                ],
                "name": {
                  "en": "Mie scattering width of a two-dimensional dielectric cylinder",
                  "ja": "2D誘電体円柱のMie散乱幅"
                },
                "note": {
                  "en": "Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.",
                  "ja": "実際の2D散乱場を進め、閉曲線Poynting流束と独立な円柱級数を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cylinder-mie2d/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "lorentz-oblique-sp",
                "method_ids": [
                  "fdtd",
                  "leapfrog",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
                  "ja": "Lorentz分散板へのs/p斜め入射"
                },
                "note": {
                  "en": "Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references.",
                  "ja": "有限波束の実進行から複素r/t・R/T・直接散逸を求め、複素Fresnel参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "dispersive-grazing-pml",
                "method_ids": [
                  "fdtd",
                  "leapfrog",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Long-time grazing PML in a dispersive medium",
                  "ja": "分散媒質の浅い入射角と長時間PML"
                },
                "note": {
                  "en": "Evolve a finite packet with an 80-degree central phase angle to T = 700, isolating boundary error against a no-PML reference on the same grid.",
                  "ja": "80度の中心位相角を持つ有限波束をT=700まで進め、境界誤差を同格子の無PML参照から分離します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/dispersive-grazing-pml/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-fdtd",
                "method_ids": [
                  "fdtd"
                ],
                "name": {
                  "en": "Yee finite-difference time-domain method — code and checks",
                  "ja": "Yee FDTD：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [
              {
                "id": "fdtd",
                "name": {
                  "en": "Yee finite-difference time-domain method",
                  "ja": "Yee FDTD"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=ja"
                }
              }
            ],
            "references": []
          },
          "id": "fdtd",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/fdtd/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fdtd/"
        },
        "title": {
          "en": "Yee FDTD: foundations and verified examples",
          "ja": "Yee FDTD：基礎と検証例"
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
        "pointer": "/chapters/fdtd",
        "record_sha256": "c187fa8b3c12a7bd6613a819ef3608e023054f21924150fc377ff481c23119c8",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/fdtd/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/fdtd/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Yee FDTD: foundations and verified examples\". Linked methods: Yee finite-difference time-domain method. Linked code: Mie scattering width of a two-dimensional dielectric cylinder; Oblique s/p incidence on a Lorentz-dispersive slab; Long-time grazing PML in a dispersive medium; Yee finite-difference time-domain method — code and checks. Scope of linked resources: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.",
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
      "title": "Yee FDTD: foundations and verified examples",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-fdtd"
    },
    "coverage": "Resource metadata for chapter fdtd. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_fdtd.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-fdtd-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Yee FDTD: foundations and verified examples\". Linked methods: Yee finite-difference time-domain method. Linked code: Mie scattering width of a two-dimensional dielectric cylinder; Oblique s/p incidence on a Lorentz-dispersive slab; Long-time grazing PML in a dispersive medium; Yee finite-difference time-domain method — code and checks. Scope of linked resources: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.",
        "keywords": [
          "chapter",
          "fdtd",
          "Yee FDTD：基礎と検証例",
          "Yee FDTD: foundations and verified examples",
          "nma-chapter-fdtd"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Yee FDTD: foundations and verified examples",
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
  "id": "nma-chapter-fdtd",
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
    "fdtd",
    "Yee FDTD：基礎と検証例",
    "Yee FDTD: foundations and verified examples",
    "nma-chapter-fdtd"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Yee FDTD: foundations and verified examples",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-fdtd",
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

# Yee FDTD: foundations and verified examples

NaN metadata entry for the chapter "Yee FDTD: foundations and verified examples". Linked methods: Yee finite-difference time-domain method. Linked code: Mie scattering width of a two-dimensional dielectric cylinder; Oblique s/p incidence on a Lorentz-dispersive slab; Long-time grazing PML in a dispersive medium; Yee finite-difference time-domain method — code and checks. Scope of linked resources: Evolve the actual two-dimensional scattered fields and compare closed-contour Poynting power with an independent cylindrical series.

## Identity and scope

- Card ID: nma-chapter-fdtd
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/fdtd
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Yee FDTD：基礎と検証例



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
