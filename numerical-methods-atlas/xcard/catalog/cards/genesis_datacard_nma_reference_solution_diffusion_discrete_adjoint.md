---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Backward-Euler discrete modes and time-exact semidiscrete diffusion references\". Dimensionless x in [0,1] with zero Dirichlet data, kappa = .1, theta = .2 and T = .1. Use 7/15 interior nodes and 64/128/256 time steps. The objective has an h-weighted terminal error and specified quadratic penalties. Analytic references are scalar modal solutions and parameter derivatives of the same finite backward-Euler map. A separate time-exact semidiscrete exponential measures temporal error only and never substitutes continuum spatial eigenvalues. Checkpoint replay follows that same discrete reverse map; it is not CVODES or an optimal schedule. Qualification, primary execution and final packet evidence remain separate receipts. Reference type: analytic. Model identifier: heat. Reference formula: \\lambda_{\\ell,h}=4h^{-2}\\sin^2(\\ell\\pi h/2),\\quad a_{\\ell,k+1}=\\frac{a_{\\ell,k}+\\Delta t\\,\\theta\\beta_\\ell}{1+\\Delta t\\,\\kappa\\lambda_{\\ell,h}};\\quad a_{\\ell}^{\\rm sd}(T)=a_{\\ell,0}e^{-\\kappa\\lambda_{\\ell,h}T}+\\frac{\\theta\\beta_\\ell}{\\kappa\\lambda_{\\ell,h}}(1-e^{-\\kappa\\lambda_{\\ell,h}T}). Published parameters: {\"T\": 0.1, \"case_id\": \"diffusion-discrete-adjoint\", \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": [7, 15], \"kappa\": 0.1, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/diffusion-discrete-adjoint\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}, \"theta\": 0.2, \"time_steps\": [64, 128, 256]}."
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
    "legacy_id": "diffusion-discrete-adjoint",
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
      "en": "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
      "ja": "後退Euler離散モードと時間厳密半離散拡散の参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution diffusion-discrete-adjoint. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Dimensionless x in [0,1] with zero Dirichlet data, kappa = .1, theta = .2 and T = .1. Use 7/15 interior nodes and 64/128/256 time steps. The objective has an h-weighted terminal error and specified quadratic penalties.",
          "ja": "無次元x∈[0,1]、同次Dirichlet、κ=.1、θ=.2、T=.1。内点7/15、時間step64/128/256。目的関数はh重み付き終端誤差と指定二次正則化です。"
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
            "note": "The source owner records this selected reading: Skeleton forward/backward tolerance and solver setup; Nd checkpoint spacing/interpolation; selected sections only. Our fixed-step discrete transpose/replay is not CVODES interpolation-based ASA or an optimal schedule. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "official-documentation-selected-sections",
            "role": "selected-official-adjoint-context",
            "title": "SUNDIALS CVODES adjoint usage",
            "url": "https://sundials.readthedocs.io/en/latest/cvodes/Usage/ADJ.html"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Decimal.exp correctly rounded half-even and from_float exact binary-float conversion. This supports arithmetic choices, not an already qualified numerical oracle. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "review_level": "official-documentation-selected-API",
            "role": "selected-official-arithmetic-scope",
            "title": "Python3.12.16 decimal documentation",
            "url": "https://docs.python.org/3.12/library/decimal.html"
          }
        ],
        "components": [
          "state",
          "terminal field error",
          "discrete gradient",
          "checkpoint/replay work"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "\\lambda_{\\ell,h}=4h^{-2}\\sin^2(\\ell\\pi h/2),\\quad a_{\\ell,k+1}=\\frac{a_{\\ell,k}+\\Delta t\\,\\theta\\beta_\\ell}{1+\\Delta t\\,\\kappa\\lambda_{\\ell,h}};\\quad a_{\\ell}^{\\rm sd}(T)=a_{\\ell,0}e^{-\\kappa\\lambda_{\\ell,h}T}+\\frac{\\theta\\beta_\\ell}{\\kappa\\lambda_{\\ell,h}}(1-e^{-\\kappa\\lambda_{\\ell,h}T}).",
        "id": "diffusion-discrete-adjoint",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "heat",
        "parameters": {
          "T": 0.1,
          "case_id": "diffusion-discrete-adjoint",
          "inputs_sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7",
          "interior_nodes": [
            7,
            15
          ],
          "kappa": 0.1,
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/cases/diffusion-discrete-adjoint",
            "member": "inputs.json",
            "registry_group": "adjoint",
            "sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json"
          },
          "theta": 0.2,
          "time_steps": [
            64,
            128,
            256
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-adjoint/#diffusion-discrete-adjoint",
          "ja": "/numerical-methods-atlas/ja/read/validation-adjoint/#diffusion-discrete-adjoint"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "Analytic references are scalar modal solutions and parameter derivatives of the same finite backward-Euler map. A separate time-exact semidiscrete exponential measures temporal error only and never substitutes continuum spatial eigenvalues. Checkpoint replay follows that same discrete reverse map; it is not CVODES or an optimal schedule. Qualification, primary execution and final packet evidence remain separate receipts.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "Analytic references are scalar modal solutions and parameter derivatives of the same finite backward-Euler map. A separate time-exact semidiscrete exponential measures temporal error only and never substitutes continuum spatial eigenvalues. Checkpoint replay follows that same discrete reverse map; it is not CVODES or an optimal schedule. Qualification, primary execution and final packet evidence remain separate receipts.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/diffusion-discrete-adjoint/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/diffusion-discrete-adjoint/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=ja"
                },
                "id": "diffusion-discrete-adjoint",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "adjoint",
                  "backward-euler",
                  "thomas"
                ],
                "name": {
                  "en": "Discrete diffusion adjoint and checkpoint replay",
                  "ja": "時間離散拡散の随伴とcheckpoint"
                },
                "scope": {
                  "en": "Reverse the actual backward-Euler map and compare tangent derivatives, independent high-precision modes and block replay.",
                  "ja": "後退Eulerの離散写像を実際に逆伝播し、接線・独立高精度mode解・block replayと比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/diffusion-discrete-adjoint/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/diffusion-discrete-adjoint/?lang=ja"
            },
            "id": "diffusion-discrete-adjoint",
            "image": {
              "caption": {
                "en": "Discrete diffusion adjoint and checkpoint replay. Preview from actual saved numerical data for a one-dimensional problem.",
                "ja": "時間離散拡散の随伴とcheckpoint。実際の保存数値データの縮小図で、1次元問題です。"
              },
              "height": 645,
              "sha256": "509aa302e0f76569e3c506a680afd381593edc73f6cef82e07a829c467d2fc23",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint-preview.png",
              "width": 1030
            },
            "name": {
              "en": "Discrete diffusion adjoint and checkpoint replay",
              "ja": "時間離散拡散の随伴とcheckpoint"
            },
            "note": {
              "en": "Fixed-step discrete adjoints, not CVODES or an optimal checkpoint schedule. The40n limit counts unique evolving state/adjoint/RHS/solve-scratch elements. Static factors/model arrays are separately listed and included in total bytes. Validation/NPZ assembly follows the ownership windows; this is not RSS.",
              "ja": "固定stepの離散随伴でありCVODESや最適checkpoint法ではありません。40nは状態・随伴・RHS/solve scratchの一意な所有要素数です。静的因子・model配列は別表示し総所有byteへ含めます。検証/NPZ組立は測定後で、RSSではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://sundials.readthedocs.io/en/latest/cvodes/Usage/ADJ.html",
          "https://docs.python.org/3.12/library/decimal.html"
        ],
        "title": {
          "en": "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
          "ja": "後退Euler離散モードと時間厳密半離散拡散の参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=en#diffusion-discrete-adjoint-en-measurements",
          "ja": "/numerical-methods-atlas/validation/diffusion-discrete-adjoint/?lang=ja#diffusion-discrete-adjoint-ja-measurements"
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
        "pointer": "/cases/87",
        "record_sha256": "2452fffa80e8e75ca18359723f6040829396b63e07bd95e4dde23bf5f719bf98",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-adjoint/#diffusion-discrete-adjoint",
      "ja": "/numerical-methods-atlas/ja/read/validation-adjoint/#diffusion-discrete-adjoint"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Backward-Euler discrete modes and time-exact semidiscrete diffusion references\". Dimensionless x in [0,1] with zero Dirichlet data, kappa = .1, theta = .2 and T = .1. Use 7/15 interior nodes and 64/128/256 time steps. The objective has an h-weighted terminal error and specified quadratic penalties. Analytic references are scalar modal solutions and parameter derivatives of the same finite backward-Euler map. A separate time-exact semidiscrete exponential measures temporal error only and never substitutes continuum spatial eigenvalues. Checkpoint replay follows that same discrete reverse map; it is not CVODES or an optimal schedule. Qualification, primary execution and final packet evidence remain separate receipts. Reference type: analytic. Model identifier: heat. Reference formula: \\lambda_{\\ell,h}=4h^{-2}\\sin^2(\\ell\\pi h/2),\\quad a_{\\ell,k+1}=\\frac{a_{\\ell,k}+\\Delta t\\,\\theta\\beta_\\ell}{1+\\Delta t\\,\\kappa\\lambda_{\\ell,h}};\\quad a_{\\ell}^{\\rm sd}(T)=a_{\\ell,0}e^{-\\kappa\\lambda_{\\ell,h}T}+\\frac{\\theta\\beta_\\ell}{\\kappa\\lambda_{\\ell,h}}(1-e^{-\\kappa\\lambda_{\\ell,h}T}). Published parameters: {\"T\": 0.1, \"case_id\": \"diffusion-discrete-adjoint\", \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": [7, 15], \"kappa\": 0.1, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/diffusion-discrete-adjoint\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}, \"theta\": 0.2, \"time_steps\": [64, 128, 256]}.",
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
      "title": "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-diffusion-discrete-adjoint"
    },
    "coverage": "Resource metadata for reference-solution diffusion-discrete-adjoint. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_diffusion_discrete_adjoint.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-diffusion-discrete-adjoint-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Backward-Euler discrete modes and time-exact semidiscrete diffusion references\". Dimensionless x in [0,1] with zero Dirichlet data, kappa = .1, theta = .2 and T = .1. Use 7/15 interior nodes and 64/128/256 time steps. The objective has an h-weighted terminal error and specified quadratic penalties. Analytic references are scalar modal solutions and parameter derivatives of the same finite backward-Euler map. A separate time-exact semidiscrete exponential measures temporal error only and never substitutes continuum spatial eigenvalues. Checkpoint replay follows that same discrete reverse map; it is not CVODES or an optimal schedule. Qualification, primary execution and final packet evidence remain separate receipts. Reference type: analytic. Model identifier: heat. Reference formula: \\lambda_{\\ell,h}=4h^{-2}\\sin^2(\\ell\\pi h/2),\\quad a_{\\ell,k+1}=\\frac{a_{\\ell,k}+\\Delta t\\,\\theta\\beta_\\ell}{1+\\Delta t\\,\\kappa\\lambda_{\\ell,h}};\\quad a_{\\ell}^{\\rm sd}(T)=a_{\\ell,0}e^{-\\kappa\\lambda_{\\ell,h}T}+\\frac{\\theta\\beta_\\ell}{\\kappa\\lambda_{\\ell,h}}(1-e^{-\\kappa\\lambda_{\\ell,h}T}). Published parameters: {\"T\": 0.1, \"case_id\": \"diffusion-discrete-adjoint\", \"inputs_sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"interior_nodes\": [7, 15], \"kappa\": 0.1, \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/cases/diffusion-discrete-adjoint\", \"member\": \"inputs.json\", \"registry_group\": \"adjoint\", \"sha256\": \"d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json\"}, \"theta\": 0.2, \"time_steps\": [64, 128, 256]}.",
        "keywords": [
          "reference-solution",
          "diffusion-discrete-adjoint",
          "後退Euler離散モードと時間厳密半離散拡散の参照",
          "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
          "nma-reference-solution-diffusion-discrete-adjoint"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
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
  "id": "nma-reference-solution-diffusion-discrete-adjoint",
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
    "diffusion-discrete-adjoint",
    "後退Euler離散モードと時間厳密半離散拡散の参照",
    "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
    "nma-reference-solution-diffusion-discrete-adjoint"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Backward-Euler discrete modes and time-exact semidiscrete diffusion references",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-diffusion-discrete-adjoint",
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

# Backward-Euler discrete modes and time-exact semidiscrete diffusion references

NaN metadata entry for the reference solution "Backward-Euler discrete modes and time-exact semidiscrete diffusion references". Dimensionless x in [0,1] with zero Dirichlet data, kappa = .1, theta = .2 and T = .1. Use 7/15 interior nodes and 64/128/256 time steps. The objective has an h-weighted terminal error and specified quadratic penalties. Analytic references are scalar modal solutions and parameter derivatives of the same finite backward-Euler map. A separate time-exact semidiscrete exponential measures temporal error only and never substitutes continuum spatial eigenvalues. Checkpoint replay follows that same discrete reverse map; it is not CVODES or an optimal schedule. Qualification, primary execution and final packet evidence remain separate receipts. Reference type: analytic. Model identifier: heat. Reference formula: \lambda_{\ell,h}=4h^{-2}\sin^2(\ell\pi h/2),\quad a_{\ell,k+1}=\frac{a_{\ell,k}+\Delta t\,\theta\beta_\ell}{1+\Delta t\,\kappa\lambda_{\ell,h}};\quad a_{\ell}^{\rm sd}(T)=a_{\ell,0}e^{-\kappa\lambda_{\ell,h}T}+\frac{\theta\beta_\ell}{\kappa\lambda_{\ell,h}}(1-e^{-\kappa\lambda_{\ell,h}T}). Published parameters: {"T": 0.1, "case_id": "diffusion-discrete-adjoint", "inputs_sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7", "interior_nodes": [7, 15], "kappa": 0.1, "public_inputs": {"edition": "2026-11-24", "json_pointer": "/cases/diffusion-discrete-adjoint", "member": "inputs.json", "registry_group": "adjoint", "sha256": "d50b4ccd1559cae3830dd6496bfe5fade4f3587b5c5782bcc0003615c35045f7", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/adjoint/inputs.json"}, "theta": 0.2, "time_steps": [64, 128, 256]}.

## Identity and scope

- Card ID: nma-reference-solution-diffusion-discrete-adjoint
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/87
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

後退Euler離散モードと時間厳密半離散拡散の参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
