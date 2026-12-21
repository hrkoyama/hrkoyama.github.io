---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"QUADPACK dispatch and finite Simpson companions\". Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Singular-node failures and unmet Simpson goals remain visible; error estimates are not general guarantees. Model identifier: definite-integrals. Reference formula: \\int_{-\\infty}^{\\infty}e^{-x^2}\\,dx=\\sqrt\\pi;\\quad\\int_0^1e^{-x}\\sin(\\omega x)\\,dx=\\frac{\\omega-e^{-1}(\\sin\\omega+\\omega\\cos\\omega)}{1+\\omega^2};\\quad\\int_0^\\infty e^{-x}\\sin(8x)\\,dx=\\frac8{65};\\quad\\int_0^1|x-3/8|^{-1/2}\\,dx=2(\\sqrt{3/8}+\\sqrt{5/8}). Published parameters: {\"case_id\": \"quadpack-domain-selection\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"primary_row_filter\": {\"case_id\": \"quadpack-domain-selection\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "quadpack-domain-selection",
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
      "en": "QUADPACK dispatch and finite Simpson companions",
      "ja": "領域別QUADPACKと有限Simpson対照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution quadpack-domain-selection. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0.",
          "ja": "無限Gaussian、有限振動2周波数、半無限Fourier、内部特異点。絶対公差1e-6/1e-8/1e-10、epsrel=0。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected parameters/full_output and routine dispatch; no complete QUADPACK book/proof audit.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected parameters/full_output and routine dispatch; no complete QUADPACK book/proof audit.",
            "review_level": "selected-official-documentation",
            "role": "selected-primary-documentation-or-authored-identity",
            "title": "quad: adaptive integration and QUADPACK dispatch",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.quad.html",
            "version": "1.14.1"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "scalar",
        "formula": "\\int_{-\\infty}^{\\infty}e^{-x^2}\\,dx=\\sqrt\\pi;\\quad\\int_0^1e^{-x}\\sin(\\omega x)\\,dx=\\frac{\\omega-e^{-1}(\\sin\\omega+\\omega\\cos\\omega)}{1+\\omega^2};\\quad\\int_0^\\infty e^{-x}\\sin(8x)\\,dx=\\frac8{65};\\quad\\int_0^1|x-3/8|^{-1/2}\\,dx=2(\\sqrt{3/8}+\\sqrt{5/8})",
        "id": "quadpack-domain-selection",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "definite-integrals",
        "parameters": {
          "case_id": "quadpack-domain-selection",
          "inputs_sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1",
          "primary_row_filter": {
            "case_id": "quadpack-domain-selection"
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
          "en": "/numerical-methods-atlas/en/read/validation-quadrature-controls/#quadpack-domain-selection",
          "ja": "/numerical-methods-atlas/ja/read/validation-quadrature-controls/#quadpack-domain-selection"
        },
        "reference_scope": "Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Singular-node failures and unmet Simpson goals remain visible; error estimates are not general guarantees.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadpack-domain-selection/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadpack-domain-selection/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=ja"
                },
                "id": "quadpack-domain-selection",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "quadrature"
                ],
                "name": {
                  "en": "QUADPACK dispatch and finite Simpson companions",
                  "ja": "領域別QUADPACKと有限Simpson対照"
                },
                "scope": {
                  "en": "Fifteen specialized quadratures and fifteen Simpson companions use fixed inputs.",
                  "ja": "15本の特殊化求積と15本のSimpson対照を固定入力で比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadpack-domain-selection/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quadpack-domain-selection/?lang=ja"
            },
            "id": "quadpack-domain-selection",
            "image": {
              "caption": {
                "en": "Saved active Fourier contributions and actual errors/call counts The formulas and inputs specify mathematical integration domains and dimensions. Parameter and error axes are not physical spatial coordinates. Passing reproduction checks does not mean that every accuracy goal was met. Original row outcomes: 25 met, 2 unmet and 3 not computable. False/NA outcomes and raw failures are retained.",
                "ja": "活動Fourier周期の保存寄与と誤差・評価数 数学的な積分領域と次元は式・入力に示します。パラメータや誤差の図軸に物理空間の次元を割り当てません。 再現確認の合格は精度目標の全達成を意味しません。元の目標判定は達成25件・未達2件・計算不能3件です。FALSE/NAと失敗rawを保持します。"
              },
              "height": 614,
              "sha256": "111323aebefd00411d8204b17d38024d3a20920e263f36af487083ecd49259f5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection-preview.png",
              "width": 1582
            },
            "name": {
              "en": "QUADPACK dispatch and finite Simpson companions",
              "ja": "領域別QUADPACKと有限Simpson対照"
            },
            "note": {
              "en": "Singular-node failures and unmet Simpson goals remain visible; error estimates are not general guarantees.",
              "ja": "Simpsonの特異節点失敗と未達精度を保存し、推定誤差の一般保証にしません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.quad.html"
        ],
        "title": {
          "en": "QUADPACK dispatch and finite Simpson companions",
          "ja": "領域別QUADPACKと有限Simpson対照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=en#quadpack-domain-selection-en-measurements",
          "ja": "/numerical-methods-atlas/validation/quadpack-domain-selection/?lang=ja#quadpack-domain-selection-ja-measurements"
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
        "pointer": "/cases/104",
        "record_sha256": "1f8269b58041972c12e8522852613fc5d256a534907ca89b9f5510d884e9844a",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quadrature-controls/#quadpack-domain-selection",
      "ja": "/numerical-methods-atlas/ja/read/validation-quadrature-controls/#quadpack-domain-selection"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"QUADPACK dispatch and finite Simpson companions\". Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Singular-node failures and unmet Simpson goals remain visible; error estimates are not general guarantees. Model identifier: definite-integrals. Reference formula: \\int_{-\\infty}^{\\infty}e^{-x^2}\\,dx=\\sqrt\\pi;\\quad\\int_0^1e^{-x}\\sin(\\omega x)\\,dx=\\frac{\\omega-e^{-1}(\\sin\\omega+\\omega\\cos\\omega)}{1+\\omega^2};\\quad\\int_0^\\infty e^{-x}\\sin(8x)\\,dx=\\frac8{65};\\quad\\int_0^1|x-3/8|^{-1/2}\\,dx=2(\\sqrt{3/8}+\\sqrt{5/8}). Published parameters: {\"case_id\": \"quadpack-domain-selection\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"primary_row_filter\": {\"case_id\": \"quadpack-domain-selection\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}}.",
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
      "title": "QUADPACK dispatch and finite Simpson companions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-quadpack-domain-selection"
    },
    "coverage": "Resource metadata for reference-solution quadpack-domain-selection. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_quadpack_domain_selection.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-quadpack-domain-selection-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"QUADPACK dispatch and finite Simpson companions\". Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Singular-node failures and unmet Simpson goals remain visible; error estimates are not general guarantees. Model identifier: definite-integrals. Reference formula: \\int_{-\\infty}^{\\infty}e^{-x^2}\\,dx=\\sqrt\\pi;\\quad\\int_0^1e^{-x}\\sin(\\omega x)\\,dx=\\frac{\\omega-e^{-1}(\\sin\\omega+\\omega\\cos\\omega)}{1+\\omega^2};\\quad\\int_0^\\infty e^{-x}\\sin(8x)\\,dx=\\frac8{65};\\quad\\int_0^1|x-3/8|^{-1/2}\\,dx=2(\\sqrt{3/8}+\\sqrt{5/8}). Published parameters: {\"case_id\": \"quadpack-domain-selection\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"primary_row_filter\": {\"case_id\": \"quadpack-domain-selection\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "quadpack-domain-selection",
          "領域別QUADPACKと有限Simpson対照",
          "QUADPACK dispatch and finite Simpson companions",
          "nma-reference-solution-quadpack-domain-selection"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "QUADPACK dispatch and finite Simpson companions",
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
  "id": "nma-reference-solution-quadpack-domain-selection",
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
    "quadpack-domain-selection",
    "領域別QUADPACKと有限Simpson対照",
    "QUADPACK dispatch and finite Simpson companions",
    "nma-reference-solution-quadpack-domain-selection"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "QUADPACK dispatch and finite Simpson companions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-quadpack-domain-selection",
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

# QUADPACK dispatch and finite Simpson companions

NaN metadata entry for the reference solution "QUADPACK dispatch and finite Simpson companions". Whole-line Gaussian, two finite frequencies, half-line Fourier and an internal singularity; absolute tolerances1e-6/1e-8/1e-10 and epsrel0. Independent analytic interval references and actual callback counts are checked. The finite Gaussian target is an interval, not an invented erf value. Singular-node failures and unmet Simpson goals remain visible; error estimates are not general guarantees. Model identifier: definite-integrals. Reference formula: \int_{-\infty}^{\infty}e^{-x^2}\,dx=\sqrt\pi;\quad\int_0^1e^{-x}\sin(\omega x)\,dx=\frac{\omega-e^{-1}(\sin\omega+\omega\cos\omega)}{1+\omega^2};\quad\int_0^\infty e^{-x}\sin(8x)\,dx=\frac8{65};\quad\int_0^1|x-3/8|^{-1/2}\,dx=2(\sqrt{3/8}+\sqrt{5/8}). Published parameters: {"case_id": "quadpack-domain-selection", "inputs_sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1", "primary_row_filter": {"case_id": "quadpack-domain-selection"}, "public_inputs": {"edition": "2026-11-25", "json_pointer": "", "member": "inputs.json", "registry_group": "quadrature-controls", "sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-quadpack-domain-selection
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/104
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

領域別QUADPACKと有限Simpson対照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
