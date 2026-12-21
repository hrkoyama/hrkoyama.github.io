---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Structured, unstructured, and triangular meshes\". Linked code: Source for mesh geometry and connectivity; Unit-square mesh area, topology and adjacency checks; Existing shared code distribution / ZIP. Scope of linked resources: The relevant routines are example_meshes, mesh_topology and polygon_area. They construct areas and face-sharing adjacency for structured quadrilaterals, split-lattice triangles and a deterministic irregular triangulation. The shared module also contains SPH and moving-volume routines; this association covers mesh geometry and connectivity only."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code"
    ],
    "legacy_id": "meshes",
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
      "en": "Structured, unstructured, and triangular meshes",
      "ja": "構造格子、非構造格子、三角形格子"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter meshes. See the original record for evidence and limitations."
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
        "id": "meshes",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "context_chapter_id": "meshes",
                "id": "mesh-geometry-source",
                "name": {
                  "en": "Source for mesh geometry and connectivity",
                  "ja": "格子の幾何・接続情報を作るソース"
                },
                "note": {
                  "en": "The relevant routines are example_meshes, mesh_topology and polygon_area. They construct areas and face-sharing adjacency for structured quadrilaterals, split-lattice triangles and a deterministic irregular triangulation. The shared module also contains SPH and moving-volume routines; this association covers mesh geometry and connectivity only.",
                  "ja": "対応箇所はexample_meshes、mesh_topology、polygon_areaです。構造四角形格子、構造格子を分割した三角形、決定的な不規則点群の三角形分割について、面積と面共有の隣接関係を作ります。共有モジュールにはSPH・移動体積の関数も含まれますが、この対応は格子の幾何と接続に限ります。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/geometry.py",
                  "ja": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/geometry.py"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "meshes",
                "id": "mesh-geometry-checks",
                "name": {
                  "en": "Unit-square mesh area, topology and adjacency checks",
                  "ja": "単位正方形の格子面積・位相・隣接関係の検査"
                },
                "note": {
                  "en": "From the extracted distribution, run python -m pytest -q tests/test_time_geometry.py -k test_mesh_areas_topology_and_neighbors_cover_unit_square. Checks cover positive cell areas, unit total area, reciprocal face adjacency, connectivity and V−E+F_cells=1. Other time-integration/SPH/ALE checks in the file and finite-element or unstructured-flow solver verification retain their separate scopes.",
                  "ja": "配布版を展開したディレクトリでpython -m pytest -q tests/test_time_geometry.py -k test_mesh_areas_topology_and_neighbors_cover_unit_square。正のセル面積、総面積1、相互の面共有隣接、連結性、V−E+F_cells=1を検査します。同じファイルの時間積分・SPH・ALE検査や、有限要素・非構造流体ソルバーの検証をこの格子検査へ読み替えません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_time_geometry.py",
                  "ja": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_time_geometry.py"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "meshes",
                "id": "meshes-distribution",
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
          "id": "meshes",
          "kind": "chapter",
          "note": {
            "en": "A geometry/connectivity demonstration for structured, unstructured and triangular meshes. Links identify its source and focused checks; FEM, ALE, SPH and flow executions in other chapters are not inherited as this demonstration's governing equations, exact solutions or PDE validation.",
            "ja": "構造・非構造・三角形格子の幾何と接続を確認する展示です。公開ソースと対象を絞った検査を案内し、別章のFEM・ALE・SPHや流体実行例を、この格子展示の方程式・厳密解・PDE検証として継承しません。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/meshes/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/meshes/"
        },
        "title": {
          "en": "Structured, unstructured, and triangular meshes",
          "ja": "構造格子、非構造格子、三角形格子"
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
        "pointer": "/chapters/meshes",
        "record_sha256": "c1f19ab5b3a7d799cb6fd68e1319344fd30e75c302f6dab9baf4c7239eb26e4b",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/meshes/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/meshes/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Structured, unstructured, and triangular meshes\". Linked code: Source for mesh geometry and connectivity; Unit-square mesh area, topology and adjacency checks; Existing shared code distribution / ZIP. Scope of linked resources: The relevant routines are example_meshes, mesh_topology and polygon_area. They construct areas and face-sharing adjacency for structured quadrilaterals, split-lattice triangles and a deterministic irregular triangulation. The shared module also contains SPH and moving-volume routines; this association covers mesh geometry and connectivity only.",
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
      "title": "Structured, unstructured, and triangular meshes",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-meshes"
    },
    "coverage": "Resource metadata for chapter meshes. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_meshes.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-meshes-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Structured, unstructured, and triangular meshes\". Linked code: Source for mesh geometry and connectivity; Unit-square mesh area, topology and adjacency checks; Existing shared code distribution / ZIP. Scope of linked resources: The relevant routines are example_meshes, mesh_topology and polygon_area. They construct areas and face-sharing adjacency for structured quadrilaterals, split-lattice triangles and a deterministic irregular triangulation. The shared module also contains SPH and moving-volume routines; this association covers mesh geometry and connectivity only.",
        "keywords": [
          "chapter",
          "meshes",
          "構造格子、非構造格子、三角形格子",
          "Structured, unstructured, and triangular meshes",
          "nma-chapter-meshes"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Structured, unstructured, and triangular meshes",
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
  "id": "nma-chapter-meshes",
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
    "meshes",
    "構造格子、非構造格子、三角形格子",
    "Structured, unstructured, and triangular meshes",
    "nma-chapter-meshes"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Structured, unstructured, and triangular meshes",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-meshes",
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

# Structured, unstructured, and triangular meshes

NaN metadata entry for the chapter "Structured, unstructured, and triangular meshes". Linked code: Source for mesh geometry and connectivity; Unit-square mesh area, topology and adjacency checks; Existing shared code distribution / ZIP. Scope of linked resources: The relevant routines are example_meshes, mesh_topology and polygon_area. They construct areas and face-sharing adjacency for structured quadrilaterals, split-lattice triangles and a deterministic irregular triangulation. The shared module also contains SPH and moving-volume routines; this association covers mesh geometry and connectivity only.

## Identity and scope

- Card ID: nma-chapter-meshes
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/meshes
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

構造格子、非構造格子、三角形格子



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
