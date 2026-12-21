---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes. Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations.",
      "ja": "−u''=λexp(u)、β=1・λ=2β²/cosh²(β/2)の小さい枝を零初期値から解く。31/63/127内部点で解析解、独立に再評価した非線形残差、2次格子収束を確認する。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000011",
      "kind": "case",
      "legacy_ids": [
        "bratu"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "catalog/identity-snapshots/NMA-C-000011/00.json",
              "pointer": "",
              "role": "case-definition",
              "sha256": "bd20fd339098b6c5def4a4457f49c5689a3bf836e8ea66071fcfd9822716443f"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/bratu.json",
              "role": "input",
              "sha256": "dc20c276f82f6dee68843ccc1cd7e225719bfea103cf2b8715a0a4091955eea9"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000011/00.json",
              "pointer": "/checks",
              "role": "acceptance",
              "sha256": "e283ab368cbe5e309891569db72547ff3a22da3be72b33733550cc821970ccf9"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000011/00.json",
              "pointer": "/expected_failures",
              "role": "acceptance",
              "sha256": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
            },
            {
              "path": "catalog/identity-snapshots/NMA-C-000011/00.json",
              "pointer": "/references",
              "role": "reference",
              "sha256": "5c02f812b788f311e8e32a643f5300314b8b0c2e43e67f9b6330930af129eca4"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/recipes/bratu.json",
              "pointer": "/acceptance",
              "role": "acceptance",
              "sha256": "32022542aef0326eed72d0585314b5226bbc7a864faac17a5747467a6df1dd25"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/bratu/result.json",
              "role": "reference",
              "sha256": "ef66330cbc22cedbb9978d5a881cd40f4b8562396da67a2da44fb0dffe54745d"
            },
            {
              "path": "code/numerical-methods-atlas/2026-11-22/reference/bratu/result.json",
              "role": "saved-result",
              "sha256": "ef66330cbc22cedbb9978d5a881cd40f4b8562396da67a2da44fb0dffe54745d"
            },
            {
              "path": "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json",
              "role": "saved-verification",
              "sha256": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b"
            }
          ],
          "label": {
            "en": "1D Bratu: Newton–GMRES on the lower branch",
            "ja": "1次元Bratu：小さい枝のNewton–GMRES"
          },
          "problem_refs": [
            "NMA-P-000010@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000012@01"
          ]
        }
      ]
    },
    "legacy_id": "bratu",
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
      "en": "1D Bratu: Newton–GMRES on the lower branch",
      "ja": "1次元Bratu：小さい枝のNewton–GMRES"
    },
    "original_metadata_description": {
      "en": "Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.",
      "ja": "−u''=λexp(u)、β=1・λ=2β²/cosh²(β/2)の小さい枝を零初期値から解く。31/63/127内部点で解析解、独立に再評価した非線形残差、2次格子収束を確認する。"
    },
    "records": [
      {
        "assumptions": {
          "en": "Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations.",
          "ja": "既存の残差十分減少による減衰NewtonとILU(0)付きGMRES。解析解u=2log[cosh(β/2)/cosh(β(x−1/2))]。βtanh(β/2)<2で小さい枝を選び、初期値は全点零。内部Newton制御は非線形許容値1e-10、最大30反復。"
        },
        "boundaries": {
          "en": "x∈[0,1], u(0)=u(1)=0; CSV includes both endpoints.",
          "ja": "x∈[0,1]、u(0)=u(1)=0。CSVに両端も含める。"
        },
        "checks": [
          {
            "comparison": "equals",
            "description": {
              "en": "Newton–GMRES reaches its nonlinear residual tolerance on every grid.",
              "ja": "全格子でNewton–GMRESが指定の非線形残差許容値に到達する。"
            },
            "expected": true,
            "id": "nonlinear-convergence",
            "pointer": "/metrics/all_converged",
            "tolerance": 0
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Agreement with the analytic lower branch at β=1; margin above the second-order error at 127 interior nodes.",
              "ja": "β=1の小さい枝の解析解と一致する。127内部点の2次離散誤差に余裕を持つ上限。"
            },
            "id": "lower-branch-continuous-error",
            "pointer": "/metrics/finest_linf_error",
            "tolerance": 1e-05
          },
          {
            "comparison": "minimum",
            "description": {
              "en": "Second-order continuous-solution error reduction on the lower branch.",
              "ja": "小さい枝で格子幅半減により連続解誤差が2次で減る。"
            },
            "id": "second-order-refinement",
            "pointer": "/metrics/minimum_observed_order",
            "tolerance": 1.8
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Euclidean norm of the independently recomputed nonlinear difference residual.",
              "ja": "独立に再評価した非線形差分残差のEuclideanノルム。"
            },
            "id": "independent-nonlinear-residual",
            "pointer": "/metrics/maximum_independent_residual_l2",
            "tolerance": 1e-08
          },
          {
            "comparison": "maximum",
            "description": {
              "en": "Zero Dirichlet values at both endpoints.",
              "ja": "両端の零Dirichlet条件。"
            },
            "id": "dirichlet-boundary",
            "pointer": "/metrics/boundary_maximum_absolute_value",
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
            "expected": "dc20c276f82f6dee68843ccc1cd7e225719bfea103cf2b8715a0a4091955eea9",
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
            "https://doi.org/10.2140/pjm.1966.16.1",
            "https://doi.org/10.1137/0719025"
          ],
          "title": {
            "en": "1D Bratu: Newton–GMRES on the lower branch",
            "ja": "1次元Bratu：小さい枝のNewton–GMRES"
          },
          "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en#bratu-en",
          "version": "2026-11-22"
        },
        "commands": {
          "install": "python -m pip install -r requirements.txt",
          "run": "python run_recipe.py --input recipes/bratu.json --output output-bratu",
          "run_argv": [
            "python",
            "run_recipe.py",
            "--input",
            "recipes/bratu.json",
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
        "execution_group": "bratu",
        "expected_failures": [],
        "failure_scope": {
          "en": "Require the lower-branch declaration, zero initial guess and fixed boundaries. No upper-branch continuation, critical-point tracking, bifurcation or global-convergence guarantee. Fine-grid solutions are not called analytic references.",
          "ja": "小さい枝・零初期値・固定境界の指定を要求する。大きい枝、臨界点近傍の追跡、分岐、任意初期値からの大域収束は保証しない。解の細格子値を解析解とは呼ばない。"
        },
        "id": "bratu",
        "inputs": {
          "path": "recipes/bratu.json",
          "sha256": "dc20c276f82f6dee68843ccc1cd7e225719bfea103cf2b8715a0a4091955eea9",
          "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/bratu.json"
        },
        "method_ids": [
          "newton"
        ],
        "name": {
          "en": "1D Bratu: Newton–GMRES on the lower branch",
          "ja": "1次元Bratu：小さい枝のNewton–GMRES"
        },
        "outputs": [
          {
            "format": "json",
            "generated_path": "result.json",
            "id": "results",
            "path": "reference/bratu/result.json",
            "sha256": "ef66330cbc22cedbb9978d5a881cd40f4b8562396da67a2da44fb0dffe54745d",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/bratu/result.json"
          },
          {
            "format": "csv",
            "generated_path": "solution.csv",
            "id": "solution",
            "path": "reference/bratu/solution.csv",
            "sha256": "bb499ef3d2ad1a7f422214432905510401bd4f514932156d0fb0c2e969228935",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/bratu/solution.csv"
          }
        ],
        "problem_id": "bratu",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sparse-nonlinear/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sparse-nonlinear/"
        },
        "reference_notes": {
          "en": "CSV carries finest-grid numerical/analytic values and absolute error. JSON retains each mesh's nonlinear residual, Newton iteration count and minimum damping length.",
          "ja": "CSVは最細格子の数値解・解析解・絶対誤差。JSONには各格子の真の非線形残差、Newton反復数と最小減衰長を記録する。"
        },
        "reference_type": "analytic-solution",
        "references": [
          {
            "description": {
              "en": "CSV carries finest-grid numerical/analytic values and absolute error. JSON retains each mesh's nonlinear residual, Newton iteration count and minimum damping length.",
              "ja": "CSVは最細格子の数値解・解析解・絶対誤差。JSONには各格子の真の非線形残差、Newton反復数と最小減衰長を記録する。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/bratu/result.json"
          },
          {
            "description": {
              "en": "Evaluate λ and the analytic solution independently from β, retaining the factor 2β².",
              "ja": "λと解析解を同じβから独立に評価し、2β²の係数を落とさない。"
            },
            "type": "analytic-solution",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sparse-nonlinear/"
          },
          {
            "description": {
              "en": "Existing Newton-method source for sufficient decrease/halving, not direct application of the original minimization theorem.",
              "ja": "既存Newton項目の十分減少・半減の文献。本例に原論文の最小化定理を直接適用する主張ではない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.2140/pjm.1966.16.1"
          },
          {
            "description": {
              "en": "Existing source for inexact Newton inner solves, not a proof specific to this recipe.",
              "ja": "既存Newton項目の近似内部線形解法の文献。本レシピ固有の収束定理の証明ではない。"
            },
            "type": "primary-publication",
            "url": "https://doi.org/10.1137/0719025"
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
          "en": "Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.",
          "ja": "−u''=λexp(u)、β=1・λ=2β²/cosh²(β/2)の小さい枝を零初期値から解く。31/63/127内部点で解析解、独立に再評価した非線形残差、2次格子収束を確認する。"
        },
        "shared_runner_cases": [
          "bratu"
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
          "en": "Dimensionless x and u; λ is nondimensional here and scales as inverse length squared for dimensional coordinates. Residuals use the Euclidean norm of interior equations.",
          "ja": "xとuは無次元。λは本規約で無次元化され、次元座標なら逆長さ²に対応する。残差は境界を除いた全内部点のEuclideanノルム。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000010",
      "NMA-S-000012",
      "nma-method-newton"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/code-and-data/examples.json",
        "pointer": "/examples/8",
        "record_sha256": "25462e6644bad1b74354d130d870ca589e3baea6e2a710145c1805f09204af74",
        "sha256": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sparse-nonlinear/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/sparse-nonlinear/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes. Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations.",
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
      "title": "1D Bratu: Newton–GMRES on the lower branch",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000011"
    },
    "coverage": "Resource metadata for case bratu. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000011.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000011-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes. Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations.",
        "keywords": [
          "case",
          "bratu",
          "1次元Bratu：小さい枝のNewton–GMRES",
          "1D Bratu: Newton–GMRES on the lower branch",
          "newton",
          "NMA-C-000011"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "1D Bratu: Newton–GMRES on the lower branch",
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
  "id": "NMA-C-000011",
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
    "bratu",
    "1次元Bratu：小さい枝のNewton–GMRES",
    "1D Bratu: Newton–GMRES on the lower branch",
    "newton",
    "NMA-C-000011"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "1D Bratu: Newton–GMRES on the lower branch",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000011",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000010",
      "target_label": "One-dimensional Bratu boundary-value problem",
      "type": "references"
    },
    {
      "target": "NMA-S-000012",
      "target_label": "Shared numerical-methods package",
      "type": "references"
    },
    {
      "target": "nma-method-newton",
      "target_label": "Armijo-damped Newton",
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

# 1D Bratu: Newton–GMRES on the lower branch

Metadata record describing an atlas case resource. Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes. Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations.

## Identity and scope

- Card ID: NMA-C-000011
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples.json

- JSON pointer: /examples/8
- Source SHA256: 3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7

## 日本語

1次元Bratu：小さい枝のNewton–GMRES

−u''=λexp(u)、β=1・λ=2β²/cosh²(β/2)の小さい枝を零初期値から解く。31/63/127内部点で解析解、独立に再評価した非線形残差、2次格子収束を確認する。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000010 — One-dimensional Bratu boundary-value problem
- NMA-S-000012 — Shared numerical-methods package
- nma-method-newton — Armijo-damped Newton
