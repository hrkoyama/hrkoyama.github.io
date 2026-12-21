---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Strang splitting: Dirichlet boundary order reduction and correction\". Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs. First qualify an independent sparse affine exponential action against separately written sine sums. Then separate temporal error against the same finite-difference system, spatial error against the analytic continuum field, and observed order in the fixed regime. This is an authored linear specialization, not a reproduction of the original nonlinear tables. It makes no general claim for nonautonomous boundaries or universal order loss. The final reaction-trace mismatch of Lie splitting is disclosed separately. Reference type: semi-analytic. Model identifier: inhomogeneous-reaction-diffusion. Reference formula: u_t=u_{xx}+u,\\quad u(0,t)=u(1,t)=1,\\quad w=u-1;\\quad A_{\\rm raw}(w)=L_hw,\\ B_{\\rm raw}(w)=w+1;\\quad A_{\\rm corr}(w)=L_hw+1,\\ B_{\\rm corr}(w)=w. Published parameters: {\"case_id\": \"strang-boundary-order-reduction\", \"inputs_sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"public_inputs\": {\"edition\": \"2026-11-24-r2\", \"json_pointer\": \"/cases/strang-boundary-order-reduction\", \"member\": \"inputs.json\", \"registry_group\": \"ode-adaptivity\", \"sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json\"}}."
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
    "legacy_id": "strang-boundary-order-reduction",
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
      "en": "Strang splitting: Dirichlet boundary order reduction and correction",
      "ja": "Dirichlet境界でのStrang次数低下と補正"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution strang-boundary-order-reduction. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs.",
          "ja": "u_t=u_xx+u、[0,1]、両端u=1、解析定常解+.1正弦摂動、T=.1。内部31/63/127点・8/16/32/64刻みとLie対照4run、計28run。"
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
            "note": "Read selected extracted text from the 2014 v1 preprint: section 2, Algorithm 2, the constant-boundary example, section 3.2 assumptions and result, and the one-dimensional example. This was not a full-proof or whole-PDF visual audit; the present linear specialization does not reproduce the nonlinear tables.",
            "publication_year": 2014,
            "publication_year_display": "2014",
            "review_level": "primary-preprint-selected-sections",
            "role": "selected-source-formulation",
            "title": "Overcoming order reduction in diffusion-reaction splitting. Part1: Dirichlet boundary conditions",
            "url": "https://arxiv.org/abs/1411.0465"
          }
        ],
        "components": [
          "state",
          "error",
          "invariants or residuals"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "u_t=u_{xx}+u,\\quad u(0,t)=u(1,t)=1,\\quad w=u-1;\\quad A_{\\rm raw}(w)=L_hw,\\ B_{\\rm raw}(w)=w+1;\\quad A_{\\rm corr}(w)=L_hw+1,\\ B_{\\rm corr}(w)=w",
        "id": "strang-boundary-order-reduction",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "inhomogeneous-reaction-diffusion",
        "parameters": {
          "case_id": "strang-boundary-order-reduction",
          "inputs_sha256": "08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3",
          "public_inputs": {
            "edition": "2026-11-24-r2",
            "json_pointer": "/cases/strang-boundary-order-reduction",
            "member": "inputs.json",
            "registry_group": "ode-adaptivity",
            "sha256": "08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-ode-adaptivity/#strang-boundary-order-reduction",
          "ja": "/numerical-methods-atlas/ja/read/validation-ode-adaptivity/#strang-boundary-order-reduction"
        },
        "reference_scope": "First qualify an independent sparse affine exponential action against separately written sine sums. Then separate temporal error against the same finite-difference system, spatial error against the analytic continuum field, and observed order in the fixed regime. This is an authored linear specialization, not a reproduction of the original nonlinear tables. It makes no general claim for nonautonomous boundaries or universal order loss. The final reaction-trace mismatch of Lie splitting is disclosed separately.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strang-boundary-order-reduction/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strang-boundary-order-reduction/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=ja"
                },
                "id": "strang-boundary-order-reduction",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "strang-splitting",
                  "lie-trotter",
                  "centered-difference"
                ],
                "name": {
                  "en": "Strang splitting: Dirichlet boundary order reduction and correction",
                  "ja": "Dirichlet境界でのStrang次数低下と補正"
                },
                "scope": {
                  "en": "Evolve actual one-dimensional nonperiodic fields and compare unmodified and boundary-corrected Strang splitting against the same spatial discretization.",
                  "ja": "実1D非周期場で、未補正/境界補正Strangを同じFD参照へ比較し、時間誤差と空間誤差を分けます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strang-boundary-order-reduction/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/strang-boundary-order-reduction/?lang=ja"
            },
            "id": "strang-boundary-order-reduction",
            "image": {
              "caption": {
                "en": "Evolve actual one-dimensional nonperiodic fields and compare unmodified and boundary-corrected Strang splitting against the same spatial discretization. This preview reads saved numerical fields and references only.",
                "ja": "実1D非周期場で、未補正/境界補正Strangを同じFD参照へ比較し、時間誤差と空間誤差を分けます。 保存済みの数値場と参照を用いた図です。"
              },
              "height": 566,
              "sha256": "f6fc7c2def18c49db259548f9f0687a1dbff5fb88a29ec697392e320d160b6ae",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction-preview.png",
              "width": 1375
            },
            "name": {
              "en": "Strang splitting: Dirichlet boundary order reduction and correction",
              "ja": "Dirichlet境界でのStrang次数低下と補正"
            },
            "note": {
              "en": "This is an authored linear specialization, not a reproduction of the original nonlinear tables. It makes no general claim for nonautonomous boundaries or universal order loss. The final reaction-trace mismatch of Lie splitting is disclosed separately.",
              "ja": "原著の線形特殊例で非線形数値表の再現ではありません。非自律/一般境界や普遍的な次数低下は主張せず、Lie終端の反応trace不整合も別表示します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/1411.0465"
        ],
        "title": {
          "en": "Strang splitting: Dirichlet boundary order reduction and correction",
          "ja": "Dirichlet境界でのStrang次数低下と補正"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=en#strang-boundary-order-reduction-en-measurements",
          "ja": "/numerical-methods-atlas/validation/strang-boundary-order-reduction/?lang=ja#strang-boundary-order-reduction-ja-measurements"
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
        "pointer": "/cases/96",
        "record_sha256": "4bbfadbe253528d392f3c172af9f9dfce0ac85f09eb6fd84e6471e6b9710afdd",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-ode-adaptivity/#strang-boundary-order-reduction",
      "ja": "/numerical-methods-atlas/ja/read/validation-ode-adaptivity/#strang-boundary-order-reduction"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Strang splitting: Dirichlet boundary order reduction and correction\". Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs. First qualify an independent sparse affine exponential action against separately written sine sums. Then separate temporal error against the same finite-difference system, spatial error against the analytic continuum field, and observed order in the fixed regime. This is an authored linear specialization, not a reproduction of the original nonlinear tables. It makes no general claim for nonautonomous boundaries or universal order loss. The final reaction-trace mismatch of Lie splitting is disclosed separately. Reference type: semi-analytic. Model identifier: inhomogeneous-reaction-diffusion. Reference formula: u_t=u_{xx}+u,\\quad u(0,t)=u(1,t)=1,\\quad w=u-1;\\quad A_{\\rm raw}(w)=L_hw,\\ B_{\\rm raw}(w)=w+1;\\quad A_{\\rm corr}(w)=L_hw+1,\\ B_{\\rm corr}(w)=w. Published parameters: {\"case_id\": \"strang-boundary-order-reduction\", \"inputs_sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"public_inputs\": {\"edition\": \"2026-11-24-r2\", \"json_pointer\": \"/cases/strang-boundary-order-reduction\", \"member\": \"inputs.json\", \"registry_group\": \"ode-adaptivity\", \"sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json\"}}.",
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
      "title": "Strang splitting: Dirichlet boundary order reduction and correction",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-strang-boundary-order-reduction"
    },
    "coverage": "Resource metadata for reference-solution strang-boundary-order-reduction. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_strang_boundary_order_reduction.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-strang-boundary-order-reduction-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Strang splitting: Dirichlet boundary order reduction and correction\". Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs. First qualify an independent sparse affine exponential action against separately written sine sums. Then separate temporal error against the same finite-difference system, spatial error against the analytic continuum field, and observed order in the fixed regime. This is an authored linear specialization, not a reproduction of the original nonlinear tables. It makes no general claim for nonautonomous boundaries or universal order loss. The final reaction-trace mismatch of Lie splitting is disclosed separately. Reference type: semi-analytic. Model identifier: inhomogeneous-reaction-diffusion. Reference formula: u_t=u_{xx}+u,\\quad u(0,t)=u(1,t)=1,\\quad w=u-1;\\quad A_{\\rm raw}(w)=L_hw,\\ B_{\\rm raw}(w)=w+1;\\quad A_{\\rm corr}(w)=L_hw+1,\\ B_{\\rm corr}(w)=w. Published parameters: {\"case_id\": \"strang-boundary-order-reduction\", \"inputs_sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"public_inputs\": {\"edition\": \"2026-11-24-r2\", \"json_pointer\": \"/cases/strang-boundary-order-reduction\", \"member\": \"inputs.json\", \"registry_group\": \"ode-adaptivity\", \"sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "strang-boundary-order-reduction",
          "Dirichlet境界でのStrang次数低下と補正",
          "Strang splitting: Dirichlet boundary order reduction and correction",
          "nma-reference-solution-strang-boundary-order-reduction"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Strang splitting: Dirichlet boundary order reduction and correction",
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
  "id": "nma-reference-solution-strang-boundary-order-reduction",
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
    "strang-boundary-order-reduction",
    "Dirichlet境界でのStrang次数低下と補正",
    "Strang splitting: Dirichlet boundary order reduction and correction",
    "nma-reference-solution-strang-boundary-order-reduction"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Strang splitting: Dirichlet boundary order reduction and correction",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-strang-boundary-order-reduction",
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

# Strang splitting: Dirichlet boundary order reduction and correction

NaN metadata entry for the reference solution "Strang splitting: Dirichlet boundary order reduction and correction". Solve u_t = u_xx + u on [0, 1] with both boundary values equal to 1, an analytic steady state plus a 0.1 sine perturbation, and T = 0.1. Use 31, 63 and 127 interior nodes with 8, 16, 32 and 64 steps, plus four Lie controls: 28 runs. First qualify an independent sparse affine exponential action against separately written sine sums. Then separate temporal error against the same finite-difference system, spatial error against the analytic continuum field, and observed order in the fixed regime. This is an authored linear specialization, not a reproduction of the original nonlinear tables. It makes no general claim for nonautonomous boundaries or universal order loss. The final reaction-trace mismatch of Lie splitting is disclosed separately. Reference type: semi-analytic. Model identifier: inhomogeneous-reaction-diffusion. Reference formula: u_t=u_{xx}+u,\quad u(0,t)=u(1,t)=1,\quad w=u-1;\quad A_{\rm raw}(w)=L_hw,\ B_{\rm raw}(w)=w+1;\quad A_{\rm corr}(w)=L_hw+1,\ B_{\rm corr}(w)=w. Published parameters: {"case_id": "strang-boundary-order-reduction", "inputs_sha256": "08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3", "public_inputs": {"edition": "2026-11-24-r2", "json_pointer": "/cases/strang-boundary-order-reduction", "member": "inputs.json", "registry_group": "ode-adaptivity", "sha256": "08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-strang-boundary-order-reduction
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/96
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Dirichlet境界でのStrang次数低下と補正



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
