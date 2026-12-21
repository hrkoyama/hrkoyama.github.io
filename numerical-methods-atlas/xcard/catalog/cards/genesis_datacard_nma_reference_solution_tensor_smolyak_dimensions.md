---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Tensor and Smolyak controls in two to four dimensions\". The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4. Analytic integrals are distinct from companion Delta/combination assembly; interaction underresolution at L<d remains visible. No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space. Reference type: analytic. Model identifier: definite-integrals. Reference formula: \\int_{[0,1]^d}\\prod_{j=1}^de^{a_jx_j}\\,d\\mathbf x=\\prod_{j=1}^d\\frac{e^{a_j}-1}{a_j},\\quad\\int_{[0,1]^d}\\prod_{j=1}^d(x_j-1/2)^2\\,d\\mathbf x=12^{-d};\\quad A_L=\\sum_{|\\ell|_1\\le L}\\bigotimes_{j=1}^d(Q_{\\ell_j}-Q_{\\ell_j-1}),\\quad Q_{-1}=0. Published parameters: {\"case_id\": \"tensor-smolyak-dimensions\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"integration_dimensions\": [2, 3, 4], \"integration_domain\": \"[0,1]^d\", \"primary_row_filter\": {\"case_id\": \"tensor-smolyak-dimensions\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}, \"sparse_levels\": [1, 2, 3, 4], \"tensor_levels\": [1, 2, 3]}."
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
    "legacy_id": "tensor-smolyak-dimensions",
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
      "en": "Tensor and Smolyak controls in two to four dimensions",
      "ja": "2〜4次元テンソル・Smolyak対照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution tensor-smolyak-dimensions. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4.",
          "ja": "[0,1]^d、d=2/3/4。テンソルlevel1/2/3、疎格子level1/2/3/4。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected cover/introduction/sec2 extracted equations2.1–2.6; not the entire DFT proof or performance study. This report supports the Clenshaw-Curtis rule only. The Smolyak Delta/combination assembly is independently derived here; the Smolyak1963 and Gerstner-Griebel1998 original bodies remain unread.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected cover/introduction/sec2 extracted equations2.1–2.6; not the entire DFT proof or performance study. This report supports the Clenshaw-Curtis rule only. The Smolyak Delta/combination assembly is independently derived here; the Smolyak1963 and Gerstner-Griebel1998 original bodies remain unread.",
            "release_date": "2008-05",
            "review_level": "selected-primary-body-text",
            "role": "selected-primary-documentation-or-authored-identity",
            "source_year": 2008,
            "title": "Fast Construction of the Fejer and Clenshaw-Curtis Quadrature Rules",
            "url": "https://www.sam.math.ethz.ch/sam_reports/reports_final/reports2008/2008-07.pdf",
            "version": "ETH report2008-07",
            "year_role": "report-version"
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
        "formula": "\\int_{[0,1]^d}\\prod_{j=1}^de^{a_jx_j}\\,d\\mathbf x=\\prod_{j=1}^d\\frac{e^{a_j}-1}{a_j},\\quad\\int_{[0,1]^d}\\prod_{j=1}^d(x_j-1/2)^2\\,d\\mathbf x=12^{-d};\\quad A_L=\\sum_{|\\ell|_1\\le L}\\bigotimes_{j=1}^d(Q_{\\ell_j}-Q_{\\ell_j-1}),\\quad Q_{-1}=0",
        "id": "tensor-smolyak-dimensions",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "definite-integrals",
        "parameters": {
          "case_id": "tensor-smolyak-dimensions",
          "inputs_sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1",
          "integration_dimensions": [
            2,
            3,
            4
          ],
          "integration_domain": "[0,1]^d",
          "primary_row_filter": {
            "case_id": "tensor-smolyak-dimensions"
          },
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "",
            "member": "inputs.json",
            "registry_group": "quadrature-controls",
            "sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json"
          },
          "sparse_levels": [
            1,
            2,
            3,
            4
          ],
          "tensor_levels": [
            1,
            2,
            3
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-quadrature-controls/#tensor-smolyak-dimensions",
          "ja": "/numerical-methods-atlas/ja/read/validation-quadrature-controls/#tensor-smolyak-dimensions"
        },
        "reference_scope": "Analytic integrals are distinct from companion Delta/combination assembly; interaction underresolution at L<d remains visible. No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/tensor-smolyak-dimensions/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/tensor-smolyak-dimensions/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=ja"
                },
                "id": "tensor-smolyak-dimensions",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "quadrature",
                  "smolyak-sparse-grid"
                ],
                "name": {
                  "en": "Tensor and Smolyak controls in two to four dimensions",
                  "ja": "2〜4次元テンソル・Smolyak対照"
                },
                "scope": {
                  "en": "Forty-two fixed cubatures compare a smooth product and an interaction product.",
                  "ja": "滑らかな積と相互作用積の42本の固定cubatureを比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/tensor-smolyak-dimensions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/tensor-smolyak-dimensions/?lang=ja"
            },
            "id": "tensor-smolyak-dimensions",
            "image": {
              "caption": {
                "en": "Actual two-dimensional nodes and signed integration weights The formulas and inputs specify mathematical integration domains and dimensions. Parameter and error axes are not physical spatial coordinates. Passing reproduction checks does not mean that every accuracy goal was met. Original row outcomes: 24 met, 18 unmet and 0 not computable. False/NA outcomes and raw failures are retained.",
                "ja": "実2次元節点と符号付き積分重み 数学的な積分領域と次元は式・入力に示します。パラメータや誤差の図軸に物理空間の次元を割り当てません。 再現確認の合格は精度目標の全達成を意味しません。元の目標判定は達成24件・未達18件・計算不能0件です。FALSE/NAと失敗rawを保持します。"
              },
              "height": 633,
              "sha256": "8f0c7101b7ca3062e0789fb9a658f58542024b566a8fafdc38e6a2a9d4263147",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions-preview.png",
              "width": 1571
            },
            "name": {
              "en": "Tensor and Smolyak controls in two to four dimensions",
              "ja": "2〜4次元テンソル・Smolyak対照"
            },
            "note": {
              "en": "No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space.",
              "ja": "一般の誤差単調性、常時正重み、疎格子の費用優位は主張しません。物理PDEの空間ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.sam.math.ethz.ch/sam_reports/reports_final/reports2008/2008-07.pdf"
        ],
        "title": {
          "en": "Tensor and Smolyak controls in two to four dimensions",
          "ja": "2〜4次元テンソル・Smolyak対照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=en#tensor-smolyak-dimensions-en-measurements",
          "ja": "/numerical-methods-atlas/validation/tensor-smolyak-dimensions/?lang=ja#tensor-smolyak-dimensions-ja-measurements"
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
        "pointer": "/cases/106",
        "record_sha256": "4d86fa005bc56ae01f8551beb24127c2c0fcd72947b0ee42eb000d517f0c1ff0",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quadrature-controls/#tensor-smolyak-dimensions",
      "ja": "/numerical-methods-atlas/ja/read/validation-quadrature-controls/#tensor-smolyak-dimensions"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Tensor and Smolyak controls in two to four dimensions\". The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4. Analytic integrals are distinct from companion Delta/combination assembly; interaction underresolution at L<d remains visible. No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space. Reference type: analytic. Model identifier: definite-integrals. Reference formula: \\int_{[0,1]^d}\\prod_{j=1}^de^{a_jx_j}\\,d\\mathbf x=\\prod_{j=1}^d\\frac{e^{a_j}-1}{a_j},\\quad\\int_{[0,1]^d}\\prod_{j=1}^d(x_j-1/2)^2\\,d\\mathbf x=12^{-d};\\quad A_L=\\sum_{|\\ell|_1\\le L}\\bigotimes_{j=1}^d(Q_{\\ell_j}-Q_{\\ell_j-1}),\\quad Q_{-1}=0. Published parameters: {\"case_id\": \"tensor-smolyak-dimensions\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"integration_dimensions\": [2, 3, 4], \"integration_domain\": \"[0,1]^d\", \"primary_row_filter\": {\"case_id\": \"tensor-smolyak-dimensions\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}, \"sparse_levels\": [1, 2, 3, 4], \"tensor_levels\": [1, 2, 3]}.",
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
      "title": "Tensor and Smolyak controls in two to four dimensions",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-tensor-smolyak-dimensions"
    },
    "coverage": "Resource metadata for reference-solution tensor-smolyak-dimensions. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_tensor_smolyak_dimensions.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-tensor-smolyak-dimensions-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Tensor and Smolyak controls in two to four dimensions\". The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4. Analytic integrals are distinct from companion Delta/combination assembly; interaction underresolution at L<d remains visible. No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space. Reference type: analytic. Model identifier: definite-integrals. Reference formula: \\int_{[0,1]^d}\\prod_{j=1}^de^{a_jx_j}\\,d\\mathbf x=\\prod_{j=1}^d\\frac{e^{a_j}-1}{a_j},\\quad\\int_{[0,1]^d}\\prod_{j=1}^d(x_j-1/2)^2\\,d\\mathbf x=12^{-d};\\quad A_L=\\sum_{|\\ell|_1\\le L}\\bigotimes_{j=1}^d(Q_{\\ell_j}-Q_{\\ell_j-1}),\\quad Q_{-1}=0. Published parameters: {\"case_id\": \"tensor-smolyak-dimensions\", \"inputs_sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"integration_dimensions\": [2, 3, 4], \"integration_domain\": \"[0,1]^d\", \"primary_row_filter\": {\"case_id\": \"tensor-smolyak-dimensions\"}, \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"\", \"member\": \"inputs.json\", \"registry_group\": \"quadrature-controls\", \"sha256\": \"256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json\"}, \"sparse_levels\": [1, 2, 3, 4], \"tensor_levels\": [1, 2, 3]}.",
        "keywords": [
          "reference-solution",
          "tensor-smolyak-dimensions",
          "2〜4次元テンソル・Smolyak対照",
          "Tensor and Smolyak controls in two to four dimensions",
          "nma-reference-solution-tensor-smolyak-dimensions"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Tensor and Smolyak controls in two to four dimensions",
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
  "id": "nma-reference-solution-tensor-smolyak-dimensions",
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
    "tensor-smolyak-dimensions",
    "2〜4次元テンソル・Smolyak対照",
    "Tensor and Smolyak controls in two to four dimensions",
    "nma-reference-solution-tensor-smolyak-dimensions"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Tensor and Smolyak controls in two to four dimensions",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-tensor-smolyak-dimensions",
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

# Tensor and Smolyak controls in two to four dimensions

NaN metadata entry for the reference solution "Tensor and Smolyak controls in two to four dimensions". The integration domain is[0,1]^d for d2/3/4; tensor levels1/2/3 and sparse levels1/2/3/4. Analytic integrals are distinct from companion Delta/combination assembly; interaction underresolution at L<d remains visible. No general error monotonicity, positive-weight or cost-superiority claim; these are integration coordinates, not a physical PDE space. Reference type: analytic. Model identifier: definite-integrals. Reference formula: \int_{[0,1]^d}\prod_{j=1}^de^{a_jx_j}\,d\mathbf x=\prod_{j=1}^d\frac{e^{a_j}-1}{a_j},\quad\int_{[0,1]^d}\prod_{j=1}^d(x_j-1/2)^2\,d\mathbf x=12^{-d};\quad A_L=\sum_{|\ell|_1\le L}\bigotimes_{j=1}^d(Q_{\ell_j}-Q_{\ell_j-1}),\quad Q_{-1}=0. Published parameters: {"case_id": "tensor-smolyak-dimensions", "inputs_sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1", "integration_dimensions": [2, 3, 4], "integration_domain": "[0,1]^d", "primary_row_filter": {"case_id": "tensor-smolyak-dimensions"}, "public_inputs": {"edition": "2026-11-25", "json_pointer": "", "member": "inputs.json", "registry_group": "quadrature-controls", "sha256": "256fb2326fe3c907ac1a0b5131bf86d55b024e7c49cdac30ff23db1250c868d1", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quadrature-controls/inputs.json"}, "sparse_levels": [1, 2, 3, 4], "tensor_levels": [1, 2, 3]}.

## Identity and scope

- Card ID: nma-reference-solution-tensor-smolyak-dimensions
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/106
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

2〜4次元テンソル・Smolyak対照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
