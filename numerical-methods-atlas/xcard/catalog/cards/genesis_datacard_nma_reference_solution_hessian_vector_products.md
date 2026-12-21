---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Independent references for fixed-state HVPs and second-order implicit rules\". Use a four-variable dyadic quadratic and fixed-state Bratu energies of sizes 7 and 31. A separate positive implicit branch u²-theta=0 is solved at theta 4 from initial u 3, distinguishing fixed-state partials from total derivatives. References are rational Qv, an independently evaluated fixed-state Bratu stencil formula, and an oracle-only square-root family with rational values at theta 4. The primary solves F/R1/R2 without embedding that family. These are not continuum PDE solutions, general reduced inverse Hessians or derivatives of a finite Newton trace. Reference type: analytic. Model identifier: finite-dimensional-nonlinear-map. Reference formula: Hv=D(\\nabla f)(x)v;\\quad H_Bv=h(A_hv-\\lambda e^u\\odot v);\\quad 2us=1,\\quad 2ut+2s^2=0,\\quad j^{\\prime\\prime}=0.2+s^2+(u-1)t. Published parameters: {\"Bratu_state_sizes\": [7, 31], \"case_id\": \"hessian-vector-products\", \"implicit_initial_u\": 3, \"implicit_theta\": 4, \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/HVP\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"quadratic_dimension\": 4}."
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
    "legacy_id": "hessian-vector-products",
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
      "en": "Independent references for fixed-state HVPs and second-order implicit rules",
      "ja": "固定状態HVPと二階陰関数則の独立参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution hessian-vector-products. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use a four-variable dyadic quadratic and fixed-state Bratu energies of sizes 7 and 31. A separate positive implicit branch u²-theta=0 is solved at theta 4 from initial u 3, distinguishing fixed-state partials from total derivatives.",
          "ja": "4変数のdyadic二次関数とサイズ7/31の固定Bratu energyを用います。別の正枝陰関数u²−θ=0はθ=4、初期値u=3から解き、状態固定偏微分と全微分を分けます。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "The source owner records this selected reading: Selected definitions and composition formulas only. A new educational tape will implement the stated finite subset. No JAX installation, execution, timing replication or implementation-source audit. Unread: Original reverse-mode/HVP papers, JAX transformation implementation, Unselected cookbook sections. Publication year is not established; display n.d. Access date is separate.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-documentation-selected-mathematical-sections",
            "role": "selected-official-smooth-HVP-composition",
            "title": "The Autodiff Cookbook",
            "url": "https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html"
          }
        ],
        "components": [
          "gradient",
          "Hessian-vector product",
          "implicit state/tangents",
          "fixed partial curvature",
          "total curvature"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "Hv=D(\\nabla f)(x)v;\\quad H_Bv=h(A_hv-\\lambda e^u\\odot v);\\quad 2us=1,\\quad 2ut+2s^2=0,\\quad j^{\\prime\\prime}=0.2+s^2+(u-1)t.",
        "id": "hessian-vector-products",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "finite-dimensional-nonlinear-map",
        "parameters": {
          "Bratu_state_sizes": [
            7,
            31
          ],
          "case_id": "hessian-vector-products",
          "implicit_initial_u": 3,
          "implicit_theta": 4,
          "inputs_sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e",
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/HVP",
            "member": "inputs.json",
            "registry_group": "reverse-higher-ad",
            "sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json"
          },
          "quadratic_dimension": 4
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-reverse-higher-ad/#hessian-vector-products",
          "ja": "/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/#hessian-vector-products"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "References are rational Qv, an independently evaluated fixed-state Bratu stencil formula, and an oracle-only square-root family with rational values at theta 4. The primary solves F/R1/R2 without embedding that family. These are not continuum PDE solutions, general reduced inverse Hessians or derivatives of a finite Newton trace.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "References are rational Qv, an independently evaluated fixed-state Bratu stencil formula, and an oracle-only square-root family with rational values at theta 4. The primary solves F/R1/R2 without embedding that family. These are not continuum PDE solutions, general reduced inverse Hessians or derivatives of a finite Newton trace.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hessian-vector-products/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hessian-vector-products/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hessian-vector-products/?lang=ja"
                },
                "id": "hessian-vector-products",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Hessian-vector products and fixed-state versus implicit derivatives",
                  "ja": "HVPと状態固定・陰関数全微分の区別"
                },
                "scope": {
                  "en": "Check forward-over-reverse HVPs and second-order implicit rules against separate independent references.",
                  "ja": "forward-over-reverse HVPと二階陰関数則を別々の独立参照へ照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hessian-vector-products/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hessian-vector-products/?lang=ja"
            },
            "id": "hessian-vector-products",
            "image": {
              "caption": {
                "en": "Saved HVPs and independent references, with fixed-state and total implicit second derivatives shown separately. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                "ja": "保存HVPと独立参照、状態固定と陰関数全微分の二階曲率を区別した比較。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
              },
              "height": 360,
              "sha256": "f0f8223d65b5f7cc544797aacb52a93d6c251976f73517d88cbce56f14534a4f",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products-preview.png",
              "width": 1080
            },
            "name": {
              "en": "Hessian-vector products and fixed-state versus implicit derivatives",
              "ja": "HVPと状態固定・陰関数全微分の区別"
            },
            "note": {
              "en": "No general reduced inverse Hessian or identification of finite Newton traces with implicit derivatives.",
              "ja": "一般のreduced inverse Hessianや有限Newton traceの数学的陰関数微分とは主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html"
        ],
        "title": {
          "en": "Independent references for fixed-state HVPs and second-order implicit rules",
          "ja": "固定状態HVPと二階陰関数則の独立参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/hessian-vector-products/?lang=en#hessian-vector-products-en-measurements",
          "ja": "/numerical-methods-atlas/validation/hessian-vector-products/?lang=ja#hessian-vector-products-ja-measurements"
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
        "pointer": "/cases/85",
        "record_sha256": "4ebe4b7423c2add2f3a25e18ca000a8949c486dcd454d58fa062b1e72aa66831",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-reverse-higher-ad/#hessian-vector-products",
      "ja": "/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/#hessian-vector-products"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Independent references for fixed-state HVPs and second-order implicit rules\". Use a four-variable dyadic quadratic and fixed-state Bratu energies of sizes 7 and 31. A separate positive implicit branch u²-theta=0 is solved at theta 4 from initial u 3, distinguishing fixed-state partials from total derivatives. References are rational Qv, an independently evaluated fixed-state Bratu stencil formula, and an oracle-only square-root family with rational values at theta 4. The primary solves F/R1/R2 without embedding that family. These are not continuum PDE solutions, general reduced inverse Hessians or derivatives of a finite Newton trace. Reference type: analytic. Model identifier: finite-dimensional-nonlinear-map. Reference formula: Hv=D(\\nabla f)(x)v;\\quad H_Bv=h(A_hv-\\lambda e^u\\odot v);\\quad 2us=1,\\quad 2ut+2s^2=0,\\quad j^{\\prime\\prime}=0.2+s^2+(u-1)t. Published parameters: {\"Bratu_state_sizes\": [7, 31], \"case_id\": \"hessian-vector-products\", \"implicit_initial_u\": 3, \"implicit_theta\": 4, \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/HVP\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"quadratic_dimension\": 4}.",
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
      "title": "Independent references for fixed-state HVPs and second-order implicit rules",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-hessian-vector-products"
    },
    "coverage": "Resource metadata for reference-solution hessian-vector-products. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_hessian_vector_products.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-hessian-vector-products-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Independent references for fixed-state HVPs and second-order implicit rules\". Use a four-variable dyadic quadratic and fixed-state Bratu energies of sizes 7 and 31. A separate positive implicit branch u²-theta=0 is solved at theta 4 from initial u 3, distinguishing fixed-state partials from total derivatives. References are rational Qv, an independently evaluated fixed-state Bratu stencil formula, and an oracle-only square-root family with rational values at theta 4. The primary solves F/R1/R2 without embedding that family. These are not continuum PDE solutions, general reduced inverse Hessians or derivatives of a finite Newton trace. Reference type: analytic. Model identifier: finite-dimensional-nonlinear-map. Reference formula: Hv=D(\\nabla f)(x)v;\\quad H_Bv=h(A_hv-\\lambda e^u\\odot v);\\quad 2us=1,\\quad 2ut+2s^2=0,\\quad j^{\\prime\\prime}=0.2+s^2+(u-1)t. Published parameters: {\"Bratu_state_sizes\": [7, 31], \"case_id\": \"hessian-vector-products\", \"implicit_initial_u\": 3, \"implicit_theta\": 4, \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/HVP\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"quadratic_dimension\": 4}.",
        "keywords": [
          "reference-solution",
          "hessian-vector-products",
          "固定状態HVPと二階陰関数則の独立参照",
          "Independent references for fixed-state HVPs and second-order implicit rules",
          "nma-reference-solution-hessian-vector-products"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Independent references for fixed-state HVPs and second-order implicit rules",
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
  "id": "nma-reference-solution-hessian-vector-products",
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
    "hessian-vector-products",
    "固定状態HVPと二階陰関数則の独立参照",
    "Independent references for fixed-state HVPs and second-order implicit rules",
    "nma-reference-solution-hessian-vector-products"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Independent references for fixed-state HVPs and second-order implicit rules",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-hessian-vector-products",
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

# Independent references for fixed-state HVPs and second-order implicit rules

NaN metadata entry for the reference solution "Independent references for fixed-state HVPs and second-order implicit rules". Use a four-variable dyadic quadratic and fixed-state Bratu energies of sizes 7 and 31. A separate positive implicit branch u²-theta=0 is solved at theta 4 from initial u 3, distinguishing fixed-state partials from total derivatives. References are rational Qv, an independently evaluated fixed-state Bratu stencil formula, and an oracle-only square-root family with rational values at theta 4. The primary solves F/R1/R2 without embedding that family. These are not continuum PDE solutions, general reduced inverse Hessians or derivatives of a finite Newton trace. Reference type: analytic. Model identifier: finite-dimensional-nonlinear-map. Reference formula: Hv=D(\nabla f)(x)v;\quad H_Bv=h(A_hv-\lambda e^u\odot v);\quad 2us=1,\quad 2ut+2s^2=0,\quad j^{\prime\prime}=0.2+s^2+(u-1)t. Published parameters: {"Bratu_state_sizes": [7, 31], "case_id": "hessian-vector-products", "implicit_initial_u": 3, "implicit_theta": 4, "inputs_sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e", "public_inputs": {"edition": "2026-11-24", "json_pointer": "/HVP", "member": "inputs.json", "registry_group": "reverse-higher-ad", "sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json"}, "quadratic_dimension": 4}.

## Identity and scope

- Card ID: nma-reference-solution-hessian-vector-products
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/85
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

固定状態HVPと二階陰関数則の独立参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
