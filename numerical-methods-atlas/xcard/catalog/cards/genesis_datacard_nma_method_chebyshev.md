---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Connect polynomial approximation, node choice and spectral convergence. Fixed educational executions: Runge interpolation: nodes, representation and rounding. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
      "ja": "多項式近似・節点・スペクトル収束を整理する。 固定した教育用実行例：節点・表現・丸めを分けるRunge補間。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/limitations"
    ],
    "legacy_id": "chebyshev",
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
      "en": "Chebyshev approximation",
      "ja": "Chebyshev近似"
    },
    "original_metadata_description": {
      "en": "Connect polynomial approximation, node choice and spectral convergence. Fixed educational executions: Runge interpolation: nodes, representation and rounding.",
      "ja": "多項式近似・節点・スペクトル収束を整理する。 固定した教育用実行例：節点・表現・丸めを分けるRunge補間。"
    },
    "records": [
      {
        "aliases": [
          "チェビシェフ近似",
          "チェビシェフ多項式",
          "Chebyshev polynomials",
          "Chebyshev approximation"
        ],
        "assumptions": [
          "Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem."
        ],
        "assumptions_ja": [
          "無次元区間[-1,1]、次数8・16・32、固定2048中点。節点・データ・重みは実際のbinary64値を対象にします。"
        ],
        "boundary_conditions": "See the exact case-specific domain and boundary conventions.",
        "boundary_conditions_ja": "各例の正確な領域・境界の定義を確認してください。",
        "code_mapping_scope": "Fixed educational executions: Runge interpolation: nodes, representation and rounding.",
        "code_mapping_scope_ja": "固定した教育用実行例：節点・表現・丸めを分けるRunge補間。",
        "code_modules": [],
        "depth_previous_status": "planned",
        "depth_release": {
          "case_ids": [
            "runge-barycentric-clenshaw"
          ],
          "edition": "2026-11-25",
          "group": "approximation-controls"
        },
        "depth_scope": {
          "en": "Fixed educational executions: Runge interpolation: nodes, representation and rounding.",
          "ja": "固定した教育用実行例：節点・表現・丸めを分けるRunge補間。"
        },
        "group": {
          "en": "Approximation & quadrature",
          "id": "approximation",
          "ja": "近似・変換・数値積分"
        },
        "id": "chebyshev",
        "limitations": {
          "en": "A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
          "ja": "標本最大誤差は連続一様ノルムの証明ではありません。丸め節点の閉重み・離散直交性は厳密と見なしません。任意次数・任意点の安定性は保証しません。"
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
                "label": "A method for numerical integration on an automatic computer (1960)",
                "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
                "url": "https://doi.org/10.1007/bf01386223"
              },
              {
                "label": "NIST Digital Library of Mathematical Functions (2010)",
                "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
                "url": "https://dlmf.nist.gov/"
              }
            ],
            "summary": {
              "en": "Connect polynomial approximation, node choice and spectral convergence.",
              "ja": "多項式近似・節点・スペクトル収束を整理する。"
            }
          },
          "supplemental_review": {
            "level": "Fixed release-specific input/reference/criterion scope; actual canonical source and independently extracted ZIP are bound. Original study targets remain separate from reproduction checks.",
            "on": "2026-11-25"
          }
        },
        "name": {
          "en": "Chebyshev approximation",
          "ja": "Chebyshev近似"
        },
        "next_deliverable": {
          "en": "Preserve the fixed scope and qualify extensions separately.",
          "ja": "固定範囲を保持し、拡張は別に検証する。"
        },
        "origin": "development-candidate",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#chebyshev",
          "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#chebyshev"
        },
        "references": [
          {
            "label": "A method for numerical integration on an automatic computer (1960)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://doi.org/10.1007/bf01386223"
          },
          {
            "label": "NIST Digital Library of Mathematical Functions (2010)",
            "scope": "Method-specific source; see the detailed reading for source role and actual review depth.",
            "url": "https://dlmf.nist.gov/"
          },
          {
            "label": "NIST DLMF §3.11(ii): Chebyshev series and Clenshaw summation",
            "scope": "Selected E7, E9, E11 and E15 with endpoint-halving conventions; no original Clenshaw paper reading. The implementation uses full coefficients, so its final combination is derived explicitly.",
            "url": "https://dlmf.nist.gov/3.11"
          },
          {
            "label": "SciPy 1.14.1 BarycentricInterpolator documentation",
            "scope": "Selected barycentric formula and interpolation-conditioning notes read during the preceding preparation. The Berrut–Trefethen paper is a bibliographic lead, not a full-text reading.",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.interpolate.BarycentricInterpolator.html"
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Connect polynomial approximation, node choice and spectral convergence. Fixed educational executions: Runge interpolation: nodes, representation and rounding.",
          "ja": "多項式近似・節点・スペクトル収束を整理する。 固定した教育用実行例：節点・表現・丸めを分けるRunge補間。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
                "ja": "標本最大誤差は連続一様ノルムの証明ではありません。丸め節点の閉重み・離散直交性は厳密と見なしません。任意次数・任意点の安定性は保証しません。"
              }
            ],
            "release": {
              "case_ids": [
                "runge-barycentric-clenshaw"
              ],
              "edition": "2026-11-25",
              "group": "approximation-controls"
            },
            "scope": {
              "en": "Fixed educational executions: Runge interpolation: nodes, representation and rounding.",
              "ja": "固定した教育用実行例：節点・表現・丸めを分けるRunge補間。"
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
        "pointer": "/methods/119",
        "record_sha256": "2d47e0f0ed44516c70a1ba386d40482db1bf2cabe0aaff79ad4c99c10ae58f92",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/approximation-quadrature-steps/#chebyshev",
      "ja": "/numerical-methods-atlas/ja/read/approximation-quadrature-steps/#chebyshev"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Connect polynomial approximation, node choice and spectral convergence. Fixed educational executions: Runge interpolation: nodes, representation and rounding. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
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
      "title": "Chebyshev approximation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-chebyshev"
    },
    "coverage": "Resource metadata for method chebyshev. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_chebyshev.md",
        "id": {
          "type": "local",
          "value": "nma-method-chebyshev-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Connect polynomial approximation, node choice and spectral convergence. Fixed educational executions: Runge interpolation: nodes, representation and rounding. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
        "keywords": [
          "method",
          "chebyshev",
          "Chebyshev近似",
          "Chebyshev approximation",
          "チェビシェフ近似",
          "チェビシェフ多項式",
          "Chebyshev polynomials",
          "nma-method-chebyshev"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Chebyshev approximation",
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
  "id": "nma-method-chebyshev",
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
    "chebyshev",
    "Chebyshev近似",
    "Chebyshev approximation",
    "チェビシェフ近似",
    "チェビシェフ多項式",
    "Chebyshev polynomials",
    "nma-method-chebyshev"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Chebyshev approximation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-chebyshev",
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

# Chebyshev approximation

Metadata record describing an atlas method resource. Connect polynomial approximation, node choice and spectral convergence. Fixed educational executions: Runge interpolation: nodes, representation and rounding. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.

## Identity and scope

- Card ID: nma-method-chebyshev
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/119
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

Chebyshev近似

多項式近似・節点・スペクトル収束を整理する。 固定した教育用実行例：節点・表現・丸めを分けるRunge補間。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
