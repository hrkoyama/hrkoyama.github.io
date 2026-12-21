---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Natural and clamped splines versus PCHIP\". Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input. Compare with exact rational second-derivative systems, rational PCHIP and SciPy 1.14.1. Fifteen endpoint records contain sixteen scalar outputs from thirteen distinct inputs. Independent Fraction formulas show plateau undershoot for the actual binary64 data. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers. Reference type: analytic. Model identifier: cubic-spline-pchip. Reference formula: S_i(s)=a_i+b_is+c_is^2+d_is^3,\\quad d_k=\\frac{w_1+w_2}{w_1/m_{k-1}+w_2/m_k};\\quad S_{\\rm nat}(3/2)=a-\\frac9{88}(b-a),\\quad S_{\\rm clamp}(3/2)=a-\\frac{15}{152}(b-a). Published parameters: {\"case_id\": \"spline-shape-controls\", \"dataset_domains\": {\"cubic\": [-1, 1], \"linear\": [-1, 1], \"plateau\": [0, 5]}, \"endpoint_distinct_datasets\": 13, \"endpoint_fixture_records\": 15, \"endpoint_scalar_outputs\": 16, \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"primary_figure_dataset\": \"plateau\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/spline-shape-controls\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "spline-shape-controls",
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
      "en": "Natural and clamped splines versus PCHIP",
      "ja": "自然・端点微分指定スプラインとPCHIP"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution spline-shape-controls. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input.",
          "ja": "実binary64の節点と値を使用。自然条件は両端2階微分ゼロ、clamped条件は入力端点1階微分です。"
        },
        "bounds": [
          [
            0,
            5
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected lines 202–225, 243–254, 275–298: harmonic interior derivatives, endpoint sign and 3-slope limiter, two-point case. The original Fritsch–Butland paper has not been read in full. Own formulas are independently expressed as scalar Hermite polynomials.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected lines 202–225, 243–254, 275–298: harmonic interior derivatives, endpoint sign and 3-slope limiter, two-point case. The original Fritsch–Butland paper has not been read in full. Own formulas are independently expressed as scalar Hermite polynomials.",
            "review_level": "official-source-selected-lines",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "SciPy 1.14.1 PCHIP documentation and selected source",
            "url": "https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/interpolate/_cubic.py",
            "version": "1.14.1"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Natural and clamped boundary conditions and the BSpline recurrence were read during preparation. No de Boor original full-text claim. SciPy is a secondary numerical companion; the rational second-derivative system is the independent reference.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Natural and clamped boundary conditions and the BSpline recurrence were read during preparation. No de Boor original full-text claim. SciPy is a secondary numerical companion; the rational second-derivative system is the independent reference.",
            "review_level": "official-documentation-selected-definitions",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "SciPy 1.14.1 BSpline and CubicSpline documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.interpolate.CubicSpline.html",
            "version": "1.14.1"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "S_i(s)=a_i+b_is+c_is^2+d_is^3,\\quad d_k=\\frac{w_1+w_2}{w_1/m_{k-1}+w_2/m_k};\\quad S_{\\rm nat}(3/2)=a-\\frac9{88}(b-a),\\quad S_{\\rm clamp}(3/2)=a-\\frac{15}{152}(b-a)",
        "id": "spline-shape-controls",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "cubic-spline-pchip",
        "parameters": {
          "case_id": "spline-shape-controls",
          "dataset_domains": {
            "cubic": [
              -1,
              1
            ],
            "linear": [
              -1,
              1
            ],
            "plateau": [
              0,
              5
            ]
          },
          "endpoint_distinct_datasets": 13,
          "endpoint_fixture_records": 15,
          "endpoint_scalar_outputs": 16,
          "inputs_sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217",
          "primary_figure_dataset": "plateau",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/cases/spline-shape-controls",
            "member": "inputs.json",
            "registry_group": "approximation-controls",
            "sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-approximation-controls/#spline-shape-controls",
          "ja": "/numerical-methods-atlas/ja/read/validation-approximation-controls/#spline-shape-controls"
        },
        "reference_scope": "Compare with exact rational second-derivative systems, rational PCHIP and SciPy 1.14.1. Fifteen endpoint records contain sixteen scalar outputs from thirteen distinct inputs. Independent Fraction formulas show plateau undershoot for the actual binary64 data. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/spline-shape-controls/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/spline-shape-controls/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spline-shape-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/spline-shape-controls/?lang=ja"
                },
                "id": "spline-shape-controls",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "splines",
                  "pchip"
                ],
                "name": {
                  "en": "Natural and clamped splines versus PCHIP",
                  "ja": "自然・端点微分指定スプラインとPCHIP"
                },
                "scope": {
                  "en": "Compare C2 continuity and shape preservation on three fixed data sets: a monotone plateau, a cubic and a straight line.",
                  "ja": "平坦部を持つ単調データ・3次式・直線の固定3組で、C2連続性と形状保存を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/spline-shape-controls/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/spline-shape-controls/?lang=ja"
            },
            "id": "spline-shape-controls",
            "image": {
              "caption": {
                "en": "Compare C2 continuity and shape preservation on three fixed data sets: a monotone plateau, a cubic and a straight line. Drawn from saved arrays.",
                "ja": "平坦部を持つ単調データ・3次式・直線の固定3組で、C2連続性と形状保存を比較します。 保存配列から作図。"
              },
              "height": 389,
              "sha256": "f82de2009b363a8e1a42e118714084f4b920f050393c066c75f996c38299f1c5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls-preview.png",
              "width": 1045
            },
            "name": {
              "en": "Natural and clamped splines versus PCHIP",
              "ja": "自然・端点微分指定スプラインとPCHIP"
            },
            "note": {
              "en": "PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers.",
              "ja": "PCHIPは通常C1でありC2とは限りません。一般データの最良近似・外挿・ノイズ平滑化は対象外。SciPyは原著完全閲読の代用ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/interpolate/_cubic.py",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.interpolate.CubicSpline.html"
        ],
        "title": {
          "en": "Natural and clamped splines versus PCHIP",
          "ja": "自然・端点微分指定スプラインとPCHIP"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/spline-shape-controls/?lang=en#spline-shape-controls-en-measurements",
          "ja": "/numerical-methods-atlas/validation/spline-shape-controls/?lang=ja#spline-shape-controls-ja-measurements"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "reference-solution",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/solutions/index.json",
        "pointer": "/cases/108",
        "record_sha256": "a4f65c12de8f6c9b69ce46fc1ee69711fdf734ace23c3b6dbe3ca3f352ec846b",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-approximation-controls/#spline-shape-controls",
      "ja": "/numerical-methods-atlas/ja/read/validation-approximation-controls/#spline-shape-controls"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Natural and clamped splines versus PCHIP\". Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input. Compare with exact rational second-derivative systems, rational PCHIP and SciPy 1.14.1. Fifteen endpoint records contain sixteen scalar outputs from thirteen distinct inputs. Independent Fraction formulas show plateau undershoot for the actual binary64 data. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers. Reference type: analytic. Model identifier: cubic-spline-pchip. Reference formula: S_i(s)=a_i+b_is+c_is^2+d_is^3,\\quad d_k=\\frac{w_1+w_2}{w_1/m_{k-1}+w_2/m_k};\\quad S_{\\rm nat}(3/2)=a-\\frac9{88}(b-a),\\quad S_{\\rm clamp}(3/2)=a-\\frac{15}{152}(b-a). Published parameters: {\"case_id\": \"spline-shape-controls\", \"dataset_domains\": {\"cubic\": [-1, 1], \"linear\": [-1, 1], \"plateau\": [0, 5]}, \"endpoint_distinct_datasets\": 13, \"endpoint_fixture_records\": 15, \"endpoint_scalar_outputs\": 16, \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"primary_figure_dataset\": \"plateau\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/spline-shape-controls\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}}.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Natural and clamped splines versus PCHIP",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-spline-shape-controls"
    },
    "coverage": "Resource metadata for reference-solution spline-shape-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_spline_shape_controls.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-spline-shape-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Natural and clamped splines versus PCHIP\". Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input. Compare with exact rational second-derivative systems, rational PCHIP and SciPy 1.14.1. Fifteen endpoint records contain sixteen scalar outputs from thirteen distinct inputs. Independent Fraction formulas show plateau undershoot for the actual binary64 data. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers. Reference type: analytic. Model identifier: cubic-spline-pchip. Reference formula: S_i(s)=a_i+b_is+c_is^2+d_is^3,\\quad d_k=\\frac{w_1+w_2}{w_1/m_{k-1}+w_2/m_k};\\quad S_{\\rm nat}(3/2)=a-\\frac9{88}(b-a),\\quad S_{\\rm clamp}(3/2)=a-\\frac{15}{152}(b-a). Published parameters: {\"case_id\": \"spline-shape-controls\", \"dataset_domains\": {\"cubic\": [-1, 1], \"linear\": [-1, 1], \"plateau\": [0, 5]}, \"endpoint_distinct_datasets\": 13, \"endpoint_fixture_records\": 15, \"endpoint_scalar_outputs\": 16, \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"primary_figure_dataset\": \"plateau\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/spline-shape-controls\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "spline-shape-controls",
          "自然・端点微分指定スプラインとPCHIP",
          "Natural and clamped splines versus PCHIP",
          "nma-reference-solution-spline-shape-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Natural and clamped splines versus PCHIP",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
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
  "id": "nma-reference-solution-spline-shape-controls",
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
    "reference-solution",
    "spline-shape-controls",
    "自然・端点微分指定スプラインとPCHIP",
    "Natural and clamped splines versus PCHIP",
    "nma-reference-solution-spline-shape-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Natural and clamped splines versus PCHIP",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-spline-shape-controls",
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

# Natural and clamped splines versus PCHIP

NaN metadata entry for the reference solution "Natural and clamped splines versus PCHIP". Use actual binary64 knots and values. Natural conditions set both endpoint second derivatives to zero; clamped conditions prescribe the first derivatives from the input. Compare with exact rational second-derivative systems, rational PCHIP and SciPy 1.14.1. Fifteen endpoint records contain sixteen scalar outputs from thirteen distinct inputs. Independent Fraction formulas show plateau undershoot for the actual binary64 data. PCHIP is generally C1, not necessarily C2. Best approximation, extrapolation and noise smoothing are outside scope. A SciPy comparison does not substitute for reading the original papers. Reference type: analytic. Model identifier: cubic-spline-pchip. Reference formula: S_i(s)=a_i+b_is+c_is^2+d_is^3,\quad d_k=\frac{w_1+w_2}{w_1/m_{k-1}+w_2/m_k};\quad S_{\rm nat}(3/2)=a-\frac9{88}(b-a),\quad S_{\rm clamp}(3/2)=a-\frac{15}{152}(b-a). Published parameters: {"case_id": "spline-shape-controls", "dataset_domains": {"cubic": [-1, 1], "linear": [-1, 1], "plateau": [0, 5]}, "endpoint_distinct_datasets": 13, "endpoint_fixture_records": 15, "endpoint_scalar_outputs": 16, "inputs_sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217", "primary_figure_dataset": "plateau", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/cases/spline-shape-controls", "member": "inputs.json", "registry_group": "approximation-controls", "sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-spline-shape-controls
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/108
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

自然・端点微分指定スプラインとPCHIP



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
