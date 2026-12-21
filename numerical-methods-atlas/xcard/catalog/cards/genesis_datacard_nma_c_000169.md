---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Use existing two-dimensional MAC projection, centered convection and explicit SSPRK2. Compare analytic decaying vortex on 16²/32²/64² grids and halve CFL on the finest grid. Unit density, [0,2*pi)², nu=0.1 and T=0.5. u0=sin(x)cos(y), v0=-cos(x)sin(y). CFL=0.2 uses the solver's combined advection/diffusion stability estimate; temporal sensitivity uses 0.1.",
      "ja": "既存の2次元MAC投影法・中心対流項・明示SSPRK2を使用。16²/32²/64²で解析的減衰渦と比較し、最細格子はCFL半減でも確認。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000169",
      "kind": "case",
      "legacy_ids": [
        "taylor-green"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000169/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "caff56dc4fc3e43ead9a4044e711ffd17f64c8fbf63e3f786c0116af6fec4bb8"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/taylor-green.json",
              "role": "input",
              "sha256": "b7c4a6d25801bce445bf047d0df4e8f3083b71b15bcf32f7ba171f5e364e764d"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000169/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "2399b39d2bbe0c68b9aa6e6fe6bb2d184b428dc77d0a7e50a3316d26818dad89"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000169/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000169/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "dea3d48732fd01e159438dce2a8e12893ab6be1840edd3fd1230447038513b80"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/taylor-green.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "3bddb2a47ae2a360a2180bb2898877144d40c6c5d32ab1fc4467388f8f4aa82e"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/taylor-green/result.json",
              "role": "reference",
              "sha256": "9480f772212302abfa201d9e2bb08e6c6c912b3d7ed87504b9a8659f84177803"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/taylor-green/result.json",
              "role": "saved-result",
              "sha256": "9480f772212302abfa201d9e2bb08e6c6c912b3d7ed87504b9a8659f84177803"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Periodic Taylor–Green vortex: velocity, decay and divergence",
            "ja": "周期Taylor–Green渦：速度・散逸・発散"
          },
          "problem_refs": [
            "NMA-P-000159@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "taylor-green",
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
      "en": "Periodic Taylor–Green vortex: velocity, decay and divergence",
      "ja": "周期Taylor–Green渦：速度・散逸・発散"
    },
    "original_metadata_description": {
      "en": "Use existing two-dimensional MAC projection, centered convection and explicit SSPRK2. Compare analytic decaying vortex on 16²/32²/64² grids and halve CFL on the finest grid.",
      "ja": "既存の2次元MAC投影法・中心対流項・明示SSPRK2を使用。16²/32²/64²で解析的減衰渦と比較し、最細格子はCFL半減でも確認。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit density, [0,2*pi)², nu=0.1 and T=0.5. u0=sin(x)cos(y), v0=-cos(x)sin(y). CFL=0.2 uses the solver's combined advection/diffusion stability estimate; temporal sensitivity uses 0.1.",
          "ja": "単位密度、[0,2π)²、ν=0.1、T=0.5。u₀=sin x cos y、v₀=−cos x sin y。既存ソルバーの移流・拡散安定性に基づくCFL=0.2、時間感度検査は0.1。"
        },
        "boundaries": {
          "en": "Periodic in both axes, zero-mean pressure. u/v occupy different MAC faces and pressure cell centers. Poisson inverts the discrete DG symbol, not continuum k².",
          "ja": "2方向周期、圧力平均0。u・vは異なるMAC面、圧力はセル中心。Poissonは連続k²ではなく離散DG記号を逆演算。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Compare finest-grid velocity with the analytic solution at its MAC locations.",
              "ja": "細格子の速度を各MAC座標で解析解と比較。"
            },
            "id": "analytic-velocity",
            "pointer": "/metrics/velocity_rms_error",
            "tolerance": 0.0001
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Observed velocity order under combined spatial/stable-time-step refinement.",
              "ja": "空間・安定時間刻みを共に細分化した速度の観測次数。"
            },
            "id": "combined-refinement",
            "pointer": "/metrics/minimum_observed_order",
            "tolerance": 1.9
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Check discrete divergence over the whole time history.",
              "ja": "全時間履歴で離散発散を確認。"
            },
            "id": "divergence",
            "pointer": "/metrics/maximum_divergence",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Zero-mean pressure gauge.",
              "ja": "圧力平均0の規約。"
            },
            "id": "pressure-gauge",
            "pointer": "/metrics/pressure_mean_absolute",
            "tolerance": 1e-12
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Compare with analytic mean kinetic-energy decay.",
              "ja": "解析的平均運動エネルギーの減衰と比較。"
            },
            "id": "energy",
            "pointer": "/metrics/relative_final_energy_error",
            "tolerance": 0.001
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Detect kinetic-energy increases in the viscous time history.",
              "ja": "粘性系での時間履歴の運動エネルギー増加を検出。"
            },
            "id": "energy-monotonicity",
            "pointer": "/metrics/maximum_energy_increase",
            "tolerance": 1e-13
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "At fixed finest grid, halving CFL changes velocity by at most 10% of the original analytic error; not an error bound.",
              "ja": "同じ細格子でCFLを半分にした変化が元の解析解誤差の10%以下。誤差上界ではない。"
            },
            "id": "time-sensitivity",
            "pointer": "/metrics/time_change_to_combined_error_ratio",
            "tolerance": 0.1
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
            "expected": "b7c4a6d25801bce445bf047d0df4e8f3083b71b15bcf32f7ba171f5e364e764d",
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
            "https://doi.org/10.1090/S0025-5718-1968-0242392-2"
          ],
          "title": {
            "en": "Periodic Taylor–Green vortex: velocity, decay and divergence",
            "ja": "周期Taylor–Green渦：速度・散逸・発散"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#taylor-green-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/taylor-green.json --output output-taylor-green",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/taylor-green.json",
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
        "execution_group": "taylor-green",
        "expected_failures": [],
        "failure_scope": {
          "en": "Reject nonpositive viscosity/final time, invalid CFL and nondoubling grids. Grid refinement also changes the stable time step and is not a pure spatial-order proof. Fixed-grid CFL reduction measures sensitivity, not a rigorous error bound. No validation of walls, turbulence or arbitrary Reynolds number.",
          "ja": "非正粘性・終端時刻、CFL範囲外、倍増でない格子を拒否。安定時間刻みも変わる格子細分化は空間のみの次数証明ではない。固定格子のCFL半減は時間感度であり厳密誤差上界ではない。壁境界・乱流・任意Reynolds数への検証ではない。"
        },
        "id": "taylor-green",
        "inputs": {
          "path": "recipes/taylor-green.json",
          "sha256": "b7c4a6d25801bce445bf047d0df4e8f3083b71b15bcf32f7ba171f5e364e764d",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/taylor-green.json"
        },
        "method_ids": [
          "projection"
        ],
        "name": {
          "en": "Periodic Taylor–Green vortex: velocity, decay and divergence",
          "ja": "周期Taylor–Green渦：速度・散逸・発散"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/taylor-green/result.json",
            "sha256": "9480f772212302abfa201d9e2bb08e6c6c912b3d7ed87504b9a8659f84177803",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/taylor-green/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/taylor-green/solution.csv",
            "sha256": "0e93c73f16ba65b4319a6e50bfe25a1d64d5c903519903a6ddedb15cf71038dc",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/taylor-green/solution.csv"
          }
        ],
        "problem_id": "taylor-green",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/incompressible/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/incompressible/"
        },
        "reference_notes": {
          "en": "CSV uses C-order (i,j) rows with separate coordinates and numerical/analytic values for u faces, v faces and pressure centers; the components are not collocated. JSON includes energy histories and temporal sensitivity.",
          "ja": "CSVは(i,j)をC順に並べ、u面・v面・圧力中心それぞれの座標、数値解と解析解を別列に保存。MAC速度を同じ位置の成分と誤解しない。JSONにエネルギー履歴と時間感度を保存。"
        },
        "reference_type": "analytic-solution",
        "references": [
          {
            "description": {
              "en": "CSV uses C-order (i,j) rows with separate coordinates and numerical/analytic values for u faces, v faces and pressure centers; the components are not collocated. JSON includes energy histories and temporal sensitivity.",
              "ja": "CSVは(i,j)をC順に並べ、u面・v面・圧力中心それぞれの座標、数値解と解析解を別列に保存。MAC速度を同じ位置の成分と誤解しない。JSONにエネルギー履歴と時間感度を保存。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/taylor-green/result.json"
          },
          {
            "description": {
              "en": "u=sin(x)cos(y)e^(-2nu*t), v=-cos(x)sin(y)e^(-2nu*t), p=(cos(2x)+cos(2y))e^(-4nu*t)/4; mean kinetic energy e^(-4nu*t)/4.",
              "ja": "u=sin x cos y e^(−2νt)、v=−cos x sin y e^(−2νt)、p=(cos2x+cos2y)e^(−4νt)/4。平均運動エネルギーはe^(−4νt)/4。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/incompressible/"
          },
          {
            "description": {
              "en": "Chorin reference already cited by the projection-method record; MAC placement and SSPRK2 details are fixed by the released implementation.",
              "ja": "既存投影法項目のChorin文献。今回のMAC配置とSSPRK2の具体形は公開実装に固定。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1090/S0025-5718-1968-0242392-2"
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
          "en": "Use existing two-dimensional MAC projection, centered convection and explicit SSPRK2. Compare analytic decaying vortex on 16²/32²/64² grids and halve CFL on the finest grid.",
          "ja": "既存の2次元MAC投影法・中心対流項・明示SSPRK2を使用。16²/32²/64²で解析的減衰渦と比較し、最細格子はCFL半減でも確認。"
        },
        "shared_runner_cases": [
          "taylor-green"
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
          "en": "Nondimensional velocity amplitude one and coordinate period 2*pi; viscosity has length²/time units. Pressure is kinematic pressure at unit density. Mean kinetic energy is <u²+v²>/2.",
          "ja": "無次元。速度振幅1、座標周期2π、粘性νの次元は長さ²/時間。圧力は単位密度での比圧力。平均運動エネルギーは〈u²+v²〉/2。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000159",
      "NMA-S-000012",
      "nma-method-projection"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/13",
        "record_sha256": "84d45e3f9b2efa3e7a41b26780582f328f16a55ad915327d1cc06a616ed77388",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/incompressible/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/incompressible/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Use existing two-dimensional MAC projection, centered convection and explicit SSPRK2. Compare analytic decaying vortex on 16²/32²/64² grids and halve CFL on the finest grid. Unit density, [0,2*pi)², nu=0.1 and T=0.5. u0=sin(x)cos(y), v0=-cos(x)sin(y). CFL=0.2 uses the solver's combined advection/diffusion stability estimate; temporal sensitivity uses 0.1.",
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
      "title": "Periodic Taylor–Green vortex: velocity, decay and divergence",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000169"
    },
    "coverage": "Resource metadata for case taylor-green. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000169.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000169-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Use existing two-dimensional MAC projection, centered convection and explicit SSPRK2. Compare analytic decaying vortex on 16²/32²/64² grids and halve CFL on the finest grid. Unit density, [0,2*pi)², nu=0.1 and T=0.5. u0=sin(x)cos(y), v0=-cos(x)sin(y). CFL=0.2 uses the solver's combined advection/diffusion stability estimate; temporal sensitivity uses 0.1.",
        "keywords": [
          "case",
          "taylor-green",
          "周期Taylor–Green渦：速度・散逸・発散",
          "Periodic Taylor–Green vortex: velocity, decay and divergence",
          "projection",
          "NMA-C-000169"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Periodic Taylor–Green vortex: velocity, decay and divergence",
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
  "id": "NMA-C-000169",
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
    "taylor-green",
    "周期Taylor–Green渦：速度・散逸・発散",
    "Periodic Taylor–Green vortex: velocity, decay and divergence",
    "projection",
    "NMA-C-000169"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Periodic Taylor–Green vortex: velocity, decay and divergence",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000169",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000159",
      "target_label": "Periodic Taylor–Green vortex",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-projection",
      "target_label": "MAC pressure projection",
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

# Periodic Taylor–Green vortex: velocity, decay and divergence

Metadata record describing an atlas case resource. Use existing two-dimensional MAC projection, centered convection and explicit SSPRK2. Compare analytic decaying vortex on 16²/32²/64² grids and halve CFL on the finest grid. Unit density, [0,2*pi)², nu=0.1 and T=0.5. u0=sin(x)cos(y), v0=-cos(x)sin(y). CFL=0.2 uses the solver's combined advection/diffusion stability estimate; temporal sensitivity uses 0.1.

## Identity and scope

- Card ID: NMA-C-000169
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/13
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

周期Taylor–Green渦：速度・散逸・発散

既存の2次元MAC投影法・中心対流項・明示SSPRK2を使用。16²/32²/64²で解析的減衰渦と比較し、最細格子はCFL半減でも確認。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000159 — Periodic Taylor–Green vortex
- NMA-S-000012 — Shared numerical-methods package
- nma-method-projection — MAC pressure projection
