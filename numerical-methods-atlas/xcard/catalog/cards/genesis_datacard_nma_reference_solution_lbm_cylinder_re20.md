---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet\". [0,2.2]x[0,.41],center(.2,.2),R.05,nu.001,rho1,mean.2/peak.3/Re20. dx.01/.005,xwet221/441,yhalfway41/82,dt=dx/6,T30,18k/36ksteps. Parabolic inlet;all-nine poststream NEE outletwithrho1andadjacent-interiorvelocity. Original1996two-dimensional steady benchmark estimated intervals,not exact error bounds. The original paper permits an outlet choice; this kinetic outlet is declared separately from later FEATflow do-nothing data. Force/pressure/recirculation comparisons apply to this fixed low-Re case,not arbitrary curved-wall accuracy. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primarycylindermainpassedall33originalgates;independentpublicZIPrerunisseparate. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: Re=Umean D/nu=20; CD=2Fx/(rho Umean^2 D); CL=2Fy/(rho Umean^2 D); delta p=p(.15,.2)-p(.25,.2). Published parameters: {\"annulus\": {\"N\": [80, 160, 240], \"T\": 4, \"inner_speed\": 0.02, \"nu\": 0.01, \"tau\": 0.7}, \"cylinder\": {\"T\": 30, \"dx\": [0.01, 0.005], \"late_checkpoints\": [26, 28, 30], \"mean_U\": 0.2, \"nu\": 0.001, \"peak_U\": 0.3}, \"group\": \"lbm-curved-boundary\", \"schema_version\": 1}."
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
    "legacy_id": "lbm-cylinder-re20",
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
      "en": "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
      "ja": "実LBMのRe20円柱流：Schäfer–Turek形状と明示した流出境界"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution lbm-cylinder-re20. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "[0,2.2]x[0,.41],center(.2,.2),R.05,nu.001,rho1,mean.2/peak.3/Re20. dx.01/.005,xwet221/441,yhalfway41/82,dt=dx/6,T30,18k/36ksteps. Parabolic inlet;all-nine poststream NEE outletwithrho1andadjacent-interiorvelocity.",
          "ja": "[0,2.2]x[0,.41]、中心(.2,.2)、R.05、ν.001、rho1、平均流速.2/最大.3/Re20。dx.01/.005、x wet nodes221/441、y halfway nodes41/82、dt=dx/6、T30、18k/36ksteps。入口parabola、出口はrho1と隣接内点poststream速度による全9成分NEE。"
        },
        "bounds": [
          [
            0,
            2.2
          ],
          [
            0,
            0.41
          ]
        ],
        "citations": [
          {
            "note": "Selected original preprint pp2-7: standard equilibrium, moment-based flat velocity/density boundaries and corner/finite-Mach limitations. No full-paper audit; special d2q9i accuracy is not credited to this standard BGK.",
            "role": "case-method-or-independent-reference",
            "title": "On pressure and velocity flow boundary conditions and bounceback for the lattice Boltzmann BGK model",
            "url": "https://arxiv.org/abs/comp-gas/9611001"
          },
          {
            "note": "Selected original sec3 printed410-414 via disclosed author-content mirror: Eq12/13/14 quadratic reflected-characteristic interpolation,moving-wall coefficient,Eq15 momentum exchange and compromised mass conservation. Generic Lagrange scalar oracle independently qualifies weights andsigns. No localPDF/rendered-symbol audit;2001BFLfulloriginal remains unread.",
            "role": "case-method-or-independent-reference",
            "title": "Lattice Boltzmann method for moving boundaries",
            "url": "https://doi.org/10.1016/S0021-9991(02)00022-0"
          },
          {
            "note": "Original chapter delivered by course mirror after official links404: printed3-4geometry/2D-1/force definitions,7protocol user-selected outlet,11-12Table3 estimated ranges. Not a full-paper or separate local rendered-symbol audit.",
            "role": "case-method-or-independent-reference",
            "title": "Benchmark Computations of Laminar Flow Around a Cylinder",
            "url": "https://kent-and.github.io/mek4250/2021/SchaeferTurek1996.pdf"
          },
          {
            "note": "Actual geometry,do-nothingBC,mean-speed normalization,force/probe definitions and Nabh1998attribution read. Nabh original report not read; its precise values are contextual,not the adopted outlet truth.",
            "role": "case-method-or-independent-reference",
            "title": "DFG flow around cylinder benchmark2D-1, Re20",
            "url": "https://wwwold.mathematik.tu-dortmund.de/~featflow/en/benchmarks/cfdbenchmarking/flow/dfg_benchmark1_re20.html"
          },
          {
            "note": "Official primary abstract actually read: equilibrium/nonequilibrium split and adjacent-fluid extrapolation. Full primary equations unavailable; the adopted all-nine poststream density reservoir is independently derived and qualified,not labelled the exact author implementation.",
            "role": "case-method-or-independent-reference",
            "title": "Non-equilibrium extrapolation method for velocity and pressure boundary conditions in the lattice Boltzmann method",
            "url": "https://cpb.iphy.ac.cn/en/article/doi/10.1088/1009-1963/11/4/310"
          }
        ],
        "components": [
          "drag coefficient",
          "lift coefficient",
          "pressure difference",
          "recirculation length"
        ],
        "dimension": 2,
        "field_type": "system",
        "formula": "Re=Umean D/nu=20; CD=2Fx/(rho Umean^2 D); CL=2Fy/(rho Umean^2 D); delta p=p(.15,.2)-p(.25,.2).",
        "id": "lbm-cylinder-re20",
        "kind": "numerical-reference",
        "kind_label": {
          "en": "Finite-grid numerical reference",
          "ja": "有限格子の数値参照"
        },
        "model": "navier-stokes",
        "parameters": {
          "annulus": {
            "N": [
              80,
              160,
              240
            ],
            "T": 4,
            "inner_speed": 0.02,
            "nu": 0.01,
            "tau": 0.7
          },
          "cylinder": {
            "T": 30,
            "dx": [
              0.01,
              0.005
            ],
            "late_checkpoints": [
              26,
              28,
              30
            ],
            "mean_U": 0.2,
            "nu": 0.001,
            "peak_U": 0.3
          },
          "group": "lbm-curved-boundary",
          "schema_version": 1
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-lbm-curved-boundary/#lbm-cylinder-re20",
          "ja": "/numerical-methods-atlas/ja/read/validation-lbm-curved-boundary/#lbm-cylinder-re20"
        },
        "reference_scope": "Original1996two-dimensional steady benchmark estimated intervals,not exact error bounds. The original paper permits an outlet choice; this kinetic outlet is declared separately from later FEATflow do-nothing data. Force/pressure/recirculation comparisons apply to this fixed low-Re case,not arbitrary curved-wall accuracy. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primarycylindermainpassedall33originalgates;independentpublicZIPrerunisseparate.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-cylinder-re20/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-cylinder-re20/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cylinder-re20/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cylinder-re20/?lang=ja"
                },
                "id": "lbm-cylinder-re20",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-curved-boundary/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
                  "ja": "LBMの実円柱Re20：Schäfer–Turek形状と明示出口"
                },
                "scope": {
                  "en": "Evolve the full-length original2D-1channel andoff-center cylinder on twogrids,checking drag,lift,surface pressure difference,recirculation length andstationarity.",
                  "ja": "標準2D-1の全長channelと偏心円柱を実際に発展し、抗力・揚力・表面圧力差・再循環長と定常性を2格子で検査します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-cylinder-re20/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-cylinder-re20/?lang=ja"
            },
            "id": "lbm-cylinder-re20",
            "image": {
              "caption": {
                "en": "Actual saved2Dfields anddiagnostics fromfixedinputs; reference,boundary anderror scopesaredeclaredinthecase.",
                "ja": "固定入力を実計算した保存配列の2D場と検証診断。参照・境界・誤差の範囲は本文に明記。"
              },
              "height": 800,
              "sha256": "25778fa66822e0ee9f3aa0c9c8258bffceccb906506c11470026cd2d5b086c47",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/lbm-curved-boundary/results/lbm-cylinder-re20-preview.png",
              "width": 1100
            },
            "name": {
              "en": "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
              "ja": "LBMの実円柱Re20：Schäfer–Turek形状と明示出口"
            },
            "note": {
              "en": "Originalpp3/7allow selectingoutflow. AdoptedNEEis independently derived finite reservoir,not claimed exactunread authorimplementation orFEATflowdo-nothing. Nabhvaluesarenotexact adopted-BCtruth andoriginalrangesarenotrigorousenclosures. Retain failedlinear/Zou–Heattempt(outlet-nearstep265). FiniteMach/BC/curveerrors;nogeneralaccuracyguarantee.",
              "ja": "原典p3/p7は出口を選択可。採用NEEは独立導出した有限reservoirで、原著NEE全文の同一実装やFEATflow do-nothingと偽りません。Nabh高精度値は同BCの厳密値ではなく、原典範囲も厳密誤差区間ではありません。線形/Zou–He旧試行はstep265出口近傍で不合格として保持。有限Mach/境界/曲面差を含み一般精度保証なし。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://arxiv.org/abs/comp-gas/9611001",
          "https://doi.org/10.1016/S0021-9991(02)00022-0",
          "https://kent-and.github.io/mek4250/2021/SchaeferTurek1996.pdf",
          "https://wwwold.mathematik.tu-dortmund.de/~featflow/en/benchmarks/cfdbenchmarking/flow/dfg_benchmark1_re20.html",
          "https://cpb.iphy.ac.cn/en/article/doi/10.1088/1009-1963/11/4/310"
        ],
        "title": {
          "en": "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
          "ja": "実LBMのRe20円柱流：Schäfer–Turek形状と明示した流出境界"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/lbm-cylinder-re20/?lang=en#lbm-cylinder-re20-en-measurements",
          "ja": "/numerical-methods-atlas/validation/lbm-cylinder-re20/?lang=ja#lbm-cylinder-re20-ja-measurements"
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
        "pointer": "/cases/63",
        "record_sha256": "389b3b8f3c20f1112dfd3b90d86deebbd88ecfe3f587e53176d1e6b06840b76e",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-lbm-curved-boundary/#lbm-cylinder-re20",
      "ja": "/numerical-methods-atlas/ja/read/validation-lbm-curved-boundary/#lbm-cylinder-re20"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet\". [0,2.2]x[0,.41],center(.2,.2),R.05,nu.001,rho1,mean.2/peak.3/Re20. dx.01/.005,xwet221/441,yhalfway41/82,dt=dx/6,T30,18k/36ksteps. Parabolic inlet;all-nine poststream NEE outletwithrho1andadjacent-interiorvelocity. Original1996two-dimensional steady benchmark estimated intervals,not exact error bounds. The original paper permits an outlet choice; this kinetic outlet is declared separately from later FEATflow do-nothing data. Force/pressure/recirculation comparisons apply to this fixed low-Re case,not arbitrary curved-wall accuracy. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primarycylindermainpassedall33originalgates;independentpublicZIPrerunisseparate. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: Re=Umean D/nu=20; CD=2Fx/(rho Umean^2 D); CL=2Fy/(rho Umean^2 D); delta p=p(.15,.2)-p(.25,.2). Published parameters: {\"annulus\": {\"N\": [80, 160, 240], \"T\": 4, \"inner_speed\": 0.02, \"nu\": 0.01, \"tau\": 0.7}, \"cylinder\": {\"T\": 30, \"dx\": [0.01, 0.005], \"late_checkpoints\": [26, 28, 30], \"mean_U\": 0.2, \"nu\": 0.001, \"peak_U\": 0.3}, \"group\": \"lbm-curved-boundary\", \"schema_version\": 1}.",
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
      "title": "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lbm-cylinder-re20"
    },
    "coverage": "Resource metadata for reference-solution lbm-cylinder-re20. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_lbm_cylinder_re20.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-lbm-cylinder-re20-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet\". [0,2.2]x[0,.41],center(.2,.2),R.05,nu.001,rho1,mean.2/peak.3/Re20. dx.01/.005,xwet221/441,yhalfway41/82,dt=dx/6,T30,18k/36ksteps. Parabolic inlet;all-nine poststream NEE outletwithrho1andadjacent-interiorvelocity. Original1996two-dimensional steady benchmark estimated intervals,not exact error bounds. The original paper permits an outlet choice; this kinetic outlet is declared separately from later FEATflow do-nothing data. Force/pressure/recirculation comparisons apply to this fixed low-Re case,not arbitrary curved-wall accuracy. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primarycylindermainpassedall33originalgates;independentpublicZIPrerunisseparate. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: Re=Umean D/nu=20; CD=2Fx/(rho Umean^2 D); CL=2Fy/(rho Umean^2 D); delta p=p(.15,.2)-p(.25,.2). Published parameters: {\"annulus\": {\"N\": [80, 160, 240], \"T\": 4, \"inner_speed\": 0.02, \"nu\": 0.01, \"tau\": 0.7}, \"cylinder\": {\"T\": 30, \"dx\": [0.01, 0.005], \"late_checkpoints\": [26, 28, 30], \"mean_U\": 0.2, \"nu\": 0.001, \"peak_U\": 0.3}, \"group\": \"lbm-curved-boundary\", \"schema_version\": 1}.",
        "keywords": [
          "reference-solution",
          "lbm-cylinder-re20",
          "実LBMのRe20円柱流：Schäfer–Turek形状と明示した流出境界",
          "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
          "nma-reference-solution-lbm-cylinder-re20"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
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
  "id": "nma-reference-solution-lbm-cylinder-re20",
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
    "lbm-cylinder-re20",
    "実LBMのRe20円柱流：Schäfer–Turek形状と明示した流出境界",
    "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
    "nma-reference-solution-lbm-cylinder-re20"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-lbm-cylinder-re20",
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

# Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet

NaN metadata entry for the reference solution "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet". [0,2.2]x[0,.41],center(.2,.2),R.05,nu.001,rho1,mean.2/peak.3/Re20. dx.01/.005,xwet221/441,yhalfway41/82,dt=dx/6,T30,18k/36ksteps. Parabolic inlet;all-nine poststream NEE outletwithrho1andadjacent-interiorvelocity. Original1996two-dimensional steady benchmark estimated intervals,not exact error bounds. The original paper permits an outlet choice; this kinetic outlet is declared separately from later FEATflow do-nothing data. Force/pressure/recirculation comparisons apply to this fixed low-Re case,not arbitrary curved-wall accuracy. CurrentR4fixedboundaryscope:quadraticcirclelinks;forcylinderall9poststreamNEEreservoir,notlaterdo-nothing. Allpriorfailedarraysretained. Components87and29PASSaredistinctfrommainacceptance;R3annularpFAILisretainedandR4primarycylindermainpassedall33originalgates;independentpublicZIPrerunisseparate. Reference type: numerical-reference. Model identifier: navier-stokes. Reference formula: Re=Umean D/nu=20; CD=2Fx/(rho Umean^2 D); CL=2Fy/(rho Umean^2 D); delta p=p(.15,.2)-p(.25,.2). Published parameters: {"annulus": {"N": [80, 160, 240], "T": 4, "inner_speed": 0.02, "nu": 0.01, "tau": 0.7}, "cylinder": {"T": 30, "dx": [0.01, 0.005], "late_checkpoints": [26, 28, 30], "mean_U": 0.2, "nu": 0.001, "peak_U": 0.3}, "group": "lbm-curved-boundary", "schema_version": 1}.

## Identity and scope

- Card ID: nma-reference-solution-lbm-cylinder-re20
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/63
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

実LBMのRe20円柱流：Schäfer–Turek形状と明示した流出境界



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
