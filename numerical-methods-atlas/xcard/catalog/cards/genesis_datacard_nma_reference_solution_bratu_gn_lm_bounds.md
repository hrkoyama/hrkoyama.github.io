---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Independent Thomas-based local references for Bratu inverse least squares\". A two-coefficient inverse problem uses 31 interior nodes and five observations of the one-dimensional zero-Dirichlet Bratu model. Reuse existing synthetic data; the physical box is a in[1,2.8],b in[-.5,.5]. Objective regularization gamma, LM damping mu and variable scaling are distinct. Use separate Thomas state/sensitivity evaluations and small local optimizer references. Some optimizer infrastructure is shared with a companion, so independence is not claimed at every layer. A common reference for unbounded GN/LM must be interior and unbounded-stationary. Bounded solutions, truth recovery and global minima are distinct; plotted a,b planes are coefficient space. Reference type: numerical-reference. Model identifier: bratu. Reference formula: F_h(u,a,b)=A_hu-(a+b(2x-1))\\odot e^u=0,\\quad \\mathcal L=\\tfrac12\\|Hu-d\\|_W^2+\\tfrac\\gamma2\\|\\theta-\\theta_0\\|^2,\\quad K=-HF_u^{-1}F_\\theta. Published parameters: {\"case_id\": \"bratu-gn-lm-bounds\", \"fixed_fits\": 17, \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"interior_nodes\": 31, \"observations\": 5, \"physical_box_lower\": [1, -0.5], \"physical_box_upper\": [2.8, 0.5], \"prior\": [2, 0], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case65\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"truth\": [2.2, 0.35]}."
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
    "legacy_id": "bratu-gn-lm-bounds",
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
      "en": "Independent Thomas-based local references for Bratu inverse least squares",
      "ja": "Bratu逆最小二乗の独立Thomas局所参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution bratu-gn-lm-bounds. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "A two-coefficient inverse problem uses 31 interior nodes and five observations of the one-dimensional zero-Dirichlet Bratu model. Reuse existing synthetic data; the physical box is a in[1,2.8],b in[-.5,.5]. Objective regularization gamma, LM damping mu and variable scaling are distinct.",
          "ja": "1D零Dirichlet Bratuの31内点と5観測を用いる2係数逆問題。既存合成観測を再利用し、物理boxはa∈[1,2.8],b∈[-.5,.5]。目的正則化γ、LM減衰μ、変数尺度は別です。"
        },
        "bounds": [
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Parameters, bounds, callable Jacobian, method-specific ftol/xtol/gtol and x_scale, max_nfev, returned status and Notes on LM and TRF. LM does not handle bounds and requires at least as many residual rows as variables; TRF supports bounds. MINPACK/STIR original papers were not read in this preparation. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "selected-official-bounds-and-algorithm-scope",
            "title": "SciPy 1.14.1 least_squares documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.least_squares.html",
            "version": "1.14.1"
          }
        ],
        "components": [
          "inferred coefficients",
          "physical gradient/KKT",
          "objective gap",
          "data-only singular values"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "F_h(u,a,b)=A_hu-(a+b(2x-1))\\odot e^u=0,\\quad \\mathcal L=\\tfrac12\\|Hu-d\\|_W^2+\\tfrac\\gamma2\\|\\theta-\\theta_0\\|^2,\\quad K=-HF_u^{-1}F_\\theta.",
        "id": "bratu-gn-lm-bounds",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "bratu",
        "parameters": {
          "case_id": "bratu-gn-lm-bounds",
          "fixed_fits": 17,
          "inputs_sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1",
          "interior_nodes": 31,
          "observations": 5,
          "physical_box_lower": [
            1,
            -0.5
          ],
          "physical_box_upper": [
            2.8,
            0.5
          ],
          "prior": [
            2,
            0
          ],
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/case65",
            "member": "inputs.json",
            "registry_group": "inverse-optimization",
            "sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json"
          },
          "truth": [
            2.2,
            0.35
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-inverse-optimization/#bratu-gn-lm-bounds",
          "ja": "/numerical-methods-atlas/ja/read/validation-inverse-optimization/#bratu-gn-lm-bounds"
        },
        "reference_scope": "Use separate Thomas state/sensitivity evaluations and small local optimizer references. Some optimizer infrastructure is shared with a companion, so independence is not claimed at every layer. A common reference for unbounded GN/LM must be interior and unbounded-stationary. Bounded solutions, truth recovery and global minima are distinct; plotted a,b planes are coefficient space.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-gn-lm-bounds/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-gn-lm-bounds/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=ja"
                },
                "id": "bratu-gn-lm-bounds",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "Bratu comparisons of GN, LM and bounded least squares",
                  "ja": "GN・LMと有界最小二乗のBratu比較"
                },
                "scope": {
                  "en": "Seventeen fixed fits separate parameter scaling, weights, bounds and physical-coordinate stopping conditions.",
                  "ja": "同じ観測からの17固定fitで、変数尺度・重み・境界と物理座標の停止条件を分けます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-gn-lm-bounds/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-gn-lm-bounds/?lang=ja"
            },
            "id": "bratu-gn-lm-bounds",
            "image": {
              "caption": {
                "en": "Saved two-parameter iterates and residual evaluations. SciPy paths include residual evaluations, not only accepted iterates; these are parameter coordinates, not a two-dimensional physical flow.",
                "ja": "保存した2変数の反復点・残差評価点です。SciPy曲線は受理反復だけでなく残差評価を含み、これは2D物理空間の流れではありません。"
              },
              "height": 736,
              "sha256": "ca68334a2b0b59377458def88e7ab2a1971c9af461d1334f2fbc5fc9bef0274e",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds-preview.png",
              "width": 960
            },
            "name": {
              "en": "Bratu comparisons of GN, LM and bounded least squares",
              "ja": "GN・LMと有界最小二乗のBratu比較"
            },
            "note": {
              "en": "A local comparison on a small smooth branch. The optimizer library is shared by the reference and a companion; no global minimum or uniqueness proof is claimed. LM is not presented as a box-constrained method.",
              "ja": "小さい滑らかな分枝の局所比較。SciPy最適化ライブラリは参照側でも共有し、大域最小・一意性を証明しません。LMに箱制約があるとは説明しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.least_squares.html"
        ],
        "title": {
          "en": "Independent Thomas-based local references for Bratu inverse least squares",
          "ja": "Bratu逆最小二乗の独立Thomas局所参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=en#bratu-gn-lm-bounds-en-measurements",
          "ja": "/numerical-methods-atlas/validation/bratu-gn-lm-bounds/?lang=ja#bratu-gn-lm-bounds-ja-measurements"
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
        "pointer": "/cases/90",
        "record_sha256": "5b1e8198e184041a6713f3cd7beefd9db44b8ee8c8e12a7ced44c3e3112ee736",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-inverse-optimization/#bratu-gn-lm-bounds",
      "ja": "/numerical-methods-atlas/ja/read/validation-inverse-optimization/#bratu-gn-lm-bounds"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Independent Thomas-based local references for Bratu inverse least squares\". A two-coefficient inverse problem uses 31 interior nodes and five observations of the one-dimensional zero-Dirichlet Bratu model. Reuse existing synthetic data; the physical box is a in[1,2.8],b in[-.5,.5]. Objective regularization gamma, LM damping mu and variable scaling are distinct. Use separate Thomas state/sensitivity evaluations and small local optimizer references. Some optimizer infrastructure is shared with a companion, so independence is not claimed at every layer. A common reference for unbounded GN/LM must be interior and unbounded-stationary. Bounded solutions, truth recovery and global minima are distinct; plotted a,b planes are coefficient space. Reference type: numerical-reference. Model identifier: bratu. Reference formula: F_h(u,a,b)=A_hu-(a+b(2x-1))\\odot e^u=0,\\quad \\mathcal L=\\tfrac12\\|Hu-d\\|_W^2+\\tfrac\\gamma2\\|\\theta-\\theta_0\\|^2,\\quad K=-HF_u^{-1}F_\\theta. Published parameters: {\"case_id\": \"bratu-gn-lm-bounds\", \"fixed_fits\": 17, \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"interior_nodes\": 31, \"observations\": 5, \"physical_box_lower\": [1, -0.5], \"physical_box_upper\": [2.8, 0.5], \"prior\": [2, 0], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case65\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"truth\": [2.2, 0.35]}.",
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
      "title": "Independent Thomas-based local references for Bratu inverse least squares",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-gn-lm-bounds"
    },
    "coverage": "Resource metadata for reference-solution bratu-gn-lm-bounds. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_bratu_gn_lm_bounds.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-bratu-gn-lm-bounds-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Independent Thomas-based local references for Bratu inverse least squares\". A two-coefficient inverse problem uses 31 interior nodes and five observations of the one-dimensional zero-Dirichlet Bratu model. Reuse existing synthetic data; the physical box is a in[1,2.8],b in[-.5,.5]. Objective regularization gamma, LM damping mu and variable scaling are distinct. Use separate Thomas state/sensitivity evaluations and small local optimizer references. Some optimizer infrastructure is shared with a companion, so independence is not claimed at every layer. A common reference for unbounded GN/LM must be interior and unbounded-stationary. Bounded solutions, truth recovery and global minima are distinct; plotted a,b planes are coefficient space. Reference type: numerical-reference. Model identifier: bratu. Reference formula: F_h(u,a,b)=A_hu-(a+b(2x-1))\\odot e^u=0,\\quad \\mathcal L=\\tfrac12\\|Hu-d\\|_W^2+\\tfrac\\gamma2\\|\\theta-\\theta_0\\|^2,\\quad K=-HF_u^{-1}F_\\theta. Published parameters: {\"case_id\": \"bratu-gn-lm-bounds\", \"fixed_fits\": 17, \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"interior_nodes\": 31, \"observations\": 5, \"physical_box_lower\": [1, -0.5], \"physical_box_upper\": [2.8, 0.5], \"prior\": [2, 0], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case65\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"truth\": [2.2, 0.35]}.",
        "keywords": [
          "reference-solution",
          "bratu-gn-lm-bounds",
          "Bratu逆最小二乗の独立Thomas局所参照",
          "Independent Thomas-based local references for Bratu inverse least squares",
          "nma-reference-solution-bratu-gn-lm-bounds"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Independent Thomas-based local references for Bratu inverse least squares",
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
  "id": "nma-reference-solution-bratu-gn-lm-bounds",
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
    "bratu-gn-lm-bounds",
    "Bratu逆最小二乗の独立Thomas局所参照",
    "Independent Thomas-based local references for Bratu inverse least squares",
    "nma-reference-solution-bratu-gn-lm-bounds"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Independent Thomas-based local references for Bratu inverse least squares",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-gn-lm-bounds",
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

# Independent Thomas-based local references for Bratu inverse least squares

NaN metadata entry for the reference solution "Independent Thomas-based local references for Bratu inverse least squares". A two-coefficient inverse problem uses 31 interior nodes and five observations of the one-dimensional zero-Dirichlet Bratu model. Reuse existing synthetic data; the physical box is a in[1,2.8],b in[-.5,.5]. Objective regularization gamma, LM damping mu and variable scaling are distinct. Use separate Thomas state/sensitivity evaluations and small local optimizer references. Some optimizer infrastructure is shared with a companion, so independence is not claimed at every layer. A common reference for unbounded GN/LM must be interior and unbounded-stationary. Bounded solutions, truth recovery and global minima are distinct; plotted a,b planes are coefficient space. Reference type: numerical-reference. Model identifier: bratu. Reference formula: F_h(u,a,b)=A_hu-(a+b(2x-1))\odot e^u=0,\quad \mathcal L=\tfrac12\|Hu-d\|_W^2+\tfrac\gamma2\|\theta-\theta_0\|^2,\quad K=-HF_u^{-1}F_\theta. Published parameters: {"case_id": "bratu-gn-lm-bounds", "fixed_fits": 17, "inputs_sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1", "interior_nodes": 31, "observations": 5, "physical_box_lower": [1, -0.5], "physical_box_upper": [2.8, 0.5], "prior": [2, 0], "public_inputs": {"edition": "2026-11-24", "json_pointer": "/case65", "member": "inputs.json", "registry_group": "inverse-optimization", "sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json"}, "truth": [2.2, 0.35]}.

## Identity and scope

- Card ID: nma-reference-solution-bratu-gn-lm-bounds
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/90
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Bratu逆最小二乗の独立Thomas局所参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
