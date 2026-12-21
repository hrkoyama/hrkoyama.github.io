---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Double Mach reflection: saved independent finite-grid numerical reference\". Two-dimensional ideal-gas Euler flow on [0,4] × [0,1], with gamma = 1.4, a Mach-10 incident shock at 60 degrees, initial shock foot x = 1/6 and final time T = 0.2. The saved reference uses a separately written, unsplit primitive MUSCL/HLL/Heun finite-volume code on 256 × 64 and 512 × 128 cells. Its generalized-minmod slope parameter is theta = 1.5 (MC-type, rather than canonical MC with theta = 2). The primary and reference codes share the HLL flux family and Heun time-integration equations, while their spatial reconstruction and implementations are separate. Conservative restriction produces comparison cell means. Previously executed source, data and receipts are reused from the immutable RKDG2D kit; no reference PDE, Athena or LAVA was executed anew for this addition. Reference grid differences indicate finite-resolution sensitivity, not rigorous error bounds. This is not an analytic 2D solution or a convergence test for the thin wall jet and vortex pattern. The incident discontinuity is classified at cell centers, rather than initialized from exact cut-cell averages. Previously independently executed finite-volume reference data and source, copied with hashes and the MIT license from the immutable RKDG2D kit. The HLL flux family and Heun equations are shared, while spatial reconstruction and implementation are separate. No new reference PDE or external Athena/LAVA execution. Finite-grid and wall-jet resolution limits remain explicit. Reference type: numerical-reference. Model identifier: euler. Reference formula: partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| (conservative restriction of saved finite-grid data). Published parameters: {\"gamma\": 1.4, \"incident_mach\": 10.0, \"initial_shock_foot_x\": 0.16666666666666666, \"reference_grids\": [[256, 64], [512, 128]], \"shock_angle_degrees\": 60.0, \"time\": 0.2}."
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
    "legacy_id": "double-mach",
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
      "en": "Double Mach reflection: saved independent finite-grid numerical reference",
      "ja": "Double Mach反射：保存済み独立有限格子数値参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution double-mach. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Two-dimensional ideal-gas Euler flow on [0,4] × [0,1], with gamma = 1.4, a Mach-10 incident shock at 60 degrees, initial shock foot x = 1/6 and final time T = 0.2. The saved reference uses a separately written, unsplit primitive MUSCL/HLL/Heun finite-volume code on 256 × 64 and 512 × 128 cells. Its generalized-minmod slope parameter is theta = 1.5 (MC-type, rather than canonical MC with theta = 2). The primary and reference codes share the HLL flux family and Heun time-integration equations, while their spatial reconstruction and implementations are separate. Conservative restriction produces comparison cell means. Previously executed source, data and receipts are reused from the immutable RKDG2D kit; no reference PDE, Athena or LAVA was executed anew for this addition. Reference grid differences indicate finite-resolution sensitivity, not rigorous error bounds. This is not an analytic 2D solution or a convergence test for the thin wall jet and vortex pattern. The incident discontinuity is classified at cell centers, rather than initialized from exact cut-cell averages.",
          "ja": "領域[0,4]×[0,1]の2次元理想気体Euler、γ=1.4、Mach10・角度60度の入射衝撃波、初期の衝撃脚x=1/6、最終時刻T=.2。保存参照は別実装の非分割primitive MUSCL/HLL/Heun有限体積法（勾配制限はgeneralized minmodのθ=1.5、MC型であり標準MCのθ=2とは異なる）で、256×64と512×128セルです。主計算とHLLという流束族・Heun時間積分の数式を共有しますが、空間再構成と実装は別です。保存量を保つ制限で比較用セル平均を得ます。不変のRKDG2Dキットで以前に実行したソース・配列・記録を再利用し、今回の参照PDE・Athena・LAVAの新規実行ではありません。参照の格子差も有限分解能の感度指標で、厳密な誤差上界ではありません。厳密2D解でも細いwall jet・渦構造の収束検証でもありません。 入射不連続面の初期化はセル中心での状態判定であり、衝撃面で切られたセルの厳密平均からの初期化ではありません。"
        },
        "bounds": [
          [
            0.0,
            4.0
          ],
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Publisher metadata/abstract and official NASA setup checked. No direct full-original-paper review is claimed.",
            "role": "original-problem",
            "title": "P. Woodward and P. Colella (1984), The numerical simulation of two-dimensional fluid flow with strong shocks, Journal of Computational Physics54(1),115–173",
            "url": "https://doi.org/10.1016/0021-9991(84)90142-6"
          },
          {
            "note": "Official selected setup and boundary cross-check only; no LAVA execution or figure redistribution.",
            "role": "official-setup-cross-check",
            "title": "NASA LAVA tutorial: Double Mach Reflection",
            "url": "https://www.nas.nasa.gov/LAVA/unst_docs/tutorials/double_mach/double_mach/"
          },
          {
            "note": "Selected sourceSHA256bc206f991594c6b011bb3cde50f104b8806a371df19af0464ff6b1a1d1cc39af; archiveSHA2566fa8d75c1f70281eb0a78363eb3323c5a9a1b006f01f49182c4827f4d5710a69. Reuse previously executed256×64 and512×128 arrays, source and records under MIT; no new reference PDE/Athena/LAVA execution. Reference has an adaptive retry capability, but the selected saved records report zero rejected steps.",
            "role": "executed-reference-implementation",
            "title": "Previously executed independent FV-MUSCL/generalized-minmod(theta1.5)/HLL/Heun reference distributed with the RKDG2D agent kit,2026-11-23-r2",
            "url": "https://hrkoyama.github.io/code/rkdg2d/2026-11-23-r2/atlas-rkdg-agent-kit.zip"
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
        "formula": "partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| (conservative restriction of saved finite-grid data).",
        "id": "double-mach",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "euler",
        "parameters": {
          "gamma": 1.4,
          "incident_mach": 10.0,
          "initial_shock_foot_x": 0.16666666666666666,
          "reference_grids": [
            [
              256,
              64
            ],
            [
              512,
              128
            ]
          ],
          "shock_angle_degrees": 60.0,
          "time": 0.2
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-double-mach/#double-mach-reflection",
          "ja": "/numerical-methods-atlas/ja/read/validation-double-mach/#double-mach-reflection"
        },
        "reference_scope": "Previously independently executed finite-volume reference data and source, copied with hashes and the MIT license from the immutable RKDG2D kit. The HLL flux family and Heun equations are shared, while spatial reconstruction and implementation are separate. No new reference PDE or external Athena/LAVA execution. Finite-grid and wall-jet resolution limits remain explicit.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/double-mach/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/double-mach/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/double-mach-reflection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/double-mach-reflection/?lang=ja"
                },
                "id": "double-mach-reflection",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/double-mach/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Double Mach reflection: lightweight grid verification",
                  "ja": "Double Mach反射：多格子の軽量検証"
                },
                "scope": {
                  "en": "Full 2D Euler finite volumes evolve the existing Double Mach initial/boundary data to T=.2 on64x16,128x32 and256x64 cells. Compare a separately written finite-grid reference, actual boundary-flux budgets, an upper incident-front position and a fixed near-wall region.",
                  "ja": "既存のDouble Mach反射と同じ初期値・境界を使い、64×16・128×32・256×64の実2D Euler有限体積計算をT=.2まで実行します。別実装の有限格子参照との差、実際の境界流束収支、上部の入射衝撃位置と壁近傍を比較します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/double-mach/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/double-mach/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/double-mach/?lang=ja"
            },
            "id": "double-mach",
            "image": {
              "caption": {
                "en": "Density from the actual 2D Euler calculation: Mach 10, gamma = 1.4, T = 0.2, 256 × 64 cells. Differences from a saved reference computed with a separate FV implementation and wall-jet diagnostics remain visible. The picture does not establish convergence of thin jets or vortices.",
                "ja": "実際の2次元Euler計算の密度場。Mach10、γ=1.4、T=.2、256×64セル。保存済みの別実装FV参照への差とwall jet診断を示します。細い噴流・渦構造の収束を保証する図ではありません。"
              },
              "height": 728,
              "sha256": "53153eee0fd13c933f8da09b0d628169906c4962c4926555858542d965c27587",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection-preview.png",
              "width": 1312
            },
            "name": {
              "en": "Double Mach reflection",
              "ja": "二重Mach反射"
            },
            "note": {
              "en": "Compare against two previously independently executed finite-volume reference grids using conservative restriction. This is a finite-grid numerical reference, not an exact2D solution or error bound.",
              "ja": "以前に独立実行した2格子の有限体積参照を保存量制限で比較します。有限格子数値参照であり、厳密2D解や誤差上界ではありません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1016/0021-9991(84)90142-6",
          "https://www.nas.nasa.gov/LAVA/unst_docs/tutorials/double_mach/double_mach/",
          "https://hrkoyama.github.io/code/rkdg2d/2026-11-23-r2/atlas-rkdg-agent-kit.zip"
        ],
        "title": {
          "en": "Double Mach reflection: saved independent finite-grid numerical reference",
          "ja": "Double Mach反射：保存済み独立有限格子数値参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/double-mach-reflection/?lang=en#double-mach-reflection-en-measurements",
          "ja": "/numerical-methods-atlas/validation/double-mach-reflection/?lang=ja#double-mach-reflection-ja-measurements"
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
        "pointer": "/cases/20",
        "record_sha256": "8d58d60960e754393154b211cbc64a99e0b2c23552e2c5b42a979ed1e7e67229",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-double-mach/#double-mach-reflection",
      "ja": "/numerical-methods-atlas/ja/read/validation-double-mach/#double-mach-reflection"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Double Mach reflection: saved independent finite-grid numerical reference\". Two-dimensional ideal-gas Euler flow on [0,4] × [0,1], with gamma = 1.4, a Mach-10 incident shock at 60 degrees, initial shock foot x = 1/6 and final time T = 0.2. The saved reference uses a separately written, unsplit primitive MUSCL/HLL/Heun finite-volume code on 256 × 64 and 512 × 128 cells. Its generalized-minmod slope parameter is theta = 1.5 (MC-type, rather than canonical MC with theta = 2). The primary and reference codes share the HLL flux family and Heun time-integration equations, while their spatial reconstruction and implementations are separate. Conservative restriction produces comparison cell means. Previously executed source, data and receipts are reused from the immutable RKDG2D kit; no reference PDE, Athena or LAVA was executed anew for this addition. Reference grid differences indicate finite-resolution sensitivity, not rigorous error bounds. This is not an analytic 2D solution or a convergence test for the thin wall jet and vortex pattern. The incident discontinuity is classified at cell centers, rather than initialized from exact cut-cell averages. Previously independently executed finite-volume reference data and source, copied with hashes and the MIT license from the immutable RKDG2D kit. The HLL flux family and Heun equations are shared, while spatial reconstruction and implementation are separate. No new reference PDE or external Athena/LAVA execution. Finite-grid and wall-jet resolution limits remain explicit. Reference type: numerical-reference. Model identifier: euler. Reference formula: partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| (conservative restriction of saved finite-grid data). Published parameters: {\"gamma\": 1.4, \"incident_mach\": 10.0, \"initial_shock_foot_x\": 0.16666666666666666, \"reference_grids\": [[256, 64], [512, 128]], \"shock_angle_degrees\": 60.0, \"time\": 0.2}.",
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
      "title": "Double Mach reflection: saved independent finite-grid numerical reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-double-mach"
    },
    "coverage": "Resource metadata for reference-solution double-mach. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_double_mach.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-double-mach-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Double Mach reflection: saved independent finite-grid numerical reference\". Two-dimensional ideal-gas Euler flow on [0,4] × [0,1], with gamma = 1.4, a Mach-10 incident shock at 60 degrees, initial shock foot x = 1/6 and final time T = 0.2. The saved reference uses a separately written, unsplit primitive MUSCL/HLL/Heun finite-volume code on 256 × 64 and 512 × 128 cells. Its generalized-minmod slope parameter is theta = 1.5 (MC-type, rather than canonical MC with theta = 2). The primary and reference codes share the HLL flux family and Heun time-integration equations, while their spatial reconstruction and implementations are separate. Conservative restriction produces comparison cell means. Previously executed source, data and receipts are reused from the immutable RKDG2D kit; no reference PDE, Athena or LAVA was executed anew for this addition. Reference grid differences indicate finite-resolution sensitivity, not rigorous error bounds. This is not an analytic 2D solution or a convergence test for the thin wall jet and vortex pattern. The incident discontinuity is classified at cell centers, rather than initialized from exact cut-cell averages. Previously independently executed finite-volume reference data and source, copied with hashes and the MIT license from the immutable RKDG2D kit. The HLL flux family and Heun equations are shared, while spatial reconstruction and implementation are separate. No new reference PDE or external Athena/LAVA execution. Finite-grid and wall-jet resolution limits remain explicit. Reference type: numerical-reference. Model identifier: euler. Reference formula: partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| (conservative restriction of saved finite-grid data). Published parameters: {\"gamma\": 1.4, \"incident_mach\": 10.0, \"initial_shock_foot_x\": 0.16666666666666666, \"reference_grids\": [[256, 64], [512, 128]], \"shock_angle_degrees\": 60.0, \"time\": 0.2}.",
        "keywords": [
          "reference-solution",
          "double-mach",
          "Double Mach反射：保存済み独立有限格子数値参照",
          "Double Mach reflection: saved independent finite-grid numerical reference",
          "nma-reference-solution-double-mach"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Double Mach reflection: saved independent finite-grid numerical reference",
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
  "id": "nma-reference-solution-double-mach",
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
    "double-mach",
    "Double Mach反射：保存済み独立有限格子数値参照",
    "Double Mach reflection: saved independent finite-grid numerical reference",
    "nma-reference-solution-double-mach"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Double Mach reflection: saved independent finite-grid numerical reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-double-mach",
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

# Double Mach reflection: saved independent finite-grid numerical reference

NaN metadata entry for the reference solution "Double Mach reflection: saved independent finite-grid numerical reference". Two-dimensional ideal-gas Euler flow on [0,4] × [0,1], with gamma = 1.4, a Mach-10 incident shock at 60 degrees, initial shock foot x = 1/6 and final time T = 0.2. The saved reference uses a separately written, unsplit primitive MUSCL/HLL/Heun finite-volume code on 256 × 64 and 512 × 128 cells. Its generalized-minmod slope parameter is theta = 1.5 (MC-type, rather than canonical MC with theta = 2). The primary and reference codes share the HLL flux family and Heun time-integration equations, while their spatial reconstruction and implementations are separate. Conservative restriction produces comparison cell means. Previously executed source, data and receipts are reused from the immutable RKDG2D kit; no reference PDE, Athena or LAVA was executed anew for this addition. Reference grid differences indicate finite-resolution sensitivity, not rigorous error bounds. This is not an analytic 2D solution or a convergence test for the thin wall jet and vortex pattern. The incident discontinuity is classified at cell centers, rather than initialized from exact cut-cell averages. Previously independently executed finite-volume reference data and source, copied with hashes and the MIT license from the immutable RKDG2D kit. The HLL flux family and Heun equations are shared, while spatial reconstruction and implementation are separate. No new reference PDE or external Athena/LAVA execution. Finite-grid and wall-jet resolution limits remain explicit. Reference type: numerical-reference. Model identifier: euler. Reference formula: partial_t U + partial_x F(U) + partial_y G(U) = 0; Uref_C = sum_f(|C_f| Uref_f)/|C| (conservative restriction of saved finite-grid data). Published parameters: {"gamma": 1.4, "incident_mach": 10.0, "initial_shock_foot_x": 0.16666666666666666, "reference_grids": [[256, 64], [512, 128]], "shock_angle_degrees": 60.0, "time": 0.2}.

## Identity and scope

- Card ID: nma-reference-solution-double-mach
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/20
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Double Mach反射：保存済み独立有限格子数値参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
