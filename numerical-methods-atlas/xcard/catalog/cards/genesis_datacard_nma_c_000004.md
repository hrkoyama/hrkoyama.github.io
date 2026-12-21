---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values. Constant speed a=1, mean 1, amplitude 0.2 and the fundamental mode. Existing difference_step is called with forward Euler and equal time steps with actual |C|≤0.5. Inputs expose the speed, sine, interval and grids, with nonzero speed, positive amplitude, mode resolution and CFL checks.",
      "ja": "長さ1の周期区間でq_t+a q_x=0を1周期進め、64/128点の1次風上法を平行移動した正弦波と比較する。計算値、解析値、誤差をCSVへ出す。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000004",
      "kind": "case",
      "legacy_ids": [
        "advection-sine"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000004/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "d2daf0a558c474588b156cb7f43a7bc70d34415ec1d719c004b1f9e6e3ed3808"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/advection-sine.json",
              "role": "input",
              "sha256": "c2f31548c6df3db8cb6a5e3eb14e0b1130738e8144d6757a2a44c9cdaa356ccc"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000004/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "52eeb7a3100a640e276831b42911251cff5a64689dac49a5e9b7a7f04450db7d"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000004/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000004/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "41be6ac2917f225b7a73452483e856c1618aaa373a84eb8eed6bcb216062be6e"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/advection-sine.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "584bd3e0dd765cbea0ea557ea52a4d978df33a9bcfa8e0e59133773275f8c189"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/advection-sine/result.json",
              "role": "reference",
              "sha256": "434e3c08ad585322cdda9d288bbbb4c76ae0f1eeb2a1551e2b31617f3d80bd7c"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/advection-sine/result.json",
              "role": "saved-result",
              "sha256": "434e3c08ad585322cdda9d288bbbb4c76ae0f1eeb2a1551e2b31617f3d80bd7c"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Periodic sine advection: upwind and analytic transport",
            "ja": "周期正弦波の線形移流：風上法と解析解"
          },
          "problem_refs": [
            "NMA-P-000001@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "advection-sine",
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
      "en": "Periodic sine advection: upwind and analytic transport",
      "ja": "周期正弦波の線形移流：風上法と解析解"
    },
    "original_metadata_description": {
      "en": "Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values.",
      "ja": "長さ1の周期区間でq_t+a q_x=0を1周期進め、64/128点の1次風上法を平行移動した正弦波と比較する。計算値、解析値、誤差をCSVへ出す。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Constant speed a=1, mean 1, amplitude 0.2 and the fundamental mode. Existing difference_step is called with forward Euler and equal time steps with actual |C|≤0.5. Inputs expose the speed, sine, interval and grids, with nonzero speed, positive amplitude, mode resolution and CFL checks.",
          "ja": "一定速度a=1、平均1、振幅0.2、基本モード。既存difference_stepを前進Eulerで呼び、実際の|C|≤0.5になる等間隔時間刻みを使う。入力で速度・正弦波・区間・格子を指定できるが、非ゼロ速度、正振幅、十分なモード解像とCFL条件を検査する。"
        },
        "boundaries": {
          "en": "Periodic boundaries via np.roll. Mean conservation and preservation of the initial sampled range are checked separately.",
          "ja": "np.rollによる周期境界。平均値保存と初期標本の値域を超えないことを別々に検査する。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Mean absolute error against analytic transport is at most 0.02 (10% of the 0.2 amplitude).",
              "ja": "解析移流解に対する平均絶対誤差が0.02以下（振幅0.2の10%）。"
            },
            "id": "analytic-error",
            "pointer": "/metrics/density_l1_error_fine",
            "tolerance": 0.02
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Doubling the grid reduces analytic-reference error (an observed comparison for first-order upwind, not a formal-order proof).",
              "ja": "格子倍増で解析解誤差が減る（1次風上法の実測比較、形式次数の証明ではない）。"
            },
            "id": "refinement",
            "pointer": "/metrics/fine_to_coarse_error_ratio",
            "tolerance": 0.65
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "The periodic mean is conserved to rounding accuracy.",
              "ja": "周期境界の平均値を丸め誤差の範囲で保存する。"
            },
            "id": "periodic-conservation",
            "pointer": "/metrics/mean_conservation_error",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "The update remains inside the initial sampled range under the CFL restriction.",
              "ja": "CFL制限内で初期標本の値域を超えない。"
            },
            "id": "maximum-principle",
            "pointer": "/metrics/maximum_principle_excess",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "The actual absolute Courant number is at most one.",
              "ja": "実際のCourant数の絶対値が1以下。"
            },
            "id": "stable-courant",
            "pointer": "/metrics/courant_abs",
            "tolerance": 1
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
            "expected": "c2f31548c6df3db8cb6a5e3eb14e0b1130738e8144d6757a2a44c9cdaa356ccc",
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
            "https://doi.org/10.1002/cpa.3160050303"
          ],
          "title": {
            "en": "Periodic sine advection: upwind and analytic transport",
            "ja": "周期正弦波の線形移流：風上法と解析解"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#advection-sine-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/advection-sine.json --output output-advection-sine",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/advection-sine.json",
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
        "execution_group": "advection-sine",
        "expected_failures": [],
        "failure_scope": {
          "en": "Acceptance is limited to this smooth constant-speed periodic problem. The 0.02 L1 threshold is 10% of the 0.2 amplitude and permits first-order diffusion. The grid-doubling ratio is empirical, not a general order, nonperiodic-boundary or nonlinear-conservation-law guarantee. Invalid inputs and failed acceptance are reported as failures.",
          "ja": "この滑らかな一定速度・周期問題だけの判定。0.02のL1基準は振幅0.2の10%であり、1次法の拡散を許容する。格子倍増の誤差比は実測指標で、一般の次数・非周期境界・非線形保存則の保証ではない。無効な入力や判定不合格は失敗として返す。"
        },
        "id": "advection-sine",
        "inputs": {
          "path": "recipes/advection-sine.json",
          "sha256": "c2f31548c6df3db8cb6a5e3eb14e0b1130738e8144d6757a2a44c9cdaa356ccc",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/advection-sine.json"
        },
        "method_ids": [
          "upwind"
        ],
        "name": {
          "en": "Periodic sine advection: upwind and analytic transport",
          "ja": "周期正弦波の線形移流：風上法と解析解"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/advection-sine/result.json",
            "sha256": "434e3c08ad585322cdda9d288bbbb4c76ae0f1eeb2a1551e2b31617f3d80bd7c",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/advection-sine/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/advection-sine/solution.csv",
            "sha256": "e004acdd5b45128b653c78077bc19d7255a7a4dbc6aeab8bb29350ec392b71d7",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/advection-sine/solution.csv"
          }
        ],
        "problem_id": "advection-sine",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stability/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stability/"
        },
        "reference_notes": {
          "en": "CSV contains one row per fine-grid center, with the analytic reference evaluated at exactly the same time and location. Periodic-mean and maximum-principle checks allow 10^-12 for roundoff.",
          "ja": "CSVは128点の格子中心に1行ずつ配置し、同じ時刻・位置で解析値を評価する。平均の保存と最大値原理には丸め誤差許容値10^-12を用いる。"
        },
        "reference_type": "analytic",
        "references": [
          {
            "description": {
              "en": "CSV contains one row per fine-grid center, with the analytic reference evaluated at exactly the same time and location. Periodic-mean and maximum-principle checks allow 10^-12 for roundoff.",
              "ja": "CSVは128点の格子中心に1行ずつ配置し、同じ時刻・位置で解析値を評価する。平均の保存と最大値原理には丸め誤差許容値10^-12を用いる。"
            },
            "type": "analytic",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/advection-sine/result.json"
          },
          {
            "description": {
              "en": "Historical primary source for upstream differencing. The reference directly evaluates q(x,t)=q(x−at,0), independent of paper figures or saved outputs.",
              "ja": "風上差分の歴史的な一次文献。解析参照はq(x,t)=q(x−at,0)を直接評価し、論文図や保存済み出力には依存しない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1002/cpa.3160050303"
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
          "en": "Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values.",
          "ja": "長さ1の周期区間でq_t+a q_x=0を1周期進め、64/128点の1次風上法を平行移動した正弦波と比較する。計算値、解析値、誤差をCSVへ出す。"
        },
        "shared_runner_cases": [
          "advection-sine"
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
          "en": "x, time and transported scalar q are nondimensional; speed is interval length/time and the Courant number is dimensionless.",
          "ja": "x・時間・移流量qは無次元。速度は区間長/時間、Courant数は無次元。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000001",
      "NMA-S-000012",
      "nma-method-upwind"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/3",
        "record_sha256": "cd260880431289b3985b1139f7c774de98b23f8d780ba16151af67ca1e1d00ac",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/stability/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/stability/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values. Constant speed a=1, mean 1, amplitude 0.2 and the fundamental mode. Existing difference_step is called with forward Euler and equal time steps with actual |C|≤0.5. Inputs expose the speed, sine, interval and grids, with nonzero speed, positive amplitude, mode resolution and CFL checks.",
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
      "title": "Periodic sine advection: upwind and analytic transport",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000004"
    },
    "coverage": "Resource metadata for case advection-sine. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000004.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000004-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values. Constant speed a=1, mean 1, amplitude 0.2 and the fundamental mode. Existing difference_step is called with forward Euler and equal time steps with actual |C|≤0.5. Inputs expose the speed, sine, interval and grids, with nonzero speed, positive amplitude, mode resolution and CFL checks.",
        "keywords": [
          "case",
          "advection-sine",
          "周期正弦波の線形移流：風上法と解析解",
          "Periodic sine advection: upwind and analytic transport",
          "upwind",
          "NMA-C-000004"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic sine advection: upwind and analytic transport",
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
  "id": "NMA-C-000004",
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
    "advection-sine",
    "周期正弦波の線形移流：風上法と解析解",
    "Periodic sine advection: upwind and analytic transport",
    "upwind",
    "NMA-C-000004"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic sine advection: upwind and analytic transport",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000004",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000001",
      "target_label": "Periodic sine-wave advection",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-upwind",
      "target_label": "Upwind finite differences",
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

# Periodic sine advection: upwind and analytic transport

Metadata record describing an atlas case resource. Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values. Constant speed a=1, mean 1, amplitude 0.2 and the fundamental mode. Existing difference_step is called with forward Euler and equal time steps with actual |C|≤0.5. Inputs expose the speed, sine, interval and grids, with nonzero speed, positive amplitude, mode resolution and CFL checks.

## Identity and scope

- Card ID: NMA-C-000004
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/3
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

周期正弦波の線形移流：風上法と解析解

長さ1の周期区間でq_t+a q_x=0を1周期進め、64/128点の1次風上法を平行移動した正弦波と比較する。計算値、解析値、誤差をCSVへ出す。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000001 — Periodic sine-wave advection
- NMA-S-000012 — Shared numerical-methods package
- nma-method-upwind — Upwind finite differences
