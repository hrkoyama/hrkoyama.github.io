---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Represent an interface by phi=0 and evolve advection or normal motion through Hamilton–Jacobi equations. Dedicated ENO2/Heun examples validate 2D circle translation and off-center rigid rotation, measuring area error and redistancing effects. VOF/CLSVOF comparisons describe formulations and conditions. No VOF implementation, performance ranking, curvature-flow, two-phase-flow or topology-change validation is claimed.",
      "ja": "界面をφ=0で表し、Hamilton–Jacobi型の方程式で移流・法線運動を扱う。専用の2D円の平行移動・偏心剛体回転をENO2＋Heunで検証し、面積誤差と再初期化の影響を比較する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "level-set",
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
      "en": "Level-set method",
      "ja": "レベルセット法"
    },
    "original_metadata_description": {
      "en": "Represent an interface by phi=0 and evolve advection or normal motion through Hamilton–Jacobi equations. Dedicated ENO2/Heun examples validate 2D circle translation and off-center rigid rotation, measuring area error and redistancing effects.",
      "ja": "界面をφ=0で表し、Hamilton–Jacobi型の方程式で移流・法線運動を扱う。専用の2D円の平行移動・偏心剛体回転をENO2＋Heunで検証し、面積誤差と再初期化の影響を比較する。"
    },
    "records": [
      {
        "aliases": [
          "level set",
          "level-set method",
          "levelset",
          "レベルセット",
          "レベル・セット法",
          "界面捕獲",
          "符号付き距離関数"
        ],
        "assumptions": [
          "Prescribed sufficiently regular velocity and resolved interface. Dedicated examples use a fixed unit square, analytic exterior data and rigid circle kinematics."
        ],
        "assumptions_ja": [
          "十分に正則な指定速度と解像された界面。専用例は単位正方形・解析的な外部境界値・円の剛体運動に限定。"
        ],
        "boundary_conditions": "Dedicated level-set examples prescribe analytic exterior ghost data at every RK stage; no periodic or general two-phase-flow validation.",
        "boundary_conditions_ja": "専用レベルセット例は全RK段の外側ゴースト値を解析的に指定。周期条件・一般二相流の検証ではない。",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "level-set-translation",
            "level-set-rotation"
          ],
          "edition": "2026-11-23",
          "group": "level-set"
        },
        "depth_scope": {
          "en": "Prescribed circle translation and off-center full rotation only: 2D ENO2/Heun,32²/64²/128²,T1, optional redistancing, five common observations and anN64 CFL-halving sensitivity.",
          "ja": "与えた速度による円の平行移動・偏心1周回転。2D ENO2/Heun、32²/64²/128²、T1、再初期化あり/なし、5共通時刻とN64の刻み半減だけを検証。"
        },
        "group": {
          "en": "Coupling, constraints & particles",
          "id": "coupling",
          "ja": "連成・拘束・粒子法"
        },
        "id": "level-set",
        "limitations": {
          "en": "VOF/CLSVOF comparisons describe formulations and conditions. No VOF implementation, performance ranking, curvature-flow, two-phase-flow or topology-change validation is claimed.",
          "ja": "VOFとの比較は定式化と適用条件の解説です。VOFやCLSVOFの実装・性能測定、曲率流・二相流・合体分裂の数値検証はありません。"
        },
        "metadata_review": {
          "level": "Selected original-source passages and explicit implementation boundary; dedicated level-set release independently extracted and rerun with22 tests.",
          "on": "2026-11-23"
        },
        "name": {
          "en": "Level-set method",
          "ja": "レベルセット法"
        },
        "origin": "curated-interface-reading",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/level-set/#advection",
          "ja": "/numerical-methods-atlas/ja/read/level-set/#advection"
        },
        "references": [
          {
            "bibliography_id": "osher-sethian1988",
            "label": "S. Osher and J. A. Sethian (1988). Fronts propagating with curvature-dependent speed: Algorithms based on Hamilton-Jacobi formulations.",
            "scope": "Selected author-hosted original passages: abstract, implicit front representation and Hamilton–Jacobi transport/normal-motion formulation. No full-paper audit or reproduction of its full experiment suite.",
            "url": "https://doi.org/10.1016/0021-9991(88)90002-2"
          },
          {
            "bibliography_id": "hirt-nichols1981",
            "label": "C. W. Hirt and B. D. Nichols (1981). Volume of fluid (VOF) method for the dynamics of free boundaries.",
            "scope": "Publisher bibliography and abstract for the original volume-fraction formulation. No full-text algorithm audit or implementation of its donor–acceptor scheme.",
            "url": "https://doi.org/10.1016/0021-9991(81)90145-5"
          },
          {
            "bibliography_id": "sussman-fatemi1999",
            "label": "M. Sussman and E. Fatemi (1999). An Efficient, Interface-Preserving Level Set Redistancing Algorithm and Its Application to Interfacial Incompressible Fluid Flow.",
            "scope": "Official abstract and bibliography: redistancing quality includes retaining the zero interface; its constrained higher-order algorithm is not the simple Godunov auxiliary iteration implemented here.",
            "url": "https://doi.org/10.1137/S1064827596298245"
          },
          {
            "bibliography_id": "sussman-puckett2000",
            "label": "M. Sussman and E. G. Puckett (2000). A Coupled Level Set and Volume-of-Fluid Method for Computing 3D and Axisymmetric Incompressible Two-Phase Flows.",
            "scope": "Author-hosted pp.302–305, equations(1)–(6),(9),(12),(15): signed-distance geometry, enclosed-mass issue and volume-fraction conservation. Sign is reversed here to make phi negative inside. No CLSVOF or two-phase fluid experiment executed.",
            "url": "https://doi.org/10.1006/jcph.2000.6537"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Represent an interface by phi=0 and evolve advection or normal motion through Hamilton–Jacobi equations. Dedicated ENO2/Heun examples validate 2D circle translation and off-center rigid rotation, measuring area error and redistancing effects.",
          "ja": "界面をφ=0で表し、Hamilton–Jacobi型の方程式で移流・法線運動を扱う。専用の2D円の平行移動・偏心剛体回転をENO2＋Heunで検証し、面積誤差と再初期化の影響を比較する。"
        },
        "test_files": [],
        "units": "Examples are nondimensional. A distance-like phi has length units in dimensional formulations; a volume fraction is dimensionless.",
        "units_ja": "実行例は無次元。次元付き定式化の距離型φは長さ、体積率は無次元。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/147",
        "record_sha256": "459847a8457167c3fc205954b4d583563bcef310620a47d169914fb9e455d284",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/level-set/#advection",
      "ja": "/numerical-methods-atlas/ja/read/level-set/#advection"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Represent an interface by phi=0 and evolve advection or normal motion through Hamilton–Jacobi equations. Dedicated ENO2/Heun examples validate 2D circle translation and off-center rigid rotation, measuring area error and redistancing effects. VOF/CLSVOF comparisons describe formulations and conditions. No VOF implementation, performance ranking, curvature-flow, two-phase-flow or topology-change validation is claimed.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Level-set method",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-level-set"
    },
    "coverage": "Resource metadata for method level-set. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_level_set.md",
        "id": {
          "type": "local",
          "value": "nma-method-level-set-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Represent an interface by phi=0 and evolve advection or normal motion through Hamilton–Jacobi equations. Dedicated ENO2/Heun examples validate 2D circle translation and off-center rigid rotation, measuring area error and redistancing effects. VOF/CLSVOF comparisons describe formulations and conditions. No VOF implementation, performance ranking, curvature-flow, two-phase-flow or topology-change validation is claimed.",
        "keywords": [
          "method",
          "level-set",
          "レベルセット法",
          "Level-set method",
          "level set",
          "level-set method",
          "levelset",
          "レベルセット",
          "レベル・セット法",
          "界面捕獲",
          "符号付き距離関数",
          "nma-method-level-set"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Level-set method",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-level-set",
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
    "method",
    "level-set",
    "レベルセット法",
    "Level-set method",
    "level set",
    "level-set method",
    "levelset",
    "レベルセット",
    "レベル・セット法",
    "界面捕獲",
    "符号付き距離関数",
    "nma-method-level-set"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Level-set method",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-level-set",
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

# Level-set method

Metadata record describing an atlas method resource. Represent an interface by phi=0 and evolve advection or normal motion through Hamilton–Jacobi equations. Dedicated ENO2/Heun examples validate 2D circle translation and off-center rigid rotation, measuring area error and redistancing effects. VOF/CLSVOF comparisons describe formulations and conditions. No VOF implementation, performance ranking, curvature-flow, two-phase-flow or topology-change validation is claimed.

## Identity and scope

- Card ID: nma-method-level-set
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/147
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

レベルセット法

界面をφ=0で表し、Hamilton–Jacobi型の方程式で移流・法線運動を扱う。専用の2D円の平行移動・偏心剛体回転をENO2＋Heunで検証し、面積誤差と再初期化の影響を比較する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
