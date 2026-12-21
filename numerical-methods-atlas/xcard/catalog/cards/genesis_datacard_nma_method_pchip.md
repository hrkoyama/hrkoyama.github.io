---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Construct shape-preserving piecewise cubics using harmonic interior slopes and endpoint limiting. Limited to three fixed data sets and fifteen endpoint records. Generally C1 rather than C2; extrapolation and noise smoothing are outside scope.",
      "ja": "調和平均の内部傾きと端点制限で形状を保つ区分3次補間を構成します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "pchip",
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
      "en": "PCHIP monotone cubic Hermite interpolation",
      "ja": "PCHIP単調3次Hermite補間"
    },
    "original_metadata_description": {
      "en": "Construct shape-preserving piecewise cubics using harmonic interior slopes and endpoint limiting.",
      "ja": "調和平均の内部傾きと端点制限で形状を保つ区分3次補間を構成します。"
    },
    "records": [
      {
        "aliases": [
          "PCHIP単調3次Hermite補間",
          "PCHIP monotone cubic Hermite interpolation"
        ],
        "assumptions": [
          "Only the release-specific fixed inputs are qualified."
        ],
        "assumptions_ja": [
          "配布版で固定した入力だけを検証します。"
        ],
        "boundary_conditions": "The fixed integration domain or interpolation endpoints are stated in each case.",
        "boundary_conditions_ja": "固定の積分領域・補間端点を各例に明示します。",
        "code_mapping_scope": "Construct shape-preserving piecewise cubics using harmonic interior slopes and endpoint limiting.",
        "code_mapping_scope_ja": "調和平均の内部傾きと端点制限で形状を保つ区分3次補間を構成します。",
        "code_modules": [],
        "depth_release": {
          "case_ids": [
            "spline-shape-controls"
          ],
          "edition": "2026-11-25",
          "group": "approximation-controls"
        },
        "depth_scope": {
          "en": "Construct shape-preserving piecewise cubics using harmonic interior slopes and endpoint limiting.",
          "ja": "調和平均の内部傾きと端点制限で形状を保つ区分3次補間を構成します。"
        },
        "group": {
          "en": "Approximation & quadrature",
          "id": "approximation",
          "ja": "近似・変換・数値積分"
        },
        "id": "pchip",
        "limitations": {
          "en": "Limited to three fixed data sets and fifteen endpoint records. Generally C1 rather than C2; extrapolation and noise smoothing are outside scope.",
          "ja": "固定3データ組と端点15記録に限定。通常C1でありC2とは限らず、外挿やノイズ平滑化は扱いません。"
        },
        "metadata_review": {
          "level": "Release-specific fixed inputs, independent references and original source read scope; canonical source and independently extracted ZIP evidence are required before registration.",
          "on": "2026-11-25",
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "name": {
          "en": "PCHIP monotone cubic Hermite interpolation",
          "ja": "PCHIP単調3次Hermite補間"
        },
        "next_deliverable": {
          "en": "Preserve this fixed scope; qualify extensions with separate inputs, references and criteria.",
          "ja": "既存の固定範囲を保ち、拡張は別の入力・参照・基準で確認する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#pchip",
          "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#pchip"
        },
        "references": [
          {
            "label": "SciPy 1.14.1 PCHIP documentation and selected source",
            "scope": "Selected lines 202–225, 243–254, 275–298: harmonic interior derivatives, endpoint sign and 3-slope limiter, two-point case. The original Fritsch–Butland paper has not been read in full. Own formulas are independently expressed as scalar Hermite polynomials.",
            "url": "https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/interpolate/_cubic.py",
            "verification": {
              "checked_on": "2026-11-25",
              "level": "official-source-selected-lines"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Construct shape-preserving piecewise cubics using harmonic interior slopes and endpoint limiting.",
          "ja": "調和平均の内部傾きと端点制限で形状を保つ区分3次補間を構成します。"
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
        "units": "Dimensionless mathematical examples.",
        "units_ja": "無次元の数学的な例です。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/166",
        "record_sha256": "b9328df128c1e6edfbf26ba6eb6a91924fa024ecde7f762d7f98597498a1fd75",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#pchip",
      "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#pchip"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Construct shape-preserving piecewise cubics using harmonic interior slopes and endpoint limiting. Limited to three fixed data sets and fifteen endpoint records. Generally C1 rather than C2; extrapolation and noise smoothing are outside scope.",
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
      "title": "PCHIP monotone cubic Hermite interpolation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-pchip"
    },
    "coverage": "Resource metadata for method pchip. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_pchip.md",
        "id": {
          "type": "local",
          "value": "nma-method-pchip-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Construct shape-preserving piecewise cubics using harmonic interior slopes and endpoint limiting. Limited to three fixed data sets and fifteen endpoint records. Generally C1 rather than C2; extrapolation and noise smoothing are outside scope.",
        "keywords": [
          "method",
          "pchip",
          "PCHIP単調3次Hermite補間",
          "PCHIP monotone cubic Hermite interpolation",
          "nma-method-pchip"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "PCHIP monotone cubic Hermite interpolation",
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
  "id": "nma-method-pchip",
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
    "pchip",
    "PCHIP単調3次Hermite補間",
    "PCHIP monotone cubic Hermite interpolation",
    "nma-method-pchip"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "PCHIP monotone cubic Hermite interpolation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-pchip",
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

# PCHIP monotone cubic Hermite interpolation

Metadata record describing an atlas method resource. Construct shape-preserving piecewise cubics using harmonic interior slopes and endpoint limiting. Limited to three fixed data sets and fifteen endpoint records. Generally C1 rather than C2; extrapolation and noise smoothing are outside scope.

## Identity and scope

- Card ID: nma-method-pchip
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/166
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

PCHIP単調3次Hermite補間

調和平均の内部傾きと端点制限で形状を保つ区分3次補間を構成します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
