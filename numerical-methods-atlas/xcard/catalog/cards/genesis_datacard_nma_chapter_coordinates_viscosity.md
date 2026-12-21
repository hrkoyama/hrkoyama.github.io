---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Polar and cylindrical coordinates: tensors and viscosity\". Linked code: Cylindrical tensor and viscous-stress routines; Analytic-field and tensor-identity checks in cylindrical coordinates; Existing shared code distribution / ZIP. Scope of linked resources: Source routines for velocity gradients, Newtonian viscous stress, stress divergence and basis transformations using physical orthonormal components at r > 0. They do not supply a cylindrical Navier–Stokes PDE solver, an axis boundary scheme or a spherical-coordinate implementation."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "coordinates-viscosity",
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
      "en": "Polar and cylindrical coordinates: tensors and viscosity",
      "ja": "極・円筒座標：テンソルと粘性"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter coordinates-viscosity. See the original record for evidence and limitations."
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
        "id": "coordinates-viscosity",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "context_chapter_id": "coordinates-viscosity",
                "id": "cylindrical-coordinate-source",
                "name": {
                  "en": "Cylindrical tensor and viscous-stress routines",
                  "ja": "円筒座標のテンソル・粘性応力ルーチン"
                },
                "note": {
                  "en": "Source routines for velocity gradients, Newtonian viscous stress, stress divergence and basis transformations using physical orthonormal components at r > 0. They do not supply a cylindrical Navier–Stokes PDE solver, an axis boundary scheme or a spherical-coordinate implementation.",
                  "ja": "r > 0の正規直交基底の物理成分について、速度勾配・Newton粘性応力・応力発散・基底変換を評価するソースです。円筒座標Navier–StokesのPDEソルバー、軸境界処理、球座標実装ではありません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/coordinates.py",
                  "ja": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/coordinates.py"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "coordinates-viscosity",
                "id": "cylindrical-coordinate-checks",
                "name": {
                  "en": "Analytic-field and tensor-identity checks in cylindrical coordinates",
                  "ja": "円筒座標の解析場・テンソル恒等式の検査"
                },
                "note": {
                  "en": "From the extracted distribution, run python -m pytest -q tests/test_coordinates.py. Checks cover rigid rotation, pipe Poiseuille flow, cylindrical Couette flow, Cartesian affine transformations, nonnegative dissipation and rejection of axis/invalid inputs. These checks are distinct from planar-channel reference cases and time-dependent PDE executions.",
                  "ja": "配布版を展開したディレクトリでpython -m pytest -q tests/test_coordinates.py。剛体回転、管内Poiseuille流、円筒Couette流、Cartesianアフィン場との変換、非負散逸、軸・不正入力の拒否を検査します。平行平板の参照解やPDE時間発展の実行例とは区別します。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_coordinates.py",
                  "ja": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_coordinates.py"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "coordinates-viscosity",
                "id": "coordinates-viscosity-distribution",
                "name": {
                  "en": "Existing shared code distribution / ZIP",
                  "ja": "対応する既存の共通配布版 / ZIP"
                },
                "note": {
                  "en": "The existing shared distribution contains the source and tests linked above. Run the focused check commands from the extracted distribution folder. The archive also contains other chapters’ code; the notes on each link identify the scope checked here.",
                  "ja": "上記のソースと検査を含む既存の共通配布版です。展開した配布フォルダで、上記の対象を絞った検査コマンドを実行できます。配布版全体には他章のコードも含まれるため、この章で確認する範囲は各リンクの注記に従います。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/atlas-code-2026-11-21.zip",
                  "ja": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/atlas-code-2026-11-21.zip"
                }
              }
            ],
            "equations": [],
            "figures": [],
            "methods": [],
            "references": []
          },
          "id": "coordinates-viscosity",
          "kind": "chapter",
          "note": {
            "en": "The chapter is supported by pointwise cylindrical tensor identities and analytic-field checks. Pipe Poiseuille and cylindrical Couette checks are not identified with the reference library's planar-channel cases. No matching standalone problem figure or fixed-input PDE execution is registered.",
            "ja": "この章に対応するのは、与えた点での円筒座標のテンソル恒等式と解析場の検査です。管内Poiseuille流と円筒Couette流を、参照解一覧の平行平板ケースへ同一問題として結び付けません。対応する独立した問題図・固定入力PDE実行例は登録されていません。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/coordinates-viscosity/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coordinates-viscosity/"
        },
        "title": {
          "en": "Polar and cylindrical coordinates: tensors and viscosity",
          "ja": "極・円筒座標：テンソルと粘性"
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
        "pointer": "/chapters/coordinates-viscosity",
        "record_sha256": "37b51e3c631ade83032867f6feb3ecf96326a33d180988347eafae211c9555a8",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/coordinates-viscosity/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/coordinates-viscosity/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Polar and cylindrical coordinates: tensors and viscosity\". Linked code: Cylindrical tensor and viscous-stress routines; Analytic-field and tensor-identity checks in cylindrical coordinates; Existing shared code distribution / ZIP. Scope of linked resources: Source routines for velocity gradients, Newtonian viscous stress, stress divergence and basis transformations using physical orthonormal components at r > 0. They do not supply a cylindrical Navier–Stokes PDE solver, an axis boundary scheme or a spherical-coordinate implementation.",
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
      "title": "Polar and cylindrical coordinates: tensors and viscosity",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-coordinates-viscosity"
    },
    "coverage": "Resource metadata for chapter coordinates-viscosity. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_coordinates_viscosity.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-coordinates-viscosity-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Polar and cylindrical coordinates: tensors and viscosity\". Linked code: Cylindrical tensor and viscous-stress routines; Analytic-field and tensor-identity checks in cylindrical coordinates; Existing shared code distribution / ZIP. Scope of linked resources: Source routines for velocity gradients, Newtonian viscous stress, stress divergence and basis transformations using physical orthonormal components at r > 0. They do not supply a cylindrical Navier–Stokes PDE solver, an axis boundary scheme or a spherical-coordinate implementation.",
        "keywords": [
          "chapter",
          "coordinates-viscosity",
          "極・円筒座標：テンソルと粘性",
          "Polar and cylindrical coordinates: tensors and viscosity",
          "nma-chapter-coordinates-viscosity"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Polar and cylindrical coordinates: tensors and viscosity",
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
  "id": "nma-chapter-coordinates-viscosity",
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
    "coordinates-viscosity",
    "極・円筒座標：テンソルと粘性",
    "Polar and cylindrical coordinates: tensors and viscosity",
    "nma-chapter-coordinates-viscosity"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Polar and cylindrical coordinates: tensors and viscosity",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-coordinates-viscosity",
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

# Polar and cylindrical coordinates: tensors and viscosity

NaN metadata entry for the chapter "Polar and cylindrical coordinates: tensors and viscosity". Linked code: Cylindrical tensor and viscous-stress routines; Analytic-field and tensor-identity checks in cylindrical coordinates; Existing shared code distribution / ZIP. Scope of linked resources: Source routines for velocity gradients, Newtonian viscous stress, stress divergence and basis transformations using physical orthonormal components at r > 0. They do not supply a cylindrical Navier–Stokes PDE solver, an axis boundary scheme or a spherical-coordinate implementation.

## Identity and scope

- Card ID: nma-chapter-coordinates-viscosity
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/coordinates-viscosity
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

極・円筒座標：テンソルと粘性



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
