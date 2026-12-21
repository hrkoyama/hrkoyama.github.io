---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Tiny FNO on held-out heat problems\". Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination. Reference formula: u_t=\\nu u_{xx},\\quad x\\in[0,2\\pi),\\quad u(x+2\\pi,t)=u(x,t),\\quad T=\\tfrac14;\\quad \\widehat u_k(T)=e^{-\\nu k^2T}\\widehat u_k(0);\\quad v^{\\ell+1}=\\tanh\\!\\left(W_\\ell v^\\ell+b_\\ell+\\mathcal F_N^{-1}(R_\\ell\\mathcal F_Nv^\\ell)\\right),\\quad \\ell=0,1;\\quad \\mathrm{relative\\ error}=\\frac{\\operatorname{RMS}(u_\\theta-u_{\\rm ref})}{\\operatorname{RMS}(u_{\\rm ref})}\\quad\\text{only if }\\operatorname{RMS}(u_{\\rm ref})>10^{-12}. Published parameters: {\"case_id\": \"fno-periodic-heat\", \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fno\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "fno-periodic-heat",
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
      "en": "Tiny FNO on held-out heat problems",
      "ja": "小型FNOの問題単位検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution fno-periodic-heat. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters.",
          "ja": "周期区間[0,2π)、uₜ=νuₓₓ、T=0.25。同じ関数の点を分散させず、全46問題を学習24・検証6・未見ID8・νのOOD4・周波数のOOD4に分けます。2固定seed、93実パラメータです。"
        },
        "bounds": [
          [
            0,
            6.283185307179586
          ]
        ],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Selected HTML §2 learning operators; §3 Eq(2); §4 Eq(4)–(5), FFT/truncation/reality; §5 setup and §5.1 Burgers. PDF header/edition only; not full paper or appendix audit.",
            "publication_year": 2021,
            "publication_year_display": "ICLR 2021; arXiv v3",
            "read_scope": "Selected HTML §2 learning operators; §3 Eq(2); §4 Eq(4)–(5), FFT/truncation/reality; §5 setup and §5.1 Burgers. PDF header/edition only; not full paper or appendix audit.",
            "review_level": "selected-primary-body",
            "role": "selected-primary-documentation-or-authored-identity",
            "source_year": 2021,
            "source_year_role": "conference-and-preprint-version",
            "title": "Fourier Neural Operator for Parametric Partial Differential Equations",
            "url": "https://arxiv.org/html/2010.08895v3",
            "version": "arXiv v3, 17 May 2021",
            "year_role": "conference-publication"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "u_t=\\nu u_{xx},\\quad x\\in[0,2\\pi),\\quad u(x+2\\pi,t)=u(x,t),\\quad T=\\tfrac14;\\quad \\widehat u_k(T)=e^{-\\nu k^2T}\\widehat u_k(0);\\quad v^{\\ell+1}=\\tanh\\!\\left(W_\\ell v^\\ell+b_\\ell+\\mathcal F_N^{-1}(R_\\ell\\mathcal F_Nv^\\ell)\\right),\\quad \\ell=0,1;\\quad \\mathrm{relative\\ error}=\\frac{\\operatorname{RMS}(u_\\theta-u_{\\rm ref})}{\\operatorname{RMS}(u_{\\rm ref})}\\quad\\text{only if }\\operatorname{RMS}(u_{\\rm ref})>10^{-12}",
        "id": "fno-periodic-heat",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "heat",
        "parameters": {
          "case_id": "fno-periodic-heat",
          "inputs_sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/fno",
            "member": "inputs.json",
            "registry_group": "small-models",
            "sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-small-models/#fno-periodic-heat",
          "ja": "/numerical-methods-atlas/ja/read/validation-small-models/#fno-periodic-heat"
        },
        "reference_scope": "Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fno-periodic-heat/?lang=ja"
                },
                "id": "fno-periodic-heat",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "pinn-operators"
                ],
                "name": {
                  "en": "Tiny FNO on held-out heat problems",
                  "ja": "小型FNOの問題単位検証"
                },
                "scope": {
                  "en": "Evaluate the same learned weights on 32/64-point grids, held-out functions and separate OOD inputs.",
                  "ja": "同じ重みで32/64点・未見関数・OODを分けて評価します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/heat-periodic/?lang=ja"
            },
            "id": "heat-periodic",
            "image": {
              "caption": {
                "en": "Stored final-time numerical profile and reference.",
                "ja": "保存した最終時刻の数値波形と参照解。"
              },
              "height": 494,
              "sha256": "0b8eb0c0163f02b3ae8d990ecc64545d142ac6f448f0e16571cff4e48ccd2913",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/heat-periodic.png",
              "width": 832
            },
            "name": {
              "en": "Periodic Fourier-mode heat decay",
              "ja": "周期Fourierモードの熱拡散"
            },
            "note": {
              "en": "This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination.",
              "ja": "固定された小型離散作用素の比較で、任意の解像度・分布に対する一般化やOOD精度を保証しません。N=64から32への差には非線形aliasingが含まれ、連続体離散化誤差とは呼びません。最適化収束と固定予算終了は別です。"
            },
            "relation": "related-model"
          }
        ],
        "sources": [
          "https://arxiv.org/html/2010.08895v3"
        ],
        "title": {
          "en": "Tiny FNO on held-out heat problems",
          "ja": "小型FNOの問題単位検証"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/fno-periodic-heat/?lang=en#fno-periodic-heat-en-measurements",
          "ja": "/numerical-methods-atlas/validation/fno-periodic-heat/?lang=ja#fno-periodic-heat-ja-measurements"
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
        "pointer": "/cases/111",
        "record_sha256": "c749d281407c4ad593ff53338fa3c5d7a2654e3d4e1de6a654c8449fbfd6e955",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-small-models/#fno-periodic-heat",
      "ja": "/numerical-methods-atlas/ja/read/validation-small-models/#fno-periodic-heat"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Tiny FNO on held-out heat problems\". Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination. Reference formula: u_t=\\nu u_{xx},\\quad x\\in[0,2\\pi),\\quad u(x+2\\pi,t)=u(x,t),\\quad T=\\tfrac14;\\quad \\widehat u_k(T)=e^{-\\nu k^2T}\\widehat u_k(0);\\quad v^{\\ell+1}=\\tanh\\!\\left(W_\\ell v^\\ell+b_\\ell+\\mathcal F_N^{-1}(R_\\ell\\mathcal F_Nv^\\ell)\\right),\\quad \\ell=0,1;\\quad \\mathrm{relative\\ error}=\\frac{\\operatorname{RMS}(u_\\theta-u_{\\rm ref})}{\\operatorname{RMS}(u_{\\rm ref})}\\quad\\text{only if }\\operatorname{RMS}(u_{\\rm ref})>10^{-12}. Published parameters: {\"case_id\": \"fno-periodic-heat\", \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fno\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}.",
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
      "title": "Tiny FNO on held-out heat problems",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fno-periodic-heat"
    },
    "coverage": "Resource metadata for reference-solution fno-periodic-heat. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_fno_periodic_heat.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-fno-periodic-heat-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Tiny FNO on held-out heat problems\". Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination. Reference formula: u_t=\\nu u_{xx},\\quad x\\in[0,2\\pi),\\quad u(x+2\\pi,t)=u(x,t),\\quad T=\\tfrac14;\\quad \\widehat u_k(T)=e^{-\\nu k^2T}\\widehat u_k(0);\\quad v^{\\ell+1}=\\tanh\\!\\left(W_\\ell v^\\ell+b_\\ell+\\mathcal F_N^{-1}(R_\\ell\\mathcal F_Nv^\\ell)\\right),\\quad \\ell=0,1;\\quad \\mathrm{relative\\ error}=\\frac{\\operatorname{RMS}(u_\\theta-u_{\\rm ref})}{\\operatorname{RMS}(u_{\\rm ref})}\\quad\\text{only if }\\operatorname{RMS}(u_{\\rm ref})>10^{-12}. Published parameters: {\"case_id\": \"fno-periodic-heat\", \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fno\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "fno-periodic-heat",
          "小型FNOの問題単位検証",
          "Tiny FNO on held-out heat problems",
          "nma-reference-solution-fno-periodic-heat"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Tiny FNO on held-out heat problems",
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
  "id": "nma-reference-solution-fno-periodic-heat",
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
    "fno-periodic-heat",
    "小型FNOの問題単位検証",
    "Tiny FNO on held-out heat problems",
    "nma-reference-solution-fno-periodic-heat"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Tiny FNO on held-out heat problems",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-fno-periodic-heat",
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

# Tiny FNO on held-out heat problems

NaN metadata entry for the reference solution "Tiny FNO on held-out heat problems". Use periodic heat flow uₜ=νuₓₓ on [0,2π) to T=0.25. Split 46 whole problems into 24 training, 6 validation, 8 held-out ID, 4 viscosity-OOD and 4 spectrum-OOD problems. Use two fixed seeds and 93 real parameters. Qualify all 93 real loss-gradient coordinates at two fixed finite-difference widths and compare Fourier blocks with direct DFT sums. Separate analytic heat-mode errors, grid-restriction differences and ID/OOD diagnostics. Relative error is NA when reference RMS≤10⁻¹²; zero and near-zero controls retain absolute errors. This comparison concerns a fixed tiny discrete operator, without arbitrary-resolution, distributional or OOD guarantees. The N=64-to-32 discrepancy includes nonlinear aliasing and is not a continuum discretization error. Optimizer convergence is distinct from normal budget termination. Reference formula: u_t=\nu u_{xx},\quad x\in[0,2\pi),\quad u(x+2\pi,t)=u(x,t),\quad T=\tfrac14;\quad \widehat u_k(T)=e^{-\nu k^2T}\widehat u_k(0);\quad v^{\ell+1}=\tanh\!\left(W_\ell v^\ell+b_\ell+\mathcal F_N^{-1}(R_\ell\mathcal F_Nv^\ell)\right),\quad \ell=0,1;\quad \mathrm{relative\ error}=\frac{\operatorname{RMS}(u_\theta-u_{\rm ref})}{\operatorname{RMS}(u_{\rm ref})}\quad\text{only if }\operatorname{RMS}(u_{\rm ref})>10^{-12}. Published parameters: {"case_id": "fno-periodic-heat", "inputs_sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/fno", "member": "inputs.json", "registry_group": "small-models", "sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-fno-periodic-heat
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/111
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

小型FNOの問題単位検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
