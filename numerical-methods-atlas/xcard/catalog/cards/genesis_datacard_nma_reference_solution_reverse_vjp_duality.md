---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Independent Jacobians, JVPs and VJPs of discrete nonlinear maps\". The fixed R4-to-R3 map includes repeated-index gather[0,0,2] and scalar broadcast. Wide maps and fixed Bratu states have sizes 7 and 31. Euclidean pullbacks and adjoints under specified SPD metrics are distinct. A hand-derived nonsymmetric rectangular Jacobian with separately evaluated high-precision exponentials is the reference. Independent stencil/transpose actions supplement it; symmetric Bratu alone cannot qualify transposition. These are analytic derivatives of finite discrete maps, not exact continuum PDE solutions or a general AD framework. Model identifier: finite-dimensional-nonlinear-map. Reference formula: Jv=Df(x)v,\\quad \\operatorname{VJP}(w)=J^\\top w,\\quad (Jv)^\\top G_yw=v^\\top G_x(G_x^{-1}J^\\top G_yw). Published parameters: {\"case_id\": \"reverse-vjp-duality\", \"gather_indices\": [0, 0, 2], \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"other_input_sizes\": [7, 31], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/reverse\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"rectangular_shape\": [3, 4]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "reverse-vjp-duality",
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
      "en": "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
      "ja": "離散非線形写像の独立Jacobian・JVP・VJP"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution reverse-vjp-duality. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "The fixed R4-to-R3 map includes repeated-index gather[0,0,2] and scalar broadcast. Wide maps and fixed Bratu states have sizes 7 and 31. Euclidean pullbacks and adjoints under specified SPD metrics are distinct.",
          "ja": "固定R4→R3写像は重複gather[0,0,2]とscalar broadcastを含みます。wide写像と固定Bratu状態はサイズ7/31。Euclidean pullbackと指定SPD計量の随伴を区別します。"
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
            "role": "selected-official-JVP-VJP-definitions",
            "title": "The Autodiff Cookbook",
            "url": "https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html"
          }
        ],
        "components": [
          "primal values",
          "JVP",
          "VJP",
          "metric adjoint",
          "duality defect"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-algebra",
        "field_type": "system",
        "formula": "Jv=Df(x)v,\\quad \\operatorname{VJP}(w)=J^\\top w,\\quad (Jv)^\\top G_yw=v^\\top G_x(G_x^{-1}J^\\top G_yw).",
        "id": "reverse-vjp-duality",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "finite-dimensional-nonlinear-map",
        "parameters": {
          "case_id": "reverse-vjp-duality",
          "gather_indices": [
            0,
            0,
            2
          ],
          "inputs_sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e",
          "other_input_sizes": [
            7,
            31
          ],
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/reverse",
            "member": "inputs.json",
            "registry_group": "reverse-higher-ad",
            "sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json"
          },
          "rectangular_shape": [
            3,
            4
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-reverse-higher-ad/#reverse-vjp-duality",
          "ja": "/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/#reverse-vjp-duality"
        },
        "reference_class": "discrete-exact",
        "reference_contract": {
          "class": "discrete-exact",
          "qualification": "Classification of the existing recorded reference scope only; no citation or numerical evidence changed and no new oracle execution.",
          "sampling": {
            "en": "A hand-derived nonsymmetric rectangular Jacobian with separately evaluated high-precision exponentials is the reference. Independent stencil/transpose actions supplement it; symmetric Bratu alone cannot qualify transposition. These are analytic derivatives of finite discrete maps, not exact continuum PDE solutions or a general AD framework.",
            "ja": "固定された離散対象の解析・有理数参照です。連続PDEの厳密解とは区別し、対象と補助比較は元カードの適用範囲を保持します。"
          }
        },
        "reference_scope": "A hand-derived nonsymmetric rectangular Jacobian with separately evaluated high-precision exponentials is the reference. Independent stencil/transpose actions supplement it; symmetric Bratu alone cannot qualify transposition. These are analytic derivatives of finite discrete maps, not exact continuum PDE solutions or a general AD framework.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reverse-vjp-duality/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reverse-vjp-duality/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=ja"
                },
                "id": "reverse-vjp-duality",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "automatic-differentiation"
                ],
                "name": {
                  "en": "Original reverse-mode VJP and JVP/VJP duality",
                  "ja": "独自逆モードVJPとJVP/VJP双対性"
                },
                "scope": {
                  "en": "Check a genuine reverse tape, including repeated-index gather and broadcast, against independent Jacobians.",
                  "ja": "重複gatherとbroadcastを含む真の逆tapeを独立Jacobianと照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reverse-vjp-duality/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/reverse-vjp-duality/?lang=ja"
            },
            "id": "reverse-vjp-duality",
            "image": {
              "caption": {
                "en": "Independent rectangular Jacobian, actual reverse differentiation error and measured sweep counts for fixed wide maps. Plot axes describe finite-dimensional variables, iterations or diagnostics, not a physical spatial dimension or PDE boundary.",
                "ja": "独立矩形Jacobianと実際の逆微分誤差、固定wide写像の実測sweep数。 図の座標は有限次元の変数・反復・診断で、物理空間の次元やPDE境界を表しません。"
              },
              "height": 630,
              "sha256": "19e54c65550a0c7ed69e9acce2a361658bbd2d8a2863cb6be4b9a48a3f49a2f5",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality-preview.png",
              "width": 900
            },
            "name": {
              "en": "Original reverse-mode VJP and JVP/VJP duality",
              "ja": "独自逆モードVJPとJVP/VJP双対性"
            },
            "note": {
              "en": "Not a general NumPy/JAX replacement or complex AD system.",
              "ja": "一般のNumPy/JAX置換や複素数ADではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html"
        ],
        "title": {
          "en": "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
          "ja": "離散非線形写像の独立Jacobian・JVP・VJP"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=en#reverse-vjp-duality-en-measurements",
          "ja": "/numerical-methods-atlas/validation/reverse-vjp-duality/?lang=ja#reverse-vjp-duality-ja-measurements"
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
        "pointer": "/cases/84",
        "record_sha256": "8760d0b8aaabdb8f3a202abc3aa56007b18477cdc667fb197523f3c1a65eb9ff",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-reverse-higher-ad/#reverse-vjp-duality",
      "ja": "/numerical-methods-atlas/ja/read/validation-reverse-higher-ad/#reverse-vjp-duality"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Independent Jacobians, JVPs and VJPs of discrete nonlinear maps\". The fixed R4-to-R3 map includes repeated-index gather[0,0,2] and scalar broadcast. Wide maps and fixed Bratu states have sizes 7 and 31. Euclidean pullbacks and adjoints under specified SPD metrics are distinct. A hand-derived nonsymmetric rectangular Jacobian with separately evaluated high-precision exponentials is the reference. Independent stencil/transpose actions supplement it; symmetric Bratu alone cannot qualify transposition. These are analytic derivatives of finite discrete maps, not exact continuum PDE solutions or a general AD framework. Model identifier: finite-dimensional-nonlinear-map. Reference formula: Jv=Df(x)v,\\quad \\operatorname{VJP}(w)=J^\\top w,\\quad (Jv)^\\top G_yw=v^\\top G_x(G_x^{-1}J^\\top G_yw). Published parameters: {\"case_id\": \"reverse-vjp-duality\", \"gather_indices\": [0, 0, 2], \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"other_input_sizes\": [7, 31], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/reverse\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"rectangular_shape\": [3, 4]}.",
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
      "title": "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-reverse-vjp-duality"
    },
    "coverage": "Resource metadata for reference-solution reverse-vjp-duality. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_reverse_vjp_duality.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-reverse-vjp-duality-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Independent Jacobians, JVPs and VJPs of discrete nonlinear maps\". The fixed R4-to-R3 map includes repeated-index gather[0,0,2] and scalar broadcast. Wide maps and fixed Bratu states have sizes 7 and 31. Euclidean pullbacks and adjoints under specified SPD metrics are distinct. A hand-derived nonsymmetric rectangular Jacobian with separately evaluated high-precision exponentials is the reference. Independent stencil/transpose actions supplement it; symmetric Bratu alone cannot qualify transposition. These are analytic derivatives of finite discrete maps, not exact continuum PDE solutions or a general AD framework. Model identifier: finite-dimensional-nonlinear-map. Reference formula: Jv=Df(x)v,\\quad \\operatorname{VJP}(w)=J^\\top w,\\quad (Jv)^\\top G_yw=v^\\top G_x(G_x^{-1}J^\\top G_yw). Published parameters: {\"case_id\": \"reverse-vjp-duality\", \"gather_indices\": [0, 0, 2], \"inputs_sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"other_input_sizes\": [7, 31], \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/reverse\", \"member\": \"inputs.json\", \"registry_group\": \"reverse-higher-ad\", \"sha256\": \"760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json\"}, \"rectangular_shape\": [3, 4]}.",
        "keywords": [
          "reference-solution",
          "reverse-vjp-duality",
          "離散非線形写像の独立Jacobian・JVP・VJP",
          "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
          "nma-reference-solution-reverse-vjp-duality"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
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
  "id": "nma-reference-solution-reverse-vjp-duality",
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
    "reverse-vjp-duality",
    "離散非線形写像の独立Jacobian・JVP・VJP",
    "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
    "nma-reference-solution-reverse-vjp-duality"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-reverse-vjp-duality",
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

# Independent Jacobians, JVPs and VJPs of discrete nonlinear maps

NaN metadata entry for the reference solution "Independent Jacobians, JVPs and VJPs of discrete nonlinear maps". The fixed R4-to-R3 map includes repeated-index gather[0,0,2] and scalar broadcast. Wide maps and fixed Bratu states have sizes 7 and 31. Euclidean pullbacks and adjoints under specified SPD metrics are distinct. A hand-derived nonsymmetric rectangular Jacobian with separately evaluated high-precision exponentials is the reference. Independent stencil/transpose actions supplement it; symmetric Bratu alone cannot qualify transposition. These are analytic derivatives of finite discrete maps, not exact continuum PDE solutions or a general AD framework. Model identifier: finite-dimensional-nonlinear-map. Reference formula: Jv=Df(x)v,\quad \operatorname{VJP}(w)=J^\top w,\quad (Jv)^\top G_yw=v^\top G_x(G_x^{-1}J^\top G_yw). Published parameters: {"case_id": "reverse-vjp-duality", "gather_indices": [0, 0, 2], "inputs_sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e", "other_input_sizes": [7, 31], "public_inputs": {"edition": "2026-11-24", "json_pointer": "/reverse", "member": "inputs.json", "registry_group": "reverse-higher-ad", "sha256": "760e23bd914d37ebab5142bc741a2d443207d7d2c6d0a8630031439ecfedec2e", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/reverse-higher-ad/inputs.json"}, "rectangular_shape": [3, 4]}.

## Identity and scope

- Card ID: nma-reference-solution-reverse-vjp-duality
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/84
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

離散非線形写像の独立Jacobian・JVP・VJP



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
