---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Robertson conservation DAE and stored official IDA values\". Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. Reference type: numerical-reference. Model identifier: robertson-kinetics. Reference formula: F1=ydot1+0.04*y1-1e4*y2*y3; F2=ydot2-0.04*y1+1e4*y2*y3+3e7*y2^2; F3=y1+y2+y3-1;\\quad M=diag(1,1,0). Published parameters: {\"case_id\": \"robertson-conservation-dae\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/robertson-conservation-dae\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}."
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
    "legacy_id": "robertson-conservation-dae",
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
      "en": "Robertson conservation DAE and stored official IDA values",
      "ja": "Robertson保存制約DAEと公式IDA保存値"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution robertson-conservation-dae. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct.",
          "ja": "モデル時間0から4。中間種と残差の尺度は1e-4。公式印字値の丸め幅と数値誤差を区別します。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Read residual/Jacobian, initialization, tolerances and print format. Own first two residual rows have opposite sign and the same zero set.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-source-selected-functions",
            "role": "selected-source-formulation",
            "title": "SUNDIALS v7.1.1 idaRoberts_dns example",
            "url": "https://github.com/LLNL/sundials/blob/v7.1.1/examples/ida/serial/idaRoberts_dns.c"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Selected printed t=0.4 and4 values only, with Decimal rounding intervals. These approximate IDA values are not exact truth; no IDA run is performed here.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-stored-output-selected-rows",
            "role": "selected-source-formulation",
            "title": "Stored official v7.1.1 IDA Robertson output",
            "url": "https://github.com/LLNL/sundials/blob/v7.1.1/examples/ida/serial/idaRoberts_dns.out"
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
        "formula": "F1=ydot1+0.04*y1-1e4*y2*y3; F2=ydot2-0.04*y1+1e4*y2*y3+3e7*y2^2; F3=y1+y2+y3-1;\\quad M=diag(1,1,0)",
        "id": "robertson-conservation-dae",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "robertson-kinetics",
        "parameters": {
          "case_id": "robertson-conservation-dae",
          "inputs_sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275",
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/robertson-conservation-dae",
            "member": "inputs.json",
            "registry_group": "dae-controls",
            "sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-dae-controls/#robertson-conservation-dae",
          "ja": "/numerical-methods-atlas/ja/read/validation-dae-controls/#robertson-conservation-dae"
        },
        "reference_scope": "Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule.",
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
              "en": "Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule.",
              "ja": "公式SUNDIALS v7.1.1の2印字行のみ。IDAの新規実行0、長時間の化学精度や一般DAE性能は扱いません。 この固定時間格子の漸近収束や元精度目標の全合格は主張しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://github.com/LLNL/sundials/blob/v7.1.1/examples/ida/serial/idaRoberts_dns.c",
          "https://github.com/LLNL/sundials/blob/v7.1.1/examples/ida/serial/idaRoberts_dns.out"
        ],
        "title": {
          "en": "Robertson conservation DAE and stored official IDA values",
          "ja": "Robertson保存制約DAEと公式IDA保存値"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=en#robertson-conservation-dae-en-measurements",
          "ja": "/numerical-methods-atlas/validation/robertson-conservation-dae/?lang=ja#robertson-conservation-dae-ja-measurements"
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
        "pointer": "/cases/99",
        "record_sha256": "bc1b587dda1f000b575188c143bfe3fd5b3fc00c0116e4703b4a7ab58f5191d0",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-dae-controls/#robertson-conservation-dae",
      "ja": "/numerical-methods-atlas/ja/read/validation-dae-controls/#robertson-conservation-dae"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Robertson conservation DAE and stored official IDA values\". Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. Reference type: numerical-reference. Model identifier: robertson-kinetics. Reference formula: F1=ydot1+0.04*y1-1e4*y2*y3; F2=ydot2-0.04*y1+1e4*y2*y3+3e7*y2^2; F3=y1+y2+y3-1;\\quad M=diag(1,1,0). Published parameters: {\"case_id\": \"robertson-conservation-dae\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/robertson-conservation-dae\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}.",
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
      "title": "Robertson conservation DAE and stored official IDA values",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-robertson-conservation-dae"
    },
    "coverage": "Resource metadata for reference-solution robertson-conservation-dae. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_robertson_conservation_dae.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-robertson-conservation-dae-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Robertson conservation DAE and stored official IDA values\". Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. Reference type: numerical-reference. Model identifier: robertson-kinetics. Reference formula: F1=ydot1+0.04*y1-1e4*y2*y3; F2=ydot2-0.04*y1+1e4*y2*y3+3e7*y2^2; F3=y1+y2+y3-1;\\quad M=diag(1,1,0). Published parameters: {\"case_id\": \"robertson-conservation-dae\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/robertson-conservation-dae\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "robertson-conservation-dae",
          "Robertson保存制約DAEと公式IDA保存値",
          "Robertson conservation DAE and stored official IDA values",
          "nma-reference-solution-robertson-conservation-dae"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Robertson conservation DAE and stored official IDA values",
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
  "id": "nma-reference-solution-robertson-conservation-dae",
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
    "robertson-conservation-dae",
    "Robertson保存制約DAEと公式IDA保存値",
    "Robertson conservation DAE and stored official IDA values",
    "nma-reference-solution-robertson-conservation-dae"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Robertson conservation DAE and stored official IDA values",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-robertson-conservation-dae",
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

# Robertson conservation DAE and stored official IDA values

NaN metadata entry for the reference solution "Robertson conservation DAE and stored official IDA values". Model time zero to four; the intermediate-species state and residual scale is 1e-4. Printing intervals and numerical errors are distinct. Evaluate all 39 original targets, retaining the four unmet accuracy/refinement goals as study outcomes. The other 35 requirements, independent references and faithful saved-array recomputation remain mandatory. Only two official SUNDIALS v7.1.1 printed rows; zero new IDA executions, with no long-time chemistry or general DAE-performance claim. No asymptotic-convergence or all-original-accuracy-goals claim is made for this fixed schedule. Reference type: numerical-reference. Model identifier: robertson-kinetics. Reference formula: F1=ydot1+0.04*y1-1e4*y2*y3; F2=ydot2-0.04*y1+1e4*y2*y3+3e7*y2^2; F3=y1+y2+y3-1;\quad M=diag(1,1,0). Published parameters: {"case_id": "robertson-conservation-dae", "inputs_sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275", "public_inputs": {"edition": "2026-11-24", "json_pointer": "/robertson-conservation-dae", "member": "inputs.json", "registry_group": "dae-controls", "sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-robertson-conservation-dae
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/99
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Robertson保存制約DAEと公式IDA保存値



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
