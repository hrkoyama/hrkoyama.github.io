---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Mach-3 forward-facing step: independent C++ finite-grid numerical reference\". Two-dimensional ideal-gas Euler flow with gamma=1.4 in [0,3]×[0,1] excluding the solid step x>=.6,y<.2. Uniform initial/inflow primitive state (rho,u,v,p)=(1.4,3,0,1), reflecting slip channel/step walls, right zero-gradient outflow and T=4. The reference is a separately written C++17 unsplit finite-volume implementation with primitive MUSCL generalized minmod(theta=1.5), Davis HLL flux and Heun/SSPRK2 at CFL=.3 on 240×80 and480×160 cells. Normal slopes touching walls/exterior boundaries are zero; reconstructed primitive slopes may be rescaled without altering cell means. The primary Python calculation uses piecewise-constant HLL plus Heun; flux family/time equations are shared, while implementation and spatial reconstruction are separate. No Woodward–Colella corner entropy/enthalpy reset, state floors or time-step retries are used. The uncorrected corner can produce an entropy layer that affects the downstream reflected shock/Mach stem. This is a finite-grid numerical reference, not an exact solution, rigorous error bound, replication of corner-corrected original PPM figures, or proof that fine slip lines/vortices are resolved. New independent C++17 reference executions at Ny80/160, with source, compiler/invocation, raw-derived arrays, stage-admissibility checks, boundary budgets and hashes retained. This is distinct from reusing the prior Double Mach kit references. Both codes share the HLL flux family and Heun equations and omit the corner entropy fix. Finite-grid reference increments are sensitivity diagnostics, not rigorous error bounds. No external Athena, LAVA or AMROC simulation is claimed. Reference type: numerical-reference. Model identifier: euler. Reference formula: partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| on fluid cells (conservative restriction of a finite-grid reference). Published parameters: {\"corner_entropy_reset\": false, \"gamma\": 1.4, \"inlet_density\": 1.4, \"inlet_mach\": 3.0, \"inlet_pressure\": 1.0, \"reference_grids\": [[240, 80], [480, 160]], \"step_height\": 0.2, \"step_x\": 0.6, \"time\": 4.0}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/kind",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "forward-step",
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
      "en": "Mach-3 forward-facing step: independent C++ finite-grid numerical reference",
      "ja": "Mach 3前向きステップ：独立C++有限格子数値参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution forward-step. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Two-dimensional ideal-gas Euler flow with gamma=1.4 in [0,3]×[0,1] excluding the solid step x>=.6,y<.2. Uniform initial/inflow primitive state (rho,u,v,p)=(1.4,3,0,1), reflecting slip channel/step walls, right zero-gradient outflow and T=4. The reference is a separately written C++17 unsplit finite-volume implementation with primitive MUSCL generalized minmod(theta=1.5), Davis HLL flux and Heun/SSPRK2 at CFL=.3 on 240×80 and480×160 cells. Normal slopes touching walls/exterior boundaries are zero; reconstructed primitive slopes may be rescaled without altering cell means. The primary Python calculation uses piecewise-constant HLL plus Heun; flux family/time equations are shared, while implementation and spatial reconstruction are separate. No Woodward–Colella corner entropy/enthalpy reset, state floors or time-step retries are used. The uncorrected corner can produce an entropy layer that affects the downstream reflected shock/Mach stem. This is a finite-grid numerical reference, not an exact solution, rigorous error bound, replication of corner-corrected original PPM figures, or proof that fine slip lines/vortices are resolved.",
          "ja": "γ=1.4の2次元Euler流れ。[0,3]×[0,1]のうちx≥.6,y<.2は固体とし、初期・入口の(ρ,u,v,p)=(1.4,3,0,1)、上下と段差は滑り壁、右端はゼロ勾配、T=4です。参照は独立したC++17実装のprimitive MUSCL（一般化minmod θ1.5）/Davis HLL/HeunをCFL=.3、240×80・480×160で新規実行しました。境界に接する法線方向の傾きはゼロにし、再構築の傾き再調整はセル平均を変えません。Python主計算は区分定数HLL/Heunで、流束族・時間積分式は共有しますが実装と空間再構築は別です。角のエントロピー/エンタルピー補正、状態floor、刻み再試行はありません。角の数値エントロピー層が下流へ移流され得る無補正条件であり、補正付き原著PPM像の再現とは区別します。固体を除いた保存量を保守的に制限してから圧力を算出し、参照格子差・保存収支・局所診断を残します。有限格子の数値参照であり、厳密2次元解、誤差上界、細いすべり線や巻き上がりの収束証明ではありません。"
        },
        "bounds": [
          [
            0.0,
            3.0
          ],
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Original-problem bibliographic context; no direct full-original-paper review or reproduction of its corner-corrected PPM results is claimed.",
            "role": "original-problem",
            "title": "P. Woodward and P. Colella (1984), The numerical simulation of two-dimensional fluid flow with strong shocks, Journal of Computational Physics54(1),115–173",
            "url": "https://doi.org/10.1016/0021-9991(84)90142-6"
          },
          {
            "note": "Selected text of Example2 on printedpage7/PDFpage11 and Fig3 captions on printedpage8/PDFpage12 checked for Mach3 step geometry,initial/inflow state,T4 and the distinction between untreated and specially treated corners. No figure redistribution or RKDG execution. This publication deliberately uses the uncorrected corner.",
            "role": "checked-setup-and-corner-caveat",
            "title": "B. Cockburn and C.-W. Shu (1991), The P¹-RKDG Method for Two-Dimensional Euler Equations of Gas Dynamics, NASA CR187542 / ICASE91-32, Example2",
            "url": "https://ntrs.nasa.gov/api/citations/19910015505/downloads/19910015505.pdf"
          },
          {
            "note": "MIT. New primitive-MUSCL/generalized-minmod(theta1.5)/Davis-HLL/Heun runs on240×80 and480×160. Reference sourceSHA25666e523f5486179f2c79ac0ad21a35a11856e55a9101e03b8d3bca76cccbd5996; compiler/invocation and execution/quality receipts accompany the arrays. No external AMROC/Athena/LAVA execution.",
            "role": "independent-reference-implementation",
            "title": "Independent educational C++17 forward-step FV reference,2026-11-23",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/forward-step/references/reference.cpp"
          }
        ],
        "components": [
          "density",
          "x momentum",
          "y momentum",
          "total energy"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| on fluid cells (conservative restriction of a finite-grid reference).",
        "id": "forward-step",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "euler",
        "parameters": {
          "corner_entropy_reset": false,
          "gamma": 1.4,
          "inlet_density": 1.4,
          "inlet_mach": 3.0,
          "inlet_pressure": 1.0,
          "reference_grids": [
            [
              240,
              80
            ],
            [
              480,
              160
            ]
          ],
          "step_height": 0.2,
          "step_x": 0.6,
          "time": 4.0
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-forward-step/#forward-step-m3",
          "ja": "/numerical-methods-atlas/ja/read/validation-forward-step/#forward-step-m3"
        },
        "reference_scope": "New independent C++17 reference executions at Ny80/160, with source, compiler/invocation, raw-derived arrays, stage-admissibility checks, boundary budgets and hashes retained. This is distinct from reusing the prior Double Mach kit references. Both codes share the HLL flux family and Heun equations and omit the corner entropy fix. Finite-grid reference increments are sensitivity diagnostics, not rigorous error bounds. No external Athena, LAVA or AMROC simulation is claimed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/forward-step/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/forward-step/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/forward-step-m3/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/forward-step-m3/?lang=ja"
                },
                "id": "forward-step-m3",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/forward-step/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Mach3 forward step: wall budgets and grid verification",
                  "ja": "Mach 3前向きステップ：壁面収支と多格子検証"
                },
                "scope": {
                  "en": "Actual2D Euler finite volumes evolve60x20,120x40 and240x80 meshes toT4, comparing separately implemented MUSCL finite-grid references. Actual numerical wall fluxes, including the vertical and horizontal step faces, close all four conserved budgets. Figures and code explicitly use the variant without corner entropy correction.",
                  "ja": "実際の2次元Euler有限体積計算を60×20・120×40・240×80でT=4まで行い、別実装のMUSCL有限格子参照と比較します。段差の垂直面・上面を含む実際の数値流束から4保存量の収支を評価し、角のエントロピー補正を加えない変種として図とコードを公開します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/forward-step/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/forward-step/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/forward-step/?lang=ja"
            },
            "id": "forward-step",
            "image": {
              "caption": {
                "en": "Density from the actual 2D Euler computation: Mach3,gamma=1.4,T=4,240×80 cells. The solid step is masked. No corner entropy correction is used; the picture does not establish convergence of fine slip lines or vortices.",
                "ja": "実際の2次元Euler計算の密度場。Mach 3、γ=1.4、T=4、240×80セル。固体段差を除いて描きます。角のエントロピー補正は使わず、微細なすべり線・渦の収束を保証する図ではありません。"
              },
              "height": 744,
              "sha256": "14874a4887433c8cfc247d436ce37bc305cf5a6f88f86a9fe54df23827a522a1",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/forward-step/results/forward-step-m3-preview.png",
              "width": 1312
            },
            "name": {
              "en": "Mach-3 forward-facing step",
              "ja": "Mach 3前向きステップ"
            },
            "note": {
              "en": "Conservatively restrict newly independently executed C++17 MUSCL/HLL/Heun reference data. The finite-grid numerical reference shares the HLL family,Heun and the uncorrected corner; it is not an exact full-field solution or error bound.",
              "ja": "新しく独立実行したC++17のMUSCL/HLL/Heun参照を保存量制限で比較します。同じHLL族・Heunと角無補正条件を共有する有限格子数値参照であり、全場の厳密解や誤差上界ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1016/0021-9991(84)90142-6",
          "https://ntrs.nasa.gov/api/citations/19910015505/downloads/19910015505.pdf",
          "https://hrkoyama.github.io/code/validated-examples/2026-11-23/forward-step/references/reference.cpp"
        ],
        "title": {
          "en": "Mach-3 forward-facing step: independent C++ finite-grid numerical reference",
          "ja": "Mach 3前向きステップ：独立C++有限格子数値参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/forward-step-m3/?lang=en#forward-step-m3-en-measurements",
          "ja": "/numerical-methods-atlas/validation/forward-step-m3/?lang=ja#forward-step-m3-ja-measurements"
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
        "pointer": "/cases/21",
        "record_sha256": "ae7daa3fd6307625d2046534991d5550f2fd66d67e85f4c7d23617dc634537ad",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-forward-step/#forward-step-m3",
      "ja": "/numerical-methods-atlas/ja/read/validation-forward-step/#forward-step-m3"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Mach-3 forward-facing step: independent C++ finite-grid numerical reference\". Two-dimensional ideal-gas Euler flow with gamma=1.4 in [0,3]×[0,1] excluding the solid step x>=.6,y<.2. Uniform initial/inflow primitive state (rho,u,v,p)=(1.4,3,0,1), reflecting slip channel/step walls, right zero-gradient outflow and T=4. The reference is a separately written C++17 unsplit finite-volume implementation with primitive MUSCL generalized minmod(theta=1.5), Davis HLL flux and Heun/SSPRK2 at CFL=.3 on 240×80 and480×160 cells. Normal slopes touching walls/exterior boundaries are zero; reconstructed primitive slopes may be rescaled without altering cell means. The primary Python calculation uses piecewise-constant HLL plus Heun; flux family/time equations are shared, while implementation and spatial reconstruction are separate. No Woodward–Colella corner entropy/enthalpy reset, state floors or time-step retries are used. The uncorrected corner can produce an entropy layer that affects the downstream reflected shock/Mach stem. This is a finite-grid numerical reference, not an exact solution, rigorous error bound, replication of corner-corrected original PPM figures, or proof that fine slip lines/vortices are resolved. New independent C++17 reference executions at Ny80/160, with source, compiler/invocation, raw-derived arrays, stage-admissibility checks, boundary budgets and hashes retained. This is distinct from reusing the prior Double Mach kit references. Both codes share the HLL flux family and Heun equations and omit the corner entropy fix. Finite-grid reference increments are sensitivity diagnostics, not rigorous error bounds. No external Athena, LAVA or AMROC simulation is claimed. Reference type: numerical-reference. Model identifier: euler. Reference formula: partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| on fluid cells (conservative restriction of a finite-grid reference). Published parameters: {\"corner_entropy_reset\": false, \"gamma\": 1.4, \"inlet_density\": 1.4, \"inlet_mach\": 3.0, \"inlet_pressure\": 1.0, \"reference_grids\": [[240, 80], [480, 160]], \"step_height\": 0.2, \"step_x\": 0.6, \"time\": 4.0}.",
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
      "title": "Mach-3 forward-facing step: independent C++ finite-grid numerical reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-forward-step"
    },
    "coverage": "Resource metadata for reference-solution forward-step. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_forward_step.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-forward-step-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Mach-3 forward-facing step: independent C++ finite-grid numerical reference\". Two-dimensional ideal-gas Euler flow with gamma=1.4 in [0,3]×[0,1] excluding the solid step x>=.6,y<.2. Uniform initial/inflow primitive state (rho,u,v,p)=(1.4,3,0,1), reflecting slip channel/step walls, right zero-gradient outflow and T=4. The reference is a separately written C++17 unsplit finite-volume implementation with primitive MUSCL generalized minmod(theta=1.5), Davis HLL flux and Heun/SSPRK2 at CFL=.3 on 240×80 and480×160 cells. Normal slopes touching walls/exterior boundaries are zero; reconstructed primitive slopes may be rescaled without altering cell means. The primary Python calculation uses piecewise-constant HLL plus Heun; flux family/time equations are shared, while implementation and spatial reconstruction are separate. No Woodward–Colella corner entropy/enthalpy reset, state floors or time-step retries are used. The uncorrected corner can produce an entropy layer that affects the downstream reflected shock/Mach stem. This is a finite-grid numerical reference, not an exact solution, rigorous error bound, replication of corner-corrected original PPM figures, or proof that fine slip lines/vortices are resolved. New independent C++17 reference executions at Ny80/160, with source, compiler/invocation, raw-derived arrays, stage-admissibility checks, boundary budgets and hashes retained. This is distinct from reusing the prior Double Mach kit references. Both codes share the HLL flux family and Heun equations and omit the corner entropy fix. Finite-grid reference increments are sensitivity diagnostics, not rigorous error bounds. No external Athena, LAVA or AMROC simulation is claimed. Reference type: numerical-reference. Model identifier: euler. Reference formula: partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| on fluid cells (conservative restriction of a finite-grid reference). Published parameters: {\"corner_entropy_reset\": false, \"gamma\": 1.4, \"inlet_density\": 1.4, \"inlet_mach\": 3.0, \"inlet_pressure\": 1.0, \"reference_grids\": [[240, 80], [480, 160]], \"step_height\": 0.2, \"step_x\": 0.6, \"time\": 4.0}.",
        "keywords": [
          "reference-solution",
          "forward-step",
          "Mach 3前向きステップ：独立C++有限格子数値参照",
          "Mach-3 forward-facing step: independent C++ finite-grid numerical reference",
          "nma-reference-solution-forward-step"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Mach-3 forward-facing step: independent C++ finite-grid numerical reference",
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
  "id": "nma-reference-solution-forward-step",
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
    "forward-step",
    "Mach 3前向きステップ：独立C++有限格子数値参照",
    "Mach-3 forward-facing step: independent C++ finite-grid numerical reference",
    "nma-reference-solution-forward-step"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Mach-3 forward-facing step: independent C++ finite-grid numerical reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-forward-step",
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

# Mach-3 forward-facing step: independent C++ finite-grid numerical reference

NaN metadata entry for the reference solution "Mach-3 forward-facing step: independent C++ finite-grid numerical reference". Two-dimensional ideal-gas Euler flow with gamma=1.4 in [0,3]×[0,1] excluding the solid step x>=.6,y<.2. Uniform initial/inflow primitive state (rho,u,v,p)=(1.4,3,0,1), reflecting slip channel/step walls, right zero-gradient outflow and T=4. The reference is a separately written C++17 unsplit finite-volume implementation with primitive MUSCL generalized minmod(theta=1.5), Davis HLL flux and Heun/SSPRK2 at CFL=.3 on 240×80 and480×160 cells. Normal slopes touching walls/exterior boundaries are zero; reconstructed primitive slopes may be rescaled without altering cell means. The primary Python calculation uses piecewise-constant HLL plus Heun; flux family/time equations are shared, while implementation and spatial reconstruction are separate. No Woodward–Colella corner entropy/enthalpy reset, state floors or time-step retries are used. The uncorrected corner can produce an entropy layer that affects the downstream reflected shock/Mach stem. This is a finite-grid numerical reference, not an exact solution, rigorous error bound, replication of corner-corrected original PPM figures, or proof that fine slip lines/vortices are resolved. New independent C++17 reference executions at Ny80/160, with source, compiler/invocation, raw-derived arrays, stage-admissibility checks, boundary budgets and hashes retained. This is distinct from reusing the prior Double Mach kit references. Both codes share the HLL flux family and Heun equations and omit the corner entropy fix. Finite-grid reference increments are sensitivity diagnostics, not rigorous error bounds. No external Athena, LAVA or AMROC simulation is claimed. Reference type: numerical-reference. Model identifier: euler. Reference formula: partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| on fluid cells (conservative restriction of a finite-grid reference). Published parameters: {"corner_entropy_reset": false, "gamma": 1.4, "inlet_density": 1.4, "inlet_mach": 3.0, "inlet_pressure": 1.0, "reference_grids": [[240, 80], [480, 160]], "step_height": 0.2, "step_x": 0.6, "time": 4.0}.

## Identity and scope

- Card ID: nma-reference-solution-forward-step
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/21
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Mach 3前向きステップ：独立C++有限格子数値参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
