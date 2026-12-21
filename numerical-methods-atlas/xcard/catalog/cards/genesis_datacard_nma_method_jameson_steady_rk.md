---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. A multistage iteration forms each stage from a fixed base state and advances pseudo-time to damp steady residuals. The chosen stability polynomial matches classical RK4 on linear problems, but this is not a fourth-order method for general nonlinear problems. Stable modes, a neutral control and an expanding control are distinguished.",
      "ja": "基準状態から各段階を構成する多段反復で、擬似時間を進めて定常残差を減衰させます。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "jameson-steady-rk",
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
      "en": "Jameson-type steady multistage Runge–Kutta",
      "ja": "Jameson型の定常多段Runge–Kutta"
    },
    "original_metadata_description": {
      "en": "A multistage iteration forms each stage from a fixed base state and advances pseudo-time to damp steady residuals.",
      "ja": "基準状態から各段階を構成する多段反復で、擬似時間を進めて定常残差を減衰させます。"
    },
    "records": [
      {
        "aliases": [
          "Jameson multistage",
          "steady Runge-Kutta",
          "定常多段RK"
        ],
        "assumptions": [
          "The selected coefficients are 1/4, 1/3, 1/2 and 1; all stages share the same base state.",
          "Residuals, modal amplitudes and phase are measured on a fixed 16-component periodic linear system."
        ],
        "assumptions_ja": [
          "採用係数は1/4,1/3,1/2,1で、各段階の基準値は同じです。",
          "固定した16成分の周期線形系で残差・モード振幅・位相を測ります。"
        ],
        "boundary_conditions": "The fixed example applies periodic differences at every stage.",
        "boundary_conditions_ja": "固定例は周期格子で、周期差分を全段階に適用します。",
        "code_mapping_scope": "The separately versioned supplement is the executable evidence for the fixed examples; chapter links are additional context.",
        "code_mapping_scope_ja": "実行の根拠は版を固定した追加配布例です。章へのリンクは補足解説です。",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "jameson-steady-linear-modes"
          ],
          "edition": "2026-11-24",
          "group": "steady-rk"
        },
        "group": {
          "en": "Time integration",
          "id": "time",
          "ja": "時間積分"
        },
        "id": "jameson-steady-rk",
        "limitations": {
          "en": "The chosen stability polynomial matches classical RK4 on linear problems, but this is not a fourth-order method for general nonlinear problems. Stable modes, a neutral control and an expanding control are distinguished.",
          "ja": "採用多項式は線形問題では古典RK4と一致しますが、一般非線形問題の4次法ではありません。安定なモード、非減衰対照、発散対照を区別します。"
        },
        "metadata_review": {
          "level": "Frozen inputs and criteria, independently reviewed references, actual canonical main and independently extracted ZIP pytest/all-input rerun; scope is release-specific.",
          "on": "2026-11-24",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "name": {
          "en": "Jameson-type steady multistage Runge–Kutta",
          "ja": "Jameson型の定常多段Runge–Kutta"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/steady-runge-kutta/#jameson-four-stage",
          "ja": "/numerical-methods-atlas/ja/read/steady-runge-kutta/#jameson-four-stage"
        },
        "references": [
          {
            "label": "PERFORM time integration schemes",
            "scope": "Selected four-stage base-state recurrence. No full JST 1981 paper reading or compressible-flow implementation claim.",
            "url": "https://perform.readthedocs.io/en/latest/solver/timeschemes.html",
            "verification": {
              "checked_on": "2026-11-24",
              "level": "official-documentation-selected-equations"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "A multistage iteration forms each stage from a fixed base state and advances pseudo-time to damp steady residuals.",
          "ja": "基準状態から各段階を構成する多段反復で、擬似時間を進めて定常残差を減衰させます。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "Limited to a fixed linear example; no JST compressible flux, nonlinear fourth-order RK or all-start convergence claim. Verification of this study does not mean that all original numerical targets were met.",
                "ja": "固定線形例に限定。JST圧縮性流束や非線形4次RK、任意初期値の収束は検証しません。 元の全数値目標の合格を意味する公開ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "jameson-steady-linear-modes"
              ],
              "edition": "2026-11-24",
              "group": "steady-rk"
            },
            "scope": {
              "en": "Additional fixed examples: Real-space mode damping with steady multistage RK. See each release for assumptions and checked scope.",
              "ja": "追加固定例：定常多段RKの実空間モード減衰。条件と検証範囲は各配布版で確認してください。"
            }
          }
        ],
        "test_files": [],
        "units": "The product of pseudo-time step and operator eigenvalue is dimensionless; physical-time accuracy is a separate question.",
        "units_ja": "擬似時間刻みと作用素固有値の積は無次元です。物理時間精度の主張とは分けます。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/160",
        "record_sha256": "9cd219e4006c005da053da4b9e539cc453023d7565bff5f5e0f0a5c47d8f67dd",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/steady-runge-kutta/#jameson-four-stage",
      "ja": "/numerical-methods-atlas/ja/read/steady-runge-kutta/#jameson-four-stage"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. A multistage iteration forms each stage from a fixed base state and advances pseudo-time to damp steady residuals. The chosen stability polynomial matches classical RK4 on linear problems, but this is not a fourth-order method for general nonlinear problems. Stable modes, a neutral control and an expanding control are distinguished.",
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
      "title": "Jameson-type steady multistage Runge–Kutta",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-jameson-steady-rk"
    },
    "coverage": "Resource metadata for method jameson-steady-rk. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_jameson_steady_rk.md",
        "id": {
          "type": "local",
          "value": "nma-method-jameson-steady-rk-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. A multistage iteration forms each stage from a fixed base state and advances pseudo-time to damp steady residuals. The chosen stability polynomial matches classical RK4 on linear problems, but this is not a fourth-order method for general nonlinear problems. Stable modes, a neutral control and an expanding control are distinguished.",
        "keywords": [
          "method",
          "jameson-steady-rk",
          "Jameson型の定常多段Runge–Kutta",
          "Jameson-type steady multistage Runge–Kutta",
          "Jameson multistage",
          "steady Runge-Kutta",
          "定常多段RK",
          "nma-method-jameson-steady-rk"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Jameson-type steady multistage Runge–Kutta",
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
  "id": "nma-method-jameson-steady-rk",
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
    "jameson-steady-rk",
    "Jameson型の定常多段Runge–Kutta",
    "Jameson-type steady multistage Runge–Kutta",
    "Jameson multistage",
    "steady Runge-Kutta",
    "定常多段RK",
    "nma-method-jameson-steady-rk"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Jameson-type steady multistage Runge–Kutta",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-jameson-steady-rk",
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

# Jameson-type steady multistage Runge–Kutta

Metadata record describing an atlas method resource. A multistage iteration forms each stage from a fixed base state and advances pseudo-time to damp steady residuals. The chosen stability polynomial matches classical RK4 on linear problems, but this is not a fourth-order method for general nonlinear problems. Stable modes, a neutral control and an expanding control are distinguished.

## Identity and scope

- Card ID: nma-method-jameson-steady-rk
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/160
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Jameson型の定常多段Runge–Kutta

基準状態から各段階を構成する多段反復で、擬似時間を進めて定常残差を減衰させます。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
