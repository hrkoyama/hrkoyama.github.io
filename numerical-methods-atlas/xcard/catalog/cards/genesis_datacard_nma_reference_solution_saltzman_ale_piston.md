---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Saltzman-type skew-grid piston: 2D Euler and ALE\". Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Reference type: analytic. Model identifier: euler. Reference formula: \\partial_tU+\\nabla\\cdot F(U)=0,\\quad F_{\\rm ALE}\\cdot n=F(U)\\cdot n-w_nU; s=\\frac{\\gamma+1}{4}u_p+\\sqrt{[(\\gamma+1)u_p/4]^2+\\gamma p_0/\\rho_0},\\quad\\rho_1=\\frac{\\rho_0s}{s-u_p},\\quad p_1=p_0+\\rho_0su_p,\\quad x_s=st. Published parameters: {\"case_id\": \"saltzman-ale-piston\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/0\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "saltzman-ale-piston",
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
      "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
      "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution saltzman-ale-piston. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
          "ja": "Tan–Lv–Zhu（2023）Example 8に対応するe0=10⁻⁴・有限初期圧力の変種です。規定したアフィンALE、2次元Euler、Rusanovを用います。同論文の物質Lagrange格子・WENO/remap法や、未読の1985年原報全体の再現ではありません。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ],
          [
            0.0,
            0.1
          ]
        ],
        "citations": [
          {
            "full_text_read_by_integration_author": false,
            "note": "Publisher full-text Example8, equation42 and Figures8–9 captions: 2D skewedpiston geometry and finite nonzero internalenergy. Only the benchmark configuration is borrowed; the new solver is not that WENO/Lagrangian method. Saltzman/Colella1985 LA-UR-85-678 is cited historically but original full text was not obtained. Later papers use different skew maps/cold pressures; they must not be silently mixed.",
            "read_scope": "Publisher full-text Example8, equation42 and Figures8–9 captions: 2D skewedpiston geometry and finite nonzero internalenergy. Only the benchmark configuration is borrowed; the new solver is not that WENO/Lagrangian method.",
            "review_level": "selected-publisher-fulltext-example-8",
            "role": "explicit-benchmark-configuration",
            "title": "New Third-Order Finite Volume Unequal-Sized WENO Lagrangian Schemes for Solving Euler Equations",
            "url": "https://www.mdpi.com/2227-7390/11/23/4842"
          },
          {
            "full_text_read_by_integration_author": false,
            "note": "Bibliographic identity found in the authors LLNL comparison report reference27, not the original1985 report. Do not claim original1985 parameters or originalmethod reproduction.",
            "read_scope": "Bibliographic identity found in the authors LLNL comparison report reference27, not the original1985 report.",
            "review_level": "secondary-bibliographic-identity-original-report-unread",
            "role": "historical-original-problem",
            "title": "Second Order Corner Coupled Upwind Transport Methods for Lagrangian Hydrodynamics",
            "url": "https://www.osti.gov/servlets/purl/15005665"
          }
        ],
        "components": [
          "density",
          "momentum",
          "total energy"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "\\partial_tU+\\nabla\\cdot F(U)=0,\\quad F_{\\rm ALE}\\cdot n=F(U)\\cdot n-w_nU; s=\\frac{\\gamma+1}{4}u_p+\\sqrt{[(\\gamma+1)u_p/4]^2+\\gamma p_0/\\rho_0},\\quad\\rho_1=\\frac{\\rho_0s}{s-u_p},\\quad p_1=p_0+\\rho_0su_p,\\quad x_s=st",
        "id": "saltzman-ale-piston",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "euler",
        "parameters": {
          "case_id": "saltzman-ale-piston",
          "input_binding": {
            "json_pointer": "/groups/continuum-moving/cases/0",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#saltzman-ale-piston",
          "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#saltzman-ale-piston"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "class": "continuous-exact",
          "fixed_execution_scope": {
            "en": "Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
            "ja": "Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
          },
          "input_binding": {
            "json_pointer": "/groups/continuum-moving/cases/0",
            "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"
          },
          "model_relation": "Continuous reference distinguished from the finite discretization.",
          "sampling": "Exact conserved area means over each actual deformed quadrilateral, computed by planar-shock polygon clipping. Pressure of a conserved mean differs from mean pointwise pressure. Initial [0,1]x[0,.1] moves to [t,1]x[0,.1]."
        },
        "reference_scope": "Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/saltzman-ale-piston/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/saltzman-ale-piston/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=ja"
                },
                "id": "saltzman-ale-piston",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "ale",
                  "rusanov"
                ],
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "scope": {
                  "en": "Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages.",
                  "ja": "2023年版の歪み格子と有限初期圧力を明示した、所与の格子移動による2次元Eulerピストン計算。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/saltzman-ale-piston/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/saltzman-ale-piston/?lang=ja"
            },
            "id": "saltzman-ale-piston",
            "image": {
              "caption": {
                "en": "Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
                "ja": "2023年版の歪み格子と有限初期圧力を明示した、所与の格子移動による2次元Eulerピストン計算。 Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
              },
              "height": 900,
              "sha256": "e1a51556c809261a2dbd47e5d06acc113780f3cc42be82e0225be18f05d09e05",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/saltzman-ale-piston.png",
              "width": 1500
            },
            "name": {
              "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
              "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
            },
            "note": {
              "en": "Bind the fixed-input formula, reference, figure and executable code. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
              "ja": "固定入力の式・参照・図と実行コードを対応付けます。 Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://www.mdpi.com/2227-7390/11/23/4842",
          "https://www.osti.gov/servlets/purl/15005665"
        ],
        "title": {
          "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
          "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=en#saltzman-ale-piston-en-measurements",
          "ja": "/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=ja#saltzman-ale-piston-ja-measurements"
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
        "pointer": "/cases/133",
        "record_sha256": "16eb39c9d564ae1bcaa4f1434eec286ca38fc8c05f5413720fe8f9dfb524f5d0",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-continuum-particle-controls/#saltzman-ale-piston",
      "ja": "/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/#saltzman-ale-piston"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Saltzman-type skew-grid piston: 2D Euler and ALE\". Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Reference type: analytic. Model identifier: euler. Reference formula: \\partial_tU+\\nabla\\cdot F(U)=0,\\quad F_{\\rm ALE}\\cdot n=F(U)\\cdot n-w_nU; s=\\frac{\\gamma+1}{4}u_p+\\sqrt{[(\\gamma+1)u_p/4]^2+\\gamma p_0/\\rho_0},\\quad\\rho_1=\\frac{\\rho_0s}{s-u_p},\\quad p_1=p_0+\\rho_0su_p,\\quad x_s=st. Published parameters: {\"case_id\": \"saltzman-ale-piston\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/0\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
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
      "title": "Saltzman-type skew-grid piston: 2D Euler and ALE",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-saltzman-ale-piston"
    },
    "coverage": "Resource metadata for reference-solution saltzman-ale-piston. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_saltzman_ale_piston.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-saltzman-ale-piston-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Saltzman-type skew-grid piston: 2D Euler and ALE\". Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Reference type: analytic. Model identifier: euler. Reference formula: \\partial_tU+\\nabla\\cdot F(U)=0,\\quad F_{\\rm ALE}\\cdot n=F(U)\\cdot n-w_nU; s=\\frac{\\gamma+1}{4}u_p+\\sqrt{[(\\gamma+1)u_p/4]^2+\\gamma p_0/\\rho_0},\\quad\\rho_1=\\frac{\\rho_0s}{s-u_p},\\quad p_1=p_0+\\rho_0su_p,\\quad x_s=st. Published parameters: {\"case_id\": \"saltzman-ale-piston\", \"input_binding\": {\"json_pointer\": \"/groups/continuum-moving/cases/0\", \"sha256\": \"5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "saltzman-ale-piston",
          "Saltzman型の歪み格子ピストン：2次元EulerとALE",
          "Saltzman-type skew-grid piston: 2D Euler and ALE",
          "nma-reference-solution-saltzman-ale-piston"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Saltzman-type skew-grid piston: 2D Euler and ALE",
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
  "id": "nma-reference-solution-saltzman-ale-piston",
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
    "saltzman-ale-piston",
    "Saltzman型の歪み格子ピストン：2次元EulerとALE",
    "Saltzman-type skew-grid piston: 2D Euler and ALE",
    "nma-reference-solution-saltzman-ale-piston"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Saltzman-type skew-grid piston: 2D Euler and ALE",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-saltzman-ale-piston",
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

# Saltzman-type skew-grid piston: 2D Euler and ALE

NaN metadata entry for the reference solution "Saltzman-type skew-grid piston: 2D Euler and ALE". Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Reference type: analytic. Model identifier: euler. Reference formula: \partial_tU+\nabla\cdot F(U)=0,\quad F_{\rm ALE}\cdot n=F(U)\cdot n-w_nU; s=\frac{\gamma+1}{4}u_p+\sqrt{[(\gamma+1)u_p/4]^2+\gamma p_0/\rho_0},\quad\rho_1=\frac{\rho_0s}{s-u_p},\quad p_1=p_0+\rho_0su_p,\quad x_s=st. Published parameters: {"case_id": "saltzman-ale-piston", "input_binding": {"json_pointer": "/groups/continuum-moving/cases/0", "sha256": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-saltzman-ale-piston
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/133
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Saltzman型の歪み格子ピストン：2次元EulerとALE



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
