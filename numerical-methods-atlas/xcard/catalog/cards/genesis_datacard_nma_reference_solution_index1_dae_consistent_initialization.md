---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Consistent initialization and discrete residuals for an index-one DAE\". Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Model identifier: index-one-dae. Reference formula: F1=ydot+y-z+exp(-2t/3), F2=z^3-y^2;\\quad y=exp(-t), z=exp(-2t/3). Published parameters: {\"case_id\": \"index1-dae-consistent-initialization\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/index1-dae-consistent-initialization\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "index1-dae-consistent-initialization",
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
      "en": "Consistent initialization and discrete residuals for an index-one DAE",
      "ja": "index-1 DAEの整合初期化と離散残差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution index1-dae-consistent-initialization. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm.",
          "ja": "無次元・正枝。微分行と代数行の尺度はそれぞれ1で、最大ノルムを用います。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Residual form, BDF/Newton and consistent initialization sections selected. Section5.2 is not an IDA version. This authored MMS/BE solver is not IDA.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-documentation-selected-equations",
            "role": "selected-source-formulation",
            "title": "SUNDIALS v7.1.1 IDA mathematics, section 5.2",
            "url": "https://sundials.readthedocs.io/en/v7.1.1/ida/Mathematics_link.html"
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
        "formula": "F1=ydot+y-z+exp(-2t/3), F2=z^3-y^2;\\quad y=exp(-t), z=exp(-2t/3)",
        "id": "index1-dae-consistent-initialization",
        "kind": "manufactured",
        "kind_label": {
          "en": "Manufactured solution",
          "ja": "製造解"
        },
        "model": "index-one-dae",
        "parameters": {
          "case_id": "index1-dae-consistent-initialization",
          "inputs_sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275",
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/index1-dae-consistent-initialization",
            "member": "inputs.json",
            "registry_group": "dae-controls",
            "sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-dae-controls/#index1-dae-consistent-initialization",
          "ja": "/numerical-methods-atlas/ja/read/validation-dae-controls/#index1-dae-consistent-initialization"
        },
        "reference_scope": "Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/index1-dae-consistent-initialization/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/index1-dae-consistent-initialization/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=ja"
                },
                "id": "index1-dae-consistent-initialization",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "dae",
                  "backward-euler",
                  "newton"
                ],
                "name": {
                  "en": "Consistent initialization and discrete residuals for an index-one DAE",
                  "ja": "index-1 DAEの整合初期化と離散残差"
                },
                "scope": {
                  "en": "Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch.",
                  "ja": "既知の正枝を持つindex-1 DAEで初期化と後退Eulerの誤差・残差を分離します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/index1-dae-consistent-initialization/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/index1-dae-consistent-initialization/?lang=ja"
            },
            "id": "index1-dae-consistent-initialization",
            "image": {
              "caption": {
                "en": "Separate initialization, backward-Euler error and residuals on a known positive index-one DAE branch. Drawn from saved arrays. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                "ja": "既知の正枝を持つindex-1 DAEで初期化と後退Eulerの誤差・残差を分離します。 保存配列から作図。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
              },
              "height": 424,
              "sha256": "a29de45d4d64534b80d906f4bf8eff1f8966e27d964addf5d58ffd2f8c3c175d",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization-preview.png",
              "width": 1090
            },
            "name": {
              "en": "Consistent initialization and discrete residuals for an index-one DAE",
              "ja": "index-1 DAEの整合初期化と離散残差"
            },
            "note": {
              "en": "One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification.",
              "ja": "単一の製造正枝・固定BE計算です。IDA実行や一般DAEソルバーの検証ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://sundials.readthedocs.io/en/v7.1.1/ida/Mathematics_link.html"
        ],
        "title": {
          "en": "Consistent initialization and discrete residuals for an index-one DAE",
          "ja": "index-1 DAEの整合初期化と離散残差"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=en#index1-dae-consistent-initialization-en-measurements",
          "ja": "/numerical-methods-atlas/validation/index1-dae-consistent-initialization/?lang=ja#index1-dae-consistent-initialization-ja-measurements"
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
        "pointer": "/cases/98",
        "record_sha256": "4994f5c8442a9c537e53baa46b386784b198b2375015c1f0c5f1571bacaa7db8",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-dae-controls/#index1-dae-consistent-initialization",
      "ja": "/numerical-methods-atlas/ja/read/validation-dae-controls/#index1-dae-consistent-initialization"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Consistent initialization and discrete residuals for an index-one DAE\". Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Model identifier: index-one-dae. Reference formula: F1=ydot+y-z+exp(-2t/3), F2=z^3-y^2;\\quad y=exp(-t), z=exp(-2t/3). Published parameters: {\"case_id\": \"index1-dae-consistent-initialization\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/index1-dae-consistent-initialization\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}.",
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
      "title": "Consistent initialization and discrete residuals for an index-one DAE",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-index1-dae-consistent-initialization"
    },
    "coverage": "Resource metadata for reference-solution index1-dae-consistent-initialization. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_index1_dae_consistent_initialization.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-index1-dae-consistent-initialization-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Consistent initialization and discrete residuals for an index-one DAE\". Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Model identifier: index-one-dae. Reference formula: F1=ydot+y-z+exp(-2t/3), F2=z^3-y^2;\\quad y=exp(-t), z=exp(-2t/3). Published parameters: {\"case_id\": \"index1-dae-consistent-initialization\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/index1-dae-consistent-initialization\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "index1-dae-consistent-initialization",
          "index-1 DAEの整合初期化と離散残差",
          "Consistent initialization and discrete residuals for an index-one DAE",
          "nma-reference-solution-index1-dae-consistent-initialization"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Consistent initialization and discrete residuals for an index-one DAE",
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
  "id": "nma-reference-solution-index1-dae-consistent-initialization",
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
    "index1-dae-consistent-initialization",
    "index-1 DAEの整合初期化と離散残差",
    "Consistent initialization and discrete residuals for an index-one DAE",
    "nma-reference-solution-index1-dae-consistent-initialization"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Consistent initialization and discrete residuals for an index-one DAE",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-index1-dae-consistent-initialization",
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

# Consistent initialization and discrete residuals for an index-one DAE

NaN metadata entry for the reference solution "Consistent initialization and discrete residuals for an index-one DAE". Dimensionless positive branch; differential and algebraic row scales are both one, with the maximum norm. Compare independent Decimal manufactured states, three discrete roots and three fixed grids, checking first-order error and the algebraic constraint. One authored positive branch and fixed BE runs; no IDA execution or general DAE-solver qualification. Model identifier: index-one-dae. Reference formula: F1=ydot+y-z+exp(-2t/3), F2=z^3-y^2;\quad y=exp(-t), z=exp(-2t/3). Published parameters: {"case_id": "index1-dae-consistent-initialization", "inputs_sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275", "public_inputs": {"edition": "2026-11-24", "json_pointer": "/index1-dae-consistent-initialization", "member": "inputs.json", "registry_group": "dae-controls", "sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-index1-dae-consistent-initialization
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/98
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

index-1 DAEの整合初期化と離散残差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
