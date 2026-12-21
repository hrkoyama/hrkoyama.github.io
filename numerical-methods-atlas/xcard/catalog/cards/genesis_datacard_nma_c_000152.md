---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance. γ=1.4, initial jump x=−4, left (ρ,u,p)=(3.857143,2.629369,10.33333), and right ρ=1+0.2sin(5x), u=0, p=1. The initial jump aligns with a face on every grid. Pointwise FD, global LF splitting, face-frozen Roe characteristics, WENO-Z exponent 2, ε=10^-6, SSPRK3 and CFL=0.3 are used.",
      "ja": "[-5,5]で衝撃波と密度正弦波の干渉をt=1.8まで計算。100/200点の特性FD WENO-Zを800点の同じ実装と比較し、参照との差と近似境界収支を別々に記録する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000152",
      "kind": "case",
      "legacy_ids": [
        "shu-osher"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000152/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "434c6cec62832cb84a6ff8338b4bb6d5c4b2592ab05ba747dbb1f5e62c76b8cb"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/shu-osher.json",
              "role": "input",
              "sha256": "302a761bb5cd20d049999da230eda0b873daaed9cafefafc7779374b6210accf"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000152/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "43f955e863dd1748b821534360d92aa063bdd77c918f5927114ce8aef5b40e4b"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000152/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000152/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "ffca9c905489ace4ea739ac5526aa206ea6753cbbe7d4cf9a24487bb962b6387"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/shu-osher.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "9ea9c35a4d2ae5022affcab9764a118dbd0a4f0e84f87384c74a184d1a9032e1"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/shu-osher/result.json",
              "role": "reference",
              "sha256": "5a0d4a23afa01a8a3816aa79782e3af843abcfd7d766704b891e6cfff9d76b96"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/shu-osher/result.json",
              "role": "saved-result",
              "sha256": "5a0d4a23afa01a8a3816aa79782e3af843abcfd7d766704b891e6cfff9d76b96"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Shu–Osher: characteristic WENO-Z and a numerical reference",
            "ja": "Shu–Osher：特性WENO-Zと高解像度参照"
          },
          "problem_refs": [
            "NMA-P-000141@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "shu-osher",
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
      "en": "Shu–Osher: characteristic WENO-Z and a numerical reference",
      "ja": "Shu–Osher：特性WENO-Zと高解像度参照"
    },
    "original_metadata_description": {
      "en": "Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance.",
      "ja": "[-5,5]で衝撃波と密度正弦波の干渉をt=1.8まで計算。100/200点の特性FD WENO-Zを800点の同じ実装と比較し、参照との差と近似境界収支を別々に記録する。"
    },
    "records": [
      {
        "assumptions": {
          "en": "γ=1.4, initial jump x=−4, left (ρ,u,p)=(3.857143,2.629369,10.33333), and right ρ=1+0.2sin(5x), u=0, p=1. The initial jump aligns with a face on every grid. Pointwise FD, global LF splitting, face-frozen Roe characteristics, WENO-Z exponent 2, ε=10^-6, SSPRK3 and CFL=0.3 are used.",
          "ja": "γ=1.4、初期不連続x=−4、左(ρ,u,p)=(3.857143,2.629369,10.33333)、右ρ=1+0.2sin(5x),u=0,p=1。初期不連続を各格子の界面へ合わせる。点値FD、大域LF分割、界面固定Roe特性基底、WENO-Z指数2、ε=10^-6、SSPRK3、CFL=0.3。"
        },
        "boundaries": {
          "en": "Ghost values are fixed to initial endpoint states. Balance against continuous far-field fluxes retains FD boundary discretization error for the nonuniform stationary density with fixed ghosts; this is distinct from roundoff conservation.",
          "ja": "端点初期値を固定したゴースト値。連続の遠方流束を差し引いた収支には、静止した非一様密度を固定ゴーストで扱うFD境界離散化誤差が残る。丸め誤差保存とは区別する。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Mean density disagreement with the same-method 800-point numerical reference is at most 0.15; this is not exact-solution error.",
              "ja": "800点の同一手法の数値参照に対する平均密度差が0.15以下。厳密解誤差ではない。"
            },
            "id": "numerical-reference-error",
            "pointer": "/metrics/density_l1_error_fine",
            "tolerance": 0.15
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "The discrepancy with the higher-resolution reference decreases from 100 to 200 points; no convergence order is claimed.",
              "ja": "100→200点で高解像度参照との差が減る。収束次数は主張しない。"
            },
            "id": "empirical-refinement",
            "pointer": "/metrics/fine_to_coarse_error_ratio",
            "tolerance": 0.95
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
              "en": "Approximate physical-flux balance remains within 0.2%; fixed-ghost FD boundary discretization error is included, so roundoff conservation is not claimed.",
              "ja": "物理境界流束に対する近似収支を0.2%以内にする。固定ゴーストのFD境界離散化誤差を含み、丸め誤差保存を主張しない。"
            },
            "id": "boundary-balance",
            "pointer": "/metrics/physical_boundary_balance_relative_defect",
            "tolerance": 0.002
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
            "expected": "302a761bb5cd20d049999da230eda0b873daaed9cafefafc7779374b6210accf",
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
            "https://doi.org/10.1016/0021-9991(89)90222-2",
            "https://doi.org/10.1093/mnras/stac439",
            "https://doi.org/10.1016/j.jcp.2007.11.038"
          ],
          "title": {
            "en": "Shu–Osher: characteristic WENO-Z and a numerical reference",
            "ja": "Shu–Osher：特性WENO-Zと高解像度参照"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#shu-osher-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/shu-osher.json --output output-shu-osher",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/shu-osher.json",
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
        "execution_group": "shu-osher",
        "expected_failures": [],
        "failure_scope": {
          "en": "The 800-point solution is a same-method numerical reference, not an exact solution or independent solver. The mean-density difference bound of 0.15 is an educational structure-resolution criterion, not a high-accuracy certification. Only decreasing discrepancy under grid doubling is tested; no formal order is assigned. Positive outputs and counted rejections do not establish positivity for every input.",
          "ja": "800点は同一手法の数値参照で、厳密解や独立solverではない。0.15の平均密度差は構造の再現を見る教材用の解像度基準であり、高精度認証ではない。格子倍増で差が減ることだけを判定し、形式次数は付与しない。正の出力と棄却回数を記録しても、全入力の正値性定理にはならない。"
        },
        "id": "shu-osher",
        "inputs": {
          "path": "recipes/shu-osher.json",
          "sha256": "302a761bb5cd20d049999da230eda0b873daaed9cafefafc7779374b6210accf",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/shu-osher.json"
        },
        "method_ids": [
          "weno-z"
        ],
        "name": {
          "en": "Shu–Osher: characteristic WENO-Z and a numerical reference",
          "ja": "Shu–Osher：特性WENO-Zと高解像度参照"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/shu-osher/result.json",
            "sha256": "5a0d4a23afa01a8a3816aa79782e3af843abcfd7d766704b891e6cfff9d76b96",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/shu-osher/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/shu-osher/solution.csv",
            "sha256": "378c2ac3cd5e75a4c9be8f59f85effa8a78232ea4cc3c9ec7ec8d4270917f21c",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/shu-osher/solution.csv"
          }
        ],
        "problem_id": "shu-osher",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/reconstruction/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction/"
        },
        "reference_notes": {
          "en": "Higher-resolution conserved point values are linearly interpolated to each 100/200-point grid's centers. Errors are averaged at matching locations and t=1.8; CSV pairs the 200-point solution and reference. The 0.2% approximate-balance allowance accommodates fixed-boundary discretization and is separate from the density-error bound of 0.15.",
          "ja": "高解像度の保存変数の点値を各100/200点の格子中心へ線形補間する。誤差はそれぞれ同じ場所・t=1.8で平均する。CSVは200点の計算・参照を並べる。近似収支の許容値0.2%は固定境界の離散化誤差を許すためであり、密度誤差0.15の判定とは別。"
        },
        "reference_type": "numerical-refinement",
        "references": [
          {
            "description": {
              "en": "Higher-resolution conserved point values are linearly interpolated to each 100/200-point grid's centers. Errors are averaged at matching locations and t=1.8; CSV pairs the 200-point solution and reference. The 0.2% approximate-balance allowance accommodates fixed-boundary discretization and is separate from the density-error bound of 0.15.",
              "ja": "高解像度の保存変数の点値を各100/200点の格子中心へ線形補間する。誤差はそれぞれ同じ場所・t=1.8で平均する。CSVは200点の計算・参照を並べる。近似収支の許容値0.2%は固定境界の離散化誤差を許すためであり、密度誤差0.15の判定とは別。"
            },
            "type": "numerical-refinement",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/shu-osher/result.json"
          },
          {
            "description": {
              "en": "Historical source for the Shu–Osher interaction problem; no original-figure digitization or exact-solution reproduction is claimed.",
              "ja": "Shu–Osher干渉問題の歴史的な原報。原図のデジタイズや厳密解の再現を主張しない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1016/0021-9991(89)90222-2"
          },
          {
            "description": {
              "en": "Existing catalog's adopted initial-condition source (§3.1.5); neither the quokka code nor its AMR machinery is used.",
              "ja": "既存台帳で採用している初期値の参照先（§3.1.5）。quokkaコードやAMR機構は利用しない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1093/mnras/stac439"
          },
          {
            "description": {
              "en": "Original WENO-Z paper; local p=2, ε, splitting, basis and time integration are stated separately.",
              "ja": "WENO-Zの原報。局所実装のp=2、ε、流束分割・基底・時間積分は別に明示する。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1016/j.jcp.2007.11.038"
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
          "en": "Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance.",
          "ja": "[-5,5]で衝撃波と密度正弦波の干渉をt=1.8まで計算。100/200点の特性FD WENO-Zを800点の同じ実装と比較し、参照との差と近似境界収支を別々に記録する。"
        },
        "shared_runner_cases": [
          "shu-osher"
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
          "en": "Length, time and Euler variables are nondimensional. Fixed ε refers to this nondimensional flux scaling and is not automatically transferable to arbitrary units.",
          "ja": "長さ・時間・Euler変数は無次元。固定εはこの無次元流束の尺度に対する値で、任意単位系へ自動転用しない。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000141",
      "NMA-S-000012",
      "nma-method-weno-z"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/5",
        "record_sha256": "e554b903bb6353033977bab2ae41561de5cfb7468e04f7e3eb298030f55eaf5b",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/reconstruction/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/reconstruction/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance. γ=1.4, initial jump x=−4, left (ρ,u,p)=(3.857143,2.629369,10.33333), and right ρ=1+0.2sin(5x), u=0, p=1. The initial jump aligns with a face on every grid. Pointwise FD, global LF splitting, face-frozen Roe characteristics, WENO-Z exponent 2, ε=10^-6, SSPRK3 and CFL=0.3 are used.",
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
      "title": "Shu–Osher: characteristic WENO-Z and a numerical reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000152"
    },
    "coverage": "Resource metadata for case shu-osher. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000152.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000152-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance. γ=1.4, initial jump x=−4, left (ρ,u,p)=(3.857143,2.629369,10.33333), and right ρ=1+0.2sin(5x), u=0, p=1. The initial jump aligns with a face on every grid. Pointwise FD, global LF splitting, face-frozen Roe characteristics, WENO-Z exponent 2, ε=10^-6, SSPRK3 and CFL=0.3 are used.",
        "keywords": [
          "case",
          "shu-osher",
          "Shu–Osher：特性WENO-Zと高解像度参照",
          "Shu–Osher: characteristic WENO-Z and a numerical reference",
          "weno-z",
          "NMA-C-000152"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Shu–Osher: characteristic WENO-Z and a numerical reference",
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
  "id": "NMA-C-000152",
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
    "shu-osher",
    "Shu–Osher：特性WENO-Zと高解像度参照",
    "Shu–Osher: characteristic WENO-Z and a numerical reference",
    "weno-z",
    "NMA-C-000152"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Shu–Osher: characteristic WENO-Z and a numerical reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000152",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000141",
      "target_label": "Shu–Osher shock/entropy interaction",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-weno-z",
      "target_label": "FD WENO5-Z",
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

# Shu–Osher: characteristic WENO-Z and a numerical reference

Metadata record describing an atlas case resource. Evolve shock/entropy-wave interaction on [-5,5] to t=1.8. Compare characteristic FD WENO-Z at 100/200 points with the same implementation at 800 points, separately recording reference disagreement and approximate boundary balance. γ=1.4, initial jump x=−4, left (ρ,u,p)=(3.857143,2.629369,10.33333), and right ρ=1+0.2sin(5x), u=0, p=1. The initial jump aligns with a face on every grid. Pointwise FD, global LF splitting, face-frozen Roe characteristics, WENO-Z exponent 2, ε=10^-6, SSPRK3 and CFL=0.3 are used.

## Identity and scope

- Card ID: NMA-C-000152
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/5
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

Shu–Osher：特性WENO-Zと高解像度参照

[-5,5]で衝撃波と密度正弦波の干渉をt=1.8まで計算。100/200点の特性FD WENO-Zを800点の同じ実装と比較し、参照との差と近似境界収支を別々に記録する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000141 — Shu–Osher shock/entropy interaction
- NMA-S-000012 — Shared numerical-methods package
- nma-method-weno-z — FD WENO5-Z
