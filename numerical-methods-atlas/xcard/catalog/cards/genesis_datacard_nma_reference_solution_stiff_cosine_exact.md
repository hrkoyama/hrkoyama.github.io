---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Stiff cosine-tracking ODE: SDIRK2\". rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: linear-relaxation. Reference formula: y(t)=cos(t)+(y0-1)exp(-rate*t); yprime=-rate*(y-cos(t))-sin(t). Published parameters: {\"decay_rate\": 100000000.0, \"decay_step\": 1.0, \"final_time\": 1.0, \"initial\": 1.0, \"method\": \"sdirk2\", \"rate\": 1000.0, \"step_counts\": [1000, 2000, 4000]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "stiff-cosine-exact",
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
      "en": "Stiff cosine-tracking ODE: SDIRK2",
      "ja": "硬い余弦追従ODE：SDIRK2"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution stiff-cosine-exact. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping.",
          "ja": "rate=1000、1000/2000/4000ステップでrate*h=1,0.5,0.25。固定γ=1−1/√2と既存Newton段階解法を使用。別の減衰はy′=−10⁸y、y(0)=1、h=1。適応刻み法ではない。"
        },
        "bounds": [],
        "citations": [
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "atlas-formula-or-saved-result",
            "title": "CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here.",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/result.json"
          },
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "atlas-formula-or-saved-result",
            "title": "Analytic y=cos(t)+(y0-1)*exp(-rate*t); the separate homogeneous decay also uses an exponential reference.",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-integration/"
          },
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "numerical-method",
            "title": "DIRK paper already cited by the SDIRK2 record; selected coefficients/Newton settings are fixed by the released implementation.",
            "url": "https://doi.org/10.1137/0714068"
          }
        ],
        "components": [
          "y"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "scalar state",
        "formula": "y(t)=cos(t)+(y0-1)exp(-rate*t); yprime=-rate*(y-cos(t))-sin(t)",
        "id": "stiff-cosine-exact",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "linear-relaxation",
        "parameters": {
          "decay_rate": 100000000.0,
          "decay_step": 1.0,
          "final_time": 1.0,
          "initial": 1.0,
          "method": "sdirk2",
          "rate": 1000.0,
          "step_counts": [
            1000,
            2000,
            4000
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/stiff-integration/",
          "ja": "/numerical-methods-atlas/ja/read/stiff-integration/"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "boundary": {
            "en": "Initial-value problem with no spatial boundaries; an equal-step sequence includes the final time.",
            "ja": "初期値問題で空間境界なし。終端時刻を必ず含む等間隔列。"
          },
          "class": "continuous-exact",
          "equation_binding_scope": "Only existing equation IDs are bound. The stiff-cosine problem has no dedicated equation-registry entry; its model tag remains descriptive, not a newly invented catalog ID.",
          "equation_ids": [],
          "fixed_input_binding": {
            "json_pointer": "/parameters",
            "media_type": "application/json",
            "sha256": "53efd235fef8241ed7774f37696b97ef466217ae3244afa1430389c6fa23cd30",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/stiff-cosine.json"
          },
          "formula_derivation": {
            "historical_original_solution_verified": false,
            "identity": "Differentiate cos(t)+(y0-1)*exp(-rate*t): y'=-sin(t)-rate*(y0-1)*exp(-rate*t), exactly -rate*(y-cos(t))-sin(t). The frozen y0=1 therefore gives cos(t).",
            "review_scope": "Atlas algebraic identity/source-formula inspection and inherited immutable verification only; no new numerical execution or newly read original-paper body."
          },
          "independence": "Analytic formula distinct from timeintegrator/finite-difference solver; do notlabelsamecode finegridindependent.",
          "physical_model": "linear-relaxation",
          "reference_evaluation": "Inherited immutable result and formula; not regenerated",
          "release_binding": {
            "archive_directory": "atlas-code-2026-11-22",
            "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
            "family": "numerical-methods-atlas",
            "manifest": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/source-manifest.json",
            "manifest_sha256": "386b12c0b88cfd27ac9921d7b00d34e72bee3c0ae43b11eb174b01528a6195f8",
            "recorded_skip_scope": "Preserve the original skipped cases and original edition scope; this card does not claim every packaged test executed.",
            "recorded_verification_counts": {
              "errors": 0,
              "failures": 0,
              "passed": 432,
              "skipped": 6,
              "tests": 438
            },
            "sha256": "15c8c9c26cebc37b1e0c2923f91db456f8c9d157a48618f154f4b9bb39010fd7",
            "verification": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/verification.json",
            "verification_scope": "Inherited immutable edition; no new run, archive extraction or archive rehash in this metadata migration.",
            "verification_sha256": "29d6d2ae23191ff9037cf490c8337d8c11d090cc1ca3fa7e66dfd8caba12d5c8",
            "version": "2026-11-22"
          },
          "sampling": {
            "en": "Exacty(t_k)=cos(t_k) at t_k=k/n_steps,n_steps=1000/2000/4000, with y0=1. Separateone-stepstiffdecay oracle exp(-1e8).",
            "ja": "t_k=k/n、n=1000/2000/4000、y0=1 で cos(t_k) と比較します。別の一段減衰の参照は exp(-10^8) です。"
          },
          "saved_output_bindings": [
            {
              "format": "json",
              "id": "results",
              "sha256": "e56d47528bab6fe68f64b32c9fe5ec90bb6d560bc60dfc29d60d575c82f66997",
              "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/result.json"
            },
            {
              "format": "csv",
              "id": "solution",
              "sha256": "719868e7a5d488988bf069e43e5c4b18ff5d3b70860f374f8f6dcef59f92d440",
              "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/solution.csv"
            }
          ],
          "units": {
            "en": "Dimensionless time/state; rate has inverse-time units and rate*h is dimensionless.",
            "ja": "無次元時間と状態。rateの次元は逆時間、rate*hは無次元。"
          }
        },
        "reference_scope": "Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/stiff-cosine/?lang=ja"
                },
                "id": "stiff-cosine",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/stiff-cosine.json",
                "kind": "common",
                "method_ids": [
                  "sdirk2"
                ],
                "name": {
                  "en": "Stiff cosine-tracking ODE: SDIRK2",
                  "ja": "硬い余弦追従ODE：SDIRK2"
                },
                "scope": {
                  "en": "Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay.",
                  "ja": "既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/stiff-cosine/?lang=ja"
            },
            "id": "stiff-cosine",
            "image": {
              "caption": {
                "en": "Stored fixed-step errors for the stiff cosine-tracking ODE.",
                "ja": "保存済みの硬い余弦追従ODEの固定刻み誤差。"
              },
              "height": 494,
              "sha256": "2627f7779b6ac5bf9dd4ef5726f7b95dd0c91805fd5ead1ca5b0132cdd7ad230",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/stiff-cosine.png",
              "width": 832
            },
            "name": {
              "en": "Stiff cosine-tracking ODE",
              "ja": "硬い余弦追従ODE"
            },
            "note": {
              "en": "An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
              "ja": "既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/result.json",
          "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-integration/",
          "https://doi.org/10.1137/0714068"
        ],
        "title": {
          "en": "Stiff cosine-tracking ODE: SDIRK2",
          "ja": "硬い余弦追従ODE：SDIRK2"
        },
        "view": {
          "en": "/numerical-methods-atlas/problems/stiff-cosine/?lang=en",
          "ja": "/numerical-methods-atlas/problems/stiff-cosine/?lang=ja"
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
        "pointer": "/cases/117",
        "record_sha256": "a04c00c5d16938c0d2e052e72e8a1034c1074fa5748ee9ccf7197d5bf6f712f2",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/stiff-integration/",
      "ja": "/numerical-methods-atlas/ja/read/stiff-integration/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Stiff cosine-tracking ODE: SDIRK2\". rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: linear-relaxation. Reference formula: y(t)=cos(t)+(y0-1)exp(-rate*t); yprime=-rate*(y-cos(t))-sin(t). Published parameters: {\"decay_rate\": 100000000.0, \"decay_step\": 1.0, \"final_time\": 1.0, \"initial\": 1.0, \"method\": \"sdirk2\", \"rate\": 1000.0, \"step_counts\": [1000, 2000, 4000]}.",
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
      "title": "Stiff cosine-tracking ODE: SDIRK2",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-stiff-cosine-exact"
    },
    "coverage": "Resource metadata for reference-solution stiff-cosine-exact. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_stiff_cosine_exact.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-stiff-cosine-exact-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Stiff cosine-tracking ODE: SDIRK2\". rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: linear-relaxation. Reference formula: y(t)=cos(t)+(y0-1)exp(-rate*t); yprime=-rate*(y-cos(t))-sin(t). Published parameters: {\"decay_rate\": 100000000.0, \"decay_step\": 1.0, \"final_time\": 1.0, \"initial\": 1.0, \"method\": \"sdirk2\", \"rate\": 1000.0, \"step_counts\": [1000, 2000, 4000]}.",
        "keywords": [
          "reference-solution",
          "stiff-cosine-exact",
          "硬い余弦追従ODE：SDIRK2",
          "Stiff cosine-tracking ODE: SDIRK2",
          "nma-reference-solution-stiff-cosine-exact"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Stiff cosine-tracking ODE: SDIRK2",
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
  "id": "nma-reference-solution-stiff-cosine-exact",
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
    "stiff-cosine-exact",
    "硬い余弦追従ODE：SDIRK2",
    "Stiff cosine-tracking ODE: SDIRK2",
    "nma-reference-solution-stiff-cosine-exact"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Stiff cosine-tracking ODE: SDIRK2",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-stiff-cosine-exact",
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

# Stiff cosine-tracking ODE: SDIRK2

NaN metadata entry for the reference solution "Stiff cosine-tracking ODE: SDIRK2". rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: linear-relaxation. Reference formula: y(t)=cos(t)+(y0-1)exp(-rate*t); yprime=-rate*(y-cos(t))-sin(t). Published parameters: {"decay_rate": 100000000.0, "decay_step": 1.0, "final_time": 1.0, "initial": 1.0, "method": "sdirk2", "rate": 1000.0, "step_counts": [1000, 2000, 4000]}.

## Identity and scope

- Card ID: nma-reference-solution-stiff-cosine-exact
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/117
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

硬い余弦追従ODE：SDIRK2



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
