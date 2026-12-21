---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution. Perfect gas, one-dimensional uniform grid, positive density/pressure and CFL=0.3. The named benchmark's physical definition is explicit in JSON; incompatible definitions are rejected. Reference pressure is evaluated by the existing exact_euler bracketed bisection. This is not the original exact-Riemann one-step Godunov algorithm.",
      "ja": "γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、初期不連続x=0.5、t=0.2の標準問題。80/160セルの区分一定Godunov型＋HLLC＋SSPRK3を自己相似Euler解と比較する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000155",
      "kind": "case",
      "legacy_ids": [
        "sod"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000155/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "e9bee294eb3b76883d7bf440a7168f22a372ba39111070ecafa217ce7d5d1900"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/sod.json",
              "role": "input",
              "sha256": "45fe724864902d9314398b9a41c7300651a624570390dcbb505295c4cb46141f"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000155/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "55917ea66547130f33503a3a45153a1071c127bd29f2e1593fd09759c9f854fa"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000155/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000155/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "460d0b042063fbfcc737858e5ad0e68d8e4b0ad84585cb7aba56e28dfcd12aa6"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/sod.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "d10ac7aa9ea9ea82ad1135ffeab648399230e12261e5c27f0f34846e54a6aef0"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/sod/result.json",
              "role": "reference",
              "sha256": "0ceb383f60bf2576964ff2df8be834ea46221a01d0e8f1472b4d6e0bc5ffa489"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/sod/result.json",
              "role": "saved-result",
              "sha256": "0ceb383f60bf2576964ff2df8be834ea46221a01d0e8f1472b4d6e0bc5ffa489"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Sod shock tube: Godunov-type update and self-similar reference",
            "ja": "Sod衝撃波管：Godunov型更新と自己相似解"
          },
          "problem_refs": [
            "NMA-P-000145@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "sod",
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
      "en": "Sod shock tube: Godunov-type update and self-similar reference",
      "ja": "Sod衝撃波管：Godunov型更新と自己相似解"
    },
    "original_metadata_description": {
      "en": "Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution.",
      "ja": "γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、初期不連続x=0.5、t=0.2の標準問題。80/160セルの区分一定Godunov型＋HLLC＋SSPRK3を自己相似Euler解と比較する。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Perfect gas, one-dimensional uniform grid, positive density/pressure and CFL=0.3. The named benchmark's physical definition is explicit in JSON; incompatible definitions are rejected. Reference pressure is evaluated by the existing exact_euler bracketed bisection. This is not the original exact-Riemann one-step Godunov algorithm.",
          "ja": "理想気体、1次元一様格子、正の密度・圧力、CFL=0.3。名付き標準問題の物理定義はJSONに明示し、異なる定義は拒否する。参照の圧力は既存exact_eulerの区間二分法で評価する。Godunov原報の厳密Riemann一段更新そのものではない。"
        },
        "boundaries": {
          "en": "Edge-extrapolated boundaries. For t≤0.2, before the wave fan reaches the ends, subtract T(F_left−F_right) from integral changes. Unequal pressures cause a nonzero total-momentum change despite zero initial velocity.",
          "ja": "両端は端値外挿。波が端へ達しないt≤0.2を対象に、総量変化からT(F_left−F_right)を引く。初速0でも圧力差により全運動量は変化する。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Density L1 sample error against the self-similar Riemann solution is at most 0.035, matching the existing Sod-test criterion.",
              "ja": "自己相似Riemann解に対する密度L1標本誤差が0.035未満（既存Sod検査と同じ基準）。"
            },
            "id": "riemann-error",
            "pointer": "/metrics/density_l1_error_fine",
            "tolerance": 0.035
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Density error decreases by at least 15% from 80 to 160 cells, following the existing test criterion.",
              "ja": "80→160セルで密度誤差が15%以上減る（既存検査の基準）。"
            },
            "id": "refinement",
            "pointer": "/metrics/fine_to_coarse_error_ratio",
            "tolerance": 0.85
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
            "expected": "45fe724864902d9314398b9a41c7300651a624570390dcbb505295c4cb46141f",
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
            "https://doi.org/10.1016/0021-9991(78)90023-2",
            "https://doi.org/10.1007/BF01414629"
          ],
          "title": {
            "en": "Sod shock tube: Godunov-type update and self-similar reference",
            "ja": "Sod衝撃波管：Godunov型更新と自己相似解"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#sod-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/sod.json --output output-sod",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/sod.json",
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
        "execution_group": "sod",
        "expected_failures": [],
        "failure_scope": {
          "en": "Density-error 0.035 and error-ratio 0.85 thresholds follow the existing 80/160-cell Sod test. CSV comparisons use the self-similar reference sampled at cell centers, not exact cell-average errors. No all-problem positivity/entropy guarantee, vacuum/nonideal-gas support or reproduction of all original experiments is claimed.",
          "ja": "密度誤差0.035と誤差比0.85は既存Sodテストの80/160セル基準を引き継ぐ。CSVの参照はセル中心で評価した自己相似解との標本比較で、厳密セル平均との誤差ではない。全問題での正値性・エントロピー保証、真空、非理想気体や原報の全計算再現は含まない。"
        },
        "id": "sod",
        "inputs": {
          "path": "recipes/sod.json",
          "sha256": "45fe724864902d9314398b9a41c7300651a624570390dcbb505295c4cb46141f",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/sod.json"
        },
        "method_ids": [
          "godunov",
          "hllc"
        ],
        "name": {
          "en": "Sod shock tube: Godunov-type update and self-similar reference",
          "ja": "Sod衝撃波管：Godunov型更新と自己相似解"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/sod/result.json",
            "sha256": "0ceb383f60bf2576964ff2df8be834ea46221a01d0e8f1472b4d6e0bc5ffa489",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/sod/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/sod/solution.csv",
            "sha256": "2e8611df4ae935d37dba0d83fb9dd163a384d3b6b6c38b20ace3ac58ff9e648f",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/sod/solution.csv"
          }
        ],
        "problem_id": "sod",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/benchmarks/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/benchmarks/"
        },
        "reference_notes": {
          "en": "Each of the 160 fine-grid centers carries ρ,u,p and reference values at the same time/location. The existing solver also initializes its cell values from point samples. Wave structure is analytic but reference pressure requires a numerical root; this is not a cross-check against an independent codebase.",
          "ja": "細格子160セルの各中心でρ,u,pと同位置・同時刻の参照値を併記。初期値も点サンプルをセル値として与える既存solverを使う。解析的な波構造を使うが、圧力根の数値評価を含み、別コードベースとの独立照合ではない。"
        },
        "reference_type": "analytic",
        "references": [
          {
            "description": {
              "en": "Each of the 160 fine-grid centers carries ρ,u,p and reference values at the same time/location. The existing solver also initializes its cell values from point samples. Wave structure is analytic but reference pressure requires a numerical root; this is not a cross-check against an independent codebase.",
              "ja": "細格子160セルの各中心でρ,u,pと同位置・同時刻の参照値を併記。初期値も点サンプルをセル値として与える既存solverを使う。解析的な波構造を使うが、圧力根の数値評価を含み、別コードベースとの独立照合ではない。"
            },
            "type": "analytic",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/sod/result.json"
          },
          {
            "description": {
              "en": "Benchmark provenance for the Sod shock tube. The reference uses the edition's ideal-gas Riemann evaluator, not transcribed paper tables.",
              "ja": "Sod衝撃波管の比較課題の出典。参照は本配布版の理想気体Riemann評価であり、原論文の数値表の転記ではない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1016/0021-9991(78)90023-2"
          },
          {
            "description": {
              "en": "Original HLLC contact-restoration paper; the released implementation uses Davis-type outer speeds.",
              "ja": "HLLCの接触波復元の原報。公開実装ではDavis型外側波速を用いる。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1007/BF01414629"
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
          "en": "Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution.",
          "ja": "γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、初期不連続x=0.5、t=0.2の標準問題。80/160セルの区分一定Godunov型＋HLLC＋SSPRK3を自己相似Euler解と比較する。"
        },
        "shared_runner_cases": [
          "sod"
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
          "en": "Density, velocity, pressure, length and time are nondimensional. Energy is E=p/(γ−1)+ρu²/2.",
          "ja": "密度・速度・圧力・長さ・時間は無次元。エネルギーはE=p/(γ−1)+ρu²/2。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000145",
      "NMA-S-000012",
      "nma-method-godunov",
      "nma-method-hllc"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/4",
        "record_sha256": "0e6aaba117021d890f24be717bd95c28f48cd3c4fd6a2feb5860d720486a7887",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/benchmarks/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/benchmarks/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution. Perfect gas, one-dimensional uniform grid, positive density/pressure and CFL=0.3. The named benchmark's physical definition is explicit in JSON; incompatible definitions are rejected. Reference pressure is evaluated by the existing exact_euler bracketed bisection. This is not the original exact-Riemann one-step Godunov algorithm.",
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
      "title": "Sod shock tube: Godunov-type update and self-similar reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000155"
    },
    "coverage": "Resource metadata for case sod. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000155.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000155-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution. Perfect gas, one-dimensional uniform grid, positive density/pressure and CFL=0.3. The named benchmark's physical definition is explicit in JSON; incompatible definitions are rejected. Reference pressure is evaluated by the existing exact_euler bracketed bisection. This is not the original exact-Riemann one-step Godunov algorithm.",
        "keywords": [
          "case",
          "sod",
          "Sod衝撃波管：Godunov型更新と自己相似解",
          "Sod shock tube: Godunov-type update and self-similar reference",
          "godunov",
          "hllc",
          "NMA-C-000155"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Sod shock tube: Godunov-type update and self-similar reference",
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
  "id": "NMA-C-000155",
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
    "sod",
    "Sod衝撃波管：Godunov型更新と自己相似解",
    "Sod shock tube: Godunov-type update and self-similar reference",
    "godunov",
    "hllc",
    "NMA-C-000155"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Sod shock tube: Godunov-type update and self-similar reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000155",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000145",
      "target_label": "Sod shock tube",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-godunov",
      "target_label": "Godunov-type finite volumes",
      "type": "references"
    },
    {
      "target": "nma-method-hllc",
      "target_label": "HLLC",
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

# Sod shock tube: Godunov-type update and self-similar reference

Metadata record describing an atlas case resource. Standard γ=1.4 Sod tube with left/right (ρ,u,p)=(1,0,1)/(0.125,0,0.1), initial jump x=0.5 and t=0.2. Compare 80/160-cell piecewise-constant Godunov-type/HLLC/SSPRK3 updates with a self-similar Euler solution. Perfect gas, one-dimensional uniform grid, positive density/pressure and CFL=0.3. The named benchmark's physical definition is explicit in JSON; incompatible definitions are rejected. Reference pressure is evaluated by the existing exact_euler bracketed bisection. This is not the original exact-Riemann one-step Godunov algorithm.

## Identity and scope

- Card ID: NMA-C-000155
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/4
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

Sod衝撃波管：Godunov型更新と自己相似解

γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、初期不連続x=0.5、t=0.2の標準問題。80/160セルの区分一定Godunov型＋HLLC＋SSPRK3を自己相似Euler解と比較する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000145 — Sod shock tube
- NMA-S-000012 — Shared numerical-methods package
- nma-method-godunov — Godunov-type finite volumes
- nma-method-hllc — HLLC
