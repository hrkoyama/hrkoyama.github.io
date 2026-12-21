---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Zalesak-type slotted disk: rigid rotation and geometric cell means\". Unit-square two-dimensional scalar transport with prescribed velocity (0.5-y,x-0.5), angular speed 1 and period2*pi. The baseline indicator is one inside the disk of radius 0.15 centered at (0.5,0.75), excluding 0.475<x<0.525 and y<0.85, and zero outside. This isolates the normalized slotted-cylinder component described in the official Firedrake setup; its bell, cone, background 1, DG discretization and inflow boundary are not copied. Periodic finite-volume normal velocities match on opposite faces; the compact exact body stays away from the boundary, while numerical tails are measured. Exact rigid characteristics and analytic disk/polygon intersection areas define the reference cell means, not rasterized point samples or a second numerical PDE solution. A full turn returns to the initial continuum shape; rotated/shifted variants are separate fixed diagnostics. The reference is inverse rigid rotation of a fixed discontinuous geometric set and analytic area integration over each cell. Full-turn return, total geometric area, rotated geometry and an independently evaluated quadrature comparison are checked by the dedicated release; actual execution is established by its saved qualification and test receipt. No Firedrake PDE or FCT algorithm is executed. The normalized shape component is distinguished from the combined Firedrake demonstration and the uninspected full Zalesak1979 numerical setup. Model identifier: rotational-advection. Reference formula: q(x,t)=1_D(c+R(-t)(x-c)); qbar_K(t)=area(K intersect [c+R(t)(D-c)])/area(K), c=(0.5,0.5), T=2*pi. D=disk((0.5,0.75),0.15) minus {0.475<x<0.525,y<0.85}. Published parameters: {\"angular_speed\": 1.0, \"boundary\": \"periodic finite volume; exact compact support stays inside\", \"disk_center\": [0.5, 0.75], \"disk_radius\": 0.15, \"grids\": [64, 128, 256], \"inside_value\": 1.0, \"outside_value\": 0.0, \"period\": \"2*pi\", \"rotation_center\": [0.5, 0.5], \"slot_x\": [0.475, 0.525], \"slot_y_upper\": 0.85}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "zalesak-rotation",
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
      "en": "Zalesak-type slotted disk: rigid rotation and geometric cell means",
      "ja": "Zalesak型の切り欠き円盤：剛体回転と幾何学的セル平均"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution zalesak-rotation. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Unit-square two-dimensional scalar transport with prescribed velocity (0.5-y,x-0.5), angular speed 1 and period2*pi. The baseline indicator is one inside the disk of radius 0.15 centered at (0.5,0.75), excluding 0.475<x<0.525 and y<0.85, and zero outside. This isolates the normalized slotted-cylinder component described in the official Firedrake setup; its bell, cone, background 1, DG discretization and inflow boundary are not copied. Periodic finite-volume normal velocities match on opposite faces; the compact exact body stays away from the boundary, while numerical tails are measured. Exact rigid characteristics and analytic disk/polygon intersection areas define the reference cell means, not rasterized point samples or a second numerical PDE solution. A full turn returns to the initial continuum shape; rotated/shifted variants are separate fixed diagnostics.",
          "ja": "単位正方形の2次元スカラー輸送です。速度(.5−y,x−.5)、角速度1、周期2π、中心(.5,.75)・半径.15の円盤から.475<x<.525かつy<.85のスロットを除き、内部1・外部0とします。公式Firedrake例の正規化した切り欠き円盤だけを取り出した変種で、bell・cone・背景値1・DG・流入境界は再現しません。周期有限体積の対向面では法線速度が一致します。連続解の台は境界から離れており、数値的な裾は別に測ります。参照は剛体回転の逆特性と円盤・多角形の解析的な面積積分によるセル平均で、点値を並べた画像や別PDE計算の細格子解ではありません。一回転後の連続形状への帰還と、位置・初期角度を変えた固定診断を区別します。"
        },
        "bounds": [
          [
            0.0,
            1.0
          ],
          [
            0.0,
            1.0
          ]
        ],
        "citations": [
          {
            "note": "Publisher bibliography and abstract checked. Direct full-text access was unavailable; no complete original-test transcription or FCT replication is claimed.",
            "role": "historical-original-problem-attribution",
            "title": "Steven T. Zalesak (1979), Fully multidimensional flux-corrected transport algorithms for fluids, Journal of Computational Physics 31, 335–362",
            "url": "https://doi.org/10.1016/0021-9991(79)90051-2"
          },
          {
            "note": "Inspected the official velocity, period and geometry definitions. This release isolates a 0–1 slotted disk and uses periodic finite volumes; the official bell/cone/background 1, DG scheme, inflow boundary and full Firedrake experiment are not reproduced or executed.",
            "role": "official-setup-cross-check",
            "title": "Firedrake project, DG advection demo: normalized slotted-cylinder geometry and rigid velocity",
            "url": "https://www.firedrakeproject.org/demos/DG_advection.py.html"
          },
          {
            "note": "The official Firedrake demonstration attributes its rotating-body setup to this work. Its role here is contextual attribution, not a claim that the full paper or its numerical algorithm was implemented.",
            "role": "official-demo-historical-context",
            "title": "Randall J. LeVeque (1996), High-Resolution Conservative Algorithms for Advection in Incompressible Flow, SIAM Journal on Numerical Analysis 33, 627–665",
            "url": "https://doi.org/10.1137/0733033"
          }
        ],
        "components": [
          "q"
        ],
        "dimension": 2,
        "field_type": "scalar",
        "formula": "q(x,t)=1_D(c+R(-t)(x-c)); qbar_K(t)=area(K intersect [c+R(t)(D-c)])/area(K), c=(0.5,0.5), T=2*pi. D=disk((0.5,0.75),0.15) minus {0.475<x<0.525,y<0.85}.",
        "id": "zalesak-rotation",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "rotational-advection",
        "parameters": {
          "angular_speed": 1.0,
          "boundary": "periodic finite volume; exact compact support stays inside",
          "disk_center": [
            0.5,
            0.75
          ],
          "disk_radius": 0.15,
          "grids": [
            64,
            128,
            256
          ],
          "inside_value": 1.0,
          "outside_value": 0.0,
          "period": "2*pi",
          "rotation_center": [
            0.5,
            0.5
          ],
          "slot_x": [
            0.475,
            0.525
          ],
          "slot_y_upper": 0.85
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-zalesak/#zalesak-rotation",
          "ja": "/numerical-methods-atlas/ja/read/validation-zalesak/#zalesak-rotation"
        },
        "reference_scope": "The reference is inverse rigid rotation of a fixed discontinuous geometric set and analytic area integration over each cell. Full-turn return, total geometric area, rotated geometry and an independently evaluated quadrature comparison are checked by the dedicated release; actual execution is established by its saved qualification and test receipt. No Firedrake PDE or FCT algorithm is executed. The normalized shape component is distinguished from the combined Firedrake demonstration and the uninspected full Zalesak1979 numerical setup.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/zalesak/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/zalesak/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/zalesak-rotation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/zalesak-rotation/?lang=ja"
                },
                "id": "zalesak-rotation",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/zalesak/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "upwind",
                  "muscl",
                  "minmod",
                  "ssprk33"
                ],
                "name": {
                  "en": "Zalesak-type 2D rotation: conservation, bounds and shape error",
                  "ja": "Zalesak型2D回転輸送：保存・有界性・形状誤差"
                },
                "scope": {
                  "en": "Rotate a slotted disk through one full turn with an actual 2D finite-volume solver, comparing donor-cell and minmod MUSCL. Eight runs combine three grids with half-cell-center and 45-degree-start probes; measure conservation, bounds at every SSP stage, shape error and slot filling.",
                  "ja": "スロット付き円盤を実際の2次元有限体積法で一回転させ、donor-cellとminmod MUSCLを比較します。3格子と、半セルの中心ずらし・45度の初期向きを含む8計算で、保存・各SSP段の有界性・形状誤差とスロットの埋まりを測ります。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/zalesak/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/zalesak/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/zalesak/?lang=ja"
            },
            "id": "zalesak",
            "image": {
              "caption": {
                "en": "Saved cell means on the finest grid of actual two-dimensional scalar transport. Zoom x in[.28,.72],y in[.53,.97] from the full unit square and compare donor-cell upwinding and minmod MUSCL after one revolution against geometric reference cell means. Slot diffusion remains visible; this is not an FCT algorithm or Euler-flow calculation.",
                "ja": "実際の2次元スカラー輸送の最細格子の保存セル平均。全[0,1]²のうちx∈[.28,.72], y∈[.53,.97]の円盤周辺を拡大し、一回転後の一次風上とminmod MUSCLを幾何学的な参照セル平均と比較します。切り欠きの数値拡散を残した図で、FCT法やEuler流体の計算ではありません。"
              },
              "height": 800,
              "sha256": "4c1236cfeda0f42d555a6a918ed20682729c95c91f2ab6a9c615e2eb5fbcdccc",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/zalesak/results/zalesak-rotation-preview.png",
              "width": 1680
            },
            "name": {
              "en": "Zalesak-type slotted-disk rotation",
              "ja": "Zalesak型の切り欠き円盤の回転輸送"
            },
            "note": {
              "en": "Fix the disk and slot geometry and compare stored initial/returned cell means. Distinguish indicator point samples and a finer PDE calculation from this geometric reference.",
              "ja": "円盤とスロットの定義を固定し、保存した初期・帰還時のセル平均と比較します。指示関数の点値や別実装PDEの細格子解を参照と混同しません。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://doi.org/10.1016/0021-9991(79)90051-2",
          "https://www.firedrakeproject.org/demos/DG_advection.py.html",
          "https://doi.org/10.1137/0733033"
        ],
        "title": {
          "en": "Zalesak-type slotted disk: rigid rotation and geometric cell means",
          "ja": "Zalesak型の切り欠き円盤：剛体回転と幾何学的セル平均"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/zalesak-rotation/?lang=en#zalesak-rotation-en-measurements",
          "ja": "/numerical-methods-atlas/validation/zalesak-rotation/?lang=ja#zalesak-rotation-ja-measurements"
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
        "pointer": "/cases/24",
        "record_sha256": "7ee816547ee6d1acbdcc0ec862bf344bb677a2b17f2ef7a82a6d70a71cc6a527",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-zalesak/#zalesak-rotation",
      "ja": "/numerical-methods-atlas/ja/read/validation-zalesak/#zalesak-rotation"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Zalesak-type slotted disk: rigid rotation and geometric cell means\". Unit-square two-dimensional scalar transport with prescribed velocity (0.5-y,x-0.5), angular speed 1 and period2*pi. The baseline indicator is one inside the disk of radius 0.15 centered at (0.5,0.75), excluding 0.475<x<0.525 and y<0.85, and zero outside. This isolates the normalized slotted-cylinder component described in the official Firedrake setup; its bell, cone, background 1, DG discretization and inflow boundary are not copied. Periodic finite-volume normal velocities match on opposite faces; the compact exact body stays away from the boundary, while numerical tails are measured. Exact rigid characteristics and analytic disk/polygon intersection areas define the reference cell means, not rasterized point samples or a second numerical PDE solution. A full turn returns to the initial continuum shape; rotated/shifted variants are separate fixed diagnostics. The reference is inverse rigid rotation of a fixed discontinuous geometric set and analytic area integration over each cell. Full-turn return, total geometric area, rotated geometry and an independently evaluated quadrature comparison are checked by the dedicated release; actual execution is established by its saved qualification and test receipt. No Firedrake PDE or FCT algorithm is executed. The normalized shape component is distinguished from the combined Firedrake demonstration and the uninspected full Zalesak1979 numerical setup. Model identifier: rotational-advection. Reference formula: q(x,t)=1_D(c+R(-t)(x-c)); qbar_K(t)=area(K intersect [c+R(t)(D-c)])/area(K), c=(0.5,0.5), T=2*pi. D=disk((0.5,0.75),0.15) minus {0.475<x<0.525,y<0.85}. Published parameters: {\"angular_speed\": 1.0, \"boundary\": \"periodic finite volume; exact compact support stays inside\", \"disk_center\": [0.5, 0.75], \"disk_radius\": 0.15, \"grids\": [64, 128, 256], \"inside_value\": 1.0, \"outside_value\": 0.0, \"period\": \"2*pi\", \"rotation_center\": [0.5, 0.5], \"slot_x\": [0.475, 0.525], \"slot_y_upper\": 0.85}.",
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
      "title": "Zalesak-type slotted disk: rigid rotation and geometric cell means",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-zalesak-rotation"
    },
    "coverage": "Resource metadata for reference-solution zalesak-rotation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_zalesak_rotation.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-zalesak-rotation-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Zalesak-type slotted disk: rigid rotation and geometric cell means\". Unit-square two-dimensional scalar transport with prescribed velocity (0.5-y,x-0.5), angular speed 1 and period2*pi. The baseline indicator is one inside the disk of radius 0.15 centered at (0.5,0.75), excluding 0.475<x<0.525 and y<0.85, and zero outside. This isolates the normalized slotted-cylinder component described in the official Firedrake setup; its bell, cone, background 1, DG discretization and inflow boundary are not copied. Periodic finite-volume normal velocities match on opposite faces; the compact exact body stays away from the boundary, while numerical tails are measured. Exact rigid characteristics and analytic disk/polygon intersection areas define the reference cell means, not rasterized point samples or a second numerical PDE solution. A full turn returns to the initial continuum shape; rotated/shifted variants are separate fixed diagnostics. The reference is inverse rigid rotation of a fixed discontinuous geometric set and analytic area integration over each cell. Full-turn return, total geometric area, rotated geometry and an independently evaluated quadrature comparison are checked by the dedicated release; actual execution is established by its saved qualification and test receipt. No Firedrake PDE or FCT algorithm is executed. The normalized shape component is distinguished from the combined Firedrake demonstration and the uninspected full Zalesak1979 numerical setup. Model identifier: rotational-advection. Reference formula: q(x,t)=1_D(c+R(-t)(x-c)); qbar_K(t)=area(K intersect [c+R(t)(D-c)])/area(K), c=(0.5,0.5), T=2*pi. D=disk((0.5,0.75),0.15) minus {0.475<x<0.525,y<0.85}. Published parameters: {\"angular_speed\": 1.0, \"boundary\": \"periodic finite volume; exact compact support stays inside\", \"disk_center\": [0.5, 0.75], \"disk_radius\": 0.15, \"grids\": [64, 128, 256], \"inside_value\": 1.0, \"outside_value\": 0.0, \"period\": \"2*pi\", \"rotation_center\": [0.5, 0.5], \"slot_x\": [0.475, 0.525], \"slot_y_upper\": 0.85}.",
        "keywords": [
          "reference-solution",
          "zalesak-rotation",
          "Zalesak型の切り欠き円盤：剛体回転と幾何学的セル平均",
          "Zalesak-type slotted disk: rigid rotation and geometric cell means",
          "nma-reference-solution-zalesak-rotation"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Zalesak-type slotted disk: rigid rotation and geometric cell means",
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
  "id": "nma-reference-solution-zalesak-rotation",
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
    "zalesak-rotation",
    "Zalesak型の切り欠き円盤：剛体回転と幾何学的セル平均",
    "Zalesak-type slotted disk: rigid rotation and geometric cell means",
    "nma-reference-solution-zalesak-rotation"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Zalesak-type slotted disk: rigid rotation and geometric cell means",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-zalesak-rotation",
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

# Zalesak-type slotted disk: rigid rotation and geometric cell means

NaN metadata entry for the reference solution "Zalesak-type slotted disk: rigid rotation and geometric cell means". Unit-square two-dimensional scalar transport with prescribed velocity (0.5-y,x-0.5), angular speed 1 and period2*pi. The baseline indicator is one inside the disk of radius 0.15 centered at (0.5,0.75), excluding 0.475<x<0.525 and y<0.85, and zero outside. This isolates the normalized slotted-cylinder component described in the official Firedrake setup; its bell, cone, background 1, DG discretization and inflow boundary are not copied. Periodic finite-volume normal velocities match on opposite faces; the compact exact body stays away from the boundary, while numerical tails are measured. Exact rigid characteristics and analytic disk/polygon intersection areas define the reference cell means, not rasterized point samples or a second numerical PDE solution. A full turn returns to the initial continuum shape; rotated/shifted variants are separate fixed diagnostics. The reference is inverse rigid rotation of a fixed discontinuous geometric set and analytic area integration over each cell. Full-turn return, total geometric area, rotated geometry and an independently evaluated quadrature comparison are checked by the dedicated release; actual execution is established by its saved qualification and test receipt. No Firedrake PDE or FCT algorithm is executed. The normalized shape component is distinguished from the combined Firedrake demonstration and the uninspected full Zalesak1979 numerical setup. Model identifier: rotational-advection. Reference formula: q(x,t)=1_D(c+R(-t)(x-c)); qbar_K(t)=area(K intersect [c+R(t)(D-c)])/area(K), c=(0.5,0.5), T=2*pi. D=disk((0.5,0.75),0.15) minus {0.475<x<0.525,y<0.85}. Published parameters: {"angular_speed": 1.0, "boundary": "periodic finite volume; exact compact support stays inside", "disk_center": [0.5, 0.75], "disk_radius": 0.15, "grids": [64, 128, 256], "inside_value": 1.0, "outside_value": 0.0, "period": "2*pi", "rotation_center": [0.5, 0.5], "slot_x": [0.475, 0.525], "slot_y_upper": 0.85}.

## Identity and scope

- Card ID: nma-reference-solution-zalesak-rotation
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/24
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Zalesak型の切り欠き円盤：剛体回転と幾何学的セル平均



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
