---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Poisson PINN: independent grid error\". Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points. Independently qualify all 49 residual-Jacobian columns, loss-gradient coordinates and spatial derivatives. Save off-training solution error against sin(πx), PDE residual, boundary error and finite-difference error separately. Preserve actual convergence and accuracy decisions; a normal budget return is not convergence. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. Reference type: manufactured. Model identifier: poisson-laplace. Reference formula: u_{\\rm exact}(x)=\\sin(\\pi x);\\quad -u_{xx}=\\pi^2\\sin(\\pi x),\\quad 0<x<1,\\quad u(0)=u(1)=0;\\quad u_\\theta(x)=x(1-x)\\left[b_0+\\sum_{j=1}^{16}a_j\\tanh(w_jx+b_j)\\right];\\quad r_i=\\frac{-u_{\\theta,xx}(x_i)-\\pi^2\\sin(\\pi x_i)}{\\pi^2},\\quad L=\\frac1{64}\\sum_{i=1}^{64}r_i^2. Published parameters: {\"case_id\": \"pinn-poisson\", \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/pinn\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}."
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
    "legacy_id": "pinn-poisson",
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
      "en": "Poisson PINN: independent grid error",
      "ja": "1D Poisson PINNと独立格子誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution pinn-poisson. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points.",
          "ja": "無次元区間[0,1]で −uₓₓ=π²sin(πx)、u(0)=u(1)=0。中間層16素子・49実パラメータ、固定seed 8401–8403、学習64点と独立評価257点を用います。"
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
            "note": "Extracted PDF text selected pp.4–6, §2 continuous-time residual, Eq(2)–(4), Burgers setup and loss/optimizer discussion; not all 22 pages and not visual PDF audit.",
            "publication_year": null,
            "publication_year_display": "2017 preprint",
            "read_scope": "Extracted PDF text selected pp.4–6, §2 continuous-time residual, Eq(2)–(4), Burgers setup and loss/optimizer discussion; not all 22 pages and not visual PDF audit.",
            "review_level": "selected-primary-body",
            "role": "selected-primary-documentation-or-authored-identity",
            "source_year": 2017,
            "title": "Physics Informed Deep Learning (Part I): Data-driven Solutions of Nonlinear Partial Differential Equations",
            "url": "https://arxiv.org/pdf/1711.10561",
            "version": "arXiv:1711.10561, 2017 preprint; not the 2019 JCP article",
            "year_role": "preprint-version"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "u_{\\rm exact}(x)=\\sin(\\pi x);\\quad -u_{xx}=\\pi^2\\sin(\\pi x),\\quad 0<x<1,\\quad u(0)=u(1)=0;\\quad u_\\theta(x)=x(1-x)\\left[b_0+\\sum_{j=1}^{16}a_j\\tanh(w_jx+b_j)\\right];\\quad r_i=\\frac{-u_{\\theta,xx}(x_i)-\\pi^2\\sin(\\pi x_i)}{\\pi^2},\\quad L=\\frac1{64}\\sum_{i=1}^{64}r_i^2",
        "id": "pinn-poisson",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "poisson-laplace",
        "parameters": {
          "case_id": "pinn-poisson",
          "inputs_sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/pinn",
            "member": "inputs.json",
            "registry_group": "small-models",
            "sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-small-models/#pinn-poisson",
          "ja": "/numerical-methods-atlas/ja/read/validation-small-models/#pinn-poisson"
        },
        "reference_scope": "Independently qualify all 49 residual-Jacobian columns, loss-gradient coordinates and spatial derivatives. Save off-training solution error against sin(πx), PDE residual, boundary error and finite-difference error separately. Preserve actual convergence and accuracy decisions; a normal budget return is not convergence. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/poisson-1d-dirichlet/?lang=ja"
                },
                "id": "poisson-1d-dirichlet",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/poisson-1d-dirichlet.json",
                "kind": "common",
                "method_ids": [
                  "thomas"
                ],
                "name": {
                  "en": "1D Poisson: Dirichlet sine solution and second-order refinement",
                  "ja": "1次元Poisson：Dirichlet正弦解と2次収束"
                },
                "scope": {
                  "en": "Use the existing Thomas kernel for −u''=π²sin(πx) with 15/31/63 interior nodes; separately check analytic sin(πx), a recomputed discrete residual and halving-grid refinement.",
                  "ja": "既存Thomas解法で −u''=π²sin(πx) を15/31/63内部点で解き、解析解sin(πx)、独立な差分残差、格子幅半減の次数を別々に確認する。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pinn-poisson/?lang=ja"
                },
                "id": "pinn-poisson",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "pinn-operators",
                  "thomas"
                ],
                "name": {
                  "en": "Poisson PINN: independent grid error",
                  "ja": "1D Poisson PINNと独立格子誤差"
                },
                "scope": {
                  "en": "Compare a 49-parameter PINN for three fixed seeds with analytic and finite-difference solutions.",
                  "ja": "3固定seedの49パラメータPINNを解析解・FDと比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/poisson-1d-dirichlet/?lang=ja"
            },
            "id": "poisson-1d-dirichlet",
            "image": {
              "caption": {
                "en": "Stored error versus resolution for the 1D Dirichlet manufactured solution.",
                "ja": "保存済み1次元Dirichlet製造解の誤差と格子数。"
              },
              "height": 494,
              "sha256": "981d432e8b2d984d5716570f9ecb747e06d92e9a1d2e68577e3f051846930d89",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/poisson-1d-dirichlet.png",
              "width": 832
            },
            "name": {
              "en": "1D Poisson / smooth Dirichlet manufactured solutions",
              "ja": "1次元Poisson・Dirichlet製造解"
            },
            "note": {
              "en": "This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible.",
              "ja": "1つの滑らかなPoisson問題と3seedの固定予算実験です。小さい学習損失だけで独立点精度の達成や一般的なPINN学習成功を保証しません。未達目標も表示します。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://arxiv.org/pdf/1711.10561"
        ],
        "title": {
          "en": "Poisson PINN: independent grid error",
          "ja": "1D Poisson PINNと独立格子誤差"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/pinn-poisson/?lang=en#pinn-poisson-en-measurements",
          "ja": "/numerical-methods-atlas/validation/pinn-poisson/?lang=ja#pinn-poisson-ja-measurements"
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
        "pointer": "/cases/110",
        "record_sha256": "b23371b70389c7fc08f2cfb20ee866e31be2d80a84a7e07e1c4eb95958cd2a2a",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-small-models/#pinn-poisson",
      "ja": "/numerical-methods-atlas/ja/read/validation-small-models/#pinn-poisson"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Poisson PINN: independent grid error\". Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points. Independently qualify all 49 residual-Jacobian columns, loss-gradient coordinates and spatial derivatives. Save off-training solution error against sin(πx), PDE residual, boundary error and finite-difference error separately. Preserve actual convergence and accuracy decisions; a normal budget return is not convergence. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. Reference type: manufactured. Model identifier: poisson-laplace. Reference formula: u_{\\rm exact}(x)=\\sin(\\pi x);\\quad -u_{xx}=\\pi^2\\sin(\\pi x),\\quad 0<x<1,\\quad u(0)=u(1)=0;\\quad u_\\theta(x)=x(1-x)\\left[b_0+\\sum_{j=1}^{16}a_j\\tanh(w_jx+b_j)\\right];\\quad r_i=\\frac{-u_{\\theta,xx}(x_i)-\\pi^2\\sin(\\pi x_i)}{\\pi^2},\\quad L=\\frac1{64}\\sum_{i=1}^{64}r_i^2. Published parameters: {\"case_id\": \"pinn-poisson\", \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/pinn\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}.",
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
      "title": "Poisson PINN: independent grid error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-pinn-poisson"
    },
    "coverage": "Resource metadata for reference-solution pinn-poisson. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_pinn_poisson.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-pinn-poisson-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Poisson PINN: independent grid error\". Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points. Independently qualify all 49 residual-Jacobian columns, loss-gradient coordinates and spatial derivatives. Save off-training solution error against sin(πx), PDE residual, boundary error and finite-difference error separately. Preserve actual convergence and accuracy decisions; a normal budget return is not convergence. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. Reference type: manufactured. Model identifier: poisson-laplace. Reference formula: u_{\\rm exact}(x)=\\sin(\\pi x);\\quad -u_{xx}=\\pi^2\\sin(\\pi x),\\quad 0<x<1,\\quad u(0)=u(1)=0;\\quad u_\\theta(x)=x(1-x)\\left[b_0+\\sum_{j=1}^{16}a_j\\tanh(w_jx+b_j)\\right];\\quad r_i=\\frac{-u_{\\theta,xx}(x_i)-\\pi^2\\sin(\\pi x_i)}{\\pi^2},\\quad L=\\frac1{64}\\sum_{i=1}^{64}r_i^2. Published parameters: {\"case_id\": \"pinn-poisson\", \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/pinn\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "pinn-poisson",
          "1D Poisson PINNと独立格子誤差",
          "Poisson PINN: independent grid error",
          "nma-reference-solution-pinn-poisson"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Poisson PINN: independent grid error",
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
  "id": "nma-reference-solution-pinn-poisson",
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
    "pinn-poisson",
    "1D Poisson PINNと独立格子誤差",
    "Poisson PINN: independent grid error",
    "nma-reference-solution-pinn-poisson"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Poisson PINN: independent grid error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-pinn-poisson",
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

# Poisson PINN: independent grid error

NaN metadata entry for the reference solution "Poisson PINN: independent grid error". Solve dimensionless −uₓₓ=π² sin(πx) on [0,1] with zero Dirichlet data. Use sixteen hidden units, 49 real parameters, seeds 8401–8403, 64 training points and 257 separate evaluation points. Independently qualify all 49 residual-Jacobian columns, loss-gradient coordinates and spatial derivatives. Save off-training solution error against sin(πx), PDE residual, boundary error and finite-difference error separately. Preserve actual convergence and accuracy decisions; a normal budget return is not convergence. This fixed-budget study covers one smooth Poisson problem and three seeds. A small training loss does not establish independent-point accuracy or general PINN training success. Unmet goals remain visible. Reference type: manufactured. Model identifier: poisson-laplace. Reference formula: u_{\rm exact}(x)=\sin(\pi x);\quad -u_{xx}=\pi^2\sin(\pi x),\quad 0<x<1,\quad u(0)=u(1)=0;\quad u_\theta(x)=x(1-x)\left[b_0+\sum_{j=1}^{16}a_j\tanh(w_jx+b_j)\right];\quad r_i=\frac{-u_{\theta,xx}(x_i)-\pi^2\sin(\pi x_i)}{\pi^2},\quad L=\frac1{64}\sum_{i=1}^{64}r_i^2. Published parameters: {"case_id": "pinn-poisson", "inputs_sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/pinn", "member": "inputs.json", "registry_group": "small-models", "sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-pinn-poisson
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/110
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

1D Poisson PINNと独立格子誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
