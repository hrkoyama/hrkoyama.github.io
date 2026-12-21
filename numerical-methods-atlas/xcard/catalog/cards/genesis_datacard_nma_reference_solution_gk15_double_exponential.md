---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"G7/K15 and finite-interval tanh-sinh\". Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4. Analytic interval references separate total error, continuous tail and finite-window defect. Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided. Reference type: analytic. Model identifier: definite-integrals. Reference formula: Q_h^T=h\\sum_{k=-T/h}^{T/h}f(\\phi(kh))\\phi^{\\prime}(kh),\\quad\\phi(t)=\\tfrac12[1+\\tanh(\\tfrac\\pi2\\sinh t)];\\quad\\int_0^1(e^x,x^{-1/3},-\\log x)\\,dx=(e-1,3/2,1). Published parameters: {\"case_id\": \"gk15-double-exponential\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"primary_row_filter\": {\"case_id\": \"gk15-double-exponential\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}}."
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
    "legacy_id": "gk15-double-exponential",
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
      "en": "G7/K15 and finite-interval tanh-sinh",
      "ja": "G7/K15と有限区間tanh-sinh"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution gk15-double-exponential. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4.",
          "ja": "exp(x)、x^(-1/3)、−log(x)を[0,1]で積分。h=1/2〜1/16、切断T=3/4。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Displayed table and nesting/resasc safeguards; coefficients are shared-origin, not independently regenerated.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Displayed table and nesting/resasc safeguards; coefficients are shared-origin, not independently regenerated.",
            "review_level": "primary-software-source",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "Pinned SciPy1.14.1 bundled dqk15",
            "url": "https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/integrate/quadpack/dqk15.f",
            "version": "1.14.1"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected extracted pp722/724/730 equations; rendered equation screenshots failed. No whole-paper proof/optimality audit.",
            "publication_year": 1974,
            "publication_year_display": "1974",
            "read_scope": "Selected extracted pp722/724/730 equations; rendered equation screenshots failed. No whole-paper proof/optimality audit.",
            "review_level": "selected-primary-body-text",
            "role": "selected-primary-documentation-or-authored-identity",
            "source_year": 1974,
            "title": "Double Exponential Formulas for Numerical Integration",
            "url": "https://ems.press/doi/pdf/10.2977/prims/1195192451",
            "year_role": "publication"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "Q_h^T=h\\sum_{k=-T/h}^{T/h}f(\\phi(kh))\\phi^{\\prime}(kh),\\quad\\phi(t)=\\tfrac12[1+\\tanh(\\tfrac\\pi2\\sinh t)];\\quad\\int_0^1(e^x,x^{-1/3},-\\log x)\\,dx=(e-1,3/2,1)",
        "id": "gk15-double-exponential",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "definite-integrals",
        "parameters": {
          "case_id": "gk15-double-exponential",
          "inputs_sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1",
          "primary_row_filter": {
            "case_id": "gk15-double-exponential"
          },
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "",
            "member": "inputs.json",
            "registry_group": "quadrature-controls",
            "sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-quadrature-controls/#gk15-double-exponential",
          "ja": "/numerical-methods-atlas/ja/read/validation-quadrature-controls/#gk15-double-exponential"
        },
        "reference_scope": "Analytic interval references separate total error, continuous tail and finite-window defect. Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gk15-double-exponential/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gk15-double-exponential/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gk15-double-exponential/?lang=ja"
                },
                "id": "gk15-double-exponential",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "quadrature",
                  "gauss-kronrod",
                  "tanh-sinh"
                ],
                "name": {
                  "en": "G7/K15 and finite-interval tanh-sinh",
                  "ja": "G7/K15と有限区間tanh-sinh"
                },
                "scope": {
                  "en": "Nine adaptive GK rows and twenty-four fixed DE sums are compared.",
                  "ja": "9本の適応GKと24本の固定DE和を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gk15-double-exponential/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gk15-double-exponential/?lang=ja"
            },
            "id": "gk15-double-exponential",
            "image": {
              "caption": {
                "en": "Saved transformed integrands and finite-window defects; continuous tails are distinct The formulas and inputs specify mathematical integration domains and dimensions. Parameter and error axes are not physical spatial coordinates. Passing reproduction checks does not mean that every accuracy goal was met. Original row outcomes: 26 met, 7 unmet and 0 not computable. False/NA outcomes and raw failures are retained.",
                "ja": "保存された変換関数と有限窓誤差（連続tailは別量） 数学的な積分領域と次元は式・入力に示します。パラメータや誤差の図軸に物理空間の次元を割り当てません。 再現確認の合格は精度目標の全達成を意味しません。元の目標判定は達成26件・未達7件・計算不能0件です。FALSE/NAと失敗rawを保持します。"
              },
              "height": 696,
              "sha256": "1baba282adda756250570f756dada4aca2ad08a211da1d09f4aa4f012ab8b0dd",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential-preview.png",
              "width": 2060
            },
            "name": {
              "en": "G7/K15 and finite-interval tanh-sinh",
              "ja": "G7/K15と有限区間tanh-sinh"
            },
            "note": {
              "en": "Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided.",
              "ja": "半無限exp-sinh/全実線sinh-sinhは未実装。無限台形SUMの省略項のboundは提供しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://raw.githubusercontent.com/scipy/scipy/v1.14.1/scipy/integrate/quadpack/dqk15.f",
          "https://ems.press/doi/pdf/10.2977/prims/1195192451"
        ],
        "title": {
          "en": "G7/K15 and finite-interval tanh-sinh",
          "ja": "G7/K15と有限区間tanh-sinh"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/gk15-double-exponential/?lang=en#gk15-double-exponential-en-measurements",
          "ja": "/numerical-methods-atlas/validation/gk15-double-exponential/?lang=ja#gk15-double-exponential-ja-measurements"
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
        "pointer": "/cases/105",
        "record_sha256": "e15abba96bf593954254d970de6814b7ccf111f95d007d1ef1d799f138a6592b",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quadrature-controls/#gk15-double-exponential",
      "ja": "/numerical-methods-atlas/ja/read/validation-quadrature-controls/#gk15-double-exponential"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"G7/K15 and finite-interval tanh-sinh\". Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4. Analytic interval references separate total error, continuous tail and finite-window defect. Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided. Reference type: analytic. Model identifier: definite-integrals. Reference formula: Q_h^T=h\\sum_{k=-T/h}^{T/h}f(\\phi(kh))\\phi^{\\prime}(kh),\\quad\\phi(t)=\\tfrac12[1+\\tanh(\\tfrac\\pi2\\sinh t)];\\quad\\int_0^1(e^x,x^{-1/3},-\\log x)\\,dx=(e-1,3/2,1). Published parameters: {\"case_id\": \"gk15-double-exponential\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"primary_row_filter\": {\"case_id\": \"gk15-double-exponential\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}}.",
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
      "title": "G7/K15 and finite-interval tanh-sinh",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gk15-double-exponential"
    },
    "coverage": "Resource metadata for reference-solution gk15-double-exponential. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_gk15_double_exponential.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-gk15-double-exponential-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"G7/K15 and finite-interval tanh-sinh\". Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4. Analytic interval references separate total error, continuous tail and finite-window defect. Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided. Reference type: analytic. Model identifier: definite-integrals. Reference formula: Q_h^T=h\\sum_{k=-T/h}^{T/h}f(\\phi(kh))\\phi^{\\prime}(kh),\\quad\\phi(t)=\\tfrac12[1+\\tanh(\\tfrac\\pi2\\sinh t)];\\quad\\int_0^1(e^x,x^{-1/3},-\\log x)\\,dx=(e-1,3/2,1). Published parameters: {\"case_id\": \"gk15-double-exponential\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"primary_row_filter\": {\"case_id\": \"gk15-double-exponential\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "gk15-double-exponential",
          "G7/K15と有限区間tanh-sinh",
          "G7/K15 and finite-interval tanh-sinh",
          "nma-reference-solution-gk15-double-exponential"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "G7/K15 and finite-interval tanh-sinh",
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
  "id": "nma-reference-solution-gk15-double-exponential",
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
    "gk15-double-exponential",
    "G7/K15と有限区間tanh-sinh",
    "G7/K15 and finite-interval tanh-sinh",
    "nma-reference-solution-gk15-double-exponential"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "G7/K15 and finite-interval tanh-sinh",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-gk15-double-exponential",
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

# G7/K15 and finite-interval tanh-sinh

NaN metadata entry for the reference solution "G7/K15 and finite-interval tanh-sinh". Integrate exp(x), x^(-1/3) and -log(x) on[0,1], with h from1/2 to1/16 and cutoffs3/4. Analytic interval references separate total error, continuous tail and finite-window defect. Half-line exp-sinh and whole-line sinh-sinh are unimplemented; no omitted infinite-grid sum bound is provided. Reference type: analytic. Model identifier: definite-integrals. Reference formula: Q_h^T=h\sum_{k=-T/h}^{T/h}f(\phi(kh))\phi^{\prime}(kh),\quad\phi(t)=\tfrac12[1+\tanh(\tfrac\pi2\sinh t)];\quad\int_0^1(e^x,x^{-1/3},-\log x)\,dx=(e-1,3/2,1). Published parameters: {"case_id": "gk15-double-exponential", "inputs_sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1", "primary_row_filter": {"case_id": "gk15-double-exponential"}, "public_inputs": {"edition": "2026-11-25", "json_pointer": "", "member": "inputs.json", "registry_group": "quadrature-controls", "sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-gk15-double-exponential
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/105
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

G7/K15と有限区間tanh-sinh



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
