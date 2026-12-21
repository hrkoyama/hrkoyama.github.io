---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Harmonic oscillator: Verlet phase error and energy\". H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: harmonic-oscillator. Reference formula: q(t)=q0 cos(t)+p0 sin(t),p(t)=p0 cos(t)-q0 sin(t). Published parameters: {\"final_time\": 20.0, \"initial\": [1.0, 0.2], \"method\": \"verlet\", \"step_counts\": [200, 400, 800], \"system\": \"harmonic\"}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "harmonic-oscillator-exact",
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
      "en": "Source-preserving metadata for reference-solution harmonic-oscillator-exact. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2.",
          "ja": "H=(q²+p²)/2、(q₀,p₀)=(1,0.2)。固定刻み、非散逸1自由度。初期値・終端時刻・刻み数は入力に明記。最大刻みh=0.1はhω<2の安定域。"
        },
        "bounds": [],
        "citations": [
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "atlas-formula-or-saved-result",
            "title": "CSV aligns numerical/analytic q,p and energy on the finest time grid. Observed order uses endpoint-state errors; energy deviation uses all recorded times.",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/result.json"
          },
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "atlas-formula-or-saved-result",
            "title": "Independent analytic q=q0*cos(t)+p0*sin(t), p=-q0*sin(t)+p0*cos(t); no fine numerical solution is called exact.",
            "url": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/"
          },
          {
            "note": "Inherited existingexecutioncitation, not newlyreadoriginal. Numericalmethodpapers mustnotbe calledoriginalexactsolution/problem.",
            "role": "numerical-method",
            "title": "Existing Verlet-method reference; this run does not reproduce every calculation in the original paper.",
            "url": "https://doi.org/10.1103/PhysRev.159.98"
          }
        ],
        "components": [
          "q",
          "p"
        ],
        "dimension": null,
        "domain_kind": "finite-dimensional-ivp",
        "field_type": "phase-space state",
        "formula": "q(t)=q0 cos(t)+p0 sin(t),p(t)=p0 cos(t)-q0 sin(t)",
        "id": "harmonic-oscillator-exact",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "harmonic-oscillator",
        "parameters": {
          "final_time": 20.0,
          "initial": [
            1.0,
            0.2
          ],
          "method": "verlet",
          "step_counts": [
            200,
            400,
            800
          ],
          "system": "harmonic"
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/symplectic/",
          "ja": "/numerical-methods-atlas/ja/read/symplectic/"
        },
        "reference_class": "continuous-exact",
        "reference_contract": {
          "boundary": {
            "en": "Temporal initial-value problem with no spatial boundary; output includes times 0 and 20.",
            "ja": "時間初期値問題。空間境界なし。出力時刻0〜20の両端を含む。"
          },
          "class": "continuous-exact",
          "equation_binding_scope": "Only existing equation IDs are bound. The stiff-cosine problem has no dedicated equation-registry entry; its model tag remains descriptive, not a newly invented catalog ID.",
          "equation_ids": [
            "hamiltonian"
          ],
          "fixed_input_binding": {
            "json_pointer": "/parameters",
            "media_type": "application/json",
            "sha256": "b498106a876b71e8d6d3444c57b4e6cea0fd2a000d786a5ab3b91ec64804f4b4",
            "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/harmonic-oscillator.json"
          },
          "formula_derivation": {
            "historical_original_solution_verified": false,
            "identity": "Differentiating the displayed sine/cosine expressions gives q'=p and p'=-q with the stated q0,p0. This continuum trajectory is distinct from the finite-step Verlet map.",
            "review_scope": "Atlas algebraic identity/source-formula inspection and inherited immutable verification only; no new numerical execution or newly read original-paper body."
          },
          "independence": "Analytic formula distinct from timeintegrator/finite-difference solver; do notlabelsamecode finegridindependent.",
          "physical_model": "harmonic-oscillator",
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
            "en": "Exact(q,p) at thesame saved t_k=k*20/n_steps,n_steps=200/400/800. Existing gallerypreview has itsown shorter timewindow; preserveitscaption.",
            "ja": "t_k=20k/n、n=200/400/800 の保存時刻に解析的な q,p を評価します。既存ギャラリーの t≤10 の図は別の表示範囲として保持します。"
          },
          "saved_output_bindings": [
            {
              "format": "json",
              "id": "results",
              "sha256": "064e70e60fcd7c8a27408fb342c5e5c10431d53d20c3d162f957ee79f6a3682d",
              "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/result.json"
            },
            {
              "format": "csv",
              "id": "solution",
              "sha256": "fbb58428874975e34e32ddbe0b54decf7233385a3e0a0ba4db3abaf896224c3a",
              "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/solution.csv"
            }
          ],
          "units": {
            "en": "Nondimensional unit mass m=1 and angular frequency omega=1; p is canonical momentum and energy is (q²+p²)/2.",
            "ja": "無次元化し質量m=1・角振動数ω=1。pはこの規約の正準運動量、エネルギーは(q²+p²)/2。"
          }
        },
        "reference_scope": "Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/harmonic-oscillator/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/harmonic-oscillator/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/harmonic-oscillator/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/harmonic-oscillator/?lang=ja"
                },
                "id": "harmonic-oscillator",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/harmonic-oscillator.json",
                "kind": "common",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Harmonic oscillator: Verlet phase error and energy",
                  "ja": "調和振動子：Verletの位相誤差とエネルギー"
                },
                "scope": {
                  "en": "Advance the existing unit-mass, unit-frequency harmonic oscillator with velocity Verlet. Compare analytic states over 20 time units at 200/400/800 steps, original-energy deviation and reversal.",
                  "ja": "既存の単位質量・単位角振動数の調和振動子をvelocity Verletで進める。20時間単位、200/400/800刻みの解析解比較、元のエネルギー偏差、時間反転を出力。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/harmonic-oscillator/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/harmonic-oscillator/?lang=ja"
            },
            "id": "harmonic-oscillator",
            "image": {
              "caption": {
                "en": "Stored canonical phase orbits for t≤10; methods remain variants of one problem.",
                "ja": "保存済みのt≤10の正準位相軌道。手法違いは同一問題の比較。"
              },
              "height": 494,
              "sha256": "7b2eedfce8ba315a2062cfa67b1c1645bd97ac12f9c07d2d190f65f81aa8089a",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/harmonic-oscillator.png",
              "width": 832
            },
            "name": {
              "en": "Harmonic oscillator, including complex-ODE form",
              "ja": "調和振動子（複素ODE表示も統合）"
            },
            "note": {
              "en": "An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. The existing gallery shows t≤10; the common fixed input ends at20.",
              "ja": "既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。 既存ギャラリーはt≤10、共通固定入力は終端20です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/reference/harmonic-oscillator/result.json",
          "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/",
          "https://doi.org/10.1103/PhysRev.159.98"
        ],
        "title": {
          "en": "Harmonic oscillator: Verlet phase error and energy",
          "ja": "調和振動子：Verletの位相誤差とエネルギー"
        },
        "view": {
          "en": "/numerical-methods-atlas/problems/harmonic-oscillator/?lang=en",
          "ja": "/numerical-methods-atlas/problems/harmonic-oscillator/?lang=ja"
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
        "pointer": "/cases/116",
        "record_sha256": "bf29cf380ea5948195a5e984b7f0e299a0b51cd13d0706dc178c6eb9b83c3b57",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/symplectic/",
      "ja": "/numerical-methods-atlas/ja/read/symplectic/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Harmonic oscillator: Verlet phase error and energy\". H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: harmonic-oscillator. Reference formula: q(t)=q0 cos(t)+p0 sin(t),p(t)=p0 cos(t)-q0 sin(t). Published parameters: {\"final_time\": 20.0, \"initial\": [1.0, 0.2], \"method\": \"verlet\", \"step_counts\": [200, 400, 800], \"system\": \"harmonic\"}.",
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
      "title": "Harmonic oscillator: Verlet phase error and energy",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-harmonic-oscillator-exact"
    },
    "coverage": "Resource metadata for reference-solution harmonic-oscillator-exact. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_harmonic_oscillator_exact.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-harmonic-oscillator-exact-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Harmonic oscillator: Verlet phase error and energy\". H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: harmonic-oscillator. Reference formula: q(t)=q0 cos(t)+p0 sin(t),p(t)=p0 cos(t)-q0 sin(t). Published parameters: {\"final_time\": 20.0, \"initial\": [1.0, 0.2], \"method\": \"verlet\", \"step_counts\": [200, 400, 800], \"system\": \"harmonic\"}.",
        "keywords": [
          "reference-solution",
          "harmonic-oscillator-exact",
          "調和振動子：Verletの位相誤差とエネルギー",
          "Harmonic oscillator: Verlet phase error and energy",
          "nma-reference-solution-harmonic-oscillator-exact"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Harmonic oscillator: Verlet phase error and energy",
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
  "id": "nma-reference-solution-harmonic-oscillator-exact",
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
    "harmonic-oscillator-exact",
    "調和振動子：Verletの位相誤差とエネルギー",
    "Harmonic oscillator: Verlet phase error and energy",
    "nma-reference-solution-harmonic-oscillator-exact"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Harmonic oscillator: Verlet phase error and energy",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-harmonic-oscillator-exact",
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

# Harmonic oscillator: Verlet phase error and energy

NaN metadata entry for the reference solution "Harmonic oscillator: Verlet phase error and energy". H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2. Registration linking existing fixed inputs, analytic references, figures and verification records; no new scientific run. Finite-grid and finite-domain errors remain distinct from exact continuous solutions. Model identifier: harmonic-oscillator. Reference formula: q(t)=q0 cos(t)+p0 sin(t),p(t)=p0 cos(t)-q0 sin(t). Published parameters: {"final_time": 20.0, "initial": [1.0, 0.2], "method": "verlet", "step_counts": [200, 400, 800], "system": "harmonic"}.

## Identity and scope

- Card ID: nma-reference-solution-harmonic-oscillator-exact
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/116
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

調和振動子：Verletの位相誤差とエネルギー



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
