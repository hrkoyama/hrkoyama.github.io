---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts. μ0=1, with left/right (ρ,vx,vy,vz,p,Bx,By,Bz)=(1,0,0,0,1,0.75,1,0)/(0.125,0,0,0,0.1,0.75,−1,0). The initial jump x=0.5 is face-aligned. JSON must match the unchanged solve_1d benchmark definition; altered physical definitions are rejected. CFL=0.35.",
      "ja": "γ=2、Bx=0.75の1次元理想MHD衝撃波管をt=0.1まで計算。HLLD＋MC＋SSPRK2の64/128セルを512セルの数値参照と比較し、密度・圧力・縦磁場・保存収支・切替回数を記録する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000019",
      "kind": "case",
      "legacy_ids": [
        "brio-wu"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000019/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "dd47df13be40e0ff72d4f1cff877ed898de515d2a781851c76e3860072e90f66"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/brio-wu.json",
              "role": "input",
              "sha256": "faf47e55ad28b23f154021809d351ac853c4145790b6f54692031c081c9c7f4b"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000019/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "651f5d425d8295d82a3ab0683aa9f34b670351541b52c16a8959112abdb73728"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000019/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000019/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "8f5338e1a16e493aaeecbd8b535ad7c46ce4f4aff598324bd3cc58cb3de37aa7"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/brio-wu.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "3429a8081ab68f1f865407b3408c100b3d7077b9609d2df016f9ded600e3aa7f"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/brio-wu/result.json",
              "role": "reference",
              "sha256": "da9e413ed5bb80d31fa54a9078d4e780ca1cdeb36c3aace0707ecca6591202b2"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/brio-wu/result.json",
              "role": "saved-result",
              "sha256": "da9e413ed5bb80d31fa54a9078d4e780ca1cdeb36c3aace0707ecca6591202b2"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
            "ja": "Brio–Wu：HLLDと保存的に粗視化した数値参照"
          },
          "problem_refs": [
            "NMA-P-000017@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "brio-wu",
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
      "en": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
      "ja": "Brio–Wu：HLLDと保存的に粗視化した数値参照"
    },
    "original_metadata_description": {
      "en": "Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts.",
      "ja": "γ=2、Bx=0.75の1次元理想MHD衝撃波管をt=0.1まで計算。HLLD＋MC＋SSPRK2の64/128セルを512セルの数値参照と比較し、密度・圧力・縦磁場・保存収支・切替回数を記録する。"
    },
    "records": [
      {
        "assumptions": {
          "en": "μ0=1, with left/right (ρ,vx,vy,vz,p,Bx,By,Bz)=(1,0,0,0,1,0.75,1,0)/(0.125,0,0,0,0.1,0.75,−1,0). The initial jump x=0.5 is face-aligned. JSON must match the unchanged solve_1d benchmark definition; altered physical definitions are rejected. CFL=0.35.",
          "ja": "μ0=1、左右(ρ,vx,vy,vz,p,Bx,By,Bz)=(1,0,0,0,1,0.75,1,0)/(0.125,0,0,0,0.1,0.75,−1,0)。初期不連続x=0.5をセル界面へ合わせる。既存solve_1dの固定定義とJSONの一致を検査し、変更した物理定義は拒否。CFL=0.35。"
        },
        "boundaries": {
          "en": "Edge extrapolation. For t≤0.1, before waves reach the ends, subtract T(F_left−F_right) from all eight conserved-integral changes. Total momentum is not assumed constant; the common one-dimensional Bx is retained.",
          "ja": "端値外挿。波が端へ達しないt≤0.1で、8保存量の変化からT(F_left−F_right)を差し引く。全運動量が不変とは仮定しない。1次元で共通のBxを保つ。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Mean density discrepancy from the conservatively restricted 512-cell reference is at most 0.03; the reference is not exact.",
              "ja": "512セル参照を保存変数でブロック平均した密度との差が平均0.03以下。厳密解ではない。"
            },
            "id": "numerical-reference-error",
            "pointer": "/metrics/density_l1_error_fine",
            "tolerance": 0.03
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "The discrepancy with the higher-resolution reference decreases from 64 to 128 cells; no formal order is claimed.",
              "ja": "64→128セルで高解像度参照との差が減る。形式次数は主張しない。"
            },
            "id": "empirical-refinement",
            "pointer": "/metrics/fine_to_coarse_error_ratio",
            "tolerance": 0.95
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "The constant one-dimensional longitudinal field Bx=0.75 is retained.",
              "ja": "1次元で一定の縦磁場Bx=0.75を保存する。"
            },
            "id": "longitudinal-field",
            "pointer": "/metrics/longitudinal_field_max_error",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "This standard input needs no positivity-failure time-step retry; HLLE flux fallbacks are separately reported.",
              "ja": "この標準入力では正値性失敗による再試行がない。HLLE流束への切替回数は別途記録する。"
            },
            "id": "no-positivity-retry",
            "pointer": "/metrics/retried_steps",
            "tolerance": 0
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Minimum density remains positive.",
              "ja": "最小密度が正である。"
            },
            "id": "positive-density",
            "pointer": "/metrics/minimum_density",
            "tolerance": 1e-08
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Minimum gas pressure remains positive.",
              "ja": "最小圧力が正である。"
            },
            "id": "positive-pressure",
            "pointer": "/metrics/minimum_pressure",
            "tolerance": 1e-08
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Relative integral balance defect after subtracting physical far-field boundary fluxes.",
              "ja": "遠方の物理境界流束を差し引いた相対収支誤差。"
            },
            "id": "boundary-balance",
            "pointer": "/metrics/physical_boundary_balance_relative_defect",
            "tolerance": 1e-10
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "The requested final time is reached.",
              "ja": "指定した終端時刻まで進んだ。"
            },
            "id": "reached-time",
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
            "expected": "faf47e55ad28b23f154021809d351ac853c4145790b6f54692031c081c9c7f4b",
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
            "https://doi.org/10.1016/0021-9991(88)90120-9",
            "https://doi.org/10.1016/j.jcp.2005.02.017"
          ],
          "title": {
            "en": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
            "ja": "Brio–Wu：HLLDと保存的に粗視化した数値参照"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#brio-wu-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/brio-wu.json --output output-brio-wu",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/brio-wu.json",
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
        "execution_group": "brio-wu",
        "expected_failures": [],
        "failure_scope": {
          "en": "The 512-cell reference uses the same solver and is neither exact nor independent, nor a proof of uniqueness of MHD weak solutions. Density difference 0.03 allows a mean absolute discrepancy of 3% of left density 1 for this educational test. Positivity retries and HLLE fallbacks are counted; reconstruction positivity-scaling activations are not exposed by the existing API. Positive output alone certifies neither general positivity nor absence of reconstruction changes.",
          "ja": "512セル参照も同一solverで、厳密解・独立コード・MHD弱解の一意性の証明ではない。密度差0.03は左密度1に対する3%の平均絶対差を許す教材基準。正値性再試行とHLLE切替は数えるが、再構成の正値スケーリングの作動数は既存APIにない。正値出力だけから一般の保証やゼロ修正を主張しない。"
        },
        "id": "brio-wu",
        "inputs": {
          "path": "recipes/brio-wu.json",
          "sha256": "faf47e55ad28b23f154021809d351ac853c4145790b6f54692031c081c9c7f4b",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/brio-wu.json"
        },
        "method_ids": [
          "hlld",
          "muscl"
        ],
        "name": {
          "en": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
          "ja": "Brio–Wu：HLLDと保存的に粗視化した数値参照"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/brio-wu/result.json",
            "sha256": "da9e413ed5bb80d31fa54a9078d4e780ca1cdeb36c3aace0707ecca6591202b2",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/brio-wu/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/brio-wu/solution.csv",
            "sha256": "6434dfae27f011359b8f3df46079f00d6f39e4f0f91faa48f17336b483297a49",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/brio-wu/solution.csv"
          }
        ],
        "problem_id": "brio-wu",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/mhd/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mhd/"
        },
        "reference_notes": {
          "en": "Restrict the 512-cell conserved variables by integer block averaging to 64/128 cells before converting to primitives. CSV pairs each 128-cell result with its corresponding restricted reference. Positivity, longitudinal-field error 10^-12, boundary-flux balance 10^-10 and empirical error decrease are separate checks; fallback counts remain visible.",
          "ja": "512セルの保存変数を64/128セルへ整数ブロック平均し、その後にprimitive変数へ変換する。CSVは128セルごとに計算値とそのセル平均に対応する参照値を配置。正値性、縦磁場10^-12、境界流束収支10^-10、経験的な誤差減少を別々に判定し、fallback回数を隠さない。"
        },
        "reference_type": "numerical-refinement",
        "references": [
          {
            "description": {
              "en": "Restrict the 512-cell conserved variables by integer block averaging to 64/128 cells before converting to primitives. CSV pairs each 128-cell result with its corresponding restricted reference. Positivity, longitudinal-field error 10^-12, boundary-flux balance 10^-10 and empirical error decrease are separate checks; fallback counts remain visible.",
              "ja": "512セルの保存変数を64/128セルへ整数ブロック平均し、その後にprimitive変数へ変換する。CSVは128セルごとに計算値とそのセル平均に対応する参照値を配置。正値性、縦磁場10^-12、境界流束収支10^-10、経験的な誤差減少を別々に判定し、fallback回数を隠さない。"
            },
            "type": "numerical-refinement",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/brio-wu/result.json"
          },
          {
            "description": {
              "en": "Original Brio–Wu ideal-MHD shock-tube paper; its full experiments and an exact Riemann solution are not reproduced.",
              "ja": "Brio–Wu理想MHD衝撃波管の原報。原報の全計算や厳密Riemann解は再現しない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1016/0021-9991(88)90120-9"
          },
          {
            "description": {
              "en": "Original HLLD flux paper. The released implementation counts HLLE fallbacks for invalid intermediate states.",
              "ja": "HLLD流束の原報。公開実装では無効な中間状態に対するHLLE切替を数える。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1016/j.jcp.2005.02.017"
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
          "en": "Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts.",
          "ja": "γ=2、Bx=0.75の1次元理想MHD衝撃波管をt=0.1まで計算。HLLD＋MC＋SSPRK2の64/128セルを512セルの数値参照と比較し、密度・圧力・縦磁場・保存収支・切替回数を記録する。"
        },
        "shared_runner_cases": [
          "brio-wu"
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
          "en": "All quantities are nondimensional. Magnetic energy is B²/2 with μ0=1 and thermal energy is p/(γ−1). This differs from the γ=5/3 Orszag–Tang case.",
          "ja": "すべて無次元。磁気エネルギーはB²/2（μ0=1）、熱エネルギーはp/(γ−1)。γ=5/3のOrszag–Tang例とは異なる。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000017",
      "NMA-S-000012",
      "nma-method-hlld",
      "nma-method-muscl"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/14",
        "record_sha256": "ceeba203357d92896f901de74ab79dd48f918b769aaef2153c2063d904c1af82",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/mhd/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/mhd/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts. μ0=1, with left/right (ρ,vx,vy,vz,p,Bx,By,Bz)=(1,0,0,0,1,0.75,1,0)/(0.125,0,0,0,0.1,0.75,−1,0). The initial jump x=0.5 is face-aligned. JSON must match the unchanged solve_1d benchmark definition; altered physical definitions are rejected. CFL=0.35.",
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
      "title": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000019"
    },
    "coverage": "Resource metadata for case brio-wu. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000019.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000019-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts. μ0=1, with left/right (ρ,vx,vy,vz,p,Bx,By,Bz)=(1,0,0,0,1,0.75,1,0)/(0.125,0,0,0,0.1,0.75,−1,0). The initial jump x=0.5 is face-aligned. JSON must match the unchanged solve_1d benchmark definition; altered physical definitions are rejected. CFL=0.35.",
        "keywords": [
          "case",
          "brio-wu",
          "Brio–Wu：HLLDと保存的に粗視化した数値参照",
          "Brio–Wu: HLLD and a conservatively restricted numerical reference",
          "hlld",
          "muscl",
          "NMA-C-000019"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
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
  "id": "NMA-C-000019",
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
    "brio-wu",
    "Brio–Wu：HLLDと保存的に粗視化した数値参照",
    "Brio–Wu: HLLD and a conservatively restricted numerical reference",
    "hlld",
    "muscl",
    "NMA-C-000019"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Brio–Wu: HLLD and a conservatively restricted numerical reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000019",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000017",
      "target_label": "Brio–Wu shock tube",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-hlld",
      "target_label": "HLLD MHD Riemann solver",
      "type": "references"
    },
    {
      "target": "nma-method-muscl",
      "target_label": "MUSCL reconstruction",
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

# Brio–Wu: HLLD and a conservatively restricted numerical reference

Metadata record describing an atlas case resource. Evolve the one-dimensional γ=2 ideal-MHD shock tube with Bx=0.75 to t=0.1. Compare 64/128-cell HLLD/MC/SSPRK2 with a 512-cell numerical reference, recording density, pressure, longitudinal field, balances and fallback counts. μ0=1, with left/right (ρ,vx,vy,vz,p,Bx,By,Bz)=(1,0,0,0,1,0.75,1,0)/(0.125,0,0,0,0.1,0.75,−1,0). The initial jump x=0.5 is face-aligned. JSON must match the unchanged solve_1d benchmark definition; altered physical definitions are rejected. CFL=0.35.

## Identity and scope

- Card ID: NMA-C-000019
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/14
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

Brio–Wu：HLLDと保存的に粗視化した数値参照

γ=2、Bx=0.75の1次元理想MHD衝撃波管をt=0.1まで計算。HLLD＋MC＋SSPRK2の64/128セルを512セルの数値参照と比較し、密度・圧力・縦磁場・保存収支・切替回数を記録する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000017 — Brio–Wu shock tube
- NMA-S-000012 — Shared numerical-methods package
- nma-method-hlld — HLLD MHD Riemann solver
- nma-method-muscl — MUSCL reconstruction
