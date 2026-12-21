---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Su–Olson1996 diffusion: pinned independent integral evaluator\". Half-space Marshak diffusion with zero initial radiation/material variables and epsilon1. Direct dimensionless evaluator; no ambiguous physical mass-opacity wrapper convention. Pinned official ExactPack1.7.5 implementation of independent1996diffusion integrals. Selected original/tighter evaluator sensitivities plus independent PDE/Robin residuals and transport-table controls jointly passed54checks. Finite numerical integral reference,not a rigorous quadrature bound. Original1996full text is unread; this is not the1997transport oracle. Reference type: semi-analytic. Model identifier: non-equilibrium-diffusion-exchange. Reference formula: epsilon*u_tau-u_xx=v-u; v_tau=u-v; u(0,tau)-2/sqrt(3)*u_x(0,tau)=1; u(infinity,tau)=0; epsilon*u+v is the capacity-weighted total. Published parameters: {\"epsilon\": 1.0, \"epsilon_definition\": \"4a/alpha\", \"nonunit_capacity_controls\": [0.25, 2.0], \"physical_material_energy\": \"v/epsilon times E0\", \"reference_times\": [0.1, 1.0, 3.0], \"tau_definition\": \"epsilon*c*kappa*t\", \"x_definition\": \"sqrt(3)*kappa*z\"}."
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
    "legacy_id": "su-olson-diffusion1996",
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
      "en": "Su–Olson1996 diffusion: pinned independent integral evaluator",
      "ja": "Su–Olson1996拡散：固定版の独立積分評価関数"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution su-olson-diffusion1996. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Half-space Marshak diffusion with zero initial radiation/material variables and epsilon1. Direct dimensionless evaluator; no ambiguous physical mass-opacity wrapper convention.",
          "ja": "初期の輻射・物質変数が0、ε=1の半無限Marshak拡散です。無次元評価関数を直接用い、物理単位の質量吸収係数ラッパーに起因する曖昧な規約は持ち込みません。"
        },
        "bounds": [
          [
            0.0,
            16.0
          ]
        ],
        "citations": [
          {
            "note": "Publisher abstract and bibliographic metadata read; original full text/equations/tables unavailable and not directly checked. Diffusion is distinct from the1997transport problem.",
            "role": "original-problem",
            "title": "B. Su and G. L. Olson (1996), Benchmark results for the non-equilibrium Marshak diffusion problem, JQSRT56(3),337–351",
            "url": "https://doi.org/10.1016/0022-4073(96)84524-9"
          },
          {
            "note": "Bibliographic software credit,recorded separately from Su–Olson1996 and the pinned executed source. Full software paper is not claimed read.",
            "role": "reference-software-paper",
            "title": "J. Thrussell and J. M. Ferguson (2023), ExactPack: A python library of exact analytic solutions, SoftwareX24,101560",
            "url": "https://doi.org/10.1016/j.softx.2023.101560"
          },
          {
            "note": "All55documentation,41wrapper and348Timmes module lines read. Execute nondimensional usolution/vsolution serially; qualify selected original/tight integrals against sensitivity,PDE and Robin checks. No primary solver shares this evaluator. Full ExactPack/base/library audit is not claimed.",
            "role": "executed-reference-implementation",
            "title": "LANL ExactPack1.7.5, pinned SuOlson/Timmes evaluator",
            "url": "https://github.com/lanl/ExactPack/tree/8718b61f281a9744ea7a3820c51800915e4636e9/exactpack/solvers/suolson"
          },
          {
            "note": "Actual license text read and retained as exactpack-LICENSE.txt with redistributed inert source snapshots.",
            "role": "reference-source-license",
            "title": "LANL ExactPack pinned BSD-3-Clause license",
            "url": "https://github.com/lanl/ExactPack/blob/8718b61f281a9744ea7a3820c51800915e4636e9/LICENSE.txt"
          }
        ],
        "components": [
          "radiation u",
          "material variable v"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "epsilon*u_tau-u_xx=v-u; v_tau=u-v; u(0,tau)-2/sqrt(3)*u_x(0,tau)=1; u(infinity,tau)=0; epsilon*u+v is the capacity-weighted total.",
        "id": "su-olson-diffusion1996",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "non-equilibrium-diffusion-exchange",
        "parameters": {
          "epsilon": 1.0,
          "epsilon_definition": "4a/alpha",
          "nonunit_capacity_controls": [
            0.25,
            2.0
          ],
          "physical_material_energy": "v/epsilon times E0",
          "reference_times": [
            0.1,
            1.0,
            3.0
          ],
          "tau_definition": "epsilon*c*kappa*t",
          "x_definition": "sqrt(3)*kappa*z"
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-radiation-matter/#su-olson-diffusion1996",
          "ja": "/numerical-methods-atlas/ja/read/validation-radiation-matter/#su-olson-diffusion1996"
        },
        "reference_scope": "Pinned official ExactPack1.7.5 implementation of independent1996diffusion integrals. Selected original/tighter evaluator sensitivities plus independent PDE/Robin residuals and transport-table controls jointly passed54checks. Finite numerical integral reference,not a rigorous quadrature bound. Original1996full text is unread; this is not the1997transport oracle.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-diffusion1996/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-diffusion1996/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja"
                },
                "id": "su-olson-diffusion1996",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "radiation-transport",
                  "backward-euler"
                ],
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion",
                  "ja": "Su–Olson1996非平衡拡散"
                },
                "scope": {
                  "en": "Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals.",
                  "ja": "実際の輻射・物質2場とMarshak境界を進め、固定版ExactPackの独立積分参照と比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-diffusion1996/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-diffusion1996/?lang=ja"
            },
            "id": "su-olson-diffusion1996",
            "image": {
              "caption": {
                "en": "Scientific preview from the actual saved numerical fields.",
                "ja": "保存した実計算場の科学プレビュー。"
              },
              "height": 568,
              "sha256": "88eb23f634971127b70e93f6a373937d45e1701807685268223f850fb3a7dceb",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996-preview.png",
              "width": 1098
            },
            "name": {
              "en": "Su–Olson1996 non-equilibrium diffusion",
              "ja": "Su–Olson1996非平衡拡散"
            },
            "note": {
              "en": "This1996diffusion model is distinct from1997angular transport. Original paper fulltext unread;officialsoftware selected values qualified. Direct dimensionless functions avoid ambiguous mass-opacity physical-wrapper units.",
              "ja": "1996拡散であり1997角度輸送とは別です。原典本文は未読、公式ソフトの選択値を資格。物理単位の質量opacity解釈は使わず無次元関数を直接参照します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1016/0022-4073(96)84524-9",
          "https://doi.org/10.1016/j.softx.2023.101560",
          "https://github.com/lanl/ExactPack/tree/8718b61f281a9744ea7a3820c51800915e4636e9/exactpack/solvers/suolson",
          "https://github.com/lanl/ExactPack/blob/8718b61f281a9744ea7a3820c51800915e4636e9/LICENSE.txt"
        ],
        "title": {
          "en": "Su–Olson1996 diffusion: pinned independent integral evaluator",
          "ja": "Su–Olson1996拡散：固定版の独立積分評価関数"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en#su-olson-diffusion1996-en-measurements",
          "ja": "/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja#su-olson-diffusion1996-ja-measurements"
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
        "pointer": "/cases/65",
        "record_sha256": "645fd2b73e895574f4047a99a848f5af4f88626ab3147f39f3ef8906bbd5f4b0",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-radiation-matter/#su-olson-diffusion1996",
      "ja": "/numerical-methods-atlas/ja/read/validation-radiation-matter/#su-olson-diffusion1996"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Su–Olson1996 diffusion: pinned independent integral evaluator\". Half-space Marshak diffusion with zero initial radiation/material variables and epsilon1. Direct dimensionless evaluator; no ambiguous physical mass-opacity wrapper convention. Pinned official ExactPack1.7.5 implementation of independent1996diffusion integrals. Selected original/tighter evaluator sensitivities plus independent PDE/Robin residuals and transport-table controls jointly passed54checks. Finite numerical integral reference,not a rigorous quadrature bound. Original1996full text is unread; this is not the1997transport oracle. Reference type: semi-analytic. Model identifier: non-equilibrium-diffusion-exchange. Reference formula: epsilon*u_tau-u_xx=v-u; v_tau=u-v; u(0,tau)-2/sqrt(3)*u_x(0,tau)=1; u(infinity,tau)=0; epsilon*u+v is the capacity-weighted total. Published parameters: {\"epsilon\": 1.0, \"epsilon_definition\": \"4a/alpha\", \"nonunit_capacity_controls\": [0.25, 2.0], \"physical_material_energy\": \"v/epsilon times E0\", \"reference_times\": [0.1, 1.0, 3.0], \"tau_definition\": \"epsilon*c*kappa*t\", \"x_definition\": \"sqrt(3)*kappa*z\"}.",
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
      "title": "Su–Olson1996 diffusion: pinned independent integral evaluator",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-su-olson-diffusion1996"
    },
    "coverage": "Resource metadata for reference-solution su-olson-diffusion1996. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_su_olson_diffusion1996.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-su-olson-diffusion1996-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Su–Olson1996 diffusion: pinned independent integral evaluator\". Half-space Marshak diffusion with zero initial radiation/material variables and epsilon1. Direct dimensionless evaluator; no ambiguous physical mass-opacity wrapper convention. Pinned official ExactPack1.7.5 implementation of independent1996diffusion integrals. Selected original/tighter evaluator sensitivities plus independent PDE/Robin residuals and transport-table controls jointly passed54checks. Finite numerical integral reference,not a rigorous quadrature bound. Original1996full text is unread; this is not the1997transport oracle. Reference type: semi-analytic. Model identifier: non-equilibrium-diffusion-exchange. Reference formula: epsilon*u_tau-u_xx=v-u; v_tau=u-v; u(0,tau)-2/sqrt(3)*u_x(0,tau)=1; u(infinity,tau)=0; epsilon*u+v is the capacity-weighted total. Published parameters: {\"epsilon\": 1.0, \"epsilon_definition\": \"4a/alpha\", \"nonunit_capacity_controls\": [0.25, 2.0], \"physical_material_energy\": \"v/epsilon times E0\", \"reference_times\": [0.1, 1.0, 3.0], \"tau_definition\": \"epsilon*c*kappa*t\", \"x_definition\": \"sqrt(3)*kappa*z\"}.",
        "keywords": [
          "reference-solution",
          "su-olson-diffusion1996",
          "Su–Olson1996拡散：固定版の独立積分評価関数",
          "Su–Olson1996 diffusion: pinned independent integral evaluator",
          "nma-reference-solution-su-olson-diffusion1996"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Su–Olson1996 diffusion: pinned independent integral evaluator",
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
  "id": "nma-reference-solution-su-olson-diffusion1996",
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
    "su-olson-diffusion1996",
    "Su–Olson1996拡散：固定版の独立積分評価関数",
    "Su–Olson1996 diffusion: pinned independent integral evaluator",
    "nma-reference-solution-su-olson-diffusion1996"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Su–Olson1996 diffusion: pinned independent integral evaluator",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-su-olson-diffusion1996",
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

# Su–Olson1996 diffusion: pinned independent integral evaluator

NaN metadata entry for the reference solution "Su–Olson1996 diffusion: pinned independent integral evaluator". Half-space Marshak diffusion with zero initial radiation/material variables and epsilon1. Direct dimensionless evaluator; no ambiguous physical mass-opacity wrapper convention. Pinned official ExactPack1.7.5 implementation of independent1996diffusion integrals. Selected original/tighter evaluator sensitivities plus independent PDE/Robin residuals and transport-table controls jointly passed54checks. Finite numerical integral reference,not a rigorous quadrature bound. Original1996full text is unread; this is not the1997transport oracle. Reference type: semi-analytic. Model identifier: non-equilibrium-diffusion-exchange. Reference formula: epsilon*u_tau-u_xx=v-u; v_tau=u-v; u(0,tau)-2/sqrt(3)*u_x(0,tau)=1; u(infinity,tau)=0; epsilon*u+v is the capacity-weighted total. Published parameters: {"epsilon": 1.0, "epsilon_definition": "4a/alpha", "nonunit_capacity_controls": [0.25, 2.0], "physical_material_energy": "v/epsilon times E0", "reference_times": [0.1, 1.0, 3.0], "tau_definition": "epsilon*c*kappa*t", "x_definition": "sqrt(3)*kappa*z"}.

## Identity and scope

- Card ID: nma-reference-solution-su-olson-diffusion1996
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/65
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Su–Olson1996拡散：固定版の独立積分評価関数



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
