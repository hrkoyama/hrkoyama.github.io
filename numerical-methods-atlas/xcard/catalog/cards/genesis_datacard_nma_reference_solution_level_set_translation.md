---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference\". All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity. Geometry is analytic and sampled; no independent numerical PDE engine is executed. Model identifier: level-set-advection. Reference formula: phi(x,y,t)=sqrt((x-cx(t))^2+(y-cy(t))^2)-0.15; c(t)=(0.3+0.2*t,0.35+0.1*t). Published parameters: {\"acceptance\": {\"area_relative_max\": 0.15, \"interface_max\": 0.015, \"order_max\": 3.2, \"order_min\": 0.7, \"redistance_area_relative_max\": 0.25, \"redistance_interface_max\": 0.025, \"time_sensitivity_max\": 0.002}, \"center\": [0.3, 0.35], \"cfl\": 0.35, \"grids\": [32, 64, 128], \"motion\": \"translation\", \"omega\": 0.0, \"pivot\": [0.5, 0.5], \"pseudo_cfl\": 0.3, \"pseudo_steps\": 5, \"radius\": 0.15, \"reinit_interval\": 0.1, \"snapshots\": [0, 0.25, 0.5, 0.75, 1], \"time\": 1.0, \"velocity\": [0.2, 0.1]}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "level-set-translation",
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
      "en": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
      "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution level-set-translation. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35.",
          "ja": "全て無次元、領域[0,1]²、内部φ<0。与えた非圧縮の剛体運動だけを解き、円は境界から離れます。外側2層のゴースト値は各RK段階で解析解を指定します。周期境界ではなく、内部のφは数値更新します。出力時刻0/.25/.5/.75/1、物理Courant数max(|u|+|v|)Δt/Δx≤.35。"
        },
        "bounds": [
          [
            0,
            1
          ],
          [
            0,
            1
          ]
        ],
        "citations": [
          {
            "note": "Selected author-hosted original passages: abstract, implicit front representation and Hamilton–Jacobi transport/normal-motion formulation. No full-paper audit or reproduction of its full experiment suite.",
            "role": "original-formulation-and-selected-reference-context",
            "title": "S. Osher and J. A. Sethian (1988). Fronts propagating with curvature-dependent speed: Algorithms based on Hamilton-Jacobi formulations",
            "url": "https://math.berkeley.edu/~sethian/Papers/sethian.osher.88.pdf"
          },
          {
            "note": "Publisher bibliography and abstract for the original volume-fraction formulation. No full-text algorithm audit or implementation of its donor–acceptor scheme.",
            "role": "original-formulation-and-selected-reference-context",
            "title": "C. W. Hirt and B. D. Nichols (1981). Volume of fluid (VOF) method for the dynamics of free boundaries",
            "url": "https://www.sciencedirect.com/science/article/pii/0021999181901455"
          },
          {
            "note": "Official abstract and bibliography: redistancing quality includes retaining the zero interface; its constrained higher-order algorithm is not the simple Godunov auxiliary iteration implemented here.",
            "role": "original-formulation-and-selected-reference-context",
            "title": "M. Sussman and E. Fatemi (1999). An Efficient, Interface-Preserving Level Set Redistancing Algorithm and Its Application to Interfacial Incompressible Fluid Flow",
            "url": "https://epubs.siam.org/doi/10.1137/S1064827596298245"
          },
          {
            "note": "Author-hosted pp.302–305, equations(1)–(6),(9),(12),(15): signed-distance geometry, enclosed-mass issue and volume-fraction conservation. Sign is reversed here to make phi negative inside. No CLSVOF or two-phase fluid experiment executed.",
            "role": "original-formulation-and-selected-reference-context",
            "title": "M. Sussman and E. G. Puckett (2000). A Coupled Level Set and Volume-of-Fluid Method for Computing 3D and Axisymmetric Incompressible Two-Phase Flows",
            "url": "https://www.math.ucdavis.edu/~egp/PUBLICATIONS/JOURNAL_ARTICLES/APPEARED/2000/MSS-EGP_2000.pdf"
          }
        ],
        "components": [
          "phi"
        ],
        "dimension": 2,
        "field_type": "scalar",
        "formula": "phi(x,y,t)=sqrt((x-cx(t))^2+(y-cy(t))^2)-0.15; c(t)=(0.3+0.2*t,0.35+0.1*t).",
        "id": "level-set-translation",
        "kind": "analytic",
        "kind_label": {
          "en": "Analytic reference",
          "ja": "解析解"
        },
        "model": "level-set-advection",
        "parameters": {
          "acceptance": {
            "area_relative_max": 0.15,
            "interface_max": 0.015,
            "order_max": 3.2,
            "order_min": 0.7,
            "redistance_area_relative_max": 0.25,
            "redistance_interface_max": 0.025,
            "time_sensitivity_max": 0.002
          },
          "center": [
            0.3,
            0.35
          ],
          "cfl": 0.35,
          "grids": [
            32,
            64,
            128
          ],
          "motion": "translation",
          "omega": 0.0,
          "pivot": [
            0.5,
            0.5
          ],
          "pseudo_cfl": 0.3,
          "pseudo_steps": 5,
          "radius": 0.15,
          "reinit_interval": 0.1,
          "snapshots": [
            0,
            0.25,
            0.5,
            0.75,
            1
          ],
          "time": 1.0,
          "velocity": [
            0.2,
            0.1
          ]
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/level-set/",
          "ja": "/numerical-methods-atlas/ja/read/level-set/"
        },
        "reference_scope": "Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity. Geometry is analytic and sampled; no independent numerical PDE engine is executed.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-translation/?lang=ja"
                },
                "id": "level-set-translation",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "level-set"
                ],
                "name": {
                  "en": "2D level-set circle translation: interface, area and redistancing",
                  "ja": "レベルセット円の2D平行移動：界面・面積・再初期化"
                },
                "scope": {
                  "en": "Translate a radius.15 circle from(.3,.35) at velocity(.2,.1) toT=1. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
                  "ja": "中心(.3,.35)の半径.15の円を速度(.2,.1)でT=1まで平行移動します。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/level-set-rotation/?lang=ja"
                },
                "id": "level-set-rotation",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "level-set"
                ],
                "name": {
                  "en": "2D rigid rotation of an off-center level-set circle",
                  "ja": "偏心したレベルセット円の2D剛体回転"
                },
                "scope": {
                  "en": "Rotate a radius.15 circle initially centered at(.68,.5) once about(.5,.5), with angular speed2pi. ENO2/Heun on32²/64²/128² grids compares optional redistancing, intermediate interfaces, geometric area and coupled grid/time refinement.",
                  "ja": "中心(.68,.5)の半径.15の円を(.5,.5)周りに角速度2πで1周回転させます。32²/64²/128²のENO2＋Heunを用い、再初期化の有無、途中の界面位置、面積誤差と格子・刻みの細分化を比べます。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/level-set-circle/?lang=ja"
            },
            "id": "level-set-circle",
            "image": {
              "caption": {
                "en": "Zero contours extracted from actual128² level-set fields: translation(left) and an off-center full rotation(right). Compare analytic interfaces against advection alone and simple redistancing. This is not a VOF calculation, and no area correction is applied.",
                "ja": "実際の128²レベルセット場から抽出した円のゼロ等値線。左は平行移動、右は偏心円の一周回転。解析界面と移流単独・単純な再初期化ありを比較します。VOF計算ではなく、面積保存を補正していません。"
              },
              "height": 652,
              "sha256": "88f72aed9b862da17107f9f1c07c1ca10b3f43e61342de01e03f55379723f730",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/level-set/results/level-set-overview.png",
              "width": 1450
            },
            "name": {
              "en": "Advection of a level-set circle",
              "ja": "レベルセットで表した円の移流"
            },
            "note": {
              "en": "Analytic circle center motion and signed distance provide references for translation and off-center rigid rotation. Interface/area errors of both modes are measured; this is not a VOF or two-phase fluid execution.",
              "ja": "円の平行移動と偏心した剛体回転の解析的な中心運動・符号付き距離が参照です。2モードの面積・界面誤差を測り、VOFや二相流の実行とは区別します。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://math.berkeley.edu/~sethian/Papers/sethian.osher.88.pdf",
          "https://www.sciencedirect.com/science/article/pii/0021999181901455",
          "https://epubs.siam.org/doi/10.1137/S1064827596298245",
          "https://www.math.ucdavis.edu/~egp/PUBLICATIONS/JOURNAL_ARTICLES/APPEARED/2000/MSS-EGP_2000.pdf"
        ],
        "title": {
          "en": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
          "ja": "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/level-set-translation/?lang=en",
          "ja": "/numerical-methods-atlas/validation/level-set-translation/?lang=ja"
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
        "pointer": "/cases/31",
        "record_sha256": "80d5b1a8a1c9d91563812cc6966eec537c4bed2d1f9fe1207f98ff7a26ed974c",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/level-set/",
      "ja": "/numerical-methods-atlas/ja/read/level-set/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference\". All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity. Geometry is analytic and sampled; no independent numerical PDE engine is executed. Model identifier: level-set-advection. Reference formula: phi(x,y,t)=sqrt((x-cx(t))^2+(y-cy(t))^2)-0.15; c(t)=(0.3+0.2*t,0.35+0.1*t). Published parameters: {\"acceptance\": {\"area_relative_max\": 0.15, \"interface_max\": 0.015, \"order_max\": 3.2, \"order_min\": 0.7, \"redistance_area_relative_max\": 0.25, \"redistance_interface_max\": 0.025, \"time_sensitivity_max\": 0.002}, \"center\": [0.3, 0.35], \"cfl\": 0.35, \"grids\": [32, 64, 128], \"motion\": \"translation\", \"omega\": 0.0, \"pivot\": [0.5, 0.5], \"pseudo_cfl\": 0.3, \"pseudo_steps\": 5, \"radius\": 0.15, \"reinit_interval\": 0.1, \"snapshots\": [0, 0.25, 0.5, 0.75, 1], \"time\": 1.0, \"velocity\": [0.2, 0.1]}.",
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
      "title": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-level-set-translation"
    },
    "coverage": "Resource metadata for reference-solution level-set-translation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_level_set_translation.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-level-set-translation-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference\". All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity. Geometry is analytic and sampled; no independent numerical PDE engine is executed. Model identifier: level-set-advection. Reference formula: phi(x,y,t)=sqrt((x-cx(t))^2+(y-cy(t))^2)-0.15; c(t)=(0.3+0.2*t,0.35+0.1*t). Published parameters: {\"acceptance\": {\"area_relative_max\": 0.15, \"interface_max\": 0.015, \"order_max\": 3.2, \"order_min\": 0.7, \"redistance_area_relative_max\": 0.25, \"redistance_interface_max\": 0.025, \"time_sensitivity_max\": 0.002}, \"center\": [0.3, 0.35], \"cfl\": 0.35, \"grids\": [32, 64, 128], \"motion\": \"translation\", \"omega\": 0.0, \"pivot\": [0.5, 0.5], \"pseudo_cfl\": 0.3, \"pseudo_steps\": 5, \"radius\": 0.15, \"reinit_interval\": 0.1, \"snapshots\": [0, 0.25, 0.5, 0.75, 1], \"time\": 1.0, \"velocity\": [0.2, 0.1]}.",
        "keywords": [
          "reference-solution",
          "level-set-translation",
          "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照",
          "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
          "nma-reference-solution-level-set-translation"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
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
  "id": "nma-reference-solution-level-set-translation",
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
    "level-set-translation",
    "レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照",
    "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
    "nma-reference-solution-level-set-translation"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-level-set-translation",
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

# 2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference

NaN metadata entry for the reference solution "2D level-set circle translation: interface, area and redistancing: analytic signed-distance reference". All quantities are nondimensional on[0,1]², with phi<0 inside. The prescribed divergence-free rigid motion keeps the circle away from the boundary. Two exterior ghost layers receive analytic data at each RK stage; this is not a periodic boundary. Every interior value is numerically advanced. Observe0/.25/.5/.75/1; max(|u|+|v|)dt/dx<=.35. Analytic center motion and signed distance provide the reference. Take worst errors over the four positive common observation times. Interface error samples linearly interpolated grid-edge zeros; area comes from the negative portion of a piecewise-linear triangulation between grid centers, retaining initial geometric bias. Also record phi error and distance-gradient quality in|phi_exact|<=2dx, each redistancing area jump and a separateN64 CFL-halving sensitivity. Geometry is analytic and sampled; no independent numerical PDE engine is executed. Model identifier: level-set-advection. Reference formula: phi(x,y,t)=sqrt((x-cx(t))^2+(y-cy(t))^2)-0.15; c(t)=(0.3+0.2*t,0.35+0.1*t). Published parameters: {"acceptance": {"area_relative_max": 0.15, "interface_max": 0.015, "order_max": 3.2, "order_min": 0.7, "redistance_area_relative_max": 0.25, "redistance_interface_max": 0.025, "time_sensitivity_max": 0.002}, "center": [0.3, 0.35], "cfl": 0.35, "grids": [32, 64, 128], "motion": "translation", "omega": 0.0, "pivot": [0.5, 0.5], "pseudo_cfl": 0.3, "pseudo_steps": 5, "radius": 0.15, "reinit_interval": 0.1, "snapshots": [0, 0.25, 0.5, 0.75, 1], "time": 1.0, "velocity": [0.2, 0.1]}.

## Identity and scope

- Card ID: nma-reference-solution-level-set-translation
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/31
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

レベルセット円の2D平行移動：界面・面積・再初期化：解析的符号付き距離参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
