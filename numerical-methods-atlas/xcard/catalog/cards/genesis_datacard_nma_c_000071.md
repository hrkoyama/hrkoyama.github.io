---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Advance the existing unit-mass, unit-frequency harmonic oscillator with velocity Verlet. Compare analytic states over 20 time units at 200/400/800 steps, original-energy deviation and reversal. H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2.",
      "ja": "既存の単位質量・単位角振動数の調和振動子をvelocity Verletで進める。20時間単位、200/400/800刻みの解析解比較、元のエネルギー偏差、時間反転を出力。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000071",
      "kind": "case",
      "legacy_ids": [
        "harmonic-oscillator"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000071/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "c1291ab1a327c4adc751549aa388a48a74551c548d725c57b410fcf182abbd21"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/harmonic-oscillator.json",
              "role": "input",
              "sha256": "b498106a876b71e8d6d3444c57b4e6cea0fd2a000d786a5ab3b91ec64804f4b4"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000071/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "ef4aa311c0c48f589db54c81fe8eb751712a57e2064096860f1b2f2e64b64e79"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000071/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000071/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "142b1d2c7b0f376a68af57b8ce237932d9e2d4ef5495764b75ffc021aa1c255a"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/harmonic-oscillator.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "dc7182beb0ca828637b0cf61ddcded9f08af231a99d71a9a2b7a0f4b34907286"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/result.json",
              "role": "reference",
              "sha256": "064e70e60fcd7c8a27408fb342c5e5c10431d53d20c3d162f957ee79f6a3682d"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/result.json",
              "role": "saved-result",
              "sha256": "064e70e60fcd7c8a27408fb342c5e5c10431d53d20c3d162f957ee79f6a3682d"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "Harmonic oscillator: Verlet phase error and energy",
            "ja": "調和振動子：Verletの位相誤差とエネルギー"
          },
          "problem_refs": [
            "NMA-P-000057@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "harmonic-oscillator",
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
      "en": "Harmonic oscillator: Verlet phase error and energy",
      "ja": "調和振動子：Verletの位相誤差とエネルギー"
    },
    "original_metadata_description": {
      "en": "Advance the existing unit-mass, unit-frequency harmonic oscillator with velocity Verlet. Compare analytic states over 20 time units at 200/400/800 steps, original-energy deviation and reversal.",
      "ja": "既存の単位質量・単位角振動数の調和振動子をvelocity Verletで進める。20時間単位、200/400/800刻みの解析解比較、元のエネルギー偏差、時間反転を出力。"
    },
    "records": [
      {
        "assumptions": {
          "en": "H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2.",
          "ja": "H=(q²+p²)/2、(q₀,p₀)=(1,0.2)。固定刻み、非散逸1自由度。初期値・終端時刻・刻み数は入力に明記。最大刻みh=0.1はhω<2の安定域。"
        },
        "boundaries": {
          "en": "Temporal initial-value problem with no spatial boundary; output includes times 0 and 20.",
          "ja": "時間初期値問題。空間境界なし。出力時刻0〜20の両端を含む。"
        },
        "checks": [
          {
            "comparison": "maximum",
            "description": {
              "en": "Compare phase-space error with the analytic solution over all output times.",
              "ja": "全時刻の位相空間誤差を解析解と比較。"
            },
            "id": "analytic-state",
            "pointer": "/metrics/max_state_error",
            "tolerance": 0.001
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Endpoint-error refinement is consistent with second order.",
              "ja": "終端状態誤差の観測次数が2次に整合。"
            },
            "id": "refinement",
            "pointer": "/metrics/minimum_observed_order",
            "tolerance": 1.9
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Measure relative deviation of the original Hamiltonian over this finite interval; not exact conservation.",
              "ja": "元のHamiltonianの相対偏差を有限区間で測る。厳密保存とは呼ばない。"
            },
            "id": "energy-envelope",
            "pointer": "/metrics/max_relative_energy_deviation",
            "tolerance": 0.0002
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "State difference after reversing the same fixed steps.",
              "ja": "固定刻みを逆向きに戻した状態差。"
            },
            "id": "time-reversal",
            "pointer": "/metrics/reversal_error",
            "tolerance": 1e-11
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
            "expected": "b498106a876b71e8d6d3444c57b4e6cea0fd2a000d786a5ab3b91ec64804f4b4",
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
            "https://doi.org/10.1103/PhysRev.159.98"
          ],
          "title": {
            "en": "Harmonic oscillator: Verlet phase error and energy",
            "ja": "調和振動子：Verletの位相誤差とエネルギー"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#harmonic-oscillator-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/harmonic-oscillator.json --output output-harmonic-oscillator",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/harmonic-oscillator.json",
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
        "execution_group": "harmonic-oscillator",
        "expected_failures": [],
        "failure_scope": {
          "en": "Reject h*omega>=2, nonfinite inputs, unknown method/system and non-doubling counts. Accurate reversal does not establish long-time phase accuracy or exact original-Hamiltonian conservation. Not validation of nonlinear oscillators or many-body systems.",
          "ja": "hω≥2、非有限入力、不明な方式・系、倍増でない刻み一覧を拒否。反転が良くても長時間位相誤差や元のHamiltonianの厳密保存を保証しない。非線形振動子・多体系への検証ではない。"
        },
        "id": "harmonic-oscillator",
        "inputs": {
          "path": "recipes/harmonic-oscillator.json",
          "sha256": "b498106a876b71e8d6d3444c57b4e6cea0fd2a000d786a5ab3b91ec64804f4b4",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/harmonic-oscillator.json"
        },
        "method_ids": [
          "verlet"
        ],
        "name": {
          "en": "Harmonic oscillator: Verlet phase error and energy",
          "ja": "調和振動子：Verletの位相誤差とエネルギー"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/harmonic-oscillator/result.json",
            "sha256": "064e70e60fcd7c8a27408fb342c5e5c10431d53d20c3d162f957ee79f6a3682d",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/harmonic-oscillator/solution.csv",
            "sha256": "fbb58428874975e34e32ddbe0b54decf7233385a3e0a0ba4db3abaf896224c3a",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/solution.csv"
          }
        ],
        "problem_id": "harmonic-oscillator",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/symplectic/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/"
        },
        "reference_notes": {
          "en": "CSV aligns numerical/analytic q,p and energy on the finest time grid. Observed order uses endpoint-state errors; energy deviation uses all recorded times.",
          "ja": "CSVは最細刻みの時刻ごとに数値・解析のq,pとエネルギーを整列。観測次数は終端状態誤差から、エネルギー偏差は全保存時刻から計算。"
        },
        "reference_type": "analytic-solution",
        "references": [
          {
            "description": {
              "en": "CSV aligns numerical/analytic q,p and energy on the finest time grid. Observed order uses endpoint-state errors; energy deviation uses all recorded times.",
              "ja": "CSVは最細刻みの時刻ごとに数値・解析のq,pとエネルギーを整列。観測次数は終端状態誤差から、エネルギー偏差は全保存時刻から計算。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/result.json"
          },
          {
            "description": {
              "en": "Independent analytic q=q0*cos(t)+p0*sin(t), p=-q0*sin(t)+p0*cos(t); no fine numerical solution is called exact.",
              "ja": "独立な解析式q=q₀cos t+p₀sin t、p=−q₀sin t+p₀cos t。数値解の細格子値を厳密解とは呼ばない。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/"
          },
          {
            "description": {
              "en": "Existing Verlet-method reference; this run does not reproduce every calculation in the original paper.",
              "ja": "既存のVerlet手法項目の文献。今回の実行で原論文の全計算を再現するわけではない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1103/PhysRev.159.98"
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
          "en": "Advance the existing unit-mass, unit-frequency harmonic oscillator with velocity Verlet. Compare analytic states over 20 time units at 200/400/800 steps, original-energy deviation and reversal.",
          "ja": "既存の単位質量・単位角振動数の調和振動子をvelocity Verletで進める。20時間単位、200/400/800刻みの解析解比較、元のエネルギー偏差、時間反転を出力。"
        },
        "shared_runner_cases": [
          "harmonic-oscillator"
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
          "en": "Nondimensional unit mass m=1 and angular frequency omega=1; p is canonical momentum and energy is (q²+p²)/2.",
          "ja": "無次元化し質量m=1・角振動数ω=1。pはこの規約の正準運動量、エネルギーは(q²+p²)/2。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000057",
      "NMA-S-000012",
      "nma-method-verlet"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/9",
        "record_sha256": "e36609acfb7c29c4416c2fc4dac7f5af799e25d0122f9077b309a92041f55ae5",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/symplectic/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Advance the existing unit-mass, unit-frequency harmonic oscillator with velocity Verlet. Compare analytic states over 20 time units at 200/400/800 steps, original-energy deviation and reversal. H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2.",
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
      "title": "Harmonic oscillator: Verlet phase error and energy",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000071"
    },
    "coverage": "Resource metadata for case harmonic-oscillator. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000071.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000071-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Advance the existing unit-mass, unit-frequency harmonic oscillator with velocity Verlet. Compare analytic states over 20 time units at 200/400/800 steps, original-energy deviation and reversal. H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2.",
        "keywords": [
          "case",
          "harmonic-oscillator",
          "調和振動子：Verletの位相誤差とエネルギー",
          "Harmonic oscillator: Verlet phase error and energy",
          "verlet",
          "NMA-C-000071"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Harmonic oscillator: Verlet phase error and energy",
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
  "id": "NMA-C-000071",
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
    "harmonic-oscillator",
    "調和振動子：Verletの位相誤差とエネルギー",
    "Harmonic oscillator: Verlet phase error and energy",
    "verlet",
    "NMA-C-000071"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Harmonic oscillator: Verlet phase error and energy",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000071",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000057",
      "target_label": "Harmonic oscillator, including complex-ODE form",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-verlet",
      "target_label": "Velocity Verlet / particle leapfrog",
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

# Harmonic oscillator: Verlet phase error and energy

Metadata record describing an atlas case resource. Advance the existing unit-mass, unit-frequency harmonic oscillator with velocity Verlet. Compare analytic states over 20 time units at 200/400/800 steps, original-energy deviation and reversal. H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2.

## Identity and scope

- Card ID: NMA-C-000071
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/9
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

調和振動子：Verletの位相誤差とエネルギー

既存の単位質量・単位角振動数の調和振動子をvelocity Verletで進める。20時間単位、200/400/800刻みの解析解比較、元のエネルギー偏差、時間反転を出力。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000057 — Harmonic oscillator, including complex-ODE form
- NMA-S-000012 — Shared numerical-methods package
- nma-method-verlet — Velocity Verlet / particle leapfrog
