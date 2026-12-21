---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"A two-state BO / CP-type model with a short nuclear thermostat coupling\". Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Reference type: semi-analytic. Model identifier: two-state-bo-cp-model. Reference formula: H(Q)=\\frac{kQ^2}{2}I+\\begin{pmatrix}-\\Delta&gQ\\\\gQ&\\Delta\\end{pmatrix},\\quad\\psi=(\\cos\\theta,\\sin\\theta)^T;\\quad E(Q,\\theta)=\\frac{kQ^2}{2}-\\Delta\\cos(2\\theta)+gQ\\sin(2\\theta),\\quad E_-(Q)=\\frac{kQ^2}{2}-\\sqrt{\\Delta^2+g^2Q^2};\\quad M\\ddot Q=-kQ-g\\sin(2\\theta),\\quad\\mu\\ddot\\theta=-2\\Delta\\sin(2\\theta)-2gQ\\cos(2\\theta);\\quad V^+=aV^-+\\sqrt{(T/M)(1-a^2)}\\,\\xi,\\quad a=e^{-\\gamma h},\\quad Q_{\\rm bath}=\\sum\\Delta K_{\\rm nuclear}. Published parameters: {\"case_id\": \"two-state-bo-cp-ou\", \"case_input_keys\": [\"md95\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/md95\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}."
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
    "legacy_id": "two-state-bo-cp-ou",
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
      "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
      "ja": "2準位模型のBO/CP型連成と短い核熱浴"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution two-state-bo-cp-ou. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units.",
          "ja": "無次元の核座標と規格化した1電子角。3固定刻み、2架空質量、1固定seedのOU熱浴です。 自作模型の無次元単位。Q,時間,電子角,温度を固定し、M=20、架空角質量μ=.04/.01。cp.xのemass規約とは別です。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Publisher title/authors/date/DOI and abstract only. Full PDF/equations not read; this is not a reproduction of the silicon calculation.",
            "publication_year": 1985,
            "publication_year_display": "1985",
            "read_scope": "Publisher title/authors/date/DOI and abstract only. Full PDF/equations not read; this is not a reproduction of the silicon calculation.",
            "review_level": "abstract-and-metadata",
            "role": "historical-context-only",
            "title": "Unified Approach for Molecular Dynamics and Density-Functional Theory",
            "url": "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.2471",
            "year_role": "original-publication"
          },
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected emass/orthogonalization and CP context. Its physical mass conventions are not silently assigned to the authored dimensionless angle mass.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected emass/orthogonalization and CP context. Its physical mass conventions are not silently assigned to the authored dimensionless angle mass.",
            "review_level": "selected-official-documentation",
            "role": "mathematical-or-numerical-contract",
            "title": "Quantum ESPRESSO cp.x input description",
            "url": "https://www.quantum-espresso.org/Doc/INPUT_CP.html"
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
        "formula": "H(Q)=\\frac{kQ^2}{2}I+\\begin{pmatrix}-\\Delta&gQ\\\\gQ&\\Delta\\end{pmatrix},\\quad\\psi=(\\cos\\theta,\\sin\\theta)^T;\\quad E(Q,\\theta)=\\frac{kQ^2}{2}-\\Delta\\cos(2\\theta)+gQ\\sin(2\\theta),\\quad E_-(Q)=\\frac{kQ^2}{2}-\\sqrt{\\Delta^2+g^2Q^2};\\quad M\\ddot Q=-kQ-g\\sin(2\\theta),\\quad\\mu\\ddot\\theta=-2\\Delta\\sin(2\\theta)-2gQ\\cos(2\\theta);\\quad V^+=aV^-+\\sqrt{(T/M)(1-a^2)}\\,\\xi,\\quad a=e^{-\\gamma h},\\quad Q_{\\rm bath}=\\sum\\Delta K_{\\rm nuclear}",
        "id": "two-state-bo-cp-ou",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "two-state-bo-cp-model",
        "parameters": {
          "case_id": "two-state-bo-cp-ou",
          "case_input_keys": [
            "md95"
          ],
          "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/md95",
            "member": "inputs.json",
            "registry_group": "quantum-small",
            "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#two-state-bo-cp-ou",
          "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#two-state-bo-cp-ou"
        },
        "reference_scope": "Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/two-state-bo-cp-model/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/two-state-bo-cp-model/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja"
                },
                "id": "two-state-bo-cp-ou",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "born-oppenheimer-md",
                  "car-parrinello-md",
                  "langevin-thermostat",
                  "verlet"
                ],
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "scope": {
                  "en": "Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath.",
                  "ja": "電子角と核座標を実際に結合した2準位模型を、短いNVEと核熱浴で比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/two-state-bo-cp-model/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/two-state-bo-cp-model/?lang=ja"
            },
            "id": "two-state-bo-cp-model",
            "image": {
              "caption": {
                "en": "Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
                "ja": "電子角と核座標を実際に結合した2準位模型を、短いNVEと核熱浴で比較します。 長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
              },
              "height": 640,
              "sha256": "cdd2033e650a54ceb9fb961b3717f7405b12d7fc6983891d03658f1e10a5df2b",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png",
              "width": 1600
            },
            "name": {
              "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
              "ja": "2準位模型のBO/CP型連成と短い核熱浴"
            },
            "note": {
              "en": "Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified.",
              "ja": "長時間第一原理NVE、一般の多軌道直交制約・SCF誤差、電子/核の一般熱浴、正準平衡・断熱分離・エルゴード性、実物質は未検証。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.55.2471",
          "https://www.quantum-espresso.org/Doc/INPUT_CP.html"
        ],
        "title": {
          "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
          "ja": "2準位模型のBO/CP型連成と短い核熱浴"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=en#two-state-bo-cp-ou-en-measurements",
          "ja": "/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja#two-state-bo-cp-ou-ja-measurements"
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
        "pointer": "/cases/119",
        "record_sha256": "050754f7fce54e0bb79bafbfa2bf02bb75cca6ff942b1089e62e9629591db5c6",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-quantum-small/#two-state-bo-cp-ou",
      "ja": "/numerical-methods-atlas/ja/read/validation-quantum-small/#two-state-bo-cp-ou"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"A two-state BO / CP-type model with a short nuclear thermostat coupling\". Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Reference type: semi-analytic. Model identifier: two-state-bo-cp-model. Reference formula: H(Q)=\\frac{kQ^2}{2}I+\\begin{pmatrix}-\\Delta&gQ\\\\gQ&\\Delta\\end{pmatrix},\\quad\\psi=(\\cos\\theta,\\sin\\theta)^T;\\quad E(Q,\\theta)=\\frac{kQ^2}{2}-\\Delta\\cos(2\\theta)+gQ\\sin(2\\theta),\\quad E_-(Q)=\\frac{kQ^2}{2}-\\sqrt{\\Delta^2+g^2Q^2};\\quad M\\ddot Q=-kQ-g\\sin(2\\theta),\\quad\\mu\\ddot\\theta=-2\\Delta\\sin(2\\theta)-2gQ\\cos(2\\theta);\\quad V^+=aV^-+\\sqrt{(T/M)(1-a^2)}\\,\\xi,\\quad a=e^{-\\gamma h},\\quad Q_{\\rm bath}=\\sum\\Delta K_{\\rm nuclear}. Published parameters: {\"case_id\": \"two-state-bo-cp-ou\", \"case_input_keys\": [\"md95\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/md95\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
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
      "title": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-two-state-bo-cp-ou"
    },
    "coverage": "Resource metadata for reference-solution two-state-bo-cp-ou. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_two_state_bo_cp_ou.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-two-state-bo-cp-ou-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"A two-state BO / CP-type model with a short nuclear thermostat coupling\". Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Reference type: semi-analytic. Model identifier: two-state-bo-cp-model. Reference formula: H(Q)=\\frac{kQ^2}{2}I+\\begin{pmatrix}-\\Delta&gQ\\\\gQ&\\Delta\\end{pmatrix},\\quad\\psi=(\\cos\\theta,\\sin\\theta)^T;\\quad E(Q,\\theta)=\\frac{kQ^2}{2}-\\Delta\\cos(2\\theta)+gQ\\sin(2\\theta),\\quad E_-(Q)=\\frac{kQ^2}{2}-\\sqrt{\\Delta^2+g^2Q^2};\\quad M\\ddot Q=-kQ-g\\sin(2\\theta),\\quad\\mu\\ddot\\theta=-2\\Delta\\sin(2\\theta)-2gQ\\cos(2\\theta);\\quad V^+=aV^-+\\sqrt{(T/M)(1-a^2)}\\,\\xi,\\quad a=e^{-\\gamma h},\\quad Q_{\\rm bath}=\\sum\\Delta K_{\\rm nuclear}. Published parameters: {\"case_id\": \"two-state-bo-cp-ou\", \"case_input_keys\": [\"md95\"], \"inputs_sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/md95\", \"member\": \"inputs.json\", \"registry_group\": \"quantum-small\", \"sha256\": \"36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "two-state-bo-cp-ou",
          "2準位模型のBO/CP型連成と短い核熱浴",
          "A two-state BO / CP-type model with a short nuclear thermostat coupling",
          "nma-reference-solution-two-state-bo-cp-ou"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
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
  "id": "nma-reference-solution-two-state-bo-cp-ou",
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
    "two-state-bo-cp-ou",
    "2準位模型のBO/CP型連成と短い核熱浴",
    "A two-state BO / CP-type model with a short nuclear thermostat coupling",
    "nma-reference-solution-two-state-bo-cp-ou"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-two-state-bo-cp-ou",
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

# A two-state BO / CP-type model with a short nuclear thermostat coupling

NaN metadata entry for the reference solution "A two-state BO / CP-type model with a short nuclear thermostat coupling". Actual coupled normalized electronic angle and nuclear coordinate, short NVE plus one nuclear OU trajectory. No first-principles/long NVE/canonical sampling/production CPMD. BO and mu.04 state comparisons use fixed4096/8192 RK4 companions; mu.01 receives energy checks only. Authored dimensionless model units with M=20 and angular fictitious mass mu=.04/.01; these are not cp.x emass units. Check energy gradients, fixed4096/8192 RK4 sensitivity, extended energy, OU heat bookkeeping and conditional temperature variance. Long first-principles NVE, general multi-orbital orthonormality/SCF errors, general electronic/nuclear baths, canonical equilibration, adiabatic/ergodic certification and materials remain unverified. Reference type: semi-analytic. Model identifier: two-state-bo-cp-model. Reference formula: H(Q)=\frac{kQ^2}{2}I+\begin{pmatrix}-\Delta&gQ\\gQ&\Delta\end{pmatrix},\quad\psi=(\cos\theta,\sin\theta)^T;\quad E(Q,\theta)=\frac{kQ^2}{2}-\Delta\cos(2\theta)+gQ\sin(2\theta),\quad E_-(Q)=\frac{kQ^2}{2}-\sqrt{\Delta^2+g^2Q^2};\quad M\ddot Q=-kQ-g\sin(2\theta),\quad\mu\ddot\theta=-2\Delta\sin(2\theta)-2gQ\cos(2\theta);\quad V^+=aV^-+\sqrt{(T/M)(1-a^2)}\,\xi,\quad a=e^{-\gamma h},\quad Q_{\rm bath}=\sum\Delta K_{\rm nuclear}. Published parameters: {"case_id": "two-state-bo-cp-ou", "case_input_keys": ["md95"], "inputs_sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/md95", "member": "inputs.json", "registry_group": "quantum-small", "sha256": "36f9b4b9293e5b34d554014134fbce6c31ec11a09a50d1bb5179e9dcb1cee21a", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/quantum-small/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-two-state-bo-cp-ou
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/119
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

2準位模型のBO/CP型連成と短い核熱浴



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
