---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Index reduction, constraint drift and explicit stabilization for a pendulum\". m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. Qualify the Jacobi family against two independent angular ODE runs, then compare states, exact constraint laws and energy/work budgets. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim. Reference type: semi-analytic. Model identifier: constrained-pendulum. Reference formula: C=(q.q-1)/2, D=q.v, lambda=(v.v-q_y+2D+C)/(q.q);\\quad Cddot+2*Cdot+C=0; Wdot=-lambda*(q.v). Published parameters: {\"case_id\": \"high-index-pendulum\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/high-index-pendulum\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}."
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
    "legacy_id": "high-index-pendulum",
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
      "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
      "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution high-index-pendulum. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity.",
          "ja": "m=L=g=1、初期角0.7、初期角速度0。非整合制御では半径方向速度を明示的に加えます。"
        },
        "bounds": [],
        "citations": [
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Selected pendulum formulas, phase and modulus convention. Authored Cartesian conversion uses K-t; SciPy takes parameter m=k². No full chapter reading claimed.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-reference-selected-equations",
            "role": "selected-source-formulation",
            "title": "NIST DLMF section22.19(i), pendulum",
            "url": "https://dlmf.nist.gov/22.19"
          },
          {
            "accessed_on": "2026-11-24",
            "full_text_read_by_integration_author": false,
            "note": "Selected AGM/K identity; independent Decimal Machin pi and sine with explicit finite remainders qualify a single fixed modulus.",
            "publication_year": null,
            "publication_year_display": "n.d.",
            "review_level": "official-reference-selected-equations",
            "role": "selected-source-formulation",
            "title": "NIST DLMF section19.8(i), arithmetic-geometric mean",
            "url": "https://dlmf.nist.gov/19.8"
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
        "formula": "C=(q.q-1)/2, D=q.v, lambda=(v.v-q_y+2D+C)/(q.q);\\quad Cddot+2*Cdot+C=0; Wdot=-lambda*(q.v)",
        "id": "high-index-pendulum",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "constrained-pendulum",
        "parameters": {
          "case_id": "high-index-pendulum",
          "inputs_sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275",
          "public_inputs": {
            "edition": "2026-11-24",
            "json_pointer": "/high-index-pendulum",
            "member": "inputs.json",
            "registry_group": "dae-controls",
            "sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json"
          }
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-dae-controls/#high-index-pendulum",
          "ja": "/numerical-methods-atlas/ja/read/validation-dae-controls/#high-index-pendulum"
        },
        "reference_scope": "Qualify the Jacobi family against two independent angular ODE runs, then compare states, exact constraint laws and energy/work budgets. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja"
                },
                "id": "high-index-pendulum",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "dae",
                  "rk4"
                ],
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "scope": {
                  "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts.",
                  "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja"
                },
                "id": "shake-rattle-pendulum",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "shake",
                  "rattle"
                ],
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "scope": {
                  "en": "Ten fixed pendulum evolutions distinguish position constraints, full-time tangent momentum and interior centered momentum.",
                  "ja": "単振り子の10固定軌道で、位置拘束、全時刻の接線運動量と内部点の中心化運動量を区別します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=ja"
            },
            "id": "high-index-pendulum",
            "image": {
              "caption": {
                "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts. Drawn from saved arrays. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。 保存配列から作図。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
              },
              "height": 424,
              "sha256": "5c9e7d6c1ffbdaac74b1ffd39702ac14caa6e17bf75d338359671bc5594a91a8",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum-preview.png",
              "width": 1090
            },
            "name": {
              "en": "Constrained planar pendulum",
              "ja": "拘束付き振り子"
            },
            "note": {
              "en": "No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
              "ja": "投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://dlmf.nist.gov/22.19",
          "https://dlmf.nist.gov/19.8"
        ],
        "title": {
          "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
          "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/high-index-pendulum/?lang=en#high-index-pendulum-en-measurements",
          "ja": "/numerical-methods-atlas/validation/high-index-pendulum/?lang=ja#high-index-pendulum-ja-measurements"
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
        "pointer": "/cases/100",
        "record_sha256": "bb680942349b7cecdf4329255a50aeaff9c8491043ce9d92aedca7a62580460f",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-dae-controls/#high-index-pendulum",
      "ja": "/numerical-methods-atlas/ja/read/validation-dae-controls/#high-index-pendulum"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Index reduction, constraint drift and explicit stabilization for a pendulum\". m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. Qualify the Jacobi family against two independent angular ODE runs, then compare states, exact constraint laws and energy/work budgets. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim. Reference type: semi-analytic. Model identifier: constrained-pendulum. Reference formula: C=(q.q-1)/2, D=q.v, lambda=(v.v-q_y+2D+C)/(q.q);\\quad Cddot+2*Cdot+C=0; Wdot=-lambda*(q.v). Published parameters: {\"case_id\": \"high-index-pendulum\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/high-index-pendulum\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}.",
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
      "title": "Index reduction, constraint drift and explicit stabilization for a pendulum",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-high-index-pendulum"
    },
    "coverage": "Resource metadata for reference-solution high-index-pendulum. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_high_index_pendulum.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-high-index-pendulum-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Index reduction, constraint drift and explicit stabilization for a pendulum\". m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. Qualify the Jacobi family against two independent angular ODE runs, then compare states, exact constraint laws and energy/work budgets. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim. Reference type: semi-analytic. Model identifier: constrained-pendulum. Reference formula: C=(q.q-1)/2, D=q.v, lambda=(v.v-q_y+2D+C)/(q.q);\\quad Cddot+2*Cdot+C=0; Wdot=-lambda*(q.v). Published parameters: {\"case_id\": \"high-index-pendulum\", \"inputs_sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"public_inputs\": {\"edition\": \"2026-11-24\", \"json_pointer\": \"/high-index-pendulum\", \"member\": \"inputs.json\", \"registry_group\": \"dae-controls\", \"sha256\": \"f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275\", \"url\": \"https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json\"}}.",
        "keywords": [
          "reference-solution",
          "high-index-pendulum",
          "振り子の指数低減・拘束ドリフト・明示安定化",
          "Index reduction, constraint drift and explicit stabilization for a pendulum",
          "nma-reference-solution-high-index-pendulum"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Index reduction, constraint drift and explicit stabilization for a pendulum",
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
  "id": "nma-reference-solution-high-index-pendulum",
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
    "high-index-pendulum",
    "振り子の指数低減・拘束ドリフト・明示安定化",
    "Index reduction, constraint drift and explicit stabilization for a pendulum",
    "nma-reference-solution-high-index-pendulum"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Index reduction, constraint drift and explicit stabilization for a pendulum",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-high-index-pendulum",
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

# Index reduction, constraint drift and explicit stabilization for a pendulum

NaN metadata entry for the reference solution "Index reduction, constraint drift and explicit stabilization for a pendulum". m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. Qualify the Jacobi family against two independent angular ODE runs, then compare states, exact constraint laws and energy/work budgets. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim. Reference type: semi-analytic. Model identifier: constrained-pendulum. Reference formula: C=(q.q-1)/2, D=q.v, lambda=(v.v-q_y+2D+C)/(q.q);\quad Cddot+2*Cdot+C=0; Wdot=-lambda*(q.v). Published parameters: {"case_id": "high-index-pendulum", "inputs_sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275", "public_inputs": {"edition": "2026-11-24", "json_pointer": "/high-index-pendulum", "member": "inputs.json", "registry_group": "dae-controls", "sha256": "f2fe378da0eba05ddb47e8333f6b00b1effbf83e22b13fc8e1ad6079338cb275", "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/inputs.json"}}.

## Identity and scope

- Card ID: nma-reference-solution-high-index-pendulum
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/100
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

振り子の指数低減・拘束ドリフト・明示安定化



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
