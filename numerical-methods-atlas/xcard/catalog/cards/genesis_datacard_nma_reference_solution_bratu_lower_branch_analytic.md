---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"1D Bratu: Newton–GMRES on the lower branch\". Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: bratu. Reference formula: u(x)=2 log[cosh(beta/2)/cosh(beta(x-1/2))], lambda=2 beta^2/cosh(beta/2)^2; beta=1. Published parameters: {\"beta\": 1, \"boundary_values\": [0, 0], \"branch\": \"lower\", \"domain\": [0, 1], \"initial_guess\": 0, \"interior_nodes\": [31, 63, 127], \"lambda_definition\": \"2*beta^2/cosh(beta/2)^2\", \"linear_solver\": \"gmres\", \"max_iterations\": 30, \"nonlinear_tolerance\": 1e-10}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "bratu-lower-branch-analytic",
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
      "en": "Source-preserving metadata for reference-solution bratu-lower-branch-analytic. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations.",
          "ja": "既存の残差十分減少による減衰NewtonとILU(0)付きGMRES。解析解u=2log[cosh(β/2)/cosh(β(x−1/2))]。βtanh(β/2)<2で小さい枝を選び、初期値は全点零。内部Newton制御は非線形許容値1e-10、最大30反復。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "atlas-formula-or-saved-result",
            "title": "CSV carries finest-grid numerical/analytic values and absolute error. JSON retains each mesh's nonlinear residual, Newton iteration count and minimum damping length.",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/bratu/result.json"
          },
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "atlas-formula-or-saved-result",
            "title": "Evaluate λ and the analytic solution independently from β, retaining the factor 2β².",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sparse-nonlinear/"
          },
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "numerical-method",
            "title": "Existing Newton-method source for sufficient decrease/halving, not direct application of the original minimization theorem.",
            "url": "https://doi.org/10.2140/pjm.1966.16.1"
          },
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "numerical-method",
            "title": "Existing source for inexact Newton inner solves, not a proof specific to this recipe.",
            "url": "https://doi.org/10.1137/0719025"
          }
        ],
        "components": [
          "u"
        ],
        "dimension": 1,
        "field_type": "scalar",
        "formula": "u(x)=2 log[cosh(beta/2)/cosh(beta(x-1/2))], lambda=2 beta^2/cosh(beta/2)^2; beta=1",
        "id": "bratu-lower-branch-analytic",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "bratu",
        "parameters": {
          "beta": 1,
          "boundary_values": [
            0,
            0
          ],
          "branch": "lower",
          "domain": [
            0,
            1
          ],
          "initial_guess": 0,
          "interior_nodes": [
            31,
            63,
            127
          ],
          "lambda_definition": "2*beta^2/cosh(beta/2)^2",
          "linear_solver": "gmres",
          "max_iterations": 30,
          "nonlinear_tolerance": 1e-10
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/sparse-nonlinear/",
          "ja": "/numerical-methods-atlas/ja/read/sparse-nonlinear/"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "Bratu_newton_paper_roles": {
            "10.1137/0719025": "numerical-method",
            "10.2140/pjm.1966.16.1": "numerical-method"
          },
          "boundary": {
            "en": "x∈[0,1], u(0)=u(1)=0; CSV includes both endpoints.",
            "ja": "x∈[0,1]、u(0)=u(1)=0。CSVに両端も含める。"
          },
          "class": "continuous-exact",
          "equation_binding_scope": "Only existing equation IDs are bound. The stiff-cosine problem has no dedicated equation-registry entry; its model tag remains descriptive, not a newly invented catalog ID.",
          "equation_ids": [
            "bratu"
          ],
          "fixed_input_binding": {
            "json_pointer": "/parameters",
            "media_type": "application/json",
            "sha256": "dc20c276f82f6dee68843ccc1cd7e225719bfea103cf2b8715a0a4091955eea9",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/bratu.json"
          },
          "formula_derivation": {
            "historical_original_solution_verified": false,
            "identity": "For u=2log(cosh(beta/2)/cosh(beta*(x-1/2))), u''=-2*beta^2*sech^2(beta*(x-1/2)); lambda*exp(u)=+2*beta^2*sech^2(beta*(x-1/2)). Both boundary values vanish. beta=1 selects the existing lower-branch input.",
            "review_scope": "Atlas algebraic identity/source-formula inspection and inherited immutable verification only; no new numerical execution or newly read original-paper body."
          },
          "independence": "Analytic formula distinct from timeintegrator/finite-difference solver; do notlabelsamecode finegridindependent.",
          "physical_model": "bratu",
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
            "en": "Pointwise continuousu at x_i=i/(N+1),N=31/63/127, includingbothzeroendpoints inCSV. Reference iscontinuumsolution, not anexactdiscreteroot.",
            "ja": "内部点 x_i=i/(N+1)、N=31/63/127 で連続解を点評価し、CSVには零境界の両端も含めます。離散非線形方程式の厳密な根ではありません。"
          },
          "saved_output_bindings": [
            {
              "format": "json",
              "id": "results",
              "sha256": "ef66330cbc22cedbb9978d5a881cd40f4b8562396da67a2da44fb0dffe54745d",
              "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/bratu/result.json"
            },
            {
              "format": "csv",
              "id": "solution",
              "sha256": "bb499ef3d2ad1a7f422214432905510401bd4f514932156d0fb0c2e969228935",
              "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/bratu/solution.csv"
            }
          ],
          "units": {
            "en": "Dimensionless x and u; λ is nondimensional here and scales as inverse length squared for dimensional coordinates. Residuals use the Euclidean norm of interior equations.",
            "ja": "xとuは無次元。λは本規約で無次元化され、次元座標なら逆長さ²に対応する。残差は境界を除いた全内部点のEuclideanノルム。"
          }
        },
        "reference_scope": "Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/bratu/?lang=ja"
                },
                "id": "bratu",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/bratu.json",
                "kind": "common",
                "method_ids": [
                  "newton"
                ],
                "name": {
                  "en": "1D Bratu: Newton–GMRES on the lower branch",
                  "ja": "1次元Bratu：小さい枝のNewton–GMRES"
                },
                "scope": {
                  "en": "Solve the lower branch of −u''=λexp(u), with β=1 and λ=2β²/cosh²(β/2), starting at zero. Check the analytic solution, recomputed nonlinear residual and second-order refinement on 31/63/127 interior nodes.",
                  "ja": "−u''=λexp(u)、β=1・λ=2β²/cosh²(β/2)の小さい枝を零初期値から解く。31/63/127内部点で解析解、独立に再評価した非線形残差、2次格子収束を確認する。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/bratu/?lang=ja"
            },
            "id": "bratu",
            "image": {
              "caption": {
                "en": "Calculated from the public code edition with fixed inputs; inputs, values and checks are linked.",
                "ja": "公開コード版を固定条件で実行して作成した計算結果。条件・値・検査結果を添付。"
              },
              "height": 494,
              "sha256": "e34f1dd633d24164a9f9b10d8c691aa4d8abbe13699ceefbf9ce4262d2a544e1",
              "source_kind": "computed-preview",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/bratu.png",
              "width": 832
            },
            "name": {
              "en": "One-dimensional Bratu boundary-value problem",
              "ja": "1次元Bratu非線形境界値問題"
            },
            "note": {
              "en": "An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution.",
              "ja": "既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/bratu/result.json",
          "https://hrkoyama.github.io/numerical-methods-atlas/en/read/sparse-nonlinear/",
          "https://doi.org/10.2140/pjm.1966.16.1",
          "https://doi.org/10.1137/0719025"
        ],
        "title": {
          "en": "1D Bratu: Newton–GMRES on the lower branch",
          "ja": "1次元Bratu：小さい枝のNewton–GMRES"
        },
        "view": {
          "en": "/numerical-methods-atlas/problems/bratu/?lang=en",
          "ja": "/numerical-methods-atlas/problems/bratu/?lang=ja"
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
        "pointer": "/cases/115",
        "record_sha256": "9655e1284915119c78f1ffe530396a69f301349fce71c8369c69ade608eddb58",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/sparse-nonlinear/",
      "ja": "/numerical-methods-atlas/ja/read/sparse-nonlinear/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"1D Bratu: Newton–GMRES on the lower branch\". Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: bratu. Reference formula: u(x)=2 log[cosh(beta/2)/cosh(beta(x-1/2))], lambda=2 beta^2/cosh(beta/2)^2; beta=1. Published parameters: {\"beta\": 1, \"boundary_values\": [0, 0], \"branch\": \"lower\", \"domain\": [0, 1], \"initial_guess\": 0, \"interior_nodes\": [31, 63, 127], \"lambda_definition\": \"2*beta^2/cosh(beta/2)^2\", \"linear_solver\": \"gmres\", \"max_iterations\": 30, \"nonlinear_tolerance\": 1e-10}.",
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
      "title": "1D Bratu: Newton–GMRES on the lower branch",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-lower-branch-analytic"
    },
    "coverage": "Resource metadata for reference-solution bratu-lower-branch-analytic. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_bratu_lower_branch_analytic.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-bratu-lower-branch-analytic-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"1D Bratu: Newton–GMRES on the lower branch\". Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: bratu. Reference formula: u(x)=2 log[cosh(beta/2)/cosh(beta(x-1/2))], lambda=2 beta^2/cosh(beta/2)^2; beta=1. Published parameters: {\"beta\": 1, \"boundary_values\": [0, 0], \"branch\": \"lower\", \"domain\": [0, 1], \"initial_guess\": 0, \"interior_nodes\": [31, 63, 127], \"lambda_definition\": \"2*beta^2/cosh(beta/2)^2\", \"linear_solver\": \"gmres\", \"max_iterations\": 30, \"nonlinear_tolerance\": 1e-10}.",
        "keywords": [
          "reference-solution",
          "bratu-lower-branch-analytic",
          "1次元Bratu：小さい枝のNewton–GMRES",
          "1D Bratu: Newton–GMRES on the lower branch",
          "nma-reference-solution-bratu-lower-branch-analytic"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "1D Bratu: Newton–GMRES on the lower branch",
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
  "id": "nma-reference-solution-bratu-lower-branch-analytic",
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
    "bratu-lower-branch-analytic",
    "1次元Bratu：小さい枝のNewton–GMRES",
    "1D Bratu: Newton–GMRES on the lower branch",
    "nma-reference-solution-bratu-lower-branch-analytic"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "1D Bratu: Newton–GMRES on the lower branch",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-bratu-lower-branch-analytic",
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

# 1D Bratu: Newton–GMRES on the lower branch

NaN metadata entry for the reference solution "1D Bratu: Newton–GMRES on the lower branch". Existing residual-decrease damped Newton and ILU(0)-GMRES. Analytic u=2log[cosh(β/2)/cosh(β(x−1/2))]. βtanh(β/2)<2 selects the lower branch and all initial unknowns are zero. Nonlinear tolerance is 1e-10 with at most 30 Newton iterations. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: bratu. Reference formula: u(x)=2 log[cosh(beta/2)/cosh(beta(x-1/2))], lambda=2 beta^2/cosh(beta/2)^2; beta=1. Published parameters: {"beta": 1, "boundary_values": [0, 0], "branch": "lower", "domain": [0, 1], "initial_guess": 0, "interior_nodes": [31, 63, 127], "lambda_definition": "2*beta^2/cosh(beta/2)^2", "linear_solver": "gmres", "max_iterations": 30, "nonlinear_tolerance": 1e-10}.

## Identity and scope

- Card ID: nma-reference-solution-bratu-lower-branch-analytic
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/115
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

1次元Bratu：小さい枝のNewton–GMRES



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
