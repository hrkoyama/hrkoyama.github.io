---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Hodgkin–Huxley: clamps, rest and firing\". Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. ms, mV, microampere/cm², 6.3°C; dimensionless gates. Spatially uniform single membrane; voltage clamp or segment-current initial-value problem. Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed. Reference type: semi-analytic. Model identifier: bio-hodgkin-huxley. Reference formula: C_m\\dot V=I-g_{Na}m^3h(V-E_{Na})-g_Kn^4(V-E_K)-g_L(V-E_L);\\quad \\dot z=\\alpha_z(V)(1-z)-\\beta_z(V)z. Published parameters: {\"case_id\": \"hodgkin-huxley-controls\", \"case_input_keys\": [\"HH\", \"HH_reference_rows\"], \"inputs_sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/HH\", \"member\": \"inputs.json\", \"registry_group\": \"biology-ode-controls\", \"sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json\"}}."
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
    "legacy_id": "hodgkin-huxley-controls",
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
      "en": "Hodgkin–Huxley: clamps, rest and firing",
      "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution hodgkin-huxley-controls. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. ms, mV, microampere/cm², 6.3°C; dimensionless gates. Spatially uniform single membrane; voltage clamp or segment-current initial-value problem.",
          "ja": "6.3°C、NEURON8.2.6の解析的な絶対電位規約を固定し、時間ms・電位mV・電流密度μA/cm²を用います。4固定電位、3刻み、20msの静止と10–11msの電流パルスを比較。ゲートは無次元で、空間一様な1細胞膜の電位固定または区分電流の初期値問題です。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-25",
            "full_text_read_by_integration_author": false,
            "note": "Selected convention7–11, physical units/current35–67 and exact analytic rates88–120. Source TABLE/cnexp is not reproduced.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "read_scope": "Selected convention7–11, physical units/current35–67 and exact analytic rates88–120. Source TABLE/cnexp is not reproduced.",
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "role": "model-or-reference-source",
            "title": "NEURON8.2.6 analytic hh.mod",
            "unread_limits": "Original HH1952 full body; no original-paper figure reproduction claim.",
            "url": "https://raw.githubusercontent.com/neuronsimulator/nrn/8.2.6/src/nrnoc/hh.mod",
            "year_role": "not-inferred"
          }
        ],
        "components": [
          "saved numerical state",
          "independent exact or numerical reference",
          "errors and original study goals"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "system",
        "formula": "C_m\\dot V=I-g_{Na}m^3h(V-E_{Na})-g_Kn^4(V-E_K)-g_L(V-E_L);\\quad \\dot z=\\alpha_z(V)(1-z)-\\beta_z(V)z",
        "id": "hodgkin-huxley-controls",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "bio-hodgkin-huxley",
        "parameters": {
          "case_id": "hodgkin-huxley-controls",
          "case_input_keys": [
            "HH",
            "HH_reference_rows"
          ],
          "inputs_sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8",
          "public_inputs": {
            "edition": "2026-11-25",
            "json_pointer": "/HH",
            "member": "inputs.json",
            "registry_group": "biology-ode-controls",
            "sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-biology-ode-controls/#hodgkin-huxley-controls",
          "ja": "/numerical-methods-atlas/ja/read/validation-biology-ode-controls/#hodgkin-huxley-controls"
        },
        "reference_scope": "Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hodgkin-huxley-controls/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hodgkin-huxley-controls/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=ja"
                },
                "id": "hodgkin-huxley-controls",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "rk4",
                  "rk45"
                ],
                "name": {
                  "en": "Hodgkin–Huxley: clamps, rest and firing",
                  "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
                },
                "scope": {
                  "en": "Compare analytic clamp gates and a four-state system with segment-owned current.",
                  "ja": "固定電位の解析ゲート解と、区分電流下の4状態系を照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hodgkin-huxley-controls/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/hodgkin-huxley-controls/?lang=ja"
            },
            "id": "hodgkin-huxley-controls",
            "image": {
              "caption": {
                "en": "Compare analytic clamp gates and a four-state system with segment-owned current. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed.",
                "ja": "固定電位の解析ゲート解と、区分電流下の4状態系を照合します。 1細胞膜の教育例です。元論文の電位規約、TABLE/cnexp実装、ケーブル伝播や生体実測の再現とは呼びません。区間内に括れない発火は捏造せず、静止根の一意性・区間Hurwitz安定性は主張しません。"
              },
              "height": 667,
              "sha256": "103d53258302f2855b7c7c9cca7840245a257909ca12163e8cd7a4d972a5871a",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png",
              "width": 1624
            },
            "name": {
              "en": "Hodgkin–Huxley: clamps, rest and firing",
              "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
            },
            "note": {
              "en": "This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed.",
              "ja": "1細胞膜の教育例です。元論文の電位規約、TABLE/cnexp実装、ケーブル伝播や生体実測の再現とは呼びません。区間内に括れない発火は捏造せず、静止根の一意性・区間Hurwitz安定性は主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://raw.githubusercontent.com/neuronsimulator/nrn/8.2.6/src/nrnoc/hh.mod"
        ],
        "title": {
          "en": "Hodgkin–Huxley: clamps, rest and firing",
          "ja": "Hodgkin–Huxley：電位固定・静止平衡・発火"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=en#hodgkin-huxley-controls-en-measurements",
          "ja": "/numerical-methods-atlas/validation/hodgkin-huxley-controls/?lang=ja#hodgkin-huxley-controls-ja-measurements"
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
        "pointer": "/cases/126",
        "record_sha256": "b55c157a52c43d79489ec9d04e2434ee92f9005e08635a0f9ca70d8d25b79358",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-biology-ode-controls/#hodgkin-huxley-controls",
      "ja": "/numerical-methods-atlas/ja/read/validation-biology-ode-controls/#hodgkin-huxley-controls"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Hodgkin–Huxley: clamps, rest and firing\". Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. ms, mV, microampere/cm², 6.3°C; dimensionless gates. Spatially uniform single membrane; voltage clamp or segment-current initial-value problem. Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed. Reference type: semi-analytic. Model identifier: bio-hodgkin-huxley. Reference formula: C_m\\dot V=I-g_{Na}m^3h(V-E_{Na})-g_Kn^4(V-E_K)-g_L(V-E_L);\\quad \\dot z=\\alpha_z(V)(1-z)-\\beta_z(V)z. Published parameters: {\"case_id\": \"hodgkin-huxley-controls\", \"case_input_keys\": [\"HH\", \"HH_reference_rows\"], \"inputs_sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/HH\", \"member\": \"inputs.json\", \"registry_group\": \"biology-ode-controls\", \"sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json\"}}.",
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
      "title": "Hodgkin–Huxley: clamps, rest and firing",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-hodgkin-huxley-controls"
    },
    "coverage": "Resource metadata for reference-solution hodgkin-huxley-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_hodgkin_huxley_controls.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-hodgkin-huxley-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Hodgkin–Huxley: clamps, rest and firing\". Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. ms, mV, microampere/cm², 6.3°C; dimensionless gates. Spatially uniform single membrane; voltage clamp or segment-current initial-value problem. Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed. Reference type: semi-analytic. Model identifier: bio-hodgkin-huxley. Reference formula: C_m\\dot V=I-g_{Na}m^3h(V-E_{Na})-g_Kn^4(V-E_K)-g_L(V-E_L);\\quad \\dot z=\\alpha_z(V)(1-z)-\\beta_z(V)z. Published parameters: {\"case_id\": \"hodgkin-huxley-controls\", \"case_input_keys\": [\"HH\", \"HH_reference_rows\"], \"inputs_sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"public_inputs\": {\"edition\": \"2026-11-25\", \"json_pointer\": \"/HH\", \"member\": \"inputs.json\", \"registry_group\": \"biology-ode-controls\", \"sha256\": \"f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "hodgkin-huxley-controls",
          "Hodgkin–Huxley：電位固定・静止平衡・発火",
          "Hodgkin–Huxley: clamps, rest and firing",
          "nma-reference-solution-hodgkin-huxley-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Hodgkin–Huxley: clamps, rest and firing",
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
  "id": "nma-reference-solution-hodgkin-huxley-controls",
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
    "hodgkin-huxley-controls",
    "Hodgkin–Huxley：電位固定・静止平衡・発火",
    "Hodgkin–Huxley: clamps, rest and firing",
    "nma-reference-solution-hodgkin-huxley-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Hodgkin–Huxley: clamps, rest and firing",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-hodgkin-huxley-controls",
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

# Hodgkin–Huxley: clamps, rest and firing

NaN metadata entry for the reference solution "Hodgkin–Huxley: clamps, rest and firing". Fix6.3°C and the NEURON8.2.6 analytic absolute-voltage convention in ms/mV/µA cm⁻². Use four clamp voltages, three steps, a20ms rest and a10–11ms pulse. ms, mV, microampere/cm², 6.3°C; dimensionless gates. Spatially uniform single membrane; voltage clamp or segment-current initial-value problem. Retain errors over all accepted times, voltage/gate ranges and Hermite firing events from fresh accepted-endpoint derivatives. Preserve the original1e-8clamp goal even when unmet. This educational membrane model does not reproduce the original voltage convention, TABLE/cnexp, cable propagation or measured physiology. Missing/unresolved events remain explicit; rest-root uniqueness and interval-Hurwitz stability are unclaimed. Reference type: semi-analytic. Model identifier: bio-hodgkin-huxley. Reference formula: C_m\dot V=I-g_{Na}m^3h(V-E_{Na})-g_Kn^4(V-E_K)-g_L(V-E_L);\quad \dot z=\alpha_z(V)(1-z)-\beta_z(V)z. Published parameters: {"case_id": "hodgkin-huxley-controls", "case_input_keys": ["HH", "HH_reference_rows"], "inputs_sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8", "public_inputs": {"edition": "2026-11-25", "json_pointer": "/HH", "member": "inputs.json", "registry_group": "biology-ode-controls", "sha256": "f15bd046bb65798a49c2e1f5ef75e7aedfb23a7aec0c09f2d11cec5a3a6b58a8", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/biology-ode-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-hodgkin-huxley-controls
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/126
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Hodgkin–Huxley：電位固定・静止平衡・発火



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
