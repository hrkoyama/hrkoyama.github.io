---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"SEIR conservation and initial linearization\". Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows. Separate full-ODE integration error, population conservation and nonnegativity through t=20 from linearization-model error at 201 reference points on 0≤t≤1. Qualify scaled Jacobians, Radau/BDF agreement with an η² margin and the analytic full matrix exponential independently. These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed. Reference type: numerical-reference. Model identifier: seir-compartment. Reference formula: \\begin{aligned}\\dot S&=-\\beta SI,&\\dot E&=\\beta SI-\\sigma E,\\\\\\dot I&=\\sigma E-\\gamma I,&\\dot R&=\\gamma I.\\end{aligned};\\quad \\beta=0.6,\\quad\\sigma=0.3,\\quad\\gamma=0.2,\\quad(S,E,I,R)(0)=(1-2\\eta,\\eta,\\eta,0);\\quad S+E+I+R=1,\\quad\\eta\\in\\{10^{-4},5\\times10^{-5}\\};\\quad \\begin{pmatrix}E_{\\rm lin}(t)\\\\ I_{\\rm lin}(t)\\end{pmatrix}=\\exp\\!\\left[t\\begin{pmatrix}-0.3&0.6\\\\0.3&-0.2\\end{pmatrix}\\right]\\begin{pmatrix}\\eta\\\\\\eta\\end{pmatrix}. Published parameters: {\"case_id\": \"seir-linearization\", \"case_input_keys\": [\"SEIR_etas\", \"SEIR_steps\"], \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fixed_biology\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}."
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
    "legacy_id": "seir-linearization",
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
      "en": "SEIR conservation and initial linearization",
      "ja": "SEIR保存則と初期線形化"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution seir-linearization. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows.",
          "ja": "閉鎖人口S+E+I+R=1、β=0.6、σ=0.3、γ=0.2。η=10⁻⁴/5×10⁻⁵に対し(S,E,I,R)(0)=(1−2η,η,η,0)、0≤t≤20。出生・死亡・外部流入はありません。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Header, selected introduction compartment definitions and §3.1 printedpp618–619, displayed mass-action numbers and Eq(3.1); search around3.2/SEIR limit. Not whole55pages or visual diagram audit.",
            "publication_year": 2000,
            "publication_year_display": "2000",
            "read_scope": "Header, selected introduction compartment definitions and §3.1 printedpp618–619, displayed mass-action numbers and Eq(3.1); search around3.2/SEIR limit. Not whole55pages or visual diagram audit.",
            "review_level": "selected-primary-body",
            "role": "selected-primary-documentation-or-authored-identity",
            "source_year": 2000,
            "title": "The Mathematics of Infectious Diseases",
            "url": "https://math.uchicago.edu/~shmuel/Modeling/hethcote2000%20Mathematics%20of%20Infectious%20diseases.pdf",
            "year_role": "publication"
          }
        ],
        "components": [
          "stored state or function",
          "independent reference",
          "error and study diagnostics"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "system",
        "formula": "\\begin{aligned}\\dot S&=-\\beta SI,&\\dot E&=\\beta SI-\\sigma E,\\\\\\dot I&=\\sigma E-\\gamma I,&\\dot R&=\\gamma I.\\end{aligned};\\quad \\beta=0.6,\\quad\\sigma=0.3,\\quad\\gamma=0.2,\\quad(S,E,I,R)(0)=(1-2\\eta,\\eta,\\eta,0);\\quad S+E+I+R=1,\\quad\\eta\\in\\{10^{-4},5\\times10^{-5}\\};\\quad \\begin{pmatrix}E_{\\rm lin}(t)\\\\ I_{\\rm lin}(t)\\end{pmatrix}=\\exp\\!\\left[t\\begin{pmatrix}-0.3&0.6\\\\0.3&-0.2\\end{pmatrix}\\right]\\begin{pmatrix}\\eta\\\\\\eta\\end{pmatrix}",
        "id": "seir-linearization",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "seir-compartment",
        "parameters": {
          "case_id": "seir-linearization",
          "case_input_keys": [
            "SEIR_etas",
            "SEIR_steps"
          ],
          "inputs_sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/fixed_biology",
            "member": "inputs.json",
            "registry_group": "small-models",
            "sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-small-models/#seir-linearization",
          "ja": "/numerical-methods-atlas/ja/read/validation-small-models/#seir-linearization"
        },
        "reference_scope": "Separate full-ODE integration error, population conservation and nonnegativity through t=20 from linearization-model error at 201 reference points on 0≤t≤1. Qualify scaled Jacobians, Radau/BDF agreement with an η² margin and the analytic full matrix exponential independently. These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/seir-linearization/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/seir-linearization/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/seir-linearization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/seir-linearization/?lang=ja"
                },
                "id": "seir-linearization",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "rk4"
                ],
                "name": {
                  "en": "SEIR conservation and initial linearization",
                  "ja": "SEIR保存則と初期線形化"
                },
                "scope": {
                  "en": "Check population conservation and the full two-mode initial linearization separately.",
                  "ja": "人口保存と2モードの初期線形化を別々に検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/seir-linearization/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/seir-linearization/?lang=ja"
            },
            "id": "seir-linearization",
            "image": {
              "caption": {
                "en": "Check population conservation and the full two-mode initial linearization separately. This figure reads saved data only. Time, concentrations and populations do not define a spatial dimension. The rates are educational, not disease or experimental predictions.",
                "ja": "人口保存と2モードの初期線形化を別々に検査します。 保存値だけを描画します。 時間・濃度・個体数の軸は空間次元ではありません。率は教育用で疾病・実験予測ではありません。"
              },
              "height": 1057,
              "sha256": "3ee8e7e8fdab4934bfc1ef679ccc39722c2412e95331bfb26800ae1c4fe80e04",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/results/seir-linearization-preview.png",
              "width": 1630
            },
            "name": {
              "en": "SEIR conservation and initial linearization",
              "ja": "SEIR保存則と初期線形化"
            },
            "note": {
              "en": "These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed.",
              "ja": "2つの小初期感染量による固定係数の整合性比較です。早期線形化をt=20全体の厳密解と見なさず、単一の優勢モードで両モードを置き換えません。実流行の予測・統計的被覆・任意人口への一般保証は行いません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://math.uchicago.edu/~shmuel/Modeling/hethcote2000%20Mathematics%20of%20Infectious%20diseases.pdf"
        ],
        "title": {
          "en": "SEIR conservation and initial linearization",
          "ja": "SEIR保存則と初期線形化"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/seir-linearization/?lang=en#seir-linearization-en-measurements",
          "ja": "/numerical-methods-atlas/validation/seir-linearization/?lang=ja#seir-linearization-ja-measurements"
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
        "pointer": "/cases/114",
        "record_sha256": "4fe10bf998d9f163bc0b25561ca60f7fb71a869ba414d7760bffea401a292057",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-small-models/#seir-linearization",
      "ja": "/numerical-methods-atlas/ja/read/validation-small-models/#seir-linearization"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"SEIR conservation and initial linearization\". Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows. Separate full-ODE integration error, population conservation and nonnegativity through t=20 from linearization-model error at 201 reference points on 0≤t≤1. Qualify scaled Jacobians, Radau/BDF agreement with an η² margin and the analytic full matrix exponential independently. These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed. Reference type: numerical-reference. Model identifier: seir-compartment. Reference formula: \\begin{aligned}\\dot S&=-\\beta SI,&\\dot E&=\\beta SI-\\sigma E,\\\\\\dot I&=\\sigma E-\\gamma I,&\\dot R&=\\gamma I.\\end{aligned};\\quad \\beta=0.6,\\quad\\sigma=0.3,\\quad\\gamma=0.2,\\quad(S,E,I,R)(0)=(1-2\\eta,\\eta,\\eta,0);\\quad S+E+I+R=1,\\quad\\eta\\in\\{10^{-4},5\\times10^{-5}\\};\\quad \\begin{pmatrix}E_{\\rm lin}(t)\\\\ I_{\\rm lin}(t)\\end{pmatrix}=\\exp\\!\\left[t\\begin{pmatrix}-0.3&0.6\\\\0.3&-0.2\\end{pmatrix}\\right]\\begin{pmatrix}\\eta\\\\\\eta\\end{pmatrix}. Published parameters: {\"case_id\": \"seir-linearization\", \"case_input_keys\": [\"SEIR_etas\", \"SEIR_steps\"], \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fixed_biology\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}.",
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
      "title": "SEIR conservation and initial linearization",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-seir-linearization"
    },
    "coverage": "Resource metadata for reference-solution seir-linearization. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_seir_linearization.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-seir-linearization-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"SEIR conservation and initial linearization\". Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows. Separate full-ODE integration error, population conservation and nonnegativity through t=20 from linearization-model error at 201 reference points on 0≤t≤1. Qualify scaled Jacobians, Radau/BDF agreement with an η² margin and the analytic full matrix exponential independently. These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed. Reference type: numerical-reference. Model identifier: seir-compartment. Reference formula: \\begin{aligned}\\dot S&=-\\beta SI,&\\dot E&=\\beta SI-\\sigma E,\\\\\\dot I&=\\sigma E-\\gamma I,&\\dot R&=\\gamma I.\\end{aligned};\\quad \\beta=0.6,\\quad\\sigma=0.3,\\quad\\gamma=0.2,\\quad(S,E,I,R)(0)=(1-2\\eta,\\eta,\\eta,0);\\quad S+E+I+R=1,\\quad\\eta\\in\\{10^{-4},5\\times10^{-5}\\};\\quad \\begin{pmatrix}E_{\\rm lin}(t)\\\\ I_{\\rm lin}(t)\\end{pmatrix}=\\exp\\!\\left[t\\begin{pmatrix}-0.3&0.6\\\\0.3&-0.2\\end{pmatrix}\\right]\\begin{pmatrix}\\eta\\\\\\eta\\end{pmatrix}. Published parameters: {\"case_id\": \"seir-linearization\", \"case_input_keys\": [\"SEIR_etas\", \"SEIR_steps\"], \"inputs_sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/fixed_biology\", \"member\": \"inputs.json\", \"registry_group\": \"small-models\", \"sha256\": \"9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "seir-linearization",
          "SEIR保存則と初期線形化",
          "SEIR conservation and initial linearization",
          "nma-reference-solution-seir-linearization"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "SEIR conservation and initial linearization",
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
  "id": "nma-reference-solution-seir-linearization",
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
    "seir-linearization",
    "SEIR保存則と初期線形化",
    "SEIR conservation and initial linearization",
    "nma-reference-solution-seir-linearization"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "SEIR conservation and initial linearization",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-seir-linearization",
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

# SEIR conservation and initial linearization

NaN metadata entry for the reference solution "SEIR conservation and initial linearization". Use a closed population S+E+I+R=1 with β=0.6, σ=0.3 and γ=0.2. For η=10⁻⁴ or 5×10⁻⁵, start from (1−2η,η,η,0) and evolve to t=20. There are no births, deaths or external inflows. Separate full-ODE integration error, population conservation and nonnegativity through t=20 from linearization-model error at 201 reference points on 0≤t≤1. Qualify scaled Jacobians, Radau/BDF agreement with an η² margin and the analytic full matrix exponential independently. These fixed-coefficient calculations compare two small initial infection levels. The early linearization is not an exact solution through t=20, and a single dominant mode does not replace the two-mode solution. No epidemic forecast, statistical coverage or arbitrary-population guarantee is claimed. Reference type: numerical-reference. Model identifier: seir-compartment. Reference formula: \begin{aligned}\dot S&=-\beta SI,&\dot E&=\beta SI-\sigma E,\\\dot I&=\sigma E-\gamma I,&\dot R&=\gamma I.\end{aligned};\quad \beta=0.6,\quad\sigma=0.3,\quad\gamma=0.2,\quad(S,E,I,R)(0)=(1-2\eta,\eta,\eta,0);\quad S+E+I+R=1,\quad\eta\in\{10^{-4},5\times10^{-5}\};\quad \begin{pmatrix}E_{\rm lin}(t)\\ I_{\rm lin}(t)\end{pmatrix}=\exp\!\left[t\begin{pmatrix}-0.3&0.6\\0.3&-0.2\end{pmatrix}\right]\begin{pmatrix}\eta\\\eta\end{pmatrix}. Published parameters: {"case_id": "seir-linearization", "case_input_keys": ["SEIR_etas", "SEIR_steps"], "inputs_sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/fixed_biology", "member": "inputs.json", "registry_group": "small-models", "sha256": "9dc5d9527e3e36d1de06e82c386ff4375292392a6ba9e23ac09885693c1c524d", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/small-models/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-seir-linearization
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/114
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

SEIR保存則と初期線形化



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
