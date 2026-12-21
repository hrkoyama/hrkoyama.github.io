---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Relate interpolation, boundary conditions and smoothness. Fixed educational executions: Natural and clamped splines versus PCHIP. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
      "ja": "補間条件・境界条件と滑らかさを整理する。 固定した教育用実行例：自然・端点微分指定スプラインとPCHIP。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "splines",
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
      "en": "Spline interpolation",
      "ja": "スプライン補間"
    },
    "original_metadata_description": {
      "en": "Relate interpolation, boundary conditions and smoothness. Fixed educational executions: Natural and clamped splines versus PCHIP.",
      "ja": "補間条件・境界条件と滑らかさを整理する。 固定した教育用実行例：自然・端点微分指定スプラインとPCHIP。"
    },
    "records": [
      {
        "aliases": [
          "スプライン",
          "スプライン補間法",
          "spline interpolation"
        ],
        "assumptions": [
          "Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input."
        ],
        "assumptions_ja": [
          "実binary64の節点と値を使用。自然条件は両端2階微分ゼロ、clamped条件は入力端点1階微分です。"
        ],
        "boundary_conditions": "See the exact case-specific domain and boundary conventions.",
        "boundary_conditions_ja": "各例の正確な領域・境界の定義を確認してください。",
        "code_mapping_scope": "Fixed educational executions: Natural and clamped splines versus PCHIP.",
        "code_mapping_scope_ja": "固定した教育用実行例：自然・端点微分指定スプラインとPCHIP。",
        "code_modules": [],
        "depth_previous_status": "planned",
        "depth_release": {
          "case_ids": [
            "spline-shape-controls"
          ],
          "edition": "2026-11-25",
          "group": "approximation-controls"
        },
        "depth_scope": {
          "en": "Fixed educational executions: Natural and clamped splines versus PCHIP.",
          "ja": "固定した教育用実行例：自然・端点微分指定スプラインとPCHIP。"
        },
        "group": {
          "en": "Approximation & quadrature",
          "id": "approximation",
          "ja": "近似・変換・数値積分"
        },
        "id": "splines",
        "limitations": {
          "en": "PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
          "ja": "PCHIPは通常C1でありC2とは限りません。一般データの最良近似・外挿・ノイズ平滑化は対象外。SciPyは原著完全閲読の代用ではありません。"
        },
        "metadata_review": {
          "level": "Release-specific educational promotion, backed by actual canonical source and independent ZIP verification.",
          "on": "2026-11-25",
          "prior_reading_metadata": {
            "limitations": {
              "en": "Detailed bilingual reading, representative equations and sources are published. No dedicated implementation or numerical verification result is provided yet.",
              "ja": "日英の詳細解説・代表式・出典を公開。専用の実装・数値検証結果はまだありません。"
            },
            "metadata_review": {
              "level": "candidate outline; scientific derivation and literature review incomplete",
              "on": "2026-11-21"
            },
            "references": [
              {
                "label": "On calculating with B-splines (1972)",
                "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
                "url": "https://doi.org/10.1016/0021-9045(72)90080-9"
              }
            ],
            "summary": {
              "en": "Relate interpolation, boundary conditions and smoothness.",
              "ja": "補間条件・境界条件と滑らかさを整理する。"
            }
          },
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "name": {
          "en": "Spline interpolation",
          "ja": "スプライン補間"
        },
        "next_deliverable": {
          "en": "Preserve the fixed scope and qualify extensions separately.",
          "ja": "固定範囲を保持し、拡張は別に検証する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#splines",
          "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#splines"
        },
        "references": [
          {
            "label": "On calculating with B-splines (1972)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1016/0021-9045(72)90080-9"
          },
          {
            "label": "SciPy 1.14.1 PCHIP documentation and selected source",
            "scope": "Selected lines 202–225, 243–254, 275–298: harmonic interior derivatives, endpoint sign and 3-slope limiter, two-point case. The original Fritsch–Butland paper has not been read in full. Own formulas are independently expressed as scalar Hermite polynomials.",
            "url": "https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/interpolate/_cubic.py"
          },
          {
            "label": "SciPy 1.14.1 BSpline and CubicSpline documentation",
            "scope": "Natural and clamped boundary conditions and the BSpline recurrence were read during preparation. No de Boor original full-text claim. SciPy is a secondary numerical companion; the rational second-derivative system is the independent reference.",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.interpolate.CubicSpline.html"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Relate interpolation, boundary conditions and smoothness. Fixed educational executions: Natural and clamped splines versus PCHIP.",
          "ja": "補間条件・境界条件と滑らかさを整理する。 固定した教育用実行例：自然・端点微分指定スプラインとPCHIP。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
                "ja": "PCHIPは通常C1でありC2とは限りません。一般データの最良近似・外挿・ノイズ平滑化は対象外。SciPyは原著完全閲読の代用ではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "spline-shape-controls"
              ],
              "edition": "2026-11-25",
              "group": "approximation-controls"
            },
            "scope": {
              "en": "Fixed educational executions: Natural and clamped splines versus PCHIP.",
              "ja": "固定した教育用実行例：自然・端点微分指定スプラインとPCHIP。"
            }
          }
        ],
        "test_files": [],
        "units": "Dimensionless fixed educational examples.",
        "units_ja": "無次元の固定教育用例です。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/117",
        "record_sha256": "1b775ae24141d56b5eb33c1eba2b0f91f88c6fc41cf937df810f3e7d37304851",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#splines",
      "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#splines"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Relate interpolation, boundary conditions and smoothness. Fixed educational executions: Natural and clamped splines versus PCHIP. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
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
      "title": "Spline interpolation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-splines"
    },
    "coverage": "Resource metadata for method splines. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_splines.md",
        "id": {
          "type": "local",
          "value": "nma-method-splines-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Relate interpolation, boundary conditions and smoothness. Fixed educational executions: Natural and clamped splines versus PCHIP. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
        "keywords": [
          "method",
          "splines",
          "スプライン補間",
          "Spline interpolation",
          "スプライン",
          "スプライン補間法",
          "spline interpolation",
          "nma-method-splines"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Spline interpolation",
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
  "id": "nma-method-splines",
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
    "splines",
    "スプライン補間",
    "Spline interpolation",
    "スプライン",
    "スプライン補間法",
    "spline interpolation",
    "nma-method-splines"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Spline interpolation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-splines",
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

# Spline interpolation

Metadata record describing an atlas method resource. Relate interpolation, boundary conditions and smoothness. Fixed educational executions: Natural and clamped splines versus PCHIP. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.

## Identity and scope

- Card ID: nma-method-splines
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/117
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

スプライン補間

補間条件・境界条件と滑らかさを整理する。 固定した教育用実行例：自然・端点微分指定スプラインとPCHIP。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
