---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Runge interpolation: nodes, representation and rounding\". Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made. Reference type: analytic. Model identifier: polynomial-interpolation. Reference formula: P_{\\rm stored}(x)=\\sum_j y_j\\prod_{k\\ne j}\\frac{x-x_k}{x_j-x_k},\\quad R_{\\rm closed}(x)=\\frac{\\sum_jw_jy_j/(x-x_j)}{\\sum_jw_j/(x-x_j)},\\quad C_{\\rm stored}(x)=\\sum_{k=0}^na_kT_k(x),\\quad f(x)\\in\\{(1+25x^2)^{-1},|x|\\}. Published parameters: {\"case_id\": \"runge-barycentric-clenshaw\", \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/runge-barycentric-clenshaw\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}}."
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
    "legacy_id": "runge-barycentric-clenshaw",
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
      "en": "Runge interpolation: nodes, representation and rounding",
      "ja": "節点・表現・丸めを分けるRunge補間"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution runge-barycentric-clenshaw. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem.",
          "ja": "無次元区間[-1,1]、次数8・16・32、固定2048中点。節点・データ・重みは実際のbinary64値を対象にします。"
        },
        "bounds": [
          [
            -1,
            1
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected E7, E9, E11 and E15 with endpoint-halving conventions; no original Clenshaw paper reading. The implementation uses full coefficients, so its final combination is derived explicitly.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected E7, E9, E11 and E15 with endpoint-halving conventions; no original Clenshaw paper reading. The implementation uses full coefficients, so its final combination is derived explicitly.",
            "review_level": "official-reference-selected-equations",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "NIST DLMF §3.11(ii): Chebyshev series and Clenshaw summation",
            "url": "https://dlmf.nist.gov/3.11"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Selected barycentric formula and interpolation-conditioning notes read during the preceding preparation. The Berrut–Trefethen paper is a bibliographic lead, not a full-text reading.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected barycentric formula and interpolation-conditioning notes read during the preceding preparation. The Berrut–Trefethen paper is a bibliographic lead, not a full-text reading.",
            "review_level": "official-documentation-selected-notes",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "SciPy 1.14.1 BarycentricInterpolator documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.interpolate.BarycentricInterpolator.html",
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
        "formula": "P_{\\rm stored}(x)=\\sum_j y_j\\prod_{k\\ne j}\\frac{x-x_k}{x_j-x_k},\\quad R_{\\rm closed}(x)=\\frac{\\sum_jw_jy_j/(x-x_j)}{\\sum_jw_j/(x-x_j)},\\quad C_{\\rm stored}(x)=\\sum_{k=0}^na_kT_k(x),\\quad f(x)\\in\\{(1+25x^2)^{-1},|x|\\}",
        "id": "runge-barycentric-clenshaw",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "polynomial-interpolation",
        "parameters": {
          "case_id": "runge-barycentric-clenshaw",
          "inputs_sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/cases/runge-barycentric-clenshaw",
            "member": "inputs.json",
            "registry_group": "approximation-controls",
            "sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-approximation-controls/#runge-barycentric-clenshaw",
          "ja": "/numerical-methods-atlas/ja/read/validation-approximation-controls/#runge-barycentric-clenshaw"
        },
        "reference_scope": "Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/runge-barycentric-clenshaw/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/runge-barycentric-clenshaw/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=ja"
                },
                "id": "runge-barycentric-clenshaw",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "chebyshev"
                ],
                "name": {
                  "en": "Runge interpolation: nodes, representation and rounding",
                  "ja": "節点・表現・丸めを分けるRunge補間"
                },
                "scope": {
                  "en": "Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation.",
                  "ja": "Runge関数と絶対値関数を等間隔・Lobatto型の固定節点で補間し、Clenshaw評価と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/runge-barycentric-clenshaw/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/runge-barycentric-clenshaw/?lang=ja"
            },
            "id": "runge-barycentric-clenshaw",
            "image": {
              "caption": {
                "en": "Interpolate the Runge and absolute-value functions on fixed equispaced and Lobatto-like nodes, and compare with Clenshaw evaluation. Drawn from saved arrays.",
                "ja": "Runge関数と絶対値関数を等間隔・Lobatto型の固定節点で補間し、Clenshaw評価と比較します。 保存配列から作図。"
              },
              "height": 389,
              "sha256": "36e92c10fcf30cc84d6982b52d2ee72e4ddacabd445527b180d06836d33aa7f7",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw-preview.png",
              "width": 1045
            },
            "name": {
              "en": "Runge interpolation: nodes, representation and rounding",
              "ja": "節点・表現・丸めを分けるRunge補間"
            },
            "note": {
              "en": "A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made.",
              "ja": "標本最大誤差は連続一様ノルムの証明ではありません。丸め節点の閉重み・離散直交性は厳密と見なしません。任意次数・任意点の安定性は保証しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://dlmf.nist.gov/3.11",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.interpolate.BarycentricInterpolator.html"
        ],
        "title": {
          "en": "Runge interpolation: nodes, representation and rounding",
          "ja": "節点・表現・丸めを分けるRunge補間"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=en#runge-barycentric-clenshaw-en-measurements",
          "ja": "/numerical-methods-atlas/validation/runge-barycentric-clenshaw/?lang=ja#runge-barycentric-clenshaw-ja-measurements"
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
        "pointer": "/cases/107",
        "record_sha256": "9e9e9805bf7ef774490b2dfa8015123916faccab9c979f043df6c18ba3b071ee",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-approximation-controls/#runge-barycentric-clenshaw",
      "ja": "/numerical-methods-atlas/ja/read/validation-approximation-controls/#runge-barycentric-clenshaw"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Runge interpolation: nodes, representation and rounding\". Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made. Reference type: analytic. Model identifier: polynomial-interpolation. Reference formula: P_{\\rm stored}(x)=\\sum_j y_j\\prod_{k\\ne j}\\frac{x-x_k}{x_j-x_k},\\quad R_{\\rm closed}(x)=\\frac{\\sum_jw_jy_j/(x-x_j)}{\\sum_jw_j/(x-x_j)},\\quad C_{\\rm stored}(x)=\\sum_{k=0}^na_kT_k(x),\\quad f(x)\\in\\{(1+25x^2)^{-1},|x|\\}. Published parameters: {\"case_id\": \"runge-barycentric-clenshaw\", \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/runge-barycentric-clenshaw\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}}.",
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
      "title": "Runge interpolation: nodes, representation and rounding",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-runge-barycentric-clenshaw"
    },
    "coverage": "Resource metadata for reference-solution runge-barycentric-clenshaw. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_runge_barycentric_clenshaw.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-runge-barycentric-clenshaw-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Runge interpolation: nodes, representation and rounding\". Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made. Reference type: analytic. Model identifier: polynomial-interpolation. Reference formula: P_{\\rm stored}(x)=\\sum_j y_j\\prod_{k\\ne j}\\frac{x-x_k}{x_j-x_k},\\quad R_{\\rm closed}(x)=\\frac{\\sum_jw_jy_j/(x-x_j)}{\\sum_jw_j/(x-x_j)},\\quad C_{\\rm stored}(x)=\\sum_{k=0}^na_kT_k(x),\\quad f(x)\\in\\{(1+25x^2)^{-1},|x|\\}. Published parameters: {\"case_id\": \"runge-barycentric-clenshaw\", \"inputs_sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/cases/runge-barycentric-clenshaw\", \"member\": \"inputs.json\", \"registry_group\": \"approximation-controls\", \"sha256\": \"1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "runge-barycentric-clenshaw",
          "節点・表現・丸めを分けるRunge補間",
          "Runge interpolation: nodes, representation and rounding",
          "nma-reference-solution-runge-barycentric-clenshaw"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Runge interpolation: nodes, representation and rounding",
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
  "id": "nma-reference-solution-runge-barycentric-clenshaw",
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
    "runge-barycentric-clenshaw",
    "節点・表現・丸めを分けるRunge補間",
    "Runge interpolation: nodes, representation and rounding",
    "nma-reference-solution-runge-barycentric-clenshaw"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Runge interpolation: nodes, representation and rounding",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-runge-barycentric-clenshaw",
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

# Runge interpolation: nodes, representation and rounding

NaN metadata entry for the reference solution "Runge interpolation: nodes, representation and rounding". Dimensionless interval [-1,1], degrees 8, 16 and 32, and 2048 fixed midpoints. Actual binary64 nodes, data and weights define the discrete problem. Separate the stored-data polynomial P, closed-weight rational expression R, stored-coefficient series C and target f. Check exact rational references at 17 probes, operation-based error bounds, node identities and fixed Runge trends. A sampled maximum error is not a proof of a continuous uniform norm. Closed weights and discrete orthogonality on rounded nodes are not treated as exact. No arbitrary-degree or all-point stability guarantee is made. Reference type: analytic. Model identifier: polynomial-interpolation. Reference formula: P_{\rm stored}(x)=\sum_j y_j\prod_{k\ne j}\frac{x-x_k}{x_j-x_k},\quad R_{\rm closed}(x)=\frac{\sum_jw_jy_j/(x-x_j)}{\sum_jw_j/(x-x_j)},\quad C_{\rm stored}(x)=\sum_{k=0}^na_kT_k(x),\quad f(x)\in\{(1+25x^2)^{-1},|x|\}. Published parameters: {"case_id": "runge-barycentric-clenshaw", "inputs_sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/cases/runge-barycentric-clenshaw", "member": "inputs.json", "registry_group": "approximation-controls", "sha256": "1b25d6d4161e19c1208819b010042eb568f68549e513a14a500884f630745217", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/approximation-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-runge-barycentric-clenshaw
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/107
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

節点・表現・丸めを分けるRunge補間



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
