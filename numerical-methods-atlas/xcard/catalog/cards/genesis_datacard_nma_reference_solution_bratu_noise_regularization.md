---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Bratu references for finite gamma paths and local linear noise propagation\". Use 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Reuse existing 31/1023-grid observations. The noise standard deviations sigma are 1e-4 and 1e-3; two seeds provide independent base noises, while scaled/grid-context variants are paired. Gamma has five fixed values. Independent small 2-by-2 linear-estimator formulas check fixed-gamma noise propagation and bias in a local Gauss–Newton linear model; nonlinear fits have separate Thomas/KKT audits. Evaluation at a selected gamma is not selection-conditional covariance, covariance including nonlinear residual Hessians, a posterior or a coverage guarantee. Selection requires all five fits qualified, never a successful subset. Ellipses are diagnostics in coefficient space. Reference type: numerical-reference. Model identifier: bratu. Reference formula: G=K^TWK+\\gamma I,\\quad C_\\gamma=G^{-1}K^TW\\Sigma WKG^{-T},\\quad b_\\gamma=-\\gamma G^{-1}(\\theta_*-\\theta_0). Published parameters: {\"base_seeds\": [67001, 67002], \"case_id\": \"bratu-noise-regularization\", \"fixed_fits\": 42, \"gamma_values\": [0, 1e-05, 0.0001, 0.001, 0.01], \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"interior_nodes\": 31, \"observations\": 5, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case67\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"sigmas\": [0.0001, 0.001]}."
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
    "legacy_id": "bratu-noise-regularization",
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
      "en": "Bratu references for finite gamma paths and local linear noise propagation",
      "ja": "有限γ経路と局所線形雑音伝播のBratu参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution bratu-noise-regularization. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Reuse existing 31/1023-grid observations. The noise standard deviations sigma are 1e-4 and 1e-3; two seeds provide independent base noises, while scaled/grid-context variants are paired. Gamma has five fixed values.",
          "ja": "31内点、5観測、W=I/5、Σ=σ²I。既存の31/1023格子観測を再利用します。雑音の標準偏差σは1e-4と1e-3で、独立な基底雑音は2 seedです。尺度・格子文脈をまたぐ比較は同じ雑音ベクトルを共有します。γは固定5点です。"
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
            "note": "The source owner records this selected reading: Official author manual: selected text around Section 2.5 and Section 2.9; physical pages 20 and 37 (printed 18 and 35) rendered locally and visually inspected. L-curve residual/solution norm tradeoff and discrepancy equation (2.61) were read. Four-point chord curvature here is a finite-list diagnostic, not the manual spline/corner algorithm, a theorem of optimal regularization or coverage. Original software (1994) and later article (2007) are separate bibliographic works and were not read.",
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "selected-official-manual-finite-list-context",
            "title": "Regularization Tools, Version 4.1 for Matlab 7.3",
            "url": "https://www2.compute.dtu.dk/~pcha/Regutools/RTv4manual.pdf",
            "version": "4.1",
            "year": 2008,
            "year_role": "manual version date"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: sigma/absolute_sigma and covariance interpretation sections. The penalized sandwich covariance in this study is derived independently; it is not presented as curve_fit output. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "selected-official-local-covariance-limitations",
            "title": "SciPy 1.14.1 curve_fit documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.curve_fit.html",
            "version": "1.14.1"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Parameters, bounds, callable Jacobian, method-specific ftol/xtol/gtol and x_scale, max_nfev, returned status and Notes on LM and TRF. LM does not handle bounds and requires at least as many residual rows as variables; TRF supports bounds. MINPACK/STIR original papers were not read in this preparation. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "selected-primary-scope-recorded-by-source-owner",
            "role": "selected-official-software-scope",
            "title": "SciPy 1.14.1 least_squares documentation",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.least_squares.html",
            "version": "1.14.1"
          }
        ],
        "components": [
          "inferred coefficients",
          "residual/penalty path",
          "selected gamma status",
          "fixed-gamma plug-in covariance"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "G=K^TWK+\\gamma I,\\quad C_\\gamma=G^{-1}K^TW\\Sigma WKG^{-T},\\quad b_\\gamma=-\\gamma G^{-1}(\\theta_*-\\theta_0).",
        "id": "bratu-noise-regularization",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "bratu",
        "parameters": {
          "base_seeds": [
            67001,
            67002
          ],
          "case_id": "bratu-noise-regularization",
          "fixed_fits": 42,
          "gamma_values": [
            0,
            1e-05,
            0.0001,
            0.001,
            0.01
          ],
          "inputs_sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1",
          "interior_nodes": 31,
          "observations": 5,
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/case67",
            "member": "inputs.json",
            "registry_group": "inverse-optimization",
            "sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json"
          },
          "sigmas": [
            0.0001,
            0.001
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-inverse-optimization/#bratu-noise-regularization",
          "ja": "/numerical-methods-atlas/ja/read/validation-inverse-optimization/#bratu-noise-regularization"
        },
        "reference_scope": "Independent small 2-by-2 linear-estimator formulas check fixed-gamma noise propagation and bias in a local Gauss–Newton linear model; nonlinear fits have separate Thomas/KKT audits. Evaluation at a selected gamma is not selection-conditional covariance, covariance including nonlinear residual Hessians, a posterior or a coverage guarantee. Selection requires all five fits qualified, never a successful subset. Ellipses are diagnostics in coefficient space.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-noise-regularization/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-noise-regularization/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=ja"
                },
                "id": "bratu-noise-regularization",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "optimization"
                ],
                "name": {
                  "en": "Noise, model discrepancy and finite gamma paths",
                  "ja": "雑音・モデル差と有限γ経路の正則化"
                },
                "scope": {
                  "en": "Two independent noise vectors are reused across scales and data contexts. Forty-two fixed fits separate finite-list gamma selection from fixed-gamma local covariance.",
                  "ja": "2独立ノイズベクトルを尺度・データ文脈で共有し、42固定fitから有限γ選択と固定γの局所共分散を分けます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-noise-regularization/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu-noise-regularization/?lang=ja"
            },
            "id": "bratu-noise-regularization",
            "image": {
              "caption": {
                "en": "Saved two-parameter estimates and fixed-gamma local one-standard-deviation ellipses. These are neither selection-conditional intervals nor confidence regions with coverage established by this small ensemble.",
                "ja": "保存した2変数推定値と固定γの局所1標準偏差楕円。楕円は選択事象で条件づけた区間でも、少数反復で保証した信頼領域でもありません。"
              },
              "height": 736,
              "sha256": "b43caf14cf8ba49af80aecad69e5f7394dcb5f6a2afc3c01f4320b29f194ff0a",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization-preview.png",
              "width": 960
            },
            "name": {
              "en": "Noise, model discrepancy and finite gamma paths",
              "ja": "雑音・モデル差と有限γ経路の正則化"
            },
            "note": {
              "en": "Ellipses are plug-in noise propagation for a local Gauss–Newton linear model with the selected gamma treated as fixed. They omit nonlinear residual Hessians and selection randomness and are not selection-conditional covariance, a posterior or a coverage guarantee. Continuous gamma paths and real data remain unverified.",
              "ja": "楕円は選択γを固定した局所Gauss–Newton線形モデルのplug-inです。非線形残差の二階微分、γ選択のランダム性、選択事象で条件づけた共分散、事後分布、被覆率を扱いません。全γ連続経路・実測データも未検証。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www2.compute.dtu.dk/~pcha/Regutools/RTv4manual.pdf",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.curve_fit.html",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.optimize.least_squares.html"
        ],
        "title": {
          "en": "Bratu references for finite gamma paths and local linear noise propagation",
          "ja": "有限γ経路と局所線形雑音伝播のBratu参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=en#bratu-noise-regularization-en-measurements",
          "ja": "/numerical-methods-atlas/validation/bratu-noise-regularization/?lang=ja#bratu-noise-regularization-ja-measurements"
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
        "pointer": "/cases/92",
        "record_sha256": "e67d5bffe8bbe723f6464483a095cedcace20a8cc0958cc45274e6318aa5c812",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-inverse-optimization/#bratu-noise-regularization",
      "ja": "/numerical-methods-atlas/ja/read/validation-inverse-optimization/#bratu-noise-regularization"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Bratu references for finite gamma paths and local linear noise propagation\". Use 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Reuse existing 31/1023-grid observations. The noise standard deviations sigma are 1e-4 and 1e-3; two seeds provide independent base noises, while scaled/grid-context variants are paired. Gamma has five fixed values. Independent small 2-by-2 linear-estimator formulas check fixed-gamma noise propagation and bias in a local Gauss–Newton linear model; nonlinear fits have separate Thomas/KKT audits. Evaluation at a selected gamma is not selection-conditional covariance, covariance including nonlinear residual Hessians, a posterior or a coverage guarantee. Selection requires all five fits qualified, never a successful subset. Ellipses are diagnostics in coefficient space. Reference type: numerical-reference. Model identifier: bratu. Reference formula: G=K^TWK+\\gamma I,\\quad C_\\gamma=G^{-1}K^TW\\Sigma WKG^{-T},\\quad b_\\gamma=-\\gamma G^{-1}(\\theta_*-\\theta_0). Published parameters: {\"base_seeds\": [67001, 67002], \"case_id\": \"bratu-noise-regularization\", \"fixed_fits\": 42, \"gamma_values\": [0, 1e-05, 0.0001, 0.001, 0.01], \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"interior_nodes\": 31, \"observations\": 5, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case67\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"sigmas\": [0.0001, 0.001]}.",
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
      "title": "Bratu references for finite gamma paths and local linear noise propagation",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-noise-regularization"
    },
    "coverage": "Resource metadata for reference-solution bratu-noise-regularization. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_bratu_noise_regularization.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-bratu-noise-regularization-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Bratu references for finite gamma paths and local linear noise propagation\". Use 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Reuse existing 31/1023-grid observations. The noise standard deviations sigma are 1e-4 and 1e-3; two seeds provide independent base noises, while scaled/grid-context variants are paired. Gamma has five fixed values. Independent small 2-by-2 linear-estimator formulas check fixed-gamma noise propagation and bias in a local Gauss–Newton linear model; nonlinear fits have separate Thomas/KKT audits. Evaluation at a selected gamma is not selection-conditional covariance, covariance including nonlinear residual Hessians, a posterior or a coverage guarantee. Selection requires all five fits qualified, never a successful subset. Ellipses are diagnostics in coefficient space. Reference type: numerical-reference. Model identifier: bratu. Reference formula: G=K^TWK+\\gamma I,\\quad C_\\gamma=G^{-1}K^TW\\Sigma WKG^{-T},\\quad b_\\gamma=-\\gamma G^{-1}(\\theta_*-\\theta_0). Published parameters: {\"base_seeds\": [67001, 67002], \"case_id\": \"bratu-noise-regularization\", \"fixed_fits\": 42, \"gamma_values\": [0, 1e-05, 0.0001, 0.001, 0.01], \"inputs_sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"interior_nodes\": 31, \"observations\": 5, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/case67\", \"member\": \"inputs.json\", \"registry_group\": \"inverse-optimization\", \"sha256\": \"dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json\"}, \"sigmas\": [0.0001, 0.001]}.",
        "keywords": [
          "reference-solution",
          "bratu-noise-regularization",
          "有限γ経路と局所線形雑音伝播のBratu参照",
          "Bratu references for finite gamma paths and local linear noise propagation",
          "nma-reference-solution-bratu-noise-regularization"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Bratu references for finite gamma paths and local linear noise propagation",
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
  "id": "nma-reference-solution-bratu-noise-regularization",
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
    "bratu-noise-regularization",
    "有限γ経路と局所線形雑音伝播のBratu参照",
    "Bratu references for finite gamma paths and local linear noise propagation",
    "nma-reference-solution-bratu-noise-regularization"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Bratu references for finite gamma paths and local linear noise propagation",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-noise-regularization",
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

# Bratu references for finite gamma paths and local linear noise propagation

NaN metadata entry for the reference solution "Bratu references for finite gamma paths and local linear noise propagation". Use 31 interior nodes, five observations, W=I/5 and Sigma=sigma² I. Reuse existing 31/1023-grid observations. The noise standard deviations sigma are 1e-4 and 1e-3; two seeds provide independent base noises, while scaled/grid-context variants are paired. Gamma has five fixed values. Independent small 2-by-2 linear-estimator formulas check fixed-gamma noise propagation and bias in a local Gauss–Newton linear model; nonlinear fits have separate Thomas/KKT audits. Evaluation at a selected gamma is not selection-conditional covariance, covariance including nonlinear residual Hessians, a posterior or a coverage guarantee. Selection requires all five fits qualified, never a successful subset. Ellipses are diagnostics in coefficient space. Reference type: numerical-reference. Model identifier: bratu. Reference formula: G=K^TWK+\gamma I,\quad C_\gamma=G^{-1}K^TW\Sigma WKG^{-T},\quad b_\gamma=-\gamma G^{-1}(\theta_*-\theta_0). Published parameters: {"base_seeds": [67001, 67002], "case_id": "bratu-noise-regularization", "fixed_fits": 42, "gamma_values": [0, 1e-05, 0.0001, 0.001, 0.01], "inputs_sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1", "interior_nodes": 31, "observations": 5, "public_inputs": {"edition": "2026-11-24", "json_pointer": "/case67", "member": "inputs.json", "registry_group": "inverse-optimization", "sha256": "dca8cf2a84355ebbb881bc17232923c5fa0ee16f34c7d2a8a8c58da702e9b3b1", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/inverse-optimization/inputs.json"}, "sigmas": [0.0001, 0.001]}.

## Identity and scope

- Card ID: nma-reference-solution-bratu-noise-regularization
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/92
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

有限γ経路と局所線形雑音伝播のBratu参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
