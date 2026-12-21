---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the reference solution \"Guderley converging shock: eigenvalue and spherical semi-analytic reference\". Ideal-gas Euler in spherical radial symmetry, gamma=1.4, with unshocked upstream rho0=1, u=p=0. Lazarus time t in [-1,-0.85] excludes collapse at 0; r in [0,0.75], Rs(t)=0.6*(-t)^alpha and alpha=1/lambda. The initial field already contains the shocked outer similarity state. Lambda was computed and qualified using pinned ExactPack eigenvalue shooting and eight original-state probes. Routine replay reuses that recorded lambda and freshly integrates the same pinned pre-collapse similarity ODE. Full eigenvalue and original-probe regeneration is a separate explicit command. Shells are split at the shock and conserved states are Gauss16 volume averaged, checked against Gauss32; pressure is p(Ubar). This is a dense-output adapter to ExactPack, not closed-form exact cell means or an independent similarity implementation. The figure maps 1D spherical-radial data onto a 2D meridional section, not 2D Cartesian or post-collapse evolution. The retained qualification actually executed pinned ExactPack eexp shooting, critical matching, eight original ramsey.state probes, shock jumps and Gauss16/32 shell checks. Routine replay validates and reuses that recorded lambda instead of repeating shooting or the original probes. It freshly integrates unchanged ramsey.g, checks the new field against eight archived original-source point values, evaluates critical matching once, repeats shell quadrature and runs the separate Atlas HLL/Heun finite-volume Euler evolution. The archived point values are reused; routine replay makes no new original ramsey.state calls. Full qualification regeneration remains an explicit separate command. A dense pre-collapse adapter changes caching, evaluation and coordinates, not the ODE; this is neither an independent similarity implementation, a complete ExactPack suite nor a second numerical Euler engine. Collapse and the reflected-shock B eigenvalue are excluded. Model identifier: euler. Reference formula: R_s(t)=0.6*(-t)^alpha, alpha=1/lambda; x=t*(0.6/r)^lambda; rho=rho0*R(x), u=-r*V(x)/(lambda*t), p=rho*(-r*C(x)/(lambda*t))^2/gamma. For r<R_s:rho=rho0,u=p=0. Published parameters: {\"cfl\": 0.4, \"gamma\": 1.4, \"geometry_dimension\": 3, \"grids\": [128, 256, 512], \"initial_time\": -1.0, \"quadrature_check_order\": 32, \"quadrature_order\": 16, \"rho0\": 1.0, \"shock_scale\": 0.6, \"similarity_alpha\": 0.7171745011559165, \"similarity_lambda\": 1.3943607844230872, \"time\": -0.85, \"upstream_pressure\": 0.0, \"upstream_velocity\": 0.0}."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/assumptions",
      "/atlas/records/0/reference_scope",
      "/atlas/records/0/model",
      "/atlas/records/0/formula",
      "/atlas/records/0/parameters"
    ],
    "legacy_id": "guderley",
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
      "en": "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
      "ja": "Guderley収束衝撃波：固有値と球対称の半解析参照"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for reference-solution guderley. See the original record for evidence and limitations."
    },
    "records": [
      {
        "assumptions": {
          "en": "Ideal-gas Euler in spherical radial symmetry, gamma=1.4, with unshocked upstream rho0=1, u=p=0. Lazarus time t in [-1,-0.85] excludes collapse at 0; r in [0,0.75], Rs(t)=0.6*(-t)^alpha and alpha=1/lambda. The initial field already contains the shocked outer similarity state. Lambda was computed and qualified using pinned ExactPack eigenvalue shooting and eight original-state probes. Routine replay reuses that recorded lambda and freshly integrates the same pinned pre-collapse similarity ODE. Full eigenvalue and original-probe regeneration is a separate explicit command. Shells are split at the shock and conserved states are Gauss16 volume averaged, checked against Gauss32; pressure is p(Ubar). This is a dense-output adapter to ExactPack, not closed-form exact cell means or an independent similarity implementation. The figure maps 1D spherical-radial data onto a 2D meridional section, not 2D Cartesian or post-collapse evolution.",
          "ja": "理想気体Eulerの球半径対称、γ=1.4、未衝撃上流ρ0=1,u=p=0。Lazarus時間t∈[-1,-.85]、r∈[0,.75]、R_s(t)=.6(-t)^α、α=1/λです。原点収束t=0は区間外で、初期場の外側には衝撃後の相似状態があります。λは固定ExactPackの固有値探索と元stateの8点照合で求めた資格確認済みの保存値を通常追試で再利用し、相似ODE・Gauss16/32球殻求積・Euler計算は再実行します。固有値探索と元ソース点照合の再生成は別の明示コマンドです。衝撃で積分を分けた保存量の体積平均からpを求め、原始圧力の平均と区別します。閉形式の厳密セル平均や独立に実装した相似解とは呼びません。図は1D球半径結果の2D子午面表示で、2D Cartesianや反射後の計算ではありません。"
        },
        "bounds": [
          [
            0.0,
            0.75
          ]
        ],
        "citations": [
          {
            "note": "Historical original-problem attribution. Author/year/volume/first page 302 were checked in the pinned ExactPack bibliography and the title in the Lazarus1981 publisher references. The original 1942 text was not inspected and is not claimed as the directly transcribed source of the present fields or measurements.",
            "review_url": "https://epubs.siam.org/doi/10.1137/0718022",
            "role": "historical-original-problem-attribution",
            "title": "G. Guderley (1942), Starke kugelige und zylindrische Verdichtungsstöße in der Nähe des Kugelmittelpunktes bzw. der Zylinderachse, Luftfahrtforschung 19, 302 (first page)",
            "url": "https://raw.githubusercontent.com/lanl/ExactPack/9bacc477eb791e959c9621e771fc7a725db755fa/doc/source/references.rst"
          },
          {
            "note": "The LANL record and abstract distinguish the convergence exponent from the reflected trajectory eigenvalue. This is not a claim to have read the entire paper or reproduced its PDE experiment; the present field is constructed using the pinned ExactPack source.",
            "review_url": "https://laro.lanl.gov/esploro/outputs/journalArticle/The-Guderley-problem-revisited/9916364702403761",
            "role": "semi-analytic-benchmark-and-two-eigenvalue-context",
            "title": "Scott D. Ramsey, James R. Kamm and John H. Bolstad (2012), The Guderley problem revisited, International Journal of Computational Fluid Dynamics 26, 79–99",
            "url": "https://doi.org/10.1080/10618562.2011.647768"
          },
          {
            "note": "Checked the publisher record/abstract and the explicitly attributed equations/table in ExactPack. The tabulated lambda 1.3943607838 is the value transcribed in that code, not an independent retranscription of the original table.",
            "review_url": "https://epubs.siam.org/doi/10.1137/0718022",
            "role": "similarity-coordinate-convention-and-tabulated-exponent",
            "title": "Roger B. Lazarus (1981), Self-Similar Solutions for Converging Shocks and Collapsing Cavities, SIAM Journal on Numerical Analysis 18, 316–371",
            "url": "https://doi.org/10.1137/0718022"
          },
          {
            "note": "Checked the publisher record/abstract and the critical-point phase matching and equation 3.1 implementation in ExactPack eexp. The exponent is computed through that eigenvalue routine rather than fixed by dimensional analysis. The exponent was computed in the retained qualification; routine replay reuses the qualified value. Full eigenvalue shooting is an explicit separate regeneration step.",
            "review_url": "https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/abs/an-analytic-description-of-converging-shock-waves/1D3D7014FF4C6297A5F6DC9BCFDBE0E8",
            "role": "critical-point-eigenvalue-formulation-used-by-ExactPack-eexp",
            "title": "R. F. Chisnell (1998), An analytic description of converging shock waves, Journal of Fluid Mechanics 354, 357–375",
            "url": "https://doi.org/10.1017/S0022112097007775"
          },
          {
            "note": "Cites the ExactPack software paper and its Guderley solver listing. The paper version 1.7.5 is distinguished from the exact source commit used here, whose source, SHA receipts and BSD license are retained.",
            "review_url": "https://www.osti.gov/servlets/purl/2204208",
            "role": "ExactPack-software-reference",
            "title": "Jasper Thrussell and Jim Michael Ferguson (2023), ExactPack: A python library of exact analytic solutions, SoftwareX 24, 101560",
            "url": "https://doi.org/10.1016/j.softx.2023.101560"
          },
          {
            "note": "Inspected pinned eexp, the pre-collapse ODE/state, transcribed tables, official regression values and BSD 3 terms. This is not a claim to have run the complete ExactPack suite; actual reference execution is recorded separately. The selected exponent, pre-collapse ODE and eight original state probes were actually executed; qualification.json and pinned source/license hashes are archived with this release. The public Guderley class, reflected B solve and full ExactPack suite were not run. Routine replay reuses the recorded qualified lambda and freshly integrates the pinned pre-collapse ODE; it does not claim to repeat eexp shooting or the eight original-state probes by default. Their full regeneration is separately available.",
            "role": "actually-executed-semi-analytic-reference-source",
            "title": "Los Alamos National Laboratory / ExactPack contributors (2025), ExactPack Guderley solver, pinned source",
            "url": "https://github.com/lanl/ExactPack/tree/9bacc477eb791e959c9621e771fc7a725db755fa/exactpack/solvers/guderley"
          }
        ],
        "components": [
          "density",
          "radial momentum",
          "total energy"
        ],
        "dimension": 1,
        "field_type": "system",
        "formula": "R_s(t)=0.6*(-t)^alpha, alpha=1/lambda; x=t*(0.6/r)^lambda; rho=rho0*R(x), u=-r*V(x)/(lambda*t), p=rho*(-r*C(x)/(lambda*t))^2/gamma. For r<R_s:rho=rho0,u=p=0.",
        "id": "guderley",
        "kind": "semi-analytic",
        "kind_label": {
          "en": "Semi-analytic reference",
          "ja": "半解析解"
        },
        "model": "euler",
        "parameters": {
          "cfl": 0.4,
          "gamma": 1.4,
          "geometry_dimension": 3,
          "grids": [
            128,
            256,
            512
          ],
          "initial_time": -1.0,
          "quadrature_check_order": 32,
          "quadrature_order": 16,
          "rho0": 1.0,
          "shock_scale": 0.6,
          "similarity_alpha": 0.7171745011559165,
          "similarity_lambda": 1.3943607844230872,
          "time": -0.85,
          "upstream_pressure": 0.0,
          "upstream_velocity": 0.0
        },
        "reading": {
          "en": "/numerical-methods-atlas/en/read/validation-guderley/#guderley-implosion",
          "ja": "/numerical-methods-atlas/ja/read/validation-guderley/#guderley-implosion"
        },
        "reference_scope": "The retained qualification actually executed pinned ExactPack eexp shooting, critical matching, eight original ramsey.state probes, shock jumps and Gauss16/32 shell checks. Routine replay validates and reuses that recorded lambda instead of repeating shooting or the original probes. It freshly integrates unchanged ramsey.g, checks the new field against eight archived original-source point values, evaluates critical matching once, repeats shell quadrature and runs the separate Atlas HLL/Heun finite-volume Euler evolution. The archived point values are reused; routine replay makes no new original ramsey.state calls. Full qualification regeneration remains an explicit separate command. A dense pre-collapse adapter changes caching, evaluation and coordinates, not the ODE; this is neither an independent similarity implementation, a complete ExactPack suite nor a second numerical Euler engine. Collapse and the reflected-shock B eigenvalue are excluded.",
        "related_problems": [
          {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/guderley/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/guderley/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/guderley-implosion/?lang=ja"
                },
                "id": "guderley-implosion",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "hll",
                  "heun"
                ],
                "name": {
                  "en": "Guderley converging shock: lightweight spherical-radial verification",
                  "ja": "Guderley収束衝撃波：球対称の軽量検証"
                },
                "scope": {
                  "en": "An inward spherical Guderley shock in cold stationary gas is evolved from t=-1 to -0.85 on 128/256/512 radial shells. HLL fluxes and Heun steps are checked against a similarity eigenvalue/field, shock trajectory and discrete conservation budgets.",
                  "ja": "冷たい静止気体へ内向きに進む球対称Guderley衝撃波を、128/256/512個の球殻でt=−1から−.85まで計算します。HLL流束とHeun法を、相似指数の固有値・半解析場・衝撃位置・保存収支と照合する軽量例です。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/guderley/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/guderley/?lang=ja"
            },
            "id": "guderley",
            "image": {
              "caption": {
                "en": "A meridional-section display of saved one-dimensional spherical-radial Euler density: gamma=1.4, 512 shells, r in [0,0.75], Rs(-1)=0.6, t=-0.85. Compare the pre-collapse shock entering stationary zero-pressure upstream gas with a semi-analytic reference. This is not 2D Cartesian or post-collapse evolution.",
                "ja": "1次元球対称Eulerの保存済み半径密度を子午面に表示。γ=1.4、512球殻、r∈[0,.75]、R_s(−1)=.6、t=−.85。圧力ゼロの静止上流へ進む収束前の衝撃波を半解析参照と比較します。2D Cartesianや原点反射後の計算ではありません。"
              },
              "height": 880,
              "sha256": "03774f695db7f8e07eb006db120075d808871a194e1ab59abb815995fc53f383",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion-preview.png",
              "width": 1376
            },
            "name": {
              "en": "Guderley converging shock",
              "ja": "Guderleyの収束衝撃波"
            },
            "note": {
              "en": "The pre-collapse branch of the spherical Guderley similarity solution at gamma=1.4 with a cold uniform upstream state. Eigenvalue shooting, similarity-ODE integration and shock-split shell quadrature make it semi-analytic rather than closed-form exact cell means. Routine replay reuses lambda from the retained qualification, freshly integrating the similarity ODE and quadrature; recomputing the eigenvalue and original ExactPack probes is a separate explicit command. This is an adapter to pinned ExactPack, not an independently implemented similarity evaluator. Collapse at the origin, the reflected shock and general equations of state remain outside this example.",
              "ja": "γ=1.4・冷たい一様な上流を持つ球対称Guderley相似解の収束前分岐です。相似指数の固有値探索・相似ODE積分・衝撃位置で分割した球殻求積を含む半解析参照で、閉形式の厳密セル平均ではありません。通常追試は保存済みの資格確認で求めたλを再利用して相似ODEと求積を再実行し、固有値探索と元ExactPack点照合の再生成は別の明示コマンドとします。参照は固定ExactPackに基づくアダプターであり、独立に実装した相似解との照合とは扱いません。原点での収束、反射後の衝撃波、一般のEOSは今回の範囲外です。"
            },
            "relation": "same-problem"
          }
        ],
        "sources": [
          "https://raw.githubusercontent.com/lanl/ExactPack/9bacc477eb791e959c9621e771fc7a725db755fa/doc/source/references.rst",
          "https://doi.org/10.1080/10618562.2011.647768",
          "https://doi.org/10.1137/0718022",
          "https://doi.org/10.1017/S0022112097007775",
          "https://doi.org/10.1016/j.softx.2023.101560",
          "https://github.com/lanl/ExactPack/tree/9bacc477eb791e959c9621e771fc7a725db755fa/exactpack/solvers/guderley"
        ],
        "title": {
          "en": "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
          "ja": "Guderley収束衝撃波：固有値と球対称の半解析参照"
        },
        "view": {
          "en": "/numerical-methods-atlas/validation/guderley-implosion/?lang=en#guderley-implosion-en-measurements",
          "ja": "/numerical-methods-atlas/validation/guderley-implosion/?lang=ja#guderley-implosion-ja-measurements"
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
        "pointer": "/cases/23",
        "record_sha256": "fdd2da1e154ccc6a0d1ec7bab6e0446f0e497c383af1eea4a6bdd1c93c775d38",
        "sha256": "29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/validation-guderley/#guderley-implosion",
      "ja": "/numerical-methods-atlas/ja/read/validation-guderley/#guderley-implosion"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the reference solution \"Guderley converging shock: eigenvalue and spherical semi-analytic reference\". Ideal-gas Euler in spherical radial symmetry, gamma=1.4, with unshocked upstream rho0=1, u=p=0. Lazarus time t in [-1,-0.85] excludes collapse at 0; r in [0,0.75], Rs(t)=0.6*(-t)^alpha and alpha=1/lambda. The initial field already contains the shocked outer similarity state. Lambda was computed and qualified using pinned ExactPack eigenvalue shooting and eight original-state probes. Routine replay reuses that recorded lambda and freshly integrates the same pinned pre-collapse similarity ODE. Full eigenvalue and original-probe regeneration is a separate explicit command. Shells are split at the shock and conserved states are Gauss16 volume averaged, checked against Gauss32; pressure is p(Ubar). This is a dense-output adapter to ExactPack, not closed-form exact cell means or an independent similarity implementation. The figure maps 1D spherical-radial data onto a 2D meridional section, not 2D Cartesian or post-collapse evolution. The retained qualification actually executed pinned ExactPack eexp shooting, critical matching, eight original ramsey.state probes, shock jumps and Gauss16/32 shell checks. Routine replay validates and reuses that recorded lambda instead of repeating shooting or the original probes. It freshly integrates unchanged ramsey.g, checks the new field against eight archived original-source point values, evaluates critical matching once, repeats shell quadrature and runs the separate Atlas HLL/Heun finite-volume Euler evolution. The archived point values are reused; routine replay makes no new original ramsey.state calls. Full qualification regeneration remains an explicit separate command. A dense pre-collapse adapter changes caching, evaluation and coordinates, not the ODE; this is neither an independent similarity implementation, a complete ExactPack suite nor a second numerical Euler engine. Collapse and the reflected-shock B eigenvalue are excluded. Model identifier: euler. Reference formula: R_s(t)=0.6*(-t)^alpha, alpha=1/lambda; x=t*(0.6/r)^lambda; rho=rho0*R(x), u=-r*V(x)/(lambda*t), p=rho*(-r*C(x)/(lambda*t))^2/gamma. For r<R_s:rho=rho0,u=p=0. Published parameters: {\"cfl\": 0.4, \"gamma\": 1.4, \"geometry_dimension\": 3, \"grids\": [128, 256, 512], \"initial_time\": -1.0, \"quadrature_check_order\": 32, \"quadrature_order\": 16, \"rho0\": 1.0, \"shock_scale\": 0.6, \"similarity_alpha\": 0.7171745011559165, \"similarity_lambda\": 1.3943607844230872, \"time\": -0.85, \"upstream_pressure\": 0.0, \"upstream_velocity\": 0.0}.",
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
      "title": "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-guderley"
    },
    "coverage": "Resource metadata for reference-solution guderley. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_reference_solution_guderley.md",
        "id": {
          "type": "local",
          "value": "nma-reference-solution-guderley-metadata"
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
        "dataset_summary": "NaN metadata entry for the reference solution \"Guderley converging shock: eigenvalue and spherical semi-analytic reference\". Ideal-gas Euler in spherical radial symmetry, gamma=1.4, with unshocked upstream rho0=1, u=p=0. Lazarus time t in [-1,-0.85] excludes collapse at 0; r in [0,0.75], Rs(t)=0.6*(-t)^alpha and alpha=1/lambda. The initial field already contains the shocked outer similarity state. Lambda was computed and qualified using pinned ExactPack eigenvalue shooting and eight original-state probes. Routine replay reuses that recorded lambda and freshly integrates the same pinned pre-collapse similarity ODE. Full eigenvalue and original-probe regeneration is a separate explicit command. Shells are split at the shock and conserved states are Gauss16 volume averaged, checked against Gauss32; pressure is p(Ubar). This is a dense-output adapter to ExactPack, not closed-form exact cell means or an independent similarity implementation. The figure maps 1D spherical-radial data onto a 2D meridional section, not 2D Cartesian or post-collapse evolution. The retained qualification actually executed pinned ExactPack eexp shooting, critical matching, eight original ramsey.state probes, shock jumps and Gauss16/32 shell checks. Routine replay validates and reuses that recorded lambda instead of repeating shooting or the original probes. It freshly integrates unchanged ramsey.g, checks the new field against eight archived original-source point values, evaluates critical matching once, repeats shell quadrature and runs the separate Atlas HLL/Heun finite-volume Euler evolution. The archived point values are reused; routine replay makes no new original ramsey.state calls. Full qualification regeneration remains an explicit separate command. A dense pre-collapse adapter changes caching, evaluation and coordinates, not the ODE; this is neither an independent similarity implementation, a complete ExactPack suite nor a second numerical Euler engine. Collapse and the reflected-shock B eigenvalue are excluded. Model identifier: euler. Reference formula: R_s(t)=0.6*(-t)^alpha, alpha=1/lambda; x=t*(0.6/r)^lambda; rho=rho0*R(x), u=-r*V(x)/(lambda*t), p=rho*(-r*C(x)/(lambda*t))^2/gamma. For r<R_s:rho=rho0,u=p=0. Published parameters: {\"cfl\": 0.4, \"gamma\": 1.4, \"geometry_dimension\": 3, \"grids\": [128, 256, 512], \"initial_time\": -1.0, \"quadrature_check_order\": 32, \"quadrature_order\": 16, \"rho0\": 1.0, \"shock_scale\": 0.6, \"similarity_alpha\": 0.7171745011559165, \"similarity_lambda\": 1.3943607844230872, \"time\": -0.85, \"upstream_pressure\": 0.0, \"upstream_velocity\": 0.0}.",
        "keywords": [
          "reference-solution",
          "guderley",
          "Guderley収束衝撃波：固有値と球対称の半解析参照",
          "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
          "nma-reference-solution-guderley"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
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
  "id": "nma-reference-solution-guderley",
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
    "guderley",
    "Guderley収束衝撃波：固有値と球対称の半解析参照",
    "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
    "nma-reference-solution-guderley"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Guderley converging shock: eigenvalue and spherical semi-analytic reference",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-reference-solution-guderley",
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

# Guderley converging shock: eigenvalue and spherical semi-analytic reference

NaN metadata entry for the reference solution "Guderley converging shock: eigenvalue and spherical semi-analytic reference". Ideal-gas Euler in spherical radial symmetry, gamma=1.4, with unshocked upstream rho0=1, u=p=0. Lazarus time t in [-1,-0.85] excludes collapse at 0; r in [0,0.75], Rs(t)=0.6*(-t)^alpha and alpha=1/lambda. The initial field already contains the shocked outer similarity state. Lambda was computed and qualified using pinned ExactPack eigenvalue shooting and eight original-state probes. Routine replay reuses that recorded lambda and freshly integrates the same pinned pre-collapse similarity ODE. Full eigenvalue and original-probe regeneration is a separate explicit command. Shells are split at the shock and conserved states are Gauss16 volume averaged, checked against Gauss32; pressure is p(Ubar). This is a dense-output adapter to ExactPack, not closed-form exact cell means or an independent similarity implementation. The figure maps 1D spherical-radial data onto a 2D meridional section, not 2D Cartesian or post-collapse evolution. The retained qualification actually executed pinned ExactPack eexp shooting, critical matching, eight original ramsey.state probes, shock jumps and Gauss16/32 shell checks. Routine replay validates and reuses that recorded lambda instead of repeating shooting or the original probes. It freshly integrates unchanged ramsey.g, checks the new field against eight archived original-source point values, evaluates critical matching once, repeats shell quadrature and runs the separate Atlas HLL/Heun finite-volume Euler evolution. The archived point values are reused; routine replay makes no new original ramsey.state calls. Full qualification regeneration remains an explicit separate command. A dense pre-collapse adapter changes caching, evaluation and coordinates, not the ODE; this is neither an independent similarity implementation, a complete ExactPack suite nor a second numerical Euler engine. Collapse and the reflected-shock B eigenvalue are excluded. Model identifier: euler. Reference formula: R_s(t)=0.6*(-t)^alpha, alpha=1/lambda; x=t*(0.6/r)^lambda; rho=rho0*R(x), u=-r*V(x)/(lambda*t), p=rho*(-r*C(x)/(lambda*t))^2/gamma. For r<R_s:rho=rho0,u=p=0. Published parameters: {"cfl": 0.4, "gamma": 1.4, "geometry_dimension": 3, "grids": [128, 256, 512], "initial_time": -1.0, "quadrature_check_order": 32, "quadrature_order": 16, "rho0": 1.0, "shock_scale": 0.6, "similarity_alpha": 0.7171745011559165, "similarity_lambda": 1.3943607844230872, "time": -0.85, "upstream_pressure": 0.0, "upstream_velocity": 0.0}.

## Identity and scope

- Card ID: nma-reference-solution-guderley
- Record type: reference-solution
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/solutions/index.json

- JSON pointer: /cases/23
- Source SHA256: 29e5085a4e0a5e3059c30be6a8bdcae18fcaab05253e2c530dd068811ab0515d

## 日本語

Guderley収束衝撃波：固有値と球対称の半解析参照



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
