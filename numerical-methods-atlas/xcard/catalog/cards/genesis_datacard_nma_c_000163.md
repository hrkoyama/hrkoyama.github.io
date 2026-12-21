---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping.",
      "ja": "既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000163",
      "kind": "case",
      "legacy_ids": [
        "stiff-cosine"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000163/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "e3936a99c030cebb3154a42520293dc4d22b52305f3a7f82f4dfbe66c3ed1148"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/stiff-cosine.json",
              "role": "input",
              "sha256": "53efd235fef8241ed7774f37696b97ef466217ae3244afa1430389c6fa23cd30"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000163/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "b30f4a9b481d10ecee11e753c7b056ab085d41c6d85369f15c92eb6730ef2c74"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000163/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000163/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "4c0d23014c8f38ef38474a2064e47c7ffdaa0bbce8f85971b1adade0c2b530cf"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/stiff-cosine.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "fe4f97f56722f6d763c5bdab03d02d1132d872aa4339a9672fd1edcba586b182"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/result.json",
              "role": "reference",
              "sha256": "e56d47528bab6fe68f64b32c9fe5ec90bb6d560bc60dfc29d60d575c82f66997"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/result.json",
              "role": "saved-result",
              "sha256": "e56d47528bab6fe68f64b32c9fe5ec90bb6d560bc60dfc29d60d575c82f66997"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Stiff cosine-tracking ODE: SDIRK2",
            "ja": "硬い余弦追従ODE：SDIRK2"
          },
          "problem_refs": [
            "NMA-P-000152@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "stiff-cosine",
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
      "en": "Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay.",
      "ja": "既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。"
    },
    "records": [
      {
        "assumptions": {
          "en": "rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping.",
          "ja": "rate=1000、1000/2000/4000ステップでrate*h=1,0.5,0.25。固定γ=1−1/√2と既存Newton段階解法を使用。別の減衰はy′=−10⁸y、y(0)=1、h=1。適応刻み法ではない。"
        },
        "boundaries": {
          "en": "Initial-value problem with no spatial boundaries; an equal-step sequence includes the final time.",
          "ja": "初期値問題で空間境界なし。終端時刻を必ず含む等間隔列。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Compare the finest fixed-step trajectory with the analytic solution at all times.",
              "ja": "細かい固定刻みの全時刻で解析解と比較。"
            },
            "id": "analytic-error",
            "pointer": "/metrics/maximum_error",
            "tolerance": 1e-06
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Check observed order on the supplied refinement; do not assume uniform second order on coarse stiff steps.",
              "ja": "指定した細分化で観測次数を調べる。硬い粗格子で一律2次とは仮定しない。"
            },
            "id": "resolved-refinement",
            "pointer": "/metrics/minimum_observed_order",
            "tolerance": 1.7
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Bounded cosine tracking for this supplied initial condition.",
              "ja": "この初期値の余弦追従解が有界。"
            },
            "id": "bounded-state",
            "pointer": "/metrics/maximum_state_magnitude",
            "tolerance": 1.01
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Compare a separate very stiff one-step decay with analytic exponential decay.",
              "ja": "別の強減衰1段問題を解析的指数減衰と比較。"
            },
            "id": "stiff-decay",
            "pointer": "/metrics/stiff_decay_error",
            "tolerance": 1e-06
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Reach the specified final time.",
              "ja": "指定した終端時刻に到達。"
            },
            "id": "final-time",
            "pointer": "/metrics/final_time_error",
            "tolerance": 1e-14
          },
          {
            "comparison": "all_true",
            "description": {
              "en": "All numerical acceptance flags",
              "ja": "全数値条件の判定"
            },
            "id": "all-criteria",
            "pointer": "/checks"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "SHA-256 of the executed fixed input",
              "ja": "実行した固定入力のSHA-256"
            },
            "expected": "53efd235fef8241ed7774f37696b97ef466217ae3244afa1430389c6fa23cd30",
            "id": "input-provenance",
            "pointer": "/input_sha256"
          },
          {
            "comparison": "equals",
            "description": {
              "en": "Acceptance conditions in the input passed",
              "ja": "入力に記載した条件の合格"
            },
            "expected": true,
            "id": "case-passed",
            "pointer": "/passed"
          }
        ],
        "citation": {
          "creator": "Hiroshi Koyama",
          "method_publications": [
            "https://doi.org/10.1137/0714068"
          ],
          "title": {
            "en": "Stiff cosine-tracking ODE: SDIRK2",
            "ja": "硬い余弦追従ODE：SDIRK2"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#stiff-cosine-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/stiff-cosine.json --output output-stiff-cosine",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/stiff-cosine.json",
            "--output",
            "{output}"
          ],
          "tests": "python -m pytest -q tests/test_recipes.py",
          "tests_argv": [
            "python",
            "-m",
            "pytest",
            "-q",
            "tests/test_recipes.py"
          ]
        },
        "dependencies": {
          "core": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt",
          "plotting": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt",
          "testing": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/requirements.txt"
        },
        "execution_group": "stiff-cosine",
        "expected_failures": [],
        "failure_scope": {
          "en": "Reject other methods, nonfinite inputs, nonpositive rates/counts and non-doubling levels. Propagate implicit-stage failures. Do not claim uniform second order on coarse stiff steps; measure this supplied refinement. L-stability does not imply exact positivity. Not validation of general DAEs or stiff PDEs.",
          "ja": "方式違い、非有限入力、非正の率や刻み数、倍増でない列を拒否。Newton段階失敗は例外のまま伝える。粗い硬い刻みで一律2次収束を主張せず、今回の細分化で測定する。L安定でも正値を厳密に保つとは限らない。一般DAE・硬いPDEの検証ではない。"
        },
        "id": "stiff-cosine",
        "inputs": {
          "path": "recipes/stiff-cosine.json",
          "sha256": "53efd235fef8241ed7774f37696b97ef466217ae3244afa1430389c6fa23cd30",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/stiff-cosine.json"
        },
        "method_ids": [
          "sdirk2"
        ],
        "name": {
          "en": "Stiff cosine-tracking ODE: SDIRK2",
          "ja": "硬い余弦追従ODE：SDIRK2"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/stiff-cosine/result.json",
            "sha256": "e56d47528bab6fe68f64b32c9fe5ec90bb6d560bc60dfc29d60d575c82f66997",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/stiff-cosine/solution.csv",
            "sha256": "719868e7a5d488988bf069e43e5c4b18ff5d3b70860f374f8f6dcef59f92d440",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/solution.csv"
          }
        ],
        "problem_id": "stiff-cosine",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stiff-integration/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-integration/"
        },
        "reference_notes": {
          "en": "CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here.",
          "ja": "CSVは最細刻みの数値解・解析解・絶対誤差。観測次数は全時刻最大誤差から計算。旧保存例の粗格子で約1台になる挙動と、今回の解像した刻みでの次数を混同しない。"
        },
        "reference_type": "analytic-solution",
        "references": [
          {
            "description": {
              "en": "CSV contains finest-grid time, numerical/analytic state and absolute error. Orders use maximum-in-time errors. Distinguish the older coarse-step order reduction from the resolved refinement here.",
              "ja": "CSVは最細刻みの数値解・解析解・絶対誤差。観測次数は全時刻最大誤差から計算。旧保存例の粗格子で約1台になる挙動と、今回の解像した刻みでの次数を混同しない。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/stiff-cosine/result.json"
          },
          {
            "description": {
              "en": "Analytic y=cos(t)+(y0-1)*exp(-rate*t); the separate homogeneous decay also uses an exponential reference.",
              "ja": "解析解y=cos t+(y₀−1)e^(−rate*t)。別の同次減衰も指数関数を参照。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-integration/"
          },
          {
            "description": {
              "en": "DIRK paper already cited by the SDIRK2 record; selected coefficients/Newton settings are fixed by the released implementation.",
              "ja": "既存SDIRK2項目にあるDIRKの原論文。選んだ係数・Newton設定は公開実装に固定。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1137/0714068"
          }
        ],
        "release": {
          "archive_directory": "atlas-code-2026-11-22",
          "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
          "family": "numerical-methods-atlas",
          "manifest": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/source-manifest.json",
          "manifest_sha256": "386b12c0b88cfd27ac9921d7b00d34e72bee3c0ae43b11eb174b01528a6195f8",
          "sha256": "15c8c9c26cebc37b1e0c2923f91db456f8c9d157a48618f154f4b9bb39010fd7",
          "verification": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/verification.json",
          "version": "2026-11-22"
        },
        "scope": {
          "en": "Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay.",
          "ja": "既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。"
        },
        "shared_runner_cases": [
          "stiff-cosine"
        ],
        "terms": {
          "code": "MIT",
          "code_license": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/LICENSE",
          "content_and_data": "https://hrkoyama.github.io/rights/",
          "scope": {
            "en": "Original code is MIT. Inputs, numerical data, figures and prose retain the site’s item-specific terms. This registry does not expand reuse permissions.",
            "ja": "自作コードはMIT。入力・数値データ・図・本文はサイトの個別条件に従います。この台帳は利用許諾を拡大しません。"
          }
        },
        "units": {
          "en": "Dimensionless time/state; rate has inverse-time units and rate*h is dimensionless.",
          "ja": "無次元時間と状態。rateの次元は逆時間、rate*hは無次元。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000152",
      "NMA-S-000012",
      "nma-method-sdirk2"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/10",
        "record_sha256": "f9db9c27a2a58f046e996b123d8c426817ba85e180ce1f11b97b96d320066843",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stiff-integration/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stiff-integration/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Stiff cosine-tracking ODE: SDIRK2",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000163"
    },
    "coverage": "Resource metadata for case stiff-cosine. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000163.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000163-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping.",
        "keywords": [
          "case",
          "stiff-cosine",
          "硬い余弦追従ODE：SDIRK2",
          "Stiff cosine-tracking ODE: SDIRK2",
          "sdirk2",
          "NMA-C-000163"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Stiff cosine-tracking ODE: SDIRK2",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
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
  "id": "NMA-C-000163",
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
    "case",
    "stiff-cosine",
    "硬い余弦追従ODE：SDIRK2",
    "Stiff cosine-tracking ODE: SDIRK2",
    "sdirk2",
    "NMA-C-000163"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Stiff cosine-tracking ODE: SDIRK2",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000163",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000152",
      "target_label": "Stiff cosine-tracking ODE",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-sdirk2",
      "target_label": "L-stable SDIRK2",
      "type": "references"
    }
  ],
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

Metadata record describing an atlas case resource. Use the existing two-stage L-stable SDIRK2 for y'=-1000(y-cos(t))-sin(t), y(0)=1 up to t=1. Check its analytic solution, fixed-step refinement and a separate very stiff one-step decay. rate=1000; 1000/2000/4000 steps give rate*h=1,0.5,0.25. Uses fixed gamma=1-1/sqrt(2) and the existing Newton stage solver. Separate decay: y'=-1e8*y, y(0)=1, h=1. No adaptive stepping.

## Identity and scope

- Card ID: NMA-C-000163
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/10
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

硬い余弦追従ODE：SDIRK2

既存のL安定2段SDIRK2でy′=−1000(y−cos t)−sin t、y(0)=1をt=1まで解く。解析解、固定刻み細分化、別の強減衰1段問題を検査。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000152 — Stiff cosine-tracking ODE
- NMA-S-000012 — Shared numerical-methods package
- nma-method-sdirk2 — L-stable SDIRK2
