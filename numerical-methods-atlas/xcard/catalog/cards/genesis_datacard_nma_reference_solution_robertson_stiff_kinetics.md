---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Robertson kinetics: initial stiffness and actual error\". A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. Reference type: numerical-reference. Model identifier: robertson-kinetics. Reference formula: \\dot y_1=-0.04y_1+10^4y_2y_3,\\quad\\dot y_2=-\\dot y_1-3\\!\\times\\!10^7y_2^2,\\quad\\dot y_3=3\\!\\times\\!10^7y_2^2;\\quad \\|r\\|_{w,\\infty}=\\max_i|r_i|/w_i,\\quad e_{\\rm dbl}=(y_{h/2,h/2}-y_h)/3. Published parameters: {\"case_id\": \"robertson-stiff-kinetics\", \"inputs_sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"public_inputs\": {\"edition\": \"2026-11-24-r2\", \"json_pointer\": \"/cases/robertson-stiff-kinetics\", \"member\": \"inputs.json\", \"registry_group\": \"ode-adaptivity\", \"sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json\"}}."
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
    "legacy_id": "robertson-stiff-kinetics",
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
      "en": "Robertson kinetics: initial stiffness and actual error",
      "ja": "Robertson反応系の初期剛性と実誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution robertson-stiff-kinetics. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs.",
          "ja": "無次元3成分、初期値(1,0,0)、T=.4。固定512/1024/2048刻みと2許容誤差の適応法で計8run。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Read the model, initial values and Jacobian in selected official source sections. The observed main URL is not an immutable release pin. Our T = 0.4 scope does not reproduce the original paper, the long 4e10 benchmark or its numerical tables.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-source-selected-functions",
            "role": "selected-source-formulation",
            "title": "Official SUNDIALS cvRoberts_dns model definition",
            "url": "https://raw.githubusercontent.com/LLNL/sundials/main/examples/cvode/serial/cvRoberts_dns.c"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Read selected fixed-version method, API, local-tolerance and termination sections. This is not a full audit of the original research papers.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-selected-source",
            "role": "selected-source-formulation",
            "title": "SciPy1.14.1 solve_ivp and selected official source",
            "url": "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html",
            "version": "1.14.1"
          }
        ],
        "components": [
          "state",
          "error",
          "invariants or residuals"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "system",
        "formula": "\\dot y_1=-0.04y_1+10^4y_2y_3,\\quad\\dot y_2=-\\dot y_1-3\\!\\times\\!10^7y_2^2,\\quad\\dot y_3=3\\!\\times\\!10^7y_2^2;\\quad \\|r\\|_{w,\\infty}=\\max_i|r_i|/w_i,\\quad e_{\\rm dbl}=(y_{h/2,h/2}-y_h)/3",
        "id": "robertson-stiff-kinetics",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "robertson-kinetics",
        "parameters": {
          "case_id": "robertson-stiff-kinetics",
          "inputs_sha256": "08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3",
          "public_inputs": {
            "edition": "2026-11-24-r2",
            "json_pointer": "/cases/robertson-stiff-kinetics",
            "member": "inputs.json",
            "registry_group": "ode-adaptivity",
            "sha256": "08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-ode-adaptivity/#robertson-stiff-kinetics",
          "ja": "/numerical-methods-atlas/ja/read/validation-ode-adaptivity/#robertson-stiff-kinetics"
        },
        "reference_scope": "Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=ja"
                },
                "id": "robertson-stiff-kinetics",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "bdf2",
                  "sdirk2",
                  "step-doubling",
                  "newton"
                ],
                "name": {
                  "en": "Robertson kinetics: initial stiffness and actual error",
                  "ja": "Robertson反応系の初期剛性と実誤差"
                },
                "scope": {
                  "en": "Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references.",
                  "ja": "短い固定区間でBDF2・SDIRK2・倍分割適応法を、資格済みRadau/BDF参照と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=ja"
                },
                "id": "robertson-conservation-dae",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "dae",
                  "backward-euler",
                  "newton"
                ],
                "name": {
                  "en": "Robertson conservation DAE and stored official IDA values",
                  "ja": "Robertson保存制約DAEと公式IDA保存値"
                },
                "scope": {
                  "en": "Compare the Robertson conservation DAE and full ODE on the same fixed time grids, with a separate check of stored official IDA values. The first retained run missed four original time-accuracy and refinement goals.",
                  "ja": "Robertsonの保存制約DAEと全ODEを同じ固定時間格子で比較し、公式IDA保存値を別に照合します。 初回は元の時間精度・細分化目標4件が未達でした。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/robertson-stiff-kinetics/?lang=ja"
            },
            "id": "robertson-stiff-kinetics",
            "image": {
              "caption": {
                "en": "Compare BDF2, SDIRK2 and adaptive step doubling on a short fixed interval against qualified Radau and BDF references. This preview reads saved numerical fields and references only. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                "ja": "短い固定区間でBDF2・SDIRK2・倍分割適応法を、資格済みRadau/BDF参照と比較します。 保存済みの数値場と参照を用いた図です。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
              },
              "height": 564,
              "sha256": "2bae45f251405e4aeb534a7bbc9bc52175dc62a9bf33d48e49a8a3a2105cab2a",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics-preview.png",
              "width": 1377
            },
            "name": {
              "en": "Robertson kinetics: ODE and conservation DAE",
              "ja": "Robertson反応系：ODEと保存則DAE"
            },
            "note": {
              "en": "Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound.",
              "ja": "保存/正値性は固定入力の観測で、一般的な保証ではありません。T=.4の短時間・標本時刻での精度であり、長時間化学精度や全時刻誤差上限は主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://raw.githubusercontent.com/LLNL/sundials/main/examples/cvode/serial/cvRoberts_dns.c",
          "https://docs.scipy.org/doc/scipy-1.14.1/reference/generated/scipy.integrate.solve_ivp.html"
        ],
        "title": {
          "en": "Robertson kinetics: initial stiffness and actual error",
          "ja": "Robertson反応系の初期剛性と実誤差"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=en#robertson-stiff-kinetics-en-measurements",
          "ja": "/numerical-methods-atlas/validation/robertson-stiff-kinetics/?lang=ja#robertson-stiff-kinetics-ja-measurements"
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
        "pointer": "/cases/93",
        "record_sha256": "f4b6fa8ab8f79d8d2c6584630835e3cb54ad21c9f473684bd34d8f75e5f9ba53",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-ode-adaptivity/#robertson-stiff-kinetics",
      "ja": "/numerical-methods-atlas/ja/read/validation-ode-adaptivity/#robertson-stiff-kinetics"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Robertson kinetics: initial stiffness and actual error\". A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. Reference type: numerical-reference. Model identifier: robertson-kinetics. Reference formula: \\dot y_1=-0.04y_1+10^4y_2y_3,\\quad\\dot y_2=-\\dot y_1-3\\!\\times\\!10^7y_2^2,\\quad\\dot y_3=3\\!\\times\\!10^7y_2^2;\\quad \\|r\\|_{w,\\infty}=\\max_i|r_i|/w_i,\\quad e_{\\rm dbl}=(y_{h/2,h/2}-y_h)/3. Published parameters: {\"case_id\": \"robertson-stiff-kinetics\", \"inputs_sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"public_inputs\": {\"edition\": \"2026-11-24-r2\", \"json_pointer\": \"/cases/robertson-stiff-kinetics\", \"member\": \"inputs.json\", \"registry_group\": \"ode-adaptivity\", \"sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json\"}}.",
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
      "title": "Robertson kinetics: initial stiffness and actual error",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-robertson-stiff-kinetics"
    },
    "coverage": "Resource metadata for reference-solution robertson-stiff-kinetics. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_robertson_stiff_kinetics.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-robertson-stiff-kinetics-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Robertson kinetics: initial stiffness and actual error\". A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. Reference type: numerical-reference. Model identifier: robertson-kinetics. Reference formula: \\dot y_1=-0.04y_1+10^4y_2y_3,\\quad\\dot y_2=-\\dot y_1-3\\!\\times\\!10^7y_2^2,\\quad\\dot y_3=3\\!\\times\\!10^7y_2^2;\\quad \\|r\\|_{w,\\infty}=\\max_i|r_i|/w_i,\\quad e_{\\rm dbl}=(y_{h/2,h/2}-y_h)/3. Published parameters: {\"case_id\": \"robertson-stiff-kinetics\", \"inputs_sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"public_inputs\": {\"edition\": \"2026-11-24-r2\", \"json_pointer\": \"/cases/robertson-stiff-kinetics\", \"member\": \"inputs.json\", \"registry_group\": \"ode-adaptivity\", \"sha256\": \"08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "robertson-stiff-kinetics",
          "Robertson反応系の初期剛性と実誤差",
          "Robertson kinetics: initial stiffness and actual error",
          "nma-reference-solution-robertson-stiff-kinetics"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Robertson kinetics: initial stiffness and actual error",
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
  "id": "nma-reference-solution-robertson-stiff-kinetics",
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
    "robertson-stiff-kinetics",
    "Robertson反応系の初期剛性と実誤差",
    "Robertson kinetics: initial stiffness and actual error",
    "nma-reference-solution-robertson-stiff-kinetics"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Robertson kinetics: initial stiffness and actual error",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-robertson-stiff-kinetics",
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

# Robertson kinetics: initial stiffness and actual error

NaN metadata entry for the reference solution "Robertson kinetics: initial stiffness and actual error". A nondimensional three-species system starts at (1, 0, 0) and ends at T = 0.4. The fixed methods use 512, 1024 and 2048 steps; two adaptive tolerance settings bring the total to eight runs. Check actual errors at 22 common times, mass and minimum values at every accepted state, true stage residuals, and actual RHS, Jacobian, factorization and linear-solve counts separately. Conservation and positivity are observations for these inputs, not universal guarantees. Accuracy is sampled on T <= 0.4; this does not validate long-time chemistry or an all-time error bound. Reference type: numerical-reference. Model identifier: robertson-kinetics. Reference formula: \dot y_1=-0.04y_1+10^4y_2y_3,\quad\dot y_2=-\dot y_1-3\!\times\!10^7y_2^2,\quad\dot y_3=3\!\times\!10^7y_2^2;\quad \|r\|_{w,\infty}=\max_i|r_i|/w_i,\quad e_{\rm dbl}=(y_{h/2,h/2}-y_h)/3. Published parameters: {"case_id": "robertson-stiff-kinetics", "inputs_sha256": "08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3", "public_inputs": {"edition": "2026-11-24-r2", "json_pointer": "/cases/robertson-stiff-kinetics", "member": "inputs.json", "registry_group": "ode-adaptivity", "sha256": "08841a5698329c02021434dc4f1784cb1dbbd428de7e493dda6a3014e85315d3", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/ode-adaptivity/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-robertson-stiff-kinetics
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/93
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Robertson反応系の初期剛性と実誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
