---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
      "ja": "0.4+sin(2πx)をT=.25まで移流。Gauss点・Radau補正のFRと既存のmodal DGをp=1/2、8/16/32セルで実行し、誤差・質量・時間積分誤差を測ります。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000001",
      "kind": "case",
      "legacy_ids": [
        "fr-periodic-advection"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/cases.json",
              "pointer": "/1",
              "role": "case-definition",
              "sha256": "798367a43c5dff3398fd92d46ecbf0ee40c8655f27a818de6f5c137bd59775e2"
            },
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/inputs.json",
              "pointer": "/cases/fr-periodic-advection",
              "role": "input",
              "sha256": "8fd6d7fa0cc0005f2c81e663d703df7235488afb6f0f03f4de0323941e72085d"
            },
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/inputs.json",
              "pointer": "/cases/fr-periodic-advection/acceptance",
              "role": "acceptance",
              "sha256": "8ae1682732e6d2aafbed2a0086db667d94af772a1a3151f16eedeb7d0452994b"
            },
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/cases.json",
              "pointer": "/1/formulas",
              "role": "reference",
              "sha256": "47076aa0d38d0a5e25c0d8623204408cfdc8e3d13590140453689f644fddb7ee"
            },
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/cases.json",
              "pointer": "/1/validation",
              "role": "reference",
              "sha256": "e9a910bdf036ebc5cf5e6e1176c72148d2a761089823a7e51e18250a713fee37"
            },
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/results/result.json",
              "pointer": "/cases/1",
              "role": "saved-result",
              "sha256": "adcf2518edc1c1c9cbe4bb7a62b3c77bc6e6ed713e0011bdcc9b220dc1739c66"
            },
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/verification.json",
              "role": "saved-verification",
              "sha256": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54"
            },
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/pre-run-contract.json",
              "role": "provenance",
              "sha256": "64cccbb8409c9991d991d5644b06bf009c0983dab95c67d6b189790576695272"
            },
            {
              "path": "code/validated-examples/2026-11-23/sem-fr/baseline-provenance.json",
              "role": "provenance",
              "sha256": "70001473d8ee048971fb9c348392ec86747f73478731eb6b323c01f1b08d4c9d"
            }
          ],
          "label": {
            "en": "1D periodic FR advection: Radau correction and published DG comparison",
            "ja": "FR法の1D周期移流：Radau補正と既存DGの比較"
          },
          "problem_refs": [
            "NMA-P-000001@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000001@00"
          ]
        }
      ]
    },
    "legacy_id": "fr-periodic-advection",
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
      "en": "1D periodic FR advection: Radau correction and published DG comparison",
      "ja": "FR法の1D周期移流：Radau補正と既存DGの比較"
    },
    "original_metadata_description": {
      "en": "Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.",
      "ja": "0.4+sin(2πx)をT=.25まで移流。Gauss点・Radau補正のFRと既存のmodal DGをp=1/2、8/16/32セルで実行し、誤差・質量・時間積分誤差を測ります。"
    },
    "records": [
      {
        "additional_figures": [
          {
            "caption": {
              "en": "Saved FR initial/final field and analytic nodal error; actual transport atT=.25.",
              "ja": "保存したFRの初期・最終場と解析解との差。T=.25の実際の移流を表示します。"
            },
            "file": "fr-periodic-advection-preview.png"
          }
        ],
        "algorithm": {
          "en": "p+1 Gauss solution points, upwind interface flux, Legendre Radau corrections and SSPRK(3,3). Match initial L2 projection, upwind flux and timestep policy to the unchanged published modal DG. Scaled Courant(2p+1)|a|dt/h<=.15; separately halve the timestep at p2/N32.",
          "ja": "p+1個のGauss解点、上流数値流束、Legendre多項式によるRadau左右補正、SSPRK(3,3)。初期L2射影・上流流束・時間刻み規約をバイト一致の既存modal DGと揃えます。スケールしたCourant数(2p+1)|a|Δt/h≤.15。最後にp2/N32で刻みを半減。"
        },
        "assumptions": {
          "en": "Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
          "ja": "全て無次元。u_t+u_x=0、区間[0,1)、周期境界、初期値0.4+sin(2πx)。解析解は0.4+sin(2π(x−t))。一定の正速度1、均一なアフィン区間要素。"
        },
        "code_files": [
          "run.py",
          "fr.py",
          "polynomials.py",
          "experiments.py",
          "legacy/advection.py",
          "legacy/solvers.py",
          "legacy/riemann.py",
          "legacy/equations.py",
          "legacy/limiters.py"
        ],
        "edition": "2026-11-23",
        "editorial_note": null,
        "entry": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=ja"
        },
        "execution_navigation": {
          "equations": [
            {
              "id": "linear-advection",
              "name": {
                "en": "Linear advection",
                "ja": "線形移流"
              },
              "note": {
                "en": "Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
                "ja": "全て無次元。u_t+u_x=0、区間[0,1)、周期境界、初期値0.4+sin(2πx)。解析解は0.4+sin(2π(x−t))。一定の正速度1、均一なアフィン区間要素。"
              },
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#linear-advection-en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#linear-advection-ja"
              }
            }
          ],
          "figure": {
            "caption": {
              "en": "1D periodic FR advection: Radau correction and published DG comparison: saved validation figure for this execution.",
              "ja": "FR法の1D周期移流：Radau補正と既存DGの比較：この実行例の保存済み検証図。"
            },
            "height": 1260,
            "kind": "case-validation",
            "sha256": "d4afeebdf38e32dcaf3a2c58288ef4ed2f1f79c7c32e89c80f40d71199a11c37",
            "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/results/fr-periodic-advection.png",
            "width": 1650
          },
          "formulation": {
            "latex": [
              "u_t+a u_x=0,\\quad u_*(x,t)=0.4+\\sin(2\\pi(x-at)),\\quad a=1",
              "f^C=f^D+(f_L^*-f_L^D)g_L+(f_R^*-f_R^D)g_R,\\quad \\dot u=-\\frac{2}{h}\\partial_\\xi f^C",
              "g_L=\\frac{(-1)^p}{2}(P_p-P_{p+1}),\\quad g_R=\\frac12(P_p+P_{p+1}),\\quad\\frac{d}{dt}\\frac12\\|u_h\\|^2=-\\frac{|a|}{2}\\sum_{\\rm faces}[u_h]^2"
            ],
            "note": {
              "en": "p+1 Gauss solution points, upwind interface flux, Legendre Radau corrections and SSPRK(3,3). Match initial L2 projection, upwind flux and timestep policy to the unchanged published modal DG. Scaled Courant(2p+1)|a|dt/h<=.15; separately halve the timestep at p2/N32.",
              "ja": "p+1個のGauss解点、上流数値流束、Legendre多項式によるRadau左右補正、SSPRK(3,3)。初期L2射影・上流流束・時間刻み規約をバイト一致の既存modal DGと揃えます。スケールしたCourant数(2p+1)|a|Δt/h≤.15。最後にp2/N32で刻みを半減。"
            },
            "role": "example-definition",
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=en#fr-periodic-advection-en-algorithm",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=ja#fr-periodic-advection-ja-algorithm"
            }
          },
          "id": "fr-periodic-advection",
          "kind": "supplement",
          "methods": [
            {
              "id": "flux-reconstruction",
              "name": {
                "en": "Flux reconstruction (FR)",
                "ja": "Flux Reconstruction法（FR法）"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/flux-reconstruction/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/flux-reconstruction/?lang=ja"
              }
            },
            {
              "id": "dg",
              "name": {
                "en": "Discontinuous Galerkin / Legendre",
                "ja": "不連続Galerkin法／Legendre"
              },
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dg/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/dg/?lang=ja"
              }
            }
          ],
          "name": {
            "en": "1D periodic FR advection: Radau correction and published DG comparison",
            "ja": "FR法の1D周期移流：Radau補正と既存DGの比較"
          },
          "problem": {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-sine/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-sine/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/atlas-code-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/advection-sine/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/advection-sine/?lang=ja"
                },
                "id": "advection-sine",
                "input": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-22/recipes/advection-sine.json",
                "kind": "common",
                "method_ids": [
                  "upwind"
                ],
                "name": {
                  "en": "Periodic sine advection: upwind and analytic transport",
                  "ja": "周期正弦波の線形移流：風上法と解析解"
                },
                "scope": {
                  "en": "Advance q_t+a q_x=0 for one period on a unit periodic interval. Compare first-order upwind on 64/128 points with an analytically translated sine, exporting computed, analytic and error values.",
                  "ja": "長さ1の周期区間でq_t+a q_x=0を1周期進め、64/128点の1次風上法を平行移動した正弦波と比較する。計算値、解析値、誤差をCSVへ出す。"
                },
                "verification": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/weno-critical-epsilon/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/weno-critical-epsilon/?lang=ja"
                },
                "id": "weno-critical-epsilon",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/weno-critical/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "weno-js",
                  "weno-z",
                  "rk4"
                ],
                "name": {
                  "en": "WENO-JS/Z: fixed critical-point and epsilon comparison",
                  "ja": "WENO-JS／Z：臨界点とεの固定比較"
                },
                "scope": {
                  "en": "Compare WENO5 JS and Z power-two weights from the same cell means, then evolve actual periodic transport. Retain three regularity classes, three epsilon choices, fixed grids and separate halved-time-step diagnostics.",
                  "ja": "同じセル平均からのWENO5再構成と実際の周期輸送で、JS重みとZ二乗重みを比較します。3種類の臨界性、3種類のε、固定格子と時間刻み半減を分けて保存します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/weno-critical/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=ja"
                },
                "id": "fr-periodic-advection",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "flux-reconstruction",
                  "dg"
                ],
                "name": {
                  "en": "1D periodic FR advection: Radau correction and published DG comparison",
                  "ja": "FR法の1D周期移流：Radau補正と既存DGの比較"
                },
                "scope": {
                  "en": "Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.",
                  "ja": "0.4+sin(2πx)をT=.25まで移流。Gauss点・Radau補正のFRと既存のmodal DGをp=1/2、8/16/32セルで実行し、誤差・質量・時間積分誤差を測ります。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-sine/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/advection-sine/?lang=ja"
            },
            "id": "advection-sine",
            "image": {
              "caption": {
                "en": "Stored CIP, linear-interpolation and exact advection profiles.",
                "ja": "保存済みのCIP・線形補間・厳密な移流波形。"
              },
              "height": 494,
              "sha256": "dbb022150fee1472e54b24dfd3f01363bcfd3998f7e21da9dad6f30e4d224f0a",
              "source_kind": "stored-data-plot",
              "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/advection-sine.png",
              "width": 832
            },
            "name": {
              "en": "Periodic sine-wave advection",
              "ja": "周期正弦波の線形移流"
            }
          },
          "references": {
            "cases": [
              {
                "id": "sine-advection",
                "kind": "analytic",
                "note": {
                  "en": "Same periodic sine-transport model at speed one. The library amplitude is 0.25 versus 0.2 in the common fixed input; DG/CIP representations and output times also differ.",
                  "ja": "同じ周期・速度1の正弦移流モデルです。参照一覧は振幅0.25、共通固定入力は0.2で、DG・CIP等の表現や時間も異なります。"
                },
                "relation": "related-model",
                "title": {
                  "en": "Advection / sine translation",
                  "ja": "移流／正弦波の平行移動"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sine-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sine-advection-ja"
                }
              },
              {
                "id": "weno-critical-profile",
                "kind": "analytic",
                "note": {
                  "en": "An additional constant-speed periodic-transport reference. The cos+.1sin³ cell means and local critical polynomials differ from the historical single-sine/CIP display.",
                  "ja": "同じ一定速度の周期移流に対する追加参照ですが、cos+.1sin³のセル平均と局所臨界多項式は、従来の単一正弦・CIP表示と異なります。"
                },
                "relation": "related-model",
                "title": {
                  "en": "WENO critical points: polynomial cell means and analytic periodic transport",
                  "ja": "WENO臨界点：多項式セル平均と解析的周期輸送"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-weno-critical-profile-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-weno-critical-profile-ja"
                }
              },
              {
                "id": "fr-periodic-advection",
                "kind": "analytic",
                "note": {
                  "en": "Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
                  "ja": "全て無次元。u_t+u_x=0、区間[0,1)、周期境界、初期値0.4+sin(2πx)。解析解は0.4+sin(2π(x−t))。一定の正速度1、均一なアフィン区間要素。"
                },
                "relation": "same-problem",
                "title": {
                  "en": "FR/DG periodic sine advection: analytic reference at mean0.4 andT=.25",
                  "ja": "FRとDGの周期正弦移流：平均0.4・T=.25の解析参照"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-fr-periodic-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-fr-periodic-advection-ja"
                }
              }
            ],
            "note": {
              "en": "Integrate continuous L2 error at additional Gauss points and compare final polynomials with the actual published DG at common points. Check weighted mass at every RK stage and quadratic energy at each completed step. A matrix exponential of the same FR operator separately measures RK3 time error and its timestep-halving response.",
              "ja": "追加のGauss点で連続L2誤差を積分し、既存DGの最終多項式と共通点で照合。全RK段階の重み付き質量と各完了ステップの2次エネルギーを検査。同じFR空間演算子の行列指数解で時間誤差を別測定し、刻み半減を確認。"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=en#fr-periodic-advection-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/?lang=ja#fr-periodic-advection-ja-validation"
            }
          }
        },
        "formulas": [
          "u_t+a u_x=0,\\quad u_*(x,t)=0.4+\\sin(2\\pi(x-at)),\\quad a=1",
          "f^C=f^D+(f_L^*-f_L^D)g_L+(f_R^*-f_R^D)g_R,\\quad \\dot u=-\\frac{2}{h}\\partial_\\xi f^C",
          "g_L=\\frac{(-1)^p}{2}(P_p-P_{p+1}),\\quad g_R=\\frac12(P_p+P_{p+1}),\\quad\\frac{d}{dt}\\frac12\\|u_h\\|^2=-\\frac{|a|}{2}\\sum_{\\rm faces}[u_h]^2"
        ],
        "gallery_figure": "fr-periodic-advection-preview.png",
        "group": "sem-fr",
        "id": "fr-periodic-advection",
        "limits": {
          "en": "DG correspondence is for these Radau/Gauss choices, a constant linear flux and affine elements. No all-FR/all-DG equivalence, nonlinear flux, shock, limiter or multidimensional FR claim. Distinguish coupled h/dt refinement from the exponential spatial result; the exponential is not an independent spatial PDE solver. PyFR itself is not run.",
          "ja": "このRadau/Gauss・線形一定流束・アフィン要素の設定がDGに対応します。全FRと全DGの同値性、非線形流束・衝撃波・制限器・多次元FRは保証しません。hとΔtの同時細分化と行列指数による空間誤差を分け、行列指数を独立した空間PDEソルバーとは呼びません。PyFR本体は未実行。"
        },
        "measured": {
          "checks": {
            "finest_analytic_error": true,
            "nonincreasing_step_energy": true,
            "nontrivial_translation": true,
            "p1_l2_convergence": true,
            "p2_l2_convergence": true,
            "periodic_stage_mass": true,
            "published_dg_agreement": true,
            "scaled_courant_bound": true,
            "semidiscrete_spatial_convergence": true,
            "time_error_control": true
          },
          "id": "fr-periodic-advection",
          "input_sha256": "48069e62b045602327bf11db5260b2ac618a5103e8bcc58eb10e66b9cabe978d",
          "mass_energy_histories": [
            {
              "cells": 8,
              "degree": 1,
              "samples": [
                {
                  "energy": 0.3298701894146978,
                  "mass": 0.40000000000000013,
                  "time": 0.0
                },
                {
                  "energy": 0.3298579230732127,
                  "mass": 0.40000000000000013,
                  "time": 0.0062499999999999995
                },
                {
                  "energy": 0.32983660591140584,
                  "mass": 0.40000000000000013,
                  "time": 0.012499999999999999
                },
                {
                  "energy": 0.3297992208298192,
                  "mass": 0.40000000000000013,
                  "time": 0.01875
                },
                {
                  "energy": 0.32974422708019846,
                  "mass": 0.40000000000000013,
                  "time": 0.024999999999999998
                },
                {
                  "energy": 0.329672815477441,
                  "mass": 0.40000000000000013,
                  "time": 0.031249999999999997
                },
                {
                  "energy": 0.3295873482624305,
                  "mass": 0.4000000000000001,
                  "time": 0.0375
                },
                {
                  "energy": 0.32949050354982823,
                  "mass": 0.4000000000000001,
                  "time": 0.04375
                },
                {
                  "energy": 0.329384834773918,
                  "mass": 0.4000000000000001,
                  "time": 0.049999999999999996
                },
                {
                  "energy": 0.3292725703122307,
                  "mass": 0.4000000000000001,
                  "time": 0.056249999999999994
                },
                {
                  "energy": 0.32915554799129393,
                  "mass": 0.4000000000000001,
                  "time": 0.06249999999999999
                },
                {
                  "energy": 0.32903522148901476,
                  "mass": 0.40000000000000013,
                  "time": 0.06874999999999999
                },
                {
                  "energy": 0.3289127014709592,
                  "mass": 0.4000000000000001,
                  "time": 0.075
                },
                {
                  "energy": 0.32878881006015936,
                  "mass": 0.4,
                  "time": 0.08125
                },
                {
                  "energy": 0.3286641368234484,
                  "mass": 0.4,
                  "time": 0.08750000000000001
                },
                {
                  "energy": 0.32853909022619715,
                  "mass": 0.4,
                  "time": 0.09375000000000001
                },
                {
                  "energy": 0.32841394191521,
                  "mass": 0.4,
                  "time": 0.10000000000000002
                },
                {
                  "energy": 0.3282888631376791,
                  "mass": 0.39999999999999997,
                  "time": 0.10625000000000002
                },
                {
                  "energy": 0.3281639536554246,
                  "mass": 0.3999999999999999,
                  "time": 0.11250000000000003
                },
                {
                  "energy": 0.3280392640216372,
                  "mass": 0.4,
                  "time": 0.11875000000000004
                },
                {
                  "energy": 0.32791481227425934,
                  "mass": 0.3999999999999999,
                  "time": 0.12500000000000003
                },
                {
                  "energy": 0.3277905961053737,
                  "mass": 0.39999999999999997,
                  "time": 0.13125000000000003
                },
                {
                  "energy": 0.327666601476053,
                  "mass": 0.3999999999999999,
                  "time": 0.13750000000000004
                },
                {
                  "energy": 0.3275428085138283,
                  "mass": 0.3999999999999999,
                  "time": 0.14375000000000004
                },
                {
                  "energy": 0.3274191953863869,
                  "mass": 0.3999999999999999,
                  "time": 0.15000000000000005
                },
                {
                  "energy": 0.3272957407077083,
                  "mass": 0.3999999999999999,
                  "time": 0.15625000000000006
                },
                {
                  "energy": 0.327172424910355,
                  "mass": 0.39999999999999986,
                  "time": 0.16250000000000006
                },
                {
                  "energy": 0.32704923091353416,
                  "mass": 0.39999999999999986,
                  "time": 0.16875000000000007
                },
                {
                  "energy": 0.3269261443312018,
                  "mass": 0.3999999999999999,
                  "time": 0.17500000000000007
                },
                {
                  "energy": 0.3268031533965676,
                  "mass": 0.3999999999999998,
                  "time": 0.18125000000000008
                },
                {
                  "energy": 0.32668024872670043,
                  "mass": 0.3999999999999998,
                  "time": 0.18750000000000008
                },
                {
                  "energy": 0.3265574230111086,
                  "mass": 0.39999999999999974,
                  "time": 0.1937500000000001
                },
                {
                  "energy": 0.32643467067877335,
                  "mass": 0.3999999999999998,
                  "time": 0.2000000000000001
                },
                {
                  "energy": 0.32631198757697405,
                  "mass": 0.3999999999999998,
                  "time": 0.2062500000000001
                },
                {
                  "energy": 0.32618937068047504,
                  "mass": 0.3999999999999998,
                  "time": 0.2125000000000001
                },
                {
                  "energy": 0.32606681783967295,
                  "mass": 0.3999999999999998,
                  "time": 0.2187500000000001
                },
                {
                  "energy": 0.325944327569865,
                  "mass": 0.3999999999999998,
                  "time": 0.22500000000000012
                },
                {
                  "energy": 0.3258218988798857,
                  "mass": 0.3999999999999998,
                  "time": 0.23125000000000012
                },
                {
                  "energy": 0.32569953113621114,
                  "mass": 0.3999999999999998,
                  "time": 0.23750000000000013
                },
                {
                  "energy": 0.325577223957663,
                  "mass": 0.3999999999999998,
                  "time": 0.24375000000000013
                },
                {
                  "energy": 0.3254549771356366,
                  "mass": 0.3999999999999998,
                  "time": 0.25
                }
              ]
            },
            {
              "cells": 16,
              "degree": 1,
              "samples": [
                {
                  "energy": 0.32999177883534825,
                  "mass": 0.40000000000000013,
                  "time": 0.0
                },
                {
                  "energy": 0.3299914399734387,
                  "mass": 0.40000000000000013,
                  "time": 0.0031249999999999997
                },
                {
                  "energy": 0.3299902907687442,
                  "mass": 0.4,
                  "time": 0.0062499999999999995
                },
                {
                  "energy": 0.32998798677956986,
                  "mass": 0.4,
                  "time": 0.009375
                },
                {
                  "energy": 0.3299845145355337,
                  "mass": 0.4,
                  "time": 0.012499999999999999
                },
                {
                  "energy": 0.3299800020554373,
                  "mass": 0.39999999999999997,
                  "time": 0.015624999999999998
                },
                {
                  "energy": 0.32997462296244423,
                  "mass": 0.39999999999999997,
                  "time": 0.01875
                },
                {
                  "energy": 0.3299685507408092,
                  "mass": 0.3999999999999999,
                  "time": 0.021875
                },
                {
                  "energy": 0.3299619392844567,
                  "mass": 0.3999999999999999,
                  "time": 0.024999999999999998
                },
                {
                  "energy": 0.32995491676345434,
                  "mass": 0.3999999999999999,
                  "time": 0.028124999999999997
                },
                {
                  "energy": 0.3299475858459915,
                  "mass": 0.3999999999999999,
                  "time": 0.031249999999999997
                },
                {
                  "energy": 0.32994002661802924,
                  "mass": 0.39999999999999986,
                  "time": 0.034374999999999996
                },
                {
                  "energy": 0.32993230034384313,
                  "mass": 0.3999999999999999,
                  "time": 0.0375
                },
                {
                  "energy": 0.32992445317940566,
                  "mass": 0.39999999999999986,
                  "time": 0.040625
                },
                {
                  "energy": 0.329916519460869,
                  "mass": 0.39999999999999986,
                  "time": 0.043750000000000004
                },
                {
                  "energy": 0.32990852445031954,
                  "mass": 0.3999999999999998,
                  "time": 0.04687500000000001
                },
                {
                  "energy": 0.329900486545808,
                  "mass": 0.3999999999999998,
                  "time": 0.05000000000000001
                },
                {
                  "energy": 0.329892419016088,
                  "mass": 0.3999999999999998,
                  "time": 0.05312500000000001
                },
                {
                  "energy": 0.32988433133739803,
                  "mass": 0.3999999999999998,
                  "time": 0.056250000000000015
                },
                {
                  "energy": 0.32987623020885837,
                  "mass": 0.3999999999999998,
                  "time": 0.05937500000000002
                },
                {
                  "energy": 0.32986812031466317,
                  "mass": 0.39999999999999974,
                  "time": 0.06250000000000001
                },
                {
                  "energy": 0.32986000489036815,
                  "mass": 0.39999999999999974,
                  "time": 0.06562500000000002
                },
                {
                  "energy": 0.32985188613973965,
                  "mass": 0.3999999999999997,
                  "time": 0.06875000000000002
                },
                {
                  "energy": 0.32984376553891936,
                  "mass": 0.3999999999999997,
                  "time": 0.07187500000000002
                },
                {
                  "energy": 0.32983564405646804,
                  "mass": 0.3999999999999997,
                  "time": 0.07500000000000002
                },
                {
                  "energy": 0.32982752231117096,
                  "mass": 0.39999999999999963,
                  "time": 0.07812500000000003
                },
                {
                  "energy": 0.32981940068418136,
                  "mass": 0.3999999999999996,
                  "time": 0.08125000000000003
                },
                {
                  "energy": 0.3298112793979372,
                  "mass": 0.3999999999999996,
                  "time": 0.08437500000000003
                },
                {
                  "energy": 0.32980315857109666,
                  "mass": 0.3999999999999996,
                  "time": 0.08750000000000004
                },
                {
                  "energy": 0.3297950382563096,
                  "mass": 0.3999999999999996,
                  "time": 0.09062500000000004
                },
                {
                  "energy": 0.3297869184658181,
                  "mass": 0.3999999999999996,
                  "time": 0.09375000000000004
                },
                {
                  "energy": 0.3297787991885047,
                  "mass": 0.3999999999999996,
                  "time": 0.09687500000000004
                },
                {
                  "energy": 0.3297706804010027,
                  "mass": 0.3999999999999996,
                  "time": 0.10000000000000005
                },
                {
                  "energy": 0.3297625620747293,
                  "mass": 0.39999999999999947,
                  "time": 0.10312500000000005
                },
                {
                  "energy": 0.3297544441801637,
                  "mass": 0.39999999999999947,
                  "time": 0.10625000000000005
                },
                {
                  "energy": 0.32974632668929504,
                  "mass": 0.39999999999999947,
                  "time": 0.10937500000000006
                },
                {
                  "energy": 0.32973820957688216,
                  "mass": 0.39999999999999947,
                  "time": 0.11250000000000006
                },
                {
                  "energy": 0.32973009282096466,
                  "mass": 0.39999999999999947,
                  "time": 0.11562500000000006
                },
                {
                  "energy": 0.32972197640292156,
                  "mass": 0.39999999999999947,
                  "time": 0.11875000000000006
                },
                {
                  "energy": 0.3297138603072737,
                  "mass": 0.39999999999999947,
                  "time": 0.12187500000000007
                },
                {
                  "energy": 0.3297057445213577,
                  "mass": 0.39999999999999947,
                  "time": 0.12500000000000006
                },
                {
                  "energy": 0.32969762903495053,
                  "mass": 0.3999999999999994,
                  "time": 0.12812500000000004
                },
                {
                  "energy": 0.3296895138398914,
                  "mass": 0.39999999999999936,
                  "time": 0.13125000000000003
                },
                {
                  "energy": 0.32968139892973003,
                  "mass": 0.39999999999999936,
                  "time": 0.13437500000000002
                },
                {
                  "energy": 0.32967328429941256,
                  "mass": 0.39999999999999936,
                  "time": 0.1375
                },
                {
                  "energy": 0.3296651699450105,
                  "mass": 0.39999999999999936,
                  "time": 0.140625
                },
                {
                  "energy": 0.32965705586349187,
                  "mass": 0.39999999999999936,
                  "time": 0.14375
                },
                {
                  "energy": 0.3296489420525327,
                  "mass": 0.39999999999999936,
                  "time": 0.14687499999999998
                },
                {
                  "energy": 0.3296408285103625,
                  "mass": 0.39999999999999936,
                  "time": 0.14999999999999997
                },
                {
                  "energy": 0.3296327152356407,
                  "mass": 0.39999999999999936,
                  "time": 0.15312499999999996
                },
                {
                  "energy": 0.3296246022273576,
                  "mass": 0.39999999999999925,
                  "time": 0.15624999999999994
                },
                {
                  "energy": 0.32961648948475725,
                  "mass": 0.39999999999999925,
                  "time": 0.15937499999999993
                },
                {
                  "energy": 0.329608377007276,
                  "mass": 0.39999999999999925,
                  "time": 0.16249999999999992
                },
                {
                  "energy": 0.3296002647944958,
                  "mass": 0.39999999999999925,
                  "time": 0.1656249999999999
                },
                {
                  "energy": 0.32959215284610777,
                  "mass": 0.3999999999999992,
                  "time": 0.1687499999999999
                },
                {
                  "energy": 0.3295840411618848,
                  "mass": 0.39999999999999925,
                  "time": 0.1718749999999999
                },
                {
                  "energy": 0.32957592974166,
                  "mass": 0.3999999999999992,
                  "time": 0.17499999999999988
                },
                {
                  "energy": 0.32956781858531115,
                  "mass": 0.39999999999999925,
                  "time": 0.17812499999999987
                },
                {
                  "energy": 0.3295597076927487,
                  "mass": 0.39999999999999925,
                  "time": 0.18124999999999986
                },
                {
                  "energy": 0.3295515970639069,
                  "mass": 0.39999999999999913,
                  "time": 0.18437499999999984
                },
                {
                  "energy": 0.3295434866987371,
                  "mass": 0.39999999999999913,
                  "time": 0.18749999999999983
                },
                {
                  "energy": 0.32953537659720306,
                  "mass": 0.3999999999999992,
                  "time": 0.19062499999999982
                },
                {
                  "energy": 0.32952726675927724,
                  "mass": 0.3999999999999992,
                  "time": 0.1937499999999998
                },
                {
                  "energy": 0.3295191571849383,
                  "mass": 0.39999999999999913,
                  "time": 0.1968749999999998
                },
                {
                  "energy": 0.3295110478741694,
                  "mass": 0.39999999999999913,
                  "time": 0.1999999999999998
                },
                {
                  "energy": 0.32950293882695636,
                  "mass": 0.3999999999999991,
                  "time": 0.20312499999999978
                },
                {
                  "energy": 0.3294948300432873,
                  "mass": 0.3999999999999991,
                  "time": 0.20624999999999977
                },
                {
                  "energy": 0.3294867215231516,
                  "mass": 0.3999999999999991,
                  "time": 0.20937499999999976
                },
                {
                  "energy": 0.3294786132665396,
                  "mass": 0.3999999999999991,
                  "time": 0.21249999999999974
                },
                {
                  "energy": 0.3294705052734421,
                  "mass": 0.3999999999999991,
                  "time": 0.21562499999999973
                },
                {
                  "energy": 0.32946239754385065,
                  "mass": 0.3999999999999991,
                  "time": 0.21874999999999972
                },
                {
                  "energy": 0.32945429007775634,
                  "mass": 0.399999999999999,
                  "time": 0.2218749999999997
                },
                {
                  "energy": 0.329446182875151,
                  "mass": 0.399999999999999,
                  "time": 0.2249999999999997
                },
                {
                  "energy": 0.3294380759360261,
                  "mass": 0.399999999999999,
                  "time": 0.2281249999999997
                },
                {
                  "energy": 0.3294299692603735,
                  "mass": 0.399999999999999,
                  "time": 0.23124999999999968
                },
                {
                  "energy": 0.32942186284818464,
                  "mass": 0.399999999999999,
                  "time": 0.23437499999999967
                },
                {
                  "energy": 0.32941375669945133,
                  "mass": 0.399999999999999,
                  "time": 0.23749999999999966
                },
                {
                  "energy": 0.3294056508141651,
                  "mass": 0.39999999999999897,
                  "time": 0.24062499999999964
                },
                {
                  "energy": 0.3293975451923175,
                  "mass": 0.39999999999999897,
                  "time": 0.24374999999999963
                },
                {
                  "energy": 0.3293894398339001,
                  "mass": 0.3999999999999989,
                  "time": 0.24687499999999962
                },
                {
                  "energy": 0.3293813347389046,
                  "mass": 0.3999999999999989,
                  "time": 0.2499999999999996
                },
                {
                  "energy": 0.3293813347389045,
                  "mass": 0.3999999999999989,
                  "time": 0.25
                }
              ]
            },
            {
              "cells": 32,
              "degree": 1,
              "samples": [
                {
                  "energy": 0.32999948447624994,
                  "mass": 0.40000000000000013,
                  "time": 0.0
                },
                {
                  "energy": 0.3299994702091844,
                  "mass": 0.40000000000000013,
                  "time": 0.0015624999999999999
                },
                {
                  "energy": 0.32999940113619214,
                  "mass": 0.40000000000000013,
                  "time": 0.0031249999999999997
                },
                {
                  "energy": 0.3299992575074497,
                  "mass": 0.40000000000000013,
                  "time": 0.0046875
                },
                {
                  "energy": 0.3299990399026713,
                  "mass": 0.4,
                  "time": 0.0062499999999999995
                },
                {
                  "energy": 0.3299987571759787,
                  "mass": 0.4000000000000001,
                  "time": 0.007812499999999999
                },
                {
                  "energy": 0.32999842055265377,
                  "mass": 0.4000000000000001,
                  "time": 0.009375
                },
                {
                  "energy": 0.32999804093089186,
                  "mass": 0.4,
                  "time": 0.0109375
                },
                {
                  "energy": 0.32999762781057823,
                  "mass": 0.39999999999999997,
                  "time": 0.012499999999999999
                },
                {
                  "energy": 0.3299971890140894,
                  "mass": 0.39999999999999997,
                  "time": 0.014062499999999999
                },
                {
                  "energy": 0.3299967307650134,
                  "mass": 0.3999999999999999,
                  "time": 0.015624999999999998
                },
                {
                  "energy": 0.32999625790517284,
                  "mass": 0.3999999999999999,
                  "time": 0.017187499999999998
                },
                {
                  "energy": 0.32999577414368797,
                  "mass": 0.3999999999999999,
                  "time": 0.01875
                },
                {
                  "energy": 0.3299952822906258,
                  "mass": 0.3999999999999999,
                  "time": 0.0203125
                },
                {
                  "energy": 0.32999478445742914,
                  "mass": 0.3999999999999999,
                  "time": 0.021875000000000002
                },
                {
                  "energy": 0.32999428222057875,
                  "mass": 0.39999999999999986,
                  "time": 0.023437500000000003
                },
                {
                  "energy": 0.32999377675122976,
                  "mass": 0.3999999999999998,
                  "time": 0.025000000000000005
                },
                {
                  "energy": 0.3299932689158511,
                  "mass": 0.39999999999999986,
                  "time": 0.026562500000000006
                },
                {
                  "energy": 0.32999275935326644,
                  "mass": 0.3999999999999998,
                  "time": 0.028125000000000008
                },
                {
                  "energy": 0.3299922485330353,
                  "mass": 0.3999999999999998,
                  "time": 0.02968750000000001
                },
                {
                  "energy": 0.32999173679936167,
                  "mass": 0.39999999999999974,
                  "time": 0.03125000000000001
                },
                {
                  "energy": 0.32999122440392203,
                  "mass": 0.39999999999999974,
                  "time": 0.03281250000000001
                },
                {
                  "energy": 0.329990711530297,
                  "mass": 0.3999999999999998,
                  "time": 0.03437500000000001
                },
                {
                  "energy": 0.32999019831208454,
                  "mass": 0.39999999999999974,
                  "time": 0.03593750000000001
                },
                {
                  "energy": 0.32998968484628316,
                  "mass": 0.39999999999999974,
                  "time": 0.03750000000000001
                },
                {
                  "energy": 0.3299891712031554,
                  "mass": 0.39999999999999963,
                  "time": 0.039062500000000014
                },
                {
                  "energy": 0.3299886574334758,
                  "mass": 0.3999999999999997,
                  "time": 0.040625000000000015
                },
                {
                  "energy": 0.329988143573846,
                  "mass": 0.3999999999999997,
                  "time": 0.04218750000000002
                },
                {
                  "energy": 0.32998762965058315,
                  "mass": 0.3999999999999997,
                  "time": 0.04375000000000002
                },
                {
                  "energy": 0.3299871156825587,
                  "mass": 0.39999999999999963,
                  "time": 0.04531250000000002
                },
                {
                  "energy": 0.329986601683266,
                  "mass": 0.3999999999999996,
                  "time": 0.04687500000000002
                },
                {
                  "energy": 0.32998608766232307,
                  "mass": 0.39999999999999963,
                  "time": 0.04843750000000002
                },
                {
                  "energy": 0.3299855736265632,
                  "mass": 0.3999999999999996,
                  "time": 0.050000000000000024
                },
                {
                  "energy": 0.3299850595808236,
                  "mass": 0.3999999999999996,
                  "time": 0.051562500000000025
                },
                {
                  "energy": 0.3299845455285144,
                  "mass": 0.3999999999999996,
                  "time": 0.053125000000000026
                },
                {
                  "energy": 0.32998403147203,
                  "mass": 0.3999999999999996,
                  "time": 0.05468750000000003
                },
                {
                  "energy": 0.3299835174130426,
                  "mass": 0.3999999999999996,
                  "time": 0.05625000000000003
                },
                {
                  "energy": 0.329983003352714,
                  "mass": 0.3999999999999996,
                  "time": 0.05781250000000003
                },
                {
                  "energy": 0.32998248929184637,
                  "mass": 0.39999999999999947,
                  "time": 0.05937500000000003
                },
                {
                  "energy": 0.32998197523098916,
                  "mass": 0.39999999999999947,
                  "time": 0.06093750000000003
                },
                {
                  "energy": 0.32998146117051597,
                  "mass": 0.39999999999999947,
                  "time": 0.06250000000000003
                },
                {
                  "energy": 0.3299809471106778,
                  "mass": 0.39999999999999947,
                  "time": 0.06406250000000002
                },
                {
                  "energy": 0.3299804330516418,
                  "mass": 0.3999999999999994,
                  "time": 0.06562500000000002
                },
                {
                  "energy": 0.32997991899351686,
                  "mass": 0.3999999999999994,
                  "time": 0.06718750000000001
                },
                {
                  "energy": 0.3299794049363731,
                  "mass": 0.39999999999999947,
                  "time": 0.06875
                },
                {
                  "energy": 0.3299788908802541,
                  "mass": 0.39999999999999936,
                  "time": 0.0703125
                },
                {
                  "energy": 0.32997837682518605,
                  "mass": 0.39999999999999936,
                  "time": 0.071875
                },
                {
                  "energy": 0.32997786277118385,
                  "mass": 0.39999999999999936,
                  "time": 0.07343749999999999
                },
                {
                  "energy": 0.329977348718255,
                  "mass": 0.39999999999999936,
                  "time": 0.07499999999999998
                },
                {
                  "energy": 0.32997683466640276,
                  "mass": 0.39999999999999936,
                  "time": 0.07656249999999998
                },
                {
                  "energy": 0.3299763206156273,
                  "mass": 0.39999999999999936,
                  "time": 0.07812499999999997
                },
                {
                  "energy": 0.32997580656592773,
                  "mass": 0.3999999999999993,
                  "time": 0.07968749999999997
                },
                {
                  "energy": 0.3299752925173018,
                  "mass": 0.39999999999999925,
                  "time": 0.08124999999999996
                },
                {
                  "energy": 0.32997477846974765,
                  "mass": 0.39999999999999925,
                  "time": 0.08281249999999996
                },
                {
                  "energy": 0.32997426442326294,
                  "mass": 0.39999999999999925,
                  "time": 0.08437499999999995
                },
                {
                  "energy": 0.3299737503778456,
                  "mass": 0.39999999999999925,
                  "time": 0.08593749999999994
                },
                {
                  "energy": 0.32997323633349396,
                  "mass": 0.39999999999999925,
                  "time": 0.08749999999999994
                },
                {
                  "energy": 0.32997272229020636,
                  "mass": 0.39999999999999925,
                  "time": 0.08906249999999993
                },
                {
                  "energy": 0.32997220824798135,
                  "mass": 0.39999999999999925,
                  "time": 0.09062499999999993
                },
                {
                  "energy": 0.32997169420681793,
                  "mass": 0.39999999999999913,
                  "time": 0.09218749999999992
                },
                {
                  "energy": 0.32997118016671523,
                  "mass": 0.39999999999999913,
                  "time": 0.09374999999999992
                },
                {
                  "energy": 0.32997066612767234,
                  "mass": 0.3999999999999991,
                  "time": 0.09531249999999991
                },
                {
                  "energy": 0.3299701520896888,
                  "mass": 0.39999999999999913,
                  "time": 0.0968749999999999
                },
                {
                  "energy": 0.32996963805276397,
                  "mass": 0.39999999999999913,
                  "time": 0.0984374999999999
                },
                {
                  "energy": 0.3299691240168976,
                  "mass": 0.39999999999999913,
                  "time": 0.0999999999999999
                },
                {
                  "energy": 0.3299686099820893,
                  "mass": 0.39999999999999913,
                  "time": 0.10156249999999989
                },
                {
                  "energy": 0.3299680959483389,
                  "mass": 0.3999999999999991,
                  "time": 0.10312499999999988
                },
                {
                  "energy": 0.3299675819156462,
                  "mass": 0.3999999999999991,
                  "time": 0.10468749999999988
                },
                {
                  "energy": 0.32996706788401103,
                  "mass": 0.3999999999999991,
                  "time": 0.10624999999999987
                },
                {
                  "energy": 0.32996655385343326,
                  "mass": 0.399999999999999,
                  "time": 0.10781249999999987
                },
                {
                  "energy": 0.32996603982391287,
                  "mass": 0.399999999999999,
                  "time": 0.10937499999999986
                },
                {
                  "energy": 0.3299655257954497,
                  "mass": 0.399999999999999,
                  "time": 0.11093749999999986
                },
                {
                  "energy": 0.3299650117680438,
                  "mass": 0.399999999999999,
                  "time": 0.11249999999999985
                },
                {
                  "energy": 0.329964497741695,
                  "mass": 0.3999999999999989,
                  "time": 0.11406249999999984
                },
                {
                  "energy": 0.32996398371640334,
                  "mass": 0.39999999999999897,
                  "time": 0.11562499999999984
                },
                {
                  "energy": 0.3299634696921687,
                  "mass": 0.39999999999999897,
                  "time": 0.11718749999999983
                },
                {
                  "energy": 0.32996295566899125,
                  "mass": 0.3999999999999989,
                  "time": 0.11874999999999983
                },
                {
                  "energy": 0.32996244164687094,
                  "mass": 0.3999999999999989,
                  "time": 0.12031249999999982
                },
                {
                  "energy": 0.32996192762580756,
                  "mass": 0.3999999999999989,
                  "time": 0.12187499999999982
                },
                {
                  "energy": 0.32996141360580133,
                  "mass": 0.3999999999999988,
                  "time": 0.12343749999999981
                },
                {
                  "energy": 0.3299608995868521,
                  "mass": 0.39999999999999886,
                  "time": 0.1249999999999998
                },
                {
                  "energy": 0.3299603855689599,
                  "mass": 0.39999999999999886,
                  "time": 0.1265624999999998
                },
                {
                  "energy": 0.3299598715521248,
                  "mass": 0.3999999999999988,
                  "time": 0.1281249999999998
                },
                {
                  "energy": 0.32995935753634664,
                  "mass": 0.3999999999999988,
                  "time": 0.1296874999999998
                },
                {
                  "energy": 0.3299588435216255,
                  "mass": 0.3999999999999988,
                  "time": 0.13124999999999978
                },
                {
                  "energy": 0.32995832950796145,
                  "mass": 0.3999999999999987,
                  "time": 0.13281249999999978
                },
                {
                  "energy": 0.32995781549535436,
                  "mass": 0.3999999999999987,
                  "time": 0.13437499999999977
                },
                {
                  "energy": 0.32995730148380437,
                  "mass": 0.3999999999999987,
                  "time": 0.13593749999999977
                },
                {
                  "energy": 0.3299567874733113,
                  "mass": 0.3999999999999987,
                  "time": 0.13749999999999976
                },
                {
                  "energy": 0.3299562734638753,
                  "mass": 0.39999999999999875,
                  "time": 0.13906249999999976
                },
                {
                  "energy": 0.32995575945549627,
                  "mass": 0.3999999999999987,
                  "time": 0.14062499999999975
                },
                {
                  "energy": 0.32995524544817423,
                  "mass": 0.39999999999999863,
                  "time": 0.14218749999999974
                },
                {
                  "energy": 0.32995473144190923,
                  "mass": 0.39999999999999863,
                  "time": 0.14374999999999974
                },
                {
                  "energy": 0.3299542174367012,
                  "mass": 0.39999999999999863,
                  "time": 0.14531249999999973
                },
                {
                  "energy": 0.32995370343255015,
                  "mass": 0.3999999999999986,
                  "time": 0.14687499999999973
                },
                {
                  "energy": 0.3299531894294562,
                  "mass": 0.3999999999999986,
                  "time": 0.14843749999999972
                },
                {
                  "energy": 0.32995267542741913,
                  "mass": 0.3999999999999986,
                  "time": 0.14999999999999972
                },
                {
                  "energy": 0.32995216142643913,
                  "mass": 0.3999999999999985,
                  "time": 0.1515624999999997
                },
                {
                  "energy": 0.32995164742651606,
                  "mass": 0.39999999999999847,
                  "time": 0.1531249999999997
                },
                {
                  "energy": 0.32995113342765003,
                  "mass": 0.3999999999999986,
                  "time": 0.1546874999999997
                },
                {
                  "energy": 0.32995061942984094,
                  "mass": 0.3999999999999985,
                  "time": 0.1562499999999997
                },
                {
                  "energy": 0.32995010543308884,
                  "mass": 0.39999999999999847,
                  "time": 0.1578124999999997
                },
                {
                  "energy": 0.32994959143739366,
                  "mass": 0.39999999999999847,
                  "time": 0.15937499999999968
                },
                {
                  "energy": 0.3299490774427556,
                  "mass": 0.39999999999999847,
                  "time": 0.16093749999999968
                },
                {
                  "energy": 0.32994856344917445,
                  "mass": 0.39999999999999847,
                  "time": 0.16249999999999967
                },
                {
                  "energy": 0.32994804945665024,
                  "mass": 0.3999999999999984,
                  "time": 0.16406249999999967
                },
                {
                  "energy": 0.329947535465183,
                  "mass": 0.39999999999999836,
                  "time": 0.16562499999999966
                },
                {
                  "energy": 0.32994702147477273,
                  "mass": 0.39999999999999836,
                  "time": 0.16718749999999966
                },
                {
                  "energy": 0.3299465074854195,
                  "mass": 0.3999999999999983,
                  "time": 0.16874999999999965
                },
                {
                  "energy": 0.3299459934971231,
                  "mass": 0.39999999999999836,
                  "time": 0.17031249999999964
                },
                {
                  "energy": 0.3299454795098838,
                  "mass": 0.39999999999999836,
                  "time": 0.17187499999999964
                },
                {
                  "energy": 0.3299449655237014,
                  "mass": 0.39999999999999836,
                  "time": 0.17343749999999963
                },
                {
                  "energy": 0.329944451538576,
                  "mass": 0.39999999999999836,
                  "time": 0.17499999999999963
                },
                {
                  "energy": 0.32994393755450746,
                  "mass": 0.3999999999999983,
                  "time": 0.17656249999999962
                },
                {
                  "energy": 0.329943423571496,
                  "mass": 0.39999999999999825,
                  "time": 0.17812499999999962
                },
                {
                  "energy": 0.32994290958954137,
                  "mass": 0.39999999999999825,
                  "time": 0.1796874999999996
                },
                {
                  "energy": 0.32994239560864375,
                  "mass": 0.3999999999999982,
                  "time": 0.1812499999999996
                },
                {
                  "energy": 0.329941881628803,
                  "mass": 0.39999999999999825,
                  "time": 0.1828124999999996
                },
                {
                  "energy": 0.3299413676500193,
                  "mass": 0.3999999999999982,
                  "time": 0.1843749999999996
                },
                {
                  "energy": 0.3299408536722925,
                  "mass": 0.39999999999999825,
                  "time": 0.1859374999999996
                },
                {
                  "energy": 0.32994033969562264,
                  "mass": 0.39999999999999813,
                  "time": 0.18749999999999958
                },
                {
                  "energy": 0.32993982572000974,
                  "mass": 0.39999999999999813,
                  "time": 0.18906249999999958
                },
                {
                  "energy": 0.3299393117454537,
                  "mass": 0.39999999999999813,
                  "time": 0.19062499999999957
                },
                {
                  "energy": 0.3299387977719547,
                  "mass": 0.39999999999999813,
                  "time": 0.19218749999999957
                },
                {
                  "energy": 0.3299382837995125,
                  "mass": 0.39999999999999813,
                  "time": 0.19374999999999956
                },
                {
                  "energy": 0.3299377698281273,
                  "mass": 0.39999999999999813,
                  "time": 0.19531249999999956
                },
                {
                  "energy": 0.3299372558577991,
                  "mass": 0.3999999999999981,
                  "time": 0.19687499999999955
                },
                {
                  "energy": 0.32993674188852773,
                  "mass": 0.399999999999998,
                  "time": 0.19843749999999954
                },
                {
                  "energy": 0.3299362279203133,
                  "mass": 0.399999999999998,
                  "time": 0.19999999999999954
                },
                {
                  "energy": 0.3299357139531558,
                  "mass": 0.399999999999998,
                  "time": 0.20156249999999953
                },
                {
                  "energy": 0.3299351999870552,
                  "mass": 0.399999999999998,
                  "time": 0.20312499999999953
                },
                {
                  "energy": 0.3299346860220116,
                  "mass": 0.399999999999998,
                  "time": 0.20468749999999952
                },
                {
                  "energy": 0.32993417205802483,
                  "mass": 0.399999999999998,
                  "time": 0.20624999999999952
                },
                {
                  "energy": 0.32993365809509495,
                  "mass": 0.39999999999999797,
                  "time": 0.2078124999999995
                },
                {
                  "energy": 0.32993314413322206,
                  "mass": 0.3999999999999979,
                  "time": 0.2093749999999995
                },
                {
                  "energy": 0.32993263017240604,
                  "mass": 0.3999999999999979,
                  "time": 0.2109374999999995
                },
                {
                  "energy": 0.32993211621264695,
                  "mass": 0.3999999999999979,
                  "time": 0.2124999999999995
                },
                {
                  "energy": 0.32993160225394474,
                  "mass": 0.3999999999999979,
                  "time": 0.2140624999999995
                },
                {
                  "energy": 0.3299310882962994,
                  "mass": 0.3999999999999979,
                  "time": 0.21562499999999948
                },
                {
                  "energy": 0.329930574339711,
                  "mass": 0.3999999999999978,
                  "time": 0.21718749999999948
                },
                {
                  "energy": 0.3299300603841795,
                  "mass": 0.39999999999999786,
                  "time": 0.21874999999999947
                },
                {
                  "energy": 0.32992954642970485,
                  "mass": 0.3999999999999978,
                  "time": 0.22031249999999947
                },
                {
                  "energy": 0.32992903247628713,
                  "mass": 0.3999999999999978,
                  "time": 0.22187499999999946
                },
                {
                  "energy": 0.32992851852392624,
                  "mass": 0.39999999999999775,
                  "time": 0.22343749999999946
                },
                {
                  "energy": 0.3299280045726224,
                  "mass": 0.39999999999999775,
                  "time": 0.22499999999999945
                },
                {
                  "energy": 0.32992749062237525,
                  "mass": 0.39999999999999775,
                  "time": 0.22656249999999944
                },
                {
                  "energy": 0.32992697667318516,
                  "mass": 0.3999999999999977,
                  "time": 0.22812499999999944
                },
                {
                  "energy": 0.3299264627250518,
                  "mass": 0.3999999999999978,
                  "time": 0.22968749999999943
                },
                {
                  "energy": 0.3299259487779754,
                  "mass": 0.3999999999999977,
                  "time": 0.23124999999999943
                },
                {
                  "energy": 0.32992543483195585,
                  "mass": 0.3999999999999977,
                  "time": 0.23281249999999942
                },
                {
                  "energy": 0.3299249208869932,
                  "mass": 0.3999999999999977,
                  "time": 0.23437499999999942
                },
                {
                  "energy": 0.32992440694308744,
                  "mass": 0.3999999999999977,
                  "time": 0.2359374999999994
                },
                {
                  "energy": 0.3299238930002385,
                  "mass": 0.39999999999999764,
                  "time": 0.2374999999999994
                },
                {
                  "energy": 0.32992337905844643,
                  "mass": 0.3999999999999976,
                  "time": 0.2390624999999994
                },
                {
                  "energy": 0.3299228651177113,
                  "mass": 0.3999999999999976,
                  "time": 0.2406249999999994
                },
                {
                  "energy": 0.3299223511780329,
                  "mass": 0.3999999999999976,
                  "time": 0.2421874999999994
                },
                {
                  "energy": 0.3299218372394115,
                  "mass": 0.3999999999999976,
                  "time": 0.24374999999999938
                },
                {
                  "energy": 0.32992132330184687,
                  "mass": 0.3999999999999976,
                  "time": 0.24531249999999938
                },
                {
                  "energy": 0.32992080936533913,
                  "mass": 0.39999999999999747,
                  "time": 0.24687499999999937
                },
                {
                  "energy": 0.3299202954298882,
                  "mass": 0.3999999999999975,
                  "time": 0.24843749999999937
                },
                {
                  "energy": 0.3299197814954942,
                  "mass": 0.39999999999999747,
                  "time": 0.24999999999999936
                },
                {
                  "energy": 0.32991978149549417,
                  "mass": 0.39999999999999747,
                  "time": 0.25
                }
              ]
            },
            {
              "cells": 8,
              "degree": 2,
              "samples": [
                {
                  "energy": 0.32999942551968764,
                  "mass": 0.40000000000000013,
                  "time": 0.0
                },
                {
                  "energy": 0.3299990666886943,
                  "mass": 0.40000000000000013,
                  "time": 0.00375
                },
                {
                  "energy": 0.32999881459925423,
                  "mass": 0.40000000000000013,
                  "time": 0.0075
                },
                {
                  "energy": 0.32999861989683427,
                  "mass": 0.40000000000000013,
                  "time": 0.01125
                },
                {
                  "energy": 0.32999845029493324,
                  "mass": 0.40000000000000013,
                  "time": 0.015
                },
                {
                  "energy": 0.32999828552733024,
                  "mass": 0.40000000000000013,
                  "time": 0.01875
                },
                {
                  "energy": 0.32999811306211324,
                  "mass": 0.40000000000000013,
                  "time": 0.0225
                },
                {
                  "energy": 0.3299979248656589,
                  "mass": 0.40000000000000013,
                  "time": 0.02625
                },
                {
                  "energy": 0.32999771525458743,
                  "mass": 0.40000000000000013,
                  "time": 0.03
                },
                {
                  "energy": 0.32999747969853266,
                  "mass": 0.4000000000000001,
                  "time": 0.03375
                },
                {
                  "energy": 0.3299972143412119,
                  "mass": 0.4,
                  "time": 0.037500000000000006
                },
                {
                  "energy": 0.32999691598117453,
                  "mass": 0.4,
                  "time": 0.04125000000000001
                },
                {
                  "energy": 0.32999658227787976,
                  "mass": 0.39999999999999997,
                  "time": 0.04500000000000001
                },
                {
                  "energy": 0.3299962120023836,
                  "mass": 0.39999999999999997,
                  "time": 0.048750000000000016
                },
                {
                  "energy": 0.32999580521602945,
                  "mass": 0.3999999999999999,
                  "time": 0.05250000000000002
                },
                {
                  "energy": 0.3299953633209322,
                  "mass": 0.3999999999999999,
                  "time": 0.05625000000000002
                },
                {
                  "energy": 0.32999488897398954,
                  "mass": 0.3999999999999999,
                  "time": 0.060000000000000026
                },
                {
                  "energy": 0.32999438588799507,
                  "mass": 0.39999999999999986,
                  "time": 0.06375000000000003
                },
                {
                  "energy": 0.3299938585595057,
                  "mass": 0.3999999999999999,
                  "time": 0.06750000000000003
                },
                {
                  "energy": 0.3299933119662943,
                  "mass": 0.39999999999999986,
                  "time": 0.07125000000000004
                },
                {
                  "energy": 0.3299927512715654,
                  "mass": 0.39999999999999986,
                  "time": 0.07500000000000004
                },
                {
                  "energy": 0.3299921815617752,
                  "mass": 0.3999999999999998,
                  "time": 0.07875000000000004
                },
                {
                  "energy": 0.329991607633363,
                  "mass": 0.39999999999999986,
                  "time": 0.08250000000000005
                },
                {
                  "energy": 0.32999103383344297,
                  "mass": 0.3999999999999998,
                  "time": 0.08625000000000005
                },
                {
                  "energy": 0.3299904639518768,
                  "mass": 0.3999999999999998,
                  "time": 0.09000000000000005
                },
                {
                  "energy": 0.3299899011575773,
                  "mass": 0.3999999999999998,
                  "time": 0.09375000000000006
                },
                {
                  "energy": 0.3299893479700903,
                  "mass": 0.3999999999999998,
                  "time": 0.09750000000000006
                },
                {
                  "energy": 0.32998880625777893,
                  "mass": 0.3999999999999998,
                  "time": 0.10125000000000006
                },
                {
                  "energy": 0.3299882772554776,
                  "mass": 0.3999999999999997,
                  "time": 0.10500000000000007
                },
                {
                  "energy": 0.3299877615965017,
                  "mass": 0.3999999999999997,
                  "time": 0.10875000000000007
                },
                {
                  "energy": 0.32998725935581247,
                  "mass": 0.3999999999999997,
                  "time": 0.11250000000000007
                },
                {
                  "energy": 0.3299867701025702,
                  "mass": 0.3999999999999997,
                  "time": 0.11625000000000008
                },
                {
                  "energy": 0.3299862929611115,
                  "mass": 0.3999999999999997,
                  "time": 0.12000000000000008
                },
                {
                  "energy": 0.32998582667958076,
                  "mass": 0.3999999999999997,
                  "time": 0.12375000000000008
                },
                {
                  "energy": 0.3299853697051818,
                  "mass": 0.3999999999999997,
                  "time": 0.12750000000000009
                },
                {
                  "energy": 0.3299849202644723,
                  "mass": 0.3999999999999997,
                  "time": 0.1312500000000001
                },
                {
                  "energy": 0.32998447644652074,
                  "mass": 0.39999999999999963,
                  "time": 0.1350000000000001
                },
                {
                  "energy": 0.32998403628622,
                  "mass": 0.3999999999999996,
                  "time": 0.1387500000000001
                },
                {
                  "energy": 0.32998359784474957,
                  "mass": 0.39999999999999963,
                  "time": 0.1425000000000001
                },
                {
                  "energy": 0.3299831592841239,
                  "mass": 0.3999999999999996,
                  "time": 0.1462500000000001
                },
                {
                  "energy": 0.3299827189329855,
                  "mass": 0.3999999999999996,
                  "time": 0.1500000000000001
                },
                {
                  "energy": 0.32998227534124536,
                  "mass": 0.3999999999999996,
                  "time": 0.1537500000000001
                },
                {
                  "energy": 0.3299818273217983,
                  "mass": 0.3999999999999996,
                  "time": 0.1575000000000001
                },
                {
                  "energy": 0.32998137397825056,
                  "mass": 0.3999999999999996,
                  "time": 0.16125000000000012
                },
                {
                  "energy": 0.3299809147183517,
                  "mass": 0.39999999999999963,
                  "time": 0.16500000000000012
                },
                {
                  "energy": 0.3299804492535368,
                  "mass": 0.3999999999999996,
                  "time": 0.16875000000000012
                },
                {
                  "energy": 0.32997997758562114,
                  "mass": 0.3999999999999996,
                  "time": 0.17250000000000013
                },
                {
                  "energy": 0.32997949998221915,
                  "mass": 0.3999999999999995,
                  "time": 0.17625000000000013
                },
                {
                  "energy": 0.3299790169428529,
                  "mass": 0.3999999999999996,
                  "time": 0.18000000000000013
                },
                {
                  "energy": 0.32997852915797876,
                  "mass": 0.39999999999999947,
                  "time": 0.18375000000000014
                },
                {
                  "energy": 0.329978037463288,
                  "mass": 0.3999999999999995,
                  "time": 0.18750000000000014
                },
                {
                  "energy": 0.3299775427916436,
                  "mass": 0.39999999999999947,
                  "time": 0.19125000000000014
                },
                {
                  "energy": 0.3299770461249161,
                  "mass": 0.39999999999999947,
                  "time": 0.19500000000000015
                },
                {
                  "energy": 0.32997654844778923,
                  "mass": 0.3999999999999994,
                  "time": 0.19875000000000015
                },
                {
                  "energy": 0.3299760507053425,
                  "mass": 0.39999999999999936,
                  "time": 0.20250000000000015
                },
                {
                  "energy": 0.3299755537659034,
                  "mass": 0.39999999999999936,
                  "time": 0.20625000000000016
                },
                {
                  "energy": 0.3299750583903092,
                  "mass": 0.39999999999999936,
                  "time": 0.21000000000000016
                },
                {
                  "energy": 0.32997456520835217,
                  "mass": 0.39999999999999936,
                  "time": 0.21375000000000016
                },
                {
                  "energy": 0.32997407470280865,
                  "mass": 0.3999999999999993,
                  "time": 0.21750000000000017
                },
                {
                  "energy": 0.329973587201102,
                  "mass": 0.39999999999999925,
                  "time": 0.22125000000000017
                },
                {
                  "energy": 0.32997310287431647,
                  "mass": 0.39999999999999925,
                  "time": 0.22500000000000017
                },
                {
                  "energy": 0.3299726217429939,
                  "mass": 0.3999999999999992,
                  "time": 0.22875000000000018
                },
                {
                  "energy": 0.32997214368889904,
                  "mass": 0.3999999999999992,
                  "time": 0.23250000000000018
                },
                {
                  "energy": 0.32997166847175463,
                  "mass": 0.3999999999999992,
                  "time": 0.23625000000000018
                },
                {
                  "energy": 0.3299711957498154,
                  "mass": 0.3999999999999992,
                  "time": 0.24000000000000019
                },
                {
                  "energy": 0.32997072510307884,
                  "mass": 0.39999999999999913,
                  "time": 0.2437500000000002
                },
                {
                  "energy": 0.3299702560579163,
                  "mass": 0.39999999999999913,
                  "time": 0.2475000000000002
                },
                {
                  "energy": 0.32996994701469534,
                  "mass": 0.39999999999999913,
                  "time": 0.25
                }
              ]
            },
            {
              "cells": 16,
              "degree": 2,
              "samples": [
                {
                  "energy": 0.32999999093425614,
                  "mass": 0.40000000000000013,
                  "time": 0.0
                },
                {
                  "energy": 0.32999998435367983,
                  "mass": 0.40000000000000013,
                  "time": 0.001875
                },
                {
                  "energy": 0.32999997960530536,
                  "mass": 0.40000000000000013,
                  "time": 0.00375
                },
                {
                  "energy": 0.329999975985652,
                  "mass": 0.40000000000000013,
                  "time": 0.005625
                },
                {
                  "energy": 0.3299999729963213,
                  "mass": 0.4000000000000001,
                  "time": 0.0075
                },
                {
                  "energy": 0.3299999702915549,
                  "mass": 0.4000000000000001,
                  "time": 0.009375
                },
                {
                  "energy": 0.32999996762661954,
                  "mass": 0.4000000000000001,
                  "time": 0.01125
                },
                {
                  "energy": 0.32999996481618527,
                  "mass": 0.4,
                  "time": 0.013125
                },
                {
                  "energy": 0.3299999617067783,
                  "mass": 0.4,
                  "time": 0.015
                },
                {
                  "energy": 0.32999995816323663,
                  "mass": 0.4,
                  "time": 0.016875
                },
                {
                  "energy": 0.3299999540663404,
                  "mass": 0.39999999999999997,
                  "time": 0.018750000000000003
                },
                {
                  "energy": 0.3299999493174667,
                  "mass": 0.39999999999999997,
                  "time": 0.020625000000000004
                },
                {
                  "energy": 0.3299999438460177,
                  "mass": 0.39999999999999997,
                  "time": 0.022500000000000006
                },
                {
                  "energy": 0.32999993761612245,
                  "mass": 0.3999999999999999,
                  "time": 0.024375000000000008
                },
                {
                  "energy": 0.3299999306303083,
                  "mass": 0.3999999999999999,
                  "time": 0.02625000000000001
                },
                {
                  "energy": 0.32999992292912267,
                  "mass": 0.3999999999999999,
                  "time": 0.02812500000000001
                },
                {
                  "energy": 0.32999991458679107,
                  "mass": 0.3999999999999999,
                  "time": 0.030000000000000013
                },
                {
                  "energy": 0.3299999057037798,
                  "mass": 0.3999999999999999,
                  "time": 0.031875000000000014
                },
                {
                  "energy": 0.3299998963975419,
                  "mass": 0.3999999999999999,
                  "time": 0.033750000000000016
                },
                {
                  "energy": 0.32999988679279835,
                  "mass": 0.3999999999999999,
                  "time": 0.03562500000000002
                },
                {
                  "energy": 0.3299998770125233,
                  "mass": 0.39999999999999997,
                  "time": 0.03750000000000002
                },
                {
                  "energy": 0.3299998671704797,
                  "mass": 0.3999999999999999,
                  "time": 0.03937500000000002
                },
                {
                  "energy": 0.3299998573657628,
                  "mass": 0.39999999999999986,
                  "time": 0.04125000000000002
                },
                {
                  "energy": 0.3299998476794628,
                  "mass": 0.3999999999999999,
                  "time": 0.043125000000000024
                },
                {
                  "energy": 0.3299998381732754,
                  "mass": 0.39999999999999986,
                  "time": 0.045000000000000026
                },
                {
                  "energy": 0.3299998288897168,
                  "mass": 0.3999999999999999,
                  "time": 0.04687500000000003
                },
                {
                  "energy": 0.32999981985351456,
                  "mass": 0.39999999999999986,
                  "time": 0.04875000000000003
                },
                {
                  "energy": 0.32999981107375004,
                  "mass": 0.3999999999999998,
                  "time": 0.05062500000000003
                },
                {
                  "energy": 0.3299998025463821,
                  "mass": 0.3999999999999998,
                  "time": 0.05250000000000003
                },
                {
                  "energy": 0.32999979425686965,
                  "mass": 0.3999999999999998,
                  "time": 0.054375000000000034
                },
                {
                  "energy": 0.3299997861826985,
                  "mass": 0.3999999999999998,
                  "time": 0.056250000000000036
                },
                {
                  "energy": 0.32999977829570226,
                  "mass": 0.3999999999999998,
                  "time": 0.05812500000000004
                },
                {
                  "energy": 0.3299997705641297,
                  "mass": 0.3999999999999998,
                  "time": 0.06000000000000004
                },
                {
                  "energy": 0.32999976295444816,
                  "mass": 0.39999999999999974,
                  "time": 0.06187500000000004
                },
                {
                  "energy": 0.32999975543289806,
                  "mass": 0.3999999999999998,
                  "time": 0.06375000000000004
                },
                {
                  "energy": 0.32999974796681475,
                  "mass": 0.3999999999999997,
                  "time": 0.06562500000000004
                },
                {
                  "energy": 0.3299997405257334,
                  "mass": 0.39999999999999974,
                  "time": 0.06750000000000005
                },
                {
                  "energy": 0.3299997330822839,
                  "mass": 0.3999999999999997,
                  "time": 0.06937500000000005
                },
                {
                  "energy": 0.32999972561287877,
                  "mass": 0.3999999999999997,
                  "time": 0.07125000000000005
                },
                {
                  "energy": 0.3299997180981902,
                  "mass": 0.3999999999999997,
                  "time": 0.07312500000000005
                },
                {
                  "energy": 0.329999710523419,
                  "mass": 0.39999999999999963,
                  "time": 0.07500000000000005
                },
                {
                  "energy": 0.32999970287835684,
                  "mass": 0.3999999999999996,
                  "time": 0.07687500000000005
                },
                {
                  "energy": 0.3299996951572562,
                  "mass": 0.39999999999999963,
                  "time": 0.07875000000000006
                },
                {
                  "energy": 0.3299996873585266,
                  "mass": 0.39999999999999963,
                  "time": 0.08062500000000006
                },
                {
                  "energy": 0.32999967948428555,
                  "mass": 0.3999999999999996,
                  "time": 0.08250000000000006
                },
                {
                  "energy": 0.32999967153979826,
                  "mass": 0.3999999999999996,
                  "time": 0.08437500000000006
                },
                {
                  "energy": 0.32999966353284305,
                  "mass": 0.3999999999999996,
                  "time": 0.08625000000000006
                },
                {
                  "energy": 0.3299996554730401,
                  "mass": 0.3999999999999996,
                  "time": 0.08812500000000006
                },
                {
                  "energy": 0.32999964737118026,
                  "mass": 0.3999999999999995,
                  "time": 0.09000000000000007
                },
                {
                  "energy": 0.32999963923858455,
                  "mass": 0.39999999999999947,
                  "time": 0.09187500000000007
                },
                {
                  "energy": 0.3299996310865219,
                  "mass": 0.39999999999999947,
                  "time": 0.09375000000000007
                },
                {
                  "energy": 0.32999962292570456,
                  "mass": 0.39999999999999947,
                  "time": 0.09562500000000007
                },
                {
                  "energy": 0.3299996147658734,
                  "mass": 0.39999999999999947,
                  "time": 0.09750000000000007
                },
                {
                  "energy": 0.3299996066154828,
                  "mass": 0.39999999999999947,
                  "time": 0.09937500000000007
                },
                {
                  "energy": 0.3299995984814833,
                  "mass": 0.3999999999999994,
                  "time": 0.10125000000000008
                },
                {
                  "energy": 0.3299995903692007,
                  "mass": 0.39999999999999936,
                  "time": 0.10312500000000008
                },
                {
                  "energy": 0.32999958228230375,
                  "mass": 0.39999999999999936,
                  "time": 0.10500000000000008
                },
                {
                  "energy": 0.3299995742228491,
                  "mass": 0.39999999999999936,
                  "time": 0.10687500000000008
                },
                {
                  "energy": 0.32999956619139337,
                  "mass": 0.39999999999999936,
                  "time": 0.10875000000000008
                },
                {
                  "energy": 0.32999955818715676,
                  "mass": 0.39999999999999936,
                  "time": 0.11062500000000008
                },
                {
                  "energy": 0.32999955020822547,
                  "mass": 0.39999999999999936,
                  "time": 0.11250000000000009
                },
                {
                  "energy": 0.3299995422517795,
                  "mass": 0.39999999999999936,
                  "time": 0.11437500000000009
                },
                {
                  "energy": 0.3299995343143318,
                  "mass": 0.39999999999999936,
                  "time": 0.11625000000000009
                },
                {
                  "energy": 0.32999952639196767,
                  "mass": 0.39999999999999936,
                  "time": 0.11812500000000009
                },
                {
                  "energy": 0.32999951848057374,
                  "mass": 0.39999999999999936,
                  "time": 0.12000000000000009
                },
                {
                  "energy": 0.32999951057604776,
                  "mass": 0.39999999999999936,
                  "time": 0.1218750000000001
                },
                {
                  "energy": 0.3299995026744821,
                  "mass": 0.39999999999999925,
                  "time": 0.1237500000000001
                },
                {
                  "energy": 0.3299994947723164,
                  "mass": 0.39999999999999925,
                  "time": 0.1256250000000001
                },
                {
                  "energy": 0.32999948686645597,
                  "mass": 0.3999999999999993,
                  "time": 0.12750000000000009
                },
                {
                  "energy": 0.329999478954355,
                  "mass": 0.39999999999999925,
                  "time": 0.12937500000000007
                },
                {
                  "energy": 0.3299994710340648,
                  "mass": 0.39999999999999925,
                  "time": 0.13125000000000006
                },
                {
                  "energy": 0.3299994631042495,
                  "mass": 0.39999999999999925,
                  "time": 0.13312500000000005
                },
                {
                  "energy": 0.32999945516417173,
                  "mass": 0.3999999999999992,
                  "time": 0.13500000000000004
                },
                {
                  "energy": 0.3299994472136535,
                  "mass": 0.39999999999999925,
                  "time": 0.13687500000000002
                },
                {
                  "energy": 0.3299994392530161,
                  "mass": 0.3999999999999992,
                  "time": 0.13875
                },
                {
                  "energy": 0.32999943128300446,
                  "mass": 0.39999999999999925,
                  "time": 0.140625
                },
                {
                  "energy": 0.329999423304702,
                  "mass": 0.39999999999999925,
                  "time": 0.1425
                },
                {
                  "energy": 0.32999941531943977,
                  "mass": 0.39999999999999913,
                  "time": 0.14437499999999998
                },
                {
                  "energy": 0.3299994073287057,
                  "mass": 0.39999999999999913,
                  "time": 0.14624999999999996
                },
                {
                  "energy": 0.3299993993340578,
                  "mass": 0.39999999999999913,
                  "time": 0.14812499999999995
                },
                {
                  "energy": 0.3299993913370442,
                  "mass": 0.39999999999999913,
                  "time": 0.14999999999999994
                },
                {
                  "energy": 0.32999938333913365,
                  "mass": 0.39999999999999913,
                  "time": 0.15187499999999993
                },
                {
                  "energy": 0.32999937534165835,
                  "mass": 0.39999999999999913,
                  "time": 0.15374999999999991
                },
                {
                  "energy": 0.3299993673457692,
                  "mass": 0.399999999999999,
                  "time": 0.1556249999999999
                },
                {
                  "energy": 0.32999935935240515,
                  "mass": 0.399999999999999,
                  "time": 0.1574999999999999
                },
                {
                  "energy": 0.32999935136227637,
                  "mass": 0.399999999999999,
                  "time": 0.15937499999999988
                },
                {
                  "energy": 0.3299993433758585,
                  "mass": 0.399999999999999,
                  "time": 0.16124999999999987
                },
                {
                  "energy": 0.3299993353934001,
                  "mass": 0.399999999999999,
                  "time": 0.16312499999999985
                },
                {
                  "energy": 0.3299993274149384,
                  "mass": 0.3999999999999989,
                  "time": 0.16499999999999984
                },
                {
                  "energy": 0.32999931944032274,
                  "mass": 0.3999999999999989,
                  "time": 0.16687499999999983
                },
                {
                  "energy": 0.32999931146924455,
                  "mass": 0.3999999999999989,
                  "time": 0.16874999999999982
                },
                {
                  "energy": 0.3299993035012705,
                  "mass": 0.3999999999999989,
                  "time": 0.1706249999999998
                },
                {
                  "energy": 0.32999929553587704,
                  "mass": 0.3999999999999989,
                  "time": 0.1724999999999998
                },
                {
                  "energy": 0.32999928757248553,
                  "mass": 0.3999999999999989,
                  "time": 0.17437499999999978
                },
                {
                  "energy": 0.32999927961049524,
                  "mass": 0.39999999999999886,
                  "time": 0.17624999999999977
                },
                {
                  "energy": 0.32999927164931353,
                  "mass": 0.3999999999999989,
                  "time": 0.17812499999999976
                },
                {
                  "energy": 0.32999926368838217,
                  "mass": 0.3999999999999988,
                  "time": 0.17999999999999974
                },
                {
                  "energy": 0.3299992557271985,
                  "mass": 0.3999999999999988,
                  "time": 0.18187499999999973
                },
                {
                  "energy": 0.32999924776533207,
                  "mass": 0.3999999999999988,
                  "time": 0.18374999999999972
                },
                {
                  "energy": 0.3299992398024356,
                  "mass": 0.3999999999999988,
                  "time": 0.1856249999999997
                },
                {
                  "energy": 0.32999923183825064,
                  "mass": 0.3999999999999988,
                  "time": 0.1874999999999997
                },
                {
                  "energy": 0.32999922387260927,
                  "mass": 0.39999999999999875,
                  "time": 0.18937499999999968
                },
                {
                  "energy": 0.32999921590543024,
                  "mass": 0.3999999999999987,
                  "time": 0.19124999999999967
                },
                {
                  "energy": 0.3299992079367131,
                  "mass": 0.3999999999999987,
                  "time": 0.19312499999999966
                },
                {
                  "energy": 0.3299991999665276,
                  "mass": 0.3999999999999987,
                  "time": 0.19499999999999965
                },
                {
                  "energy": 0.32999919199500294,
                  "mass": 0.3999999999999987,
                  "time": 0.19687499999999963
                },
                {
                  "energy": 0.3299991840223141,
                  "mass": 0.3999999999999987,
                  "time": 0.19874999999999962
                },
                {
                  "energy": 0.32999917604866846,
                  "mass": 0.3999999999999986,
                  "time": 0.2006249999999996
                },
                {
                  "energy": 0.3299991680742925,
                  "mass": 0.3999999999999986,
                  "time": 0.2024999999999996
                },
                {
                  "energy": 0.3299991600994191,
                  "mass": 0.39999999999999863,
                  "time": 0.20437499999999958
                },
                {
                  "energy": 0.329999152124276,
                  "mass": 0.3999999999999985,
                  "time": 0.20624999999999957
                },
                {
                  "energy": 0.329999144149076,
                  "mass": 0.3999999999999986,
                  "time": 0.20812499999999956
                },
                {
                  "energy": 0.329999136174009,
                  "mass": 0.3999999999999986,
                  "time": 0.20999999999999955
                },
                {
                  "energy": 0.32999912819923594,
                  "mass": 0.3999999999999986,
                  "time": 0.21187499999999954
                },
                {
                  "energy": 0.3299991202248852,
                  "mass": 0.3999999999999986,
                  "time": 0.21374999999999952
                },
                {
                  "energy": 0.32999911225105005,
                  "mass": 0.3999999999999985,
                  "time": 0.2156249999999995
                },
                {
                  "energy": 0.3299991042777892,
                  "mass": 0.3999999999999985,
                  "time": 0.2174999999999995
                },
                {
                  "energy": 0.32999909630512797,
                  "mass": 0.3999999999999985,
                  "time": 0.2193749999999995
                },
                {
                  "energy": 0.3299990883330608,
                  "mass": 0.3999999999999985,
                  "time": 0.22124999999999947
                },
                {
                  "energy": 0.3299990803615558,
                  "mass": 0.3999999999999985,
                  "time": 0.22312499999999946
                },
                {
                  "energy": 0.32999907239055903,
                  "mass": 0.3999999999999985,
                  "time": 0.22499999999999945
                },
                {
                  "energy": 0.3299990644199998,
                  "mass": 0.3999999999999985,
                  "time": 0.22687499999999944
                },
                {
                  "energy": 0.32999905644979555,
                  "mass": 0.39999999999999847,
                  "time": 0.22874999999999943
                },
                {
                  "energy": 0.32999904847985756,
                  "mass": 0.39999999999999847,
                  "time": 0.2306249999999994
                },
                {
                  "energy": 0.32999904051009554,
                  "mass": 0.3999999999999984,
                  "time": 0.2324999999999994
                },
                {
                  "energy": 0.3299990325404216,
                  "mass": 0.39999999999999847,
                  "time": 0.2343749999999994
                },
                {
                  "energy": 0.3299990245707549,
                  "mass": 0.39999999999999836,
                  "time": 0.23624999999999938
                },
                {
                  "energy": 0.32999901660102365,
                  "mass": 0.39999999999999836,
                  "time": 0.23812499999999936
                },
                {
                  "energy": 0.3299990086311676,
                  "mass": 0.39999999999999836,
                  "time": 0.23999999999999935
                },
                {
                  "energy": 0.3299990006611396,
                  "mass": 0.3999999999999984,
                  "time": 0.24187499999999934
                },
                {
                  "energy": 0.32999899269090593,
                  "mass": 0.3999999999999984,
                  "time": 0.24374999999999933
                },
                {
                  "energy": 0.3299989847204465,
                  "mass": 0.39999999999999836,
                  "time": 0.24562499999999932
                },
                {
                  "energy": 0.32999897674975387,
                  "mass": 0.39999999999999836,
                  "time": 0.2474999999999993
                },
                {
                  "energy": 0.32999896877883245,
                  "mass": 0.39999999999999836,
                  "time": 0.2493749999999993
                },
                {
                  "energy": 0.32999896625062,
                  "mass": 0.3999999999999983,
                  "time": 0.25
                }
              ]
            },
            {
              "cells": 32,
              "degree": 2,
              "samples": [
                {
                  "energy": 0.32999999985799633,
                  "mass": 0.40000000000000013,
                  "time": 0.0
                },
                {
                  "energy": 0.3299999997335451,
                  "mass": 0.40000000000000013,
                  "time": 0.0009375
                },
                {
                  "energy": 0.3299999996383216,
                  "mass": 0.40000000000000024,
                  "time": 0.001875
                },
                {
                  "energy": 0.3299999995616887,
                  "mass": 0.40000000000000013,
                  "time": 0.0028125
                },
                {
                  "energy": 0.32999999949594727,
                  "mass": 0.4000000000000001,
                  "time": 0.00375
                },
                {
                  "energy": 0.32999999943561453,
                  "mass": 0.4000000000000001,
                  "time": 0.0046875
                },
                {
                  "energy": 0.329999999376677,
                  "mass": 0.4000000000000001,
                  "time": 0.005625
                },
                {
                  "energy": 0.329999999315979,
                  "mass": 0.4,
                  "time": 0.0065625
                },
                {
                  "energy": 0.3299999992508208,
                  "mass": 0.40000000000000013,
                  "time": 0.0075
                },
                {
                  "energy": 0.3299999991787761,
                  "mass": 0.40000000000000013,
                  "time": 0.0084375
                },
                {
                  "energy": 0.32999999909768385,
                  "mass": 0.4,
                  "time": 0.009375000000000001
                },
                {
                  "energy": 0.3299999990057507,
                  "mass": 0.4,
                  "time": 0.010312500000000002
                },
                {
                  "energy": 0.32999999890169296,
                  "mass": 0.4,
                  "time": 0.011250000000000003
                },
                {
                  "energy": 0.3299999987848592,
                  "mass": 0.4,
                  "time": 0.012187500000000004
                },
                {
                  "energy": 0.3299999986552947,
                  "mass": 0.4,
                  "time": 0.013125000000000005
                },
                {
                  "energy": 0.3299999985137311,
                  "mass": 0.39999999999999997,
                  "time": 0.014062500000000006
                },
                {
                  "energy": 0.3299999983615032,
                  "mass": 0.3999999999999999,
                  "time": 0.015000000000000006
                },
                {
                  "energy": 0.3299999982004089,
                  "mass": 0.3999999999999999,
                  "time": 0.015937500000000007
                },
                {
                  "energy": 0.329999998032537,
                  "mass": 0.39999999999999997,
                  "time": 0.016875000000000008
                },
                {
                  "energy": 0.3299999978600865,
                  "mass": 0.3999999999999999,
                  "time": 0.01781250000000001
                },
                {
                  "energy": 0.3299999976852011,
                  "mass": 0.39999999999999986,
                  "time": 0.01875000000000001
                },
                {
                  "energy": 0.3299999975098327,
                  "mass": 0.3999999999999999,
                  "time": 0.01968750000000001
                },
                {
                  "energy": 0.3299999973356447,
                  "mass": 0.39999999999999986,
                  "time": 0.02062500000000001
                },
                {
                  "energy": 0.32999999716395534,
                  "mass": 0.3999999999999999,
                  "time": 0.021562500000000012
                },
                {
                  "energy": 0.32999999699571875,
                  "mass": 0.39999999999999986,
                  "time": 0.022500000000000013
                },
                {
                  "energy": 0.3299999968315367,
                  "mass": 0.39999999999999986,
                  "time": 0.023437500000000014
                },
                {
                  "energy": 0.3299999966716922,
                  "mass": 0.39999999999999986,
                  "time": 0.024375000000000015
                },
                {
                  "energy": 0.32999999651619716,
                  "mass": 0.39999999999999986,
                  "time": 0.025312500000000016
                },
                {
                  "energy": 0.3299999963648456,
                  "mass": 0.3999999999999998,
                  "time": 0.026250000000000016
                },
                {
                  "energy": 0.329999996217268,
                  "mass": 0.3999999999999998,
                  "time": 0.027187500000000017
                },
                {
                  "energy": 0.3299999960729815,
                  "mass": 0.3999999999999998,
                  "time": 0.028125000000000018
                },
                {
                  "energy": 0.32999999593143464,
                  "mass": 0.3999999999999998,
                  "time": 0.02906250000000002
                },
                {
                  "energy": 0.3299999957920453,
                  "mass": 0.3999999999999998,
                  "time": 0.03000000000000002
                },
                {
                  "energy": 0.3299999956542315,
                  "mass": 0.3999999999999998,
                  "time": 0.03093750000000002
                },
                {
                  "energy": 0.32999999551743703,
                  "mass": 0.3999999999999998,
                  "time": 0.03187500000000002
                },
                {
                  "energy": 0.32999999538114977,
                  "mass": 0.3999999999999998,
                  "time": 0.03281250000000002
                },
                {
                  "energy": 0.32999999524491647,
                  "mass": 0.3999999999999997,
                  "time": 0.03375000000000002
                },
                {
                  "energy": 0.32999999510835254,
                  "mass": 0.3999999999999997,
                  "time": 0.034687500000000024
                },
                {
                  "energy": 0.32999999497114807,
                  "mass": 0.3999999999999997,
                  "time": 0.035625000000000025
                },
                {
                  "energy": 0.3299999948330701,
                  "mass": 0.3999999999999997,
                  "time": 0.036562500000000026
                },
                {
                  "energy": 0.32999999469396135,
                  "mass": 0.3999999999999997,
                  "time": 0.037500000000000026
                },
                {
                  "energy": 0.32999999455373663,
                  "mass": 0.3999999999999997,
                  "time": 0.03843750000000003
                },
                {
                  "energy": 0.3299999944123759,
                  "mass": 0.3999999999999997,
                  "time": 0.03937500000000003
                },
                {
                  "energy": 0.3299999942699161,
                  "mass": 0.3999999999999997,
                  "time": 0.04031250000000003
                },
                {
                  "energy": 0.32999999412644104,
                  "mass": 0.3999999999999997,
                  "time": 0.04125000000000003
                },
                {
                  "energy": 0.3299999939820703,
                  "mass": 0.3999999999999997,
                  "time": 0.04218750000000003
                },
                {
                  "energy": 0.3299999938369484,
                  "mass": 0.3999999999999996,
                  "time": 0.04312500000000003
                },
                {
                  "energy": 0.32999999369123434,
                  "mass": 0.39999999999999963,
                  "time": 0.04406250000000003
                },
                {
                  "energy": 0.32999999354509124,
                  "mass": 0.3999999999999996,
                  "time": 0.04500000000000003
                },
                {
                  "energy": 0.32999999339867814,
                  "mass": 0.3999999999999996,
                  "time": 0.045937500000000034
                },
                {
                  "energy": 0.3299999932521428,
                  "mass": 0.3999999999999996,
                  "time": 0.046875000000000035
                },
                {
                  "energy": 0.32999999310561606,
                  "mass": 0.3999999999999995,
                  "time": 0.047812500000000036
                },
                {
                  "energy": 0.3299999929592086,
                  "mass": 0.3999999999999995,
                  "time": 0.048750000000000036
                },
                {
                  "energy": 0.3299999928130082,
                  "mass": 0.3999999999999995,
                  "time": 0.04968750000000004
                },
                {
                  "energy": 0.32999999266707936,
                  "mass": 0.3999999999999994,
                  "time": 0.05062500000000004
                },
                {
                  "energy": 0.3299999925214637,
                  "mass": 0.39999999999999947,
                  "time": 0.05156250000000004
                },
                {
                  "energy": 0.3299999923761816,
                  "mass": 0.3999999999999994,
                  "time": 0.05250000000000004
                },
                {
                  "energy": 0.32999999223123455,
                  "mass": 0.39999999999999947,
                  "time": 0.05343750000000004
                },
                {
                  "energy": 0.3299999920866076,
                  "mass": 0.3999999999999994,
                  "time": 0.05437500000000004
                },
                {
                  "energy": 0.32999999194227336,
                  "mass": 0.39999999999999936,
                  "time": 0.05531250000000004
                },
                {
                  "energy": 0.3299999917981944,
                  "mass": 0.39999999999999936,
                  "time": 0.05625000000000004
                },
                {
                  "energy": 0.3299999916543269,
                  "mass": 0.39999999999999936,
                  "time": 0.057187500000000044
                },
                {
                  "energy": 0.32999999151062387,
                  "mass": 0.3999999999999993,
                  "time": 0.058125000000000045
                },
                {
                  "energy": 0.3299999913670375,
                  "mass": 0.39999999999999936,
                  "time": 0.059062500000000046
                },
                {
                  "energy": 0.32999999122352164,
                  "mass": 0.3999999999999993,
                  "time": 0.060000000000000046
                },
                {
                  "energy": 0.3299999910800338,
                  "mass": 0.39999999999999925,
                  "time": 0.06093750000000005
                },
                {
                  "energy": 0.3299999909365364,
                  "mass": 0.39999999999999925,
                  "time": 0.06187500000000005
                },
                {
                  "energy": 0.329999990792998,
                  "mass": 0.39999999999999925,
                  "time": 0.06281250000000005
                },
                {
                  "energy": 0.3299999906493939,
                  "mass": 0.39999999999999925,
                  "time": 0.06375000000000004
                },
                {
                  "energy": 0.32999999050570583,
                  "mass": 0.39999999999999925,
                  "time": 0.06468750000000004
                },
                {
                  "energy": 0.3299999903619227,
                  "mass": 0.39999999999999925,
                  "time": 0.06562500000000003
                },
                {
                  "energy": 0.3299999902180392,
                  "mass": 0.39999999999999925,
                  "time": 0.06656250000000002
                },
                {
                  "energy": 0.3299999900740557,
                  "mass": 0.3999999999999992,
                  "time": 0.06750000000000002
                },
                {
                  "energy": 0.32999998992997737,
                  "mass": 0.39999999999999925,
                  "time": 0.06843750000000001
                },
                {
                  "energy": 0.3299999897858128,
                  "mass": 0.39999999999999913,
                  "time": 0.069375
                },
                {
                  "energy": 0.32999998964157373,
                  "mass": 0.39999999999999913,
                  "time": 0.0703125
                },
                {
                  "energy": 0.3299999894972736,
                  "mass": 0.39999999999999913,
                  "time": 0.07125
                },
                {
                  "energy": 0.3299999893529266,
                  "mass": 0.39999999999999913,
                  "time": 0.07218749999999999
                },
                {
                  "energy": 0.32999998920854745,
                  "mass": 0.39999999999999913,
                  "time": 0.07312499999999998
                },
                {
                  "energy": 0.3299999890641498,
                  "mass": 0.3999999999999991,
                  "time": 0.07406249999999998
                },
                {
                  "energy": 0.32999998891974636,
                  "mass": 0.399999999999999,
                  "time": 0.07499999999999997
                },
                {
                  "energy": 0.32999998877534836,
                  "mass": 0.3999999999999991,
                  "time": 0.07593749999999996
                },
                {
                  "energy": 0.32999998863096486,
                  "mass": 0.399999999999999,
                  "time": 0.07687499999999996
                },
                {
                  "energy": 0.32999998848660317,
                  "mass": 0.399999999999999,
                  "time": 0.07781249999999995
                },
                {
                  "energy": 0.3299999883422683,
                  "mass": 0.399999999999999,
                  "time": 0.07874999999999995
                },
                {
                  "energy": 0.3299999881979634,
                  "mass": 0.399999999999999,
                  "time": 0.07968749999999994
                },
                {
                  "energy": 0.3299999880536896,
                  "mass": 0.39999999999999897,
                  "time": 0.08062499999999993
                },
                {
                  "energy": 0.3299999879094465,
                  "mass": 0.399999999999999,
                  "time": 0.08156249999999993
                },
                {
                  "energy": 0.32999998776523226,
                  "mass": 0.399999999999999,
                  "time": 0.08249999999999992
                },
                {
                  "energy": 0.3299999876210439,
                  "mass": 0.39999999999999897,
                  "time": 0.08343749999999991
                },
                {
                  "energy": 0.32999998747687775,
                  "mass": 0.3999999999999989,
                  "time": 0.08437499999999991
                },
                {
                  "energy": 0.3299999873327295,
                  "mass": 0.3999999999999989,
                  "time": 0.0853124999999999
                },
                {
                  "energy": 0.32999998718859475,
                  "mass": 0.3999999999999989,
                  "time": 0.0862499999999999
                },
                {
                  "energy": 0.329999987044469,
                  "mass": 0.3999999999999989,
                  "time": 0.08718749999999989
                },
                {
                  "energy": 0.32999998690034793,
                  "mass": 0.39999999999999886,
                  "time": 0.08812499999999988
                },
                {
                  "energy": 0.3299999867562277,
                  "mass": 0.3999999999999989,
                  "time": 0.08906249999999988
                },
                {
                  "energy": 0.3299999866121051,
                  "mass": 0.39999999999999886,
                  "time": 0.08999999999999987
                },
                {
                  "energy": 0.32999998646797735,
                  "mass": 0.3999999999999988,
                  "time": 0.09093749999999987
                },
                {
                  "energy": 0.32999998632384225,
                  "mass": 0.39999999999999886,
                  "time": 0.09187499999999986
                },
                {
                  "energy": 0.3299999861796984,
                  "mass": 0.3999999999999988,
                  "time": 0.09281249999999985
                },
                {
                  "energy": 0.32999998603554515,
                  "mass": 0.3999999999999988,
                  "time": 0.09374999999999985
                },
                {
                  "energy": 0.32999998589138196,
                  "mass": 0.3999999999999988,
                  "time": 0.09468749999999984
                },
                {
                  "energy": 0.3299999857472093,
                  "mass": 0.3999999999999988,
                  "time": 0.09562499999999984
                },
                {
                  "energy": 0.32999998560302773,
                  "mass": 0.39999999999999875,
                  "time": 0.09656249999999983
                },
                {
                  "energy": 0.32999998545883824,
                  "mass": 0.3999999999999988,
                  "time": 0.09749999999999982
                },
                {
                  "energy": 0.32999998531464214,
                  "mass": 0.39999999999999875,
                  "time": 0.09843749999999982
                },
                {
                  "energy": 0.32999998517044066,
                  "mass": 0.3999999999999987,
                  "time": 0.09937499999999981
                },
                {
                  "energy": 0.3299999850262353,
                  "mass": 0.3999999999999987,
                  "time": 0.1003124999999998
                },
                {
                  "energy": 0.32999998488202753,
                  "mass": 0.3999999999999987,
                  "time": 0.1012499999999998
                },
                {
                  "energy": 0.32999998473781855,
                  "mass": 0.3999999999999987,
                  "time": 0.10218749999999979
                },
                {
                  "energy": 0.3299999845936096,
                  "mass": 0.3999999999999987,
                  "time": 0.10312499999999979
                },
                {
                  "energy": 0.3299999844494016,
                  "mass": 0.3999999999999987,
                  "time": 0.10406249999999978
                },
                {
                  "energy": 0.3299999843051955,
                  "mass": 0.39999999999999863,
                  "time": 0.10499999999999977
                },
                {
                  "energy": 0.32999998416099185,
                  "mass": 0.3999999999999986,
                  "time": 0.10593749999999977
                },
                {
                  "energy": 0.32999998401679115,
                  "mass": 0.39999999999999863,
                  "time": 0.10687499999999976
                },
                {
                  "energy": 0.32999998387259344,
                  "mass": 0.3999999999999987,
                  "time": 0.10781249999999976
                },
                {
                  "energy": 0.32999998372839884,
                  "mass": 0.39999999999999863,
                  "time": 0.10874999999999975
                },
                {
                  "energy": 0.3299999835842073,
                  "mass": 0.3999999999999986,
                  "time": 0.10968749999999974
                },
                {
                  "energy": 0.3299999834400184,
                  "mass": 0.3999999999999986,
                  "time": 0.11062499999999974
                },
                {
                  "energy": 0.329999983295832,
                  "mass": 0.3999999999999986,
                  "time": 0.11156249999999973
                },
                {
                  "energy": 0.3299999831516476,
                  "mass": 0.3999999999999986,
                  "time": 0.11249999999999973
                },
                {
                  "energy": 0.3299999830074648,
                  "mass": 0.3999999999999986,
                  "time": 0.11343749999999972
                },
                {
                  "energy": 0.32999998286328314,
                  "mass": 0.39999999999999847,
                  "time": 0.11437499999999971
                },
                {
                  "energy": 0.32999998271910214,
                  "mass": 0.3999999999999986,
                  "time": 0.1153124999999997
                },
                {
                  "energy": 0.32999998257492136,
                  "mass": 0.3999999999999986,
                  "time": 0.1162499999999997
                },
                {
                  "energy": 0.3299999824307406,
                  "mass": 0.39999999999999847,
                  "time": 0.1171874999999997
                },
                {
                  "energy": 0.3299999822865593,
                  "mass": 0.39999999999999847,
                  "time": 0.11812499999999969
                },
                {
                  "energy": 0.32999998214237736,
                  "mass": 0.39999999999999847,
                  "time": 0.11906249999999968
                },
                {
                  "energy": 0.3299999819981947,
                  "mass": 0.3999999999999984,
                  "time": 0.11999999999999968
                },
                {
                  "energy": 0.3299999818540109,
                  "mass": 0.39999999999999847,
                  "time": 0.12093749999999967
                },
                {
                  "energy": 0.32999998170982625,
                  "mass": 0.39999999999999836,
                  "time": 0.12187499999999966
                },
                {
                  "energy": 0.3299999815656406,
                  "mass": 0.39999999999999836,
                  "time": 0.12281249999999966
                },
                {
                  "energy": 0.32999998142145404,
                  "mass": 0.39999999999999836,
                  "time": 0.12374999999999965
                },
                {
                  "energy": 0.3299999812772665,
                  "mass": 0.39999999999999836,
                  "time": 0.12468749999999965
                },
                {
                  "energy": 0.32999998113307827,
                  "mass": 0.39999999999999836,
                  "time": 0.12562499999999965
                },
                {
                  "energy": 0.32999998098888944,
                  "mass": 0.39999999999999836,
                  "time": 0.12656249999999966
                },
                {
                  "energy": 0.32999998084470017,
                  "mass": 0.3999999999999983,
                  "time": 0.12749999999999967
                },
                {
                  "energy": 0.32999998070051056,
                  "mass": 0.39999999999999825,
                  "time": 0.12843749999999968
                },
                {
                  "energy": 0.32999998055632074,
                  "mass": 0.39999999999999825,
                  "time": 0.12937499999999968
                },
                {
                  "energy": 0.32999998041213086,
                  "mass": 0.39999999999999836,
                  "time": 0.1303124999999997
                },
                {
                  "energy": 0.3299999802679411,
                  "mass": 0.39999999999999825,
                  "time": 0.1312499999999997
                },
                {
                  "energy": 0.3299999801237514,
                  "mass": 0.39999999999999825,
                  "time": 0.1321874999999997
                },
                {
                  "energy": 0.32999997997956204,
                  "mass": 0.39999999999999813,
                  "time": 0.13312499999999972
                },
                {
                  "energy": 0.3299999798353729,
                  "mass": 0.39999999999999825,
                  "time": 0.13406249999999972
                },
                {
                  "energy": 0.3299999796911841,
                  "mass": 0.3999999999999982,
                  "time": 0.13499999999999973
                },
                {
                  "energy": 0.3299999795469956,
                  "mass": 0.39999999999999813,
                  "time": 0.13593749999999974
                },
                {
                  "energy": 0.3299999794028074,
                  "mass": 0.39999999999999813,
                  "time": 0.13687499999999975
                },
                {
                  "energy": 0.32999997925861957,
                  "mass": 0.39999999999999813,
                  "time": 0.13781249999999975
                },
                {
                  "energy": 0.3299999791144319,
                  "mass": 0.39999999999999813,
                  "time": 0.13874999999999976
                },
                {
                  "energy": 0.3299999789702446,
                  "mass": 0.39999999999999813,
                  "time": 0.13968749999999977
                },
                {
                  "energy": 0.3299999788260574,
                  "mass": 0.399999999999998,
                  "time": 0.14062499999999978
                },
                {
                  "energy": 0.3299999786818703,
                  "mass": 0.399999999999998,
                  "time": 0.14156249999999979
                },
                {
                  "energy": 0.32999997853768337,
                  "mass": 0.3999999999999981,
                  "time": 0.1424999999999998
                },
                {
                  "energy": 0.3299999783934965,
                  "mass": 0.3999999999999981,
                  "time": 0.1434374999999998
                },
                {
                  "energy": 0.32999997824930954,
                  "mass": 0.399999999999998,
                  "time": 0.1443749999999998
                },
                {
                  "energy": 0.3299999781051226,
                  "mass": 0.399999999999998,
                  "time": 0.14531249999999982
                },
                {
                  "energy": 0.32999997796093566,
                  "mass": 0.399999999999998,
                  "time": 0.14624999999999982
                },
                {
                  "energy": 0.3299999778167486,
                  "mass": 0.399999999999998,
                  "time": 0.14718749999999983
                },
                {
                  "energy": 0.3299999776725614,
                  "mass": 0.399999999999998,
                  "time": 0.14812499999999984
                },
                {
                  "energy": 0.32999997752837407,
                  "mass": 0.39999999999999797,
                  "time": 0.14906249999999985
                },
                {
                  "energy": 0.32999997738418674,
                  "mass": 0.39999999999999797,
                  "time": 0.14999999999999986
                },
                {
                  "energy": 0.3299999772399993,
                  "mass": 0.3999999999999979,
                  "time": 0.15093749999999986
                },
                {
                  "energy": 0.32999997709581164,
                  "mass": 0.39999999999999797,
                  "time": 0.15187499999999987
                },
                {
                  "energy": 0.32999997695162403,
                  "mass": 0.3999999999999979,
                  "time": 0.15281249999999988
                },
                {
                  "energy": 0.3299999768074363,
                  "mass": 0.3999999999999979,
                  "time": 0.1537499999999999
                },
                {
                  "energy": 0.32999997666324854,
                  "mass": 0.3999999999999979,
                  "time": 0.1546874999999999
                },
                {
                  "energy": 0.3299999765190607,
                  "mass": 0.3999999999999979,
                  "time": 0.1556249999999999
                },
                {
                  "energy": 0.3299999763748729,
                  "mass": 0.3999999999999978,
                  "time": 0.1565624999999999
                },
                {
                  "energy": 0.329999976230685,
                  "mass": 0.3999999999999978,
                  "time": 0.15749999999999992
                },
                {
                  "energy": 0.32999997608649717,
                  "mass": 0.39999999999999786,
                  "time": 0.15843749999999993
                },
                {
                  "energy": 0.32999997594230934,
                  "mass": 0.39999999999999786,
                  "time": 0.15937499999999993
                },
                {
                  "energy": 0.32999997579812146,
                  "mass": 0.3999999999999978,
                  "time": 0.16031249999999994
                },
                {
                  "energy": 0.3299999756539337,
                  "mass": 0.3999999999999978,
                  "time": 0.16124999999999995
                },
                {
                  "energy": 0.3299999755097459,
                  "mass": 0.3999999999999978,
                  "time": 0.16218749999999996
                },
                {
                  "energy": 0.32999997536555825,
                  "mass": 0.3999999999999978,
                  "time": 0.16312499999999996
                },
                {
                  "energy": 0.32999997522137053,
                  "mass": 0.39999999999999775,
                  "time": 0.16406249999999997
                },
                {
                  "energy": 0.3299999750771828,
                  "mass": 0.39999999999999775,
                  "time": 0.16499999999999998
                },
                {
                  "energy": 0.32999997493299527,
                  "mass": 0.3999999999999978,
                  "time": 0.1659375
                },
                {
                  "energy": 0.3299999747888076,
                  "mass": 0.39999999999999775,
                  "time": 0.166875
                },
                {
                  "energy": 0.32999997464462005,
                  "mass": 0.3999999999999978,
                  "time": 0.1678125
                },
                {
                  "energy": 0.3299999745004325,
                  "mass": 0.39999999999999764,
                  "time": 0.16875
                },
                {
                  "energy": 0.3299999743562449,
                  "mass": 0.3999999999999977,
                  "time": 0.16968750000000002
                },
                {
                  "energy": 0.32999997421205735,
                  "mass": 0.3999999999999977,
                  "time": 0.17062500000000003
                },
                {
                  "energy": 0.3299999740678698,
                  "mass": 0.3999999999999977,
                  "time": 0.17156250000000003
                },
                {
                  "energy": 0.32999997392368224,
                  "mass": 0.39999999999999764,
                  "time": 0.17250000000000004
                },
                {
                  "energy": 0.32999997377949464,
                  "mass": 0.39999999999999764,
                  "time": 0.17343750000000005
                },
                {
                  "energy": 0.3299999736353072,
                  "mass": 0.3999999999999976,
                  "time": 0.17437500000000006
                },
                {
                  "energy": 0.3299999734911196,
                  "mass": 0.39999999999999764,
                  "time": 0.17531250000000007
                },
                {
                  "energy": 0.329999973346932,
                  "mass": 0.39999999999999764,
                  "time": 0.17625000000000007
                },
                {
                  "energy": 0.32999997320274443,
                  "mass": 0.3999999999999976,
                  "time": 0.17718750000000008
                },
                {
                  "energy": 0.3299999730585569,
                  "mass": 0.39999999999999764,
                  "time": 0.1781250000000001
                },
                {
                  "energy": 0.3299999729143692,
                  "mass": 0.3999999999999976,
                  "time": 0.1790625000000001
                },
                {
                  "energy": 0.32999997277018156,
                  "mass": 0.3999999999999976,
                  "time": 0.1800000000000001
                },
                {
                  "energy": 0.3299999726259939,
                  "mass": 0.3999999999999976,
                  "time": 0.1809375000000001
                },
                {
                  "energy": 0.3299999724818063,
                  "mass": 0.3999999999999975,
                  "time": 0.18187500000000012
                },
                {
                  "energy": 0.32999997233761863,
                  "mass": 0.3999999999999975,
                  "time": 0.18281250000000013
                },
                {
                  "energy": 0.329999972193431,
                  "mass": 0.3999999999999975,
                  "time": 0.18375000000000014
                },
                {
                  "energy": 0.32999997204924336,
                  "mass": 0.3999999999999975,
                  "time": 0.18468750000000014
                },
                {
                  "energy": 0.32999997190505564,
                  "mass": 0.39999999999999747,
                  "time": 0.18562500000000015
                },
                {
                  "energy": 0.32999997176086804,
                  "mass": 0.39999999999999747,
                  "time": 0.18656250000000016
                },
                {
                  "energy": 0.3299999716166804,
                  "mass": 0.39999999999999747,
                  "time": 0.18750000000000017
                },
                {
                  "energy": 0.32999997147249277,
                  "mass": 0.39999999999999747,
                  "time": 0.18843750000000017
                },
                {
                  "energy": 0.3299999713283051,
                  "mass": 0.39999999999999747,
                  "time": 0.18937500000000018
                },
                {
                  "energy": 0.3299999711841175,
                  "mass": 0.3999999999999974,
                  "time": 0.1903125000000002
                },
                {
                  "energy": 0.32999997103992984,
                  "mass": 0.3999999999999974,
                  "time": 0.1912500000000002
                },
                {
                  "energy": 0.32999997089574223,
                  "mass": 0.39999999999999736,
                  "time": 0.1921875000000002
                },
                {
                  "energy": 0.3299999707515546,
                  "mass": 0.3999999999999974,
                  "time": 0.1931250000000002
                },
                {
                  "energy": 0.32999997060736697,
                  "mass": 0.3999999999999974,
                  "time": 0.19406250000000022
                },
                {
                  "energy": 0.32999997046317936,
                  "mass": 0.39999999999999736,
                  "time": 0.19500000000000023
                },
                {
                  "energy": 0.3299999703189918,
                  "mass": 0.39999999999999736,
                  "time": 0.19593750000000024
                },
                {
                  "energy": 0.32999997017480415,
                  "mass": 0.39999999999999736,
                  "time": 0.19687500000000024
                },
                {
                  "energy": 0.32999997003061654,
                  "mass": 0.39999999999999736,
                  "time": 0.19781250000000025
                },
                {
                  "energy": 0.329999969886429,
                  "mass": 0.39999999999999736,
                  "time": 0.19875000000000026
                },
                {
                  "energy": 0.32999996974224133,
                  "mass": 0.3999999999999973,
                  "time": 0.19968750000000027
                },
                {
                  "energy": 0.32999996959805367,
                  "mass": 0.3999999999999973,
                  "time": 0.20062500000000028
                },
                {
                  "energy": 0.32999996945386606,
                  "mass": 0.3999999999999973,
                  "time": 0.20156250000000028
                },
                {
                  "energy": 0.32999996930967845,
                  "mass": 0.39999999999999725,
                  "time": 0.2025000000000003
                },
                {
                  "energy": 0.32999996916549085,
                  "mass": 0.39999999999999725,
                  "time": 0.2034375000000003
                },
                {
                  "energy": 0.32999996902130324,
                  "mass": 0.39999999999999725,
                  "time": 0.2043750000000003
                },
                {
                  "energy": 0.32999996887711563,
                  "mass": 0.39999999999999725,
                  "time": 0.20531250000000031
                },
                {
                  "energy": 0.32999996873292803,
                  "mass": 0.39999999999999725,
                  "time": 0.20625000000000032
                },
                {
                  "energy": 0.32999996858874037,
                  "mass": 0.39999999999999714,
                  "time": 0.20718750000000033
                },
                {
                  "energy": 0.3299999684445527,
                  "mass": 0.39999999999999714,
                  "time": 0.20812500000000034
                },
                {
                  "energy": 0.32999996830036515,
                  "mass": 0.39999999999999714,
                  "time": 0.20906250000000035
                },
                {
                  "energy": 0.3299999681561775,
                  "mass": 0.39999999999999714,
                  "time": 0.21000000000000035
                },
                {
                  "energy": 0.3299999680119899,
                  "mass": 0.39999999999999714,
                  "time": 0.21093750000000036
                },
                {
                  "energy": 0.3299999678678023,
                  "mass": 0.39999999999999714,
                  "time": 0.21187500000000037
                },
                {
                  "energy": 0.3299999677236146,
                  "mass": 0.39999999999999714,
                  "time": 0.21281250000000038
                },
                {
                  "energy": 0.32999996757942696,
                  "mass": 0.399999999999997,
                  "time": 0.21375000000000038
                },
                {
                  "energy": 0.3299999674352394,
                  "mass": 0.3999999999999971,
                  "time": 0.2146875000000004
                },
                {
                  "energy": 0.32999996729105174,
                  "mass": 0.3999999999999971,
                  "time": 0.2156250000000004
                },
                {
                  "energy": 0.32999996714686414,
                  "mass": 0.3999999999999971,
                  "time": 0.2165625000000004
                },
                {
                  "energy": 0.32999996700267653,
                  "mass": 0.39999999999999714,
                  "time": 0.21750000000000042
                },
                {
                  "energy": 0.3299999668584889,
                  "mass": 0.399999999999997,
                  "time": 0.21843750000000042
                },
                {
                  "energy": 0.3299999667143013,
                  "mass": 0.399999999999997,
                  "time": 0.21937500000000043
                },
                {
                  "energy": 0.32999996657011366,
                  "mass": 0.399999999999997,
                  "time": 0.22031250000000044
                },
                {
                  "energy": 0.32999996642592605,
                  "mass": 0.399999999999997,
                  "time": 0.22125000000000045
                },
                {
                  "energy": 0.32999996628173844,
                  "mass": 0.399999999999997,
                  "time": 0.22218750000000045
                },
                {
                  "energy": 0.3299999661375508,
                  "mass": 0.399999999999997,
                  "time": 0.22312500000000046
                },
                {
                  "energy": 0.32999996599336323,
                  "mass": 0.39999999999999697,
                  "time": 0.22406250000000047
                },
                {
                  "energy": 0.32999996584917557,
                  "mass": 0.39999999999999697,
                  "time": 0.22500000000000048
                },
                {
                  "energy": 0.3299999657049879,
                  "mass": 0.39999999999999697,
                  "time": 0.22593750000000049
                },
                {
                  "energy": 0.32999996556080036,
                  "mass": 0.3999999999999969,
                  "time": 0.2268750000000005
                },
                {
                  "energy": 0.3299999654166127,
                  "mass": 0.39999999999999697,
                  "time": 0.2278125000000005
                },
                {
                  "energy": 0.32999996527242514,
                  "mass": 0.3999999999999969,
                  "time": 0.2287500000000005
                },
                {
                  "energy": 0.3299999651282375,
                  "mass": 0.3999999999999969,
                  "time": 0.22968750000000052
                },
                {
                  "energy": 0.32999996498404993,
                  "mass": 0.3999999999999969,
                  "time": 0.23062500000000052
                },
                {
                  "energy": 0.32999996483986227,
                  "mass": 0.3999999999999969,
                  "time": 0.23156250000000053
                },
                {
                  "energy": 0.32999996469567466,
                  "mass": 0.39999999999999686,
                  "time": 0.23250000000000054
                },
                {
                  "energy": 0.32999996455148706,
                  "mass": 0.3999999999999969,
                  "time": 0.23343750000000055
                },
                {
                  "energy": 0.3299999644072994,
                  "mass": 0.3999999999999968,
                  "time": 0.23437500000000056
                },
                {
                  "energy": 0.32999996426311173,
                  "mass": 0.3999999999999968,
                  "time": 0.23531250000000056
                },
                {
                  "energy": 0.3299999641189242,
                  "mass": 0.3999999999999968,
                  "time": 0.23625000000000057
                },
                {
                  "energy": 0.3299999639747366,
                  "mass": 0.3999999999999968,
                  "time": 0.23718750000000058
                },
                {
                  "energy": 0.32999996383054886,
                  "mass": 0.3999999999999968,
                  "time": 0.2381250000000006
                },
                {
                  "energy": 0.3299999636863613,
                  "mass": 0.3999999999999968,
                  "time": 0.2390625000000006
                },
                {
                  "energy": 0.32999996354217365,
                  "mass": 0.3999999999999968,
                  "time": 0.2400000000000006
                },
                {
                  "energy": 0.3299999633979861,
                  "mass": 0.39999999999999675,
                  "time": 0.2409375000000006
                },
                {
                  "energy": 0.3299999632537985,
                  "mass": 0.3999999999999967,
                  "time": 0.24187500000000062
                },
                {
                  "energy": 0.3299999631096109,
                  "mass": 0.3999999999999967,
                  "time": 0.24281250000000063
                },
                {
                  "energy": 0.3299999629654232,
                  "mass": 0.3999999999999967,
                  "time": 0.24375000000000063
                },
                {
                  "energy": 0.32999996282123556,
                  "mass": 0.3999999999999967,
                  "time": 0.24468750000000064
                },
                {
                  "energy": 0.32999996267704795,
                  "mass": 0.3999999999999967,
                  "time": 0.24562500000000065
                },
                {
                  "energy": 0.32999996253286035,
                  "mass": 0.3999999999999967,
                  "time": 0.24656250000000066
                },
                {
                  "energy": 0.3299999623886728,
                  "mass": 0.3999999999999967,
                  "time": 0.24750000000000066
                },
                {
                  "energy": 0.32999996224448513,
                  "mass": 0.39999999999999664,
                  "time": 0.24843750000000067
                },
                {
                  "energy": 0.32999996210029753,
                  "mass": 0.39999999999999664,
                  "time": 0.24937500000000068
                },
                {
                  "energy": 0.3299999620159391,
                  "mass": 0.3999999999999966,
                  "time": 0.25
                }
              ]
            }
          ],
          "metrics": {
            "actual_transport_l2_change": 0.9999999629484513,
            "finest_l2_error": 2.6116268430230035e-05,
            "finest_rk3_time_error": 9.442398008716171e-09,
            "halved_cfl_time_error": 1.1816779053955014e-09,
            "maximum_fr_vs_published_dg": 3.9968028886505635e-15,
            "maximum_scaled_courant": 0.15,
            "maximum_stage_mass_drift": 3.552713678800501e-15,
            "maximum_step_energy_increase": 0.0,
            "p1_exponential_l2_order": 1.991760641915898,
            "p1_l2_order": 1.9917679206568963,
            "p2_exponential_l2_order": 2.9995943579113864,
            "p2_l2_order": 2.999596193727679,
            "time_error_halving_ratio": 0.12514595384612126
          },
          "passed": true,
          "records": [
            {
              "cells": 8,
              "degree": 1,
              "exponential_l2_error": 0.025736512285650943,
              "final_energy": 0.3254549771356366,
              "final_time": 0.25,
              "fr_vs_published_dg_max": 1.7763568394002505e-15,
              "initial_energy": 0.3298701894146978,
              "l2_error": 0.025737163677616207,
              "max_energy_increase": 0.0,
              "max_mass_drift": 3.885780586188048e-16,
              "max_scaled_courant": 0.15,
              "rk3_vs_exponential_l2": 2.791467826780313e-06,
              "series": "h",
              "steps": 40,
              "total_dofs": 16
            },
            {
              "cells": 16,
              "degree": 1,
              "exponential_l2_error": 0.006586997505140795,
              "final_energy": 0.3293813347389045,
              "final_time": 0.25,
              "fr_vs_published_dg_max": 1.9984014443252818e-15,
              "initial_energy": 0.32999177883534825,
              "l2_error": 0.006587042466838543,
              "max_energy_increase": 0.0,
              "max_mass_drift": 1.2212453270876722e-15,
              "max_scaled_courant": 0.15,
              "rk3_vs_exponential_l2": 3.500231406276654e-07,
              "series": "h",
              "steps": 81,
              "total_dofs": 32
            },
            {
              "cells": 32,
              "degree": 1,
              "exponential_l2_error": 0.0016561810134183628,
              "final_energy": 0.32991978149549417,
              "final_time": 0.25,
              "fr_vs_published_dg_max": 3.9968028886505635e-15,
              "initial_energy": 0.32999948447624994,
              "l2_error": 0.0016561839623568451,
              "max_energy_increase": 0.0,
              "max_mass_drift": 2.6645352591003757e-15,
              "max_scaled_courant": 0.15,
              "rk3_vs_exponential_l2": 4.3785769368205925e-08,
              "series": "h",
              "steps": 161,
              "total_dofs": 64
            },
            {
              "cells": 8,
              "degree": 2,
              "exponential_l2_error": 0.0016555108661280979,
              "final_energy": 0.32996994701469534,
              "final_time": 0.25,
              "fr_vs_published_dg_max": 1.7763568394002505e-15,
              "initial_energy": 0.32999942551968764,
              "l2_error": 0.0016555277914083544,
              "max_energy_increase": 0.0,
              "max_mass_drift": 9.992007221626409e-16,
              "max_scaled_courant": 0.15,
              "rk3_vs_exponential_l2": 6.184274300586171e-07,
              "series": "h",
              "steps": 67,
              "total_dofs": 24
            },
            {
              "cells": 16,
              "degree": 2,
              "exponential_l2_error": 0.00020887127057552267,
              "final_energy": 0.32999896625062,
              "final_time": 0.25,
              "fr_vs_published_dg_max": 2.886579864025407e-15,
              "initial_energy": 0.32999999093425614,
              "l2_error": 0.00020887167666621588,
              "max_energy_increase": 0.0,
              "max_mass_drift": 1.8318679906315083e-15,
              "max_scaled_courant": 0.15,
              "rk3_vs_exponential_l2": 7.54903536134595e-08,
              "series": "h",
              "steps": 134,
              "total_dofs": 48
            },
            {
              "cells": 32,
              "degree": 2,
              "exponential_l2_error": 2.611625088735356e-05,
              "final_energy": 0.3299999620159391,
              "final_time": 0.25,
              "fr_vs_published_dg_max": 3.774758283725532e-15,
              "initial_energy": 0.32999999985799633,
              "l2_error": 2.6116268430230035e-05,
              "max_energy_increase": 0.0,
              "max_mass_drift": 3.552713678800501e-15,
              "max_scaled_courant": 0.15,
              "rk3_vs_exponential_l2": 9.442398008716171e-09,
              "series": "h",
              "steps": 267,
              "total_dofs": 96
            }
          ],
          "time_refinement": {
            "cfl": 0.075,
            "steps": 534,
            "time_error": 1.1816779053955014e-09
          }
        },
        "method_ids": [
          "flux-reconstruction",
          "dg"
        ],
        "navigation_source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-execution-discovery.json": "59d15442970b7141e411d7d9095476afcb49f7407489f8d1fc727cd965f37f2f",
          "catalog/atlas-methods.json": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
          "catalog/atlas-problem-links.json": "aa740ae9edb3fa0f5038cfb8be9acc0c7c1b57f8b8f0b5ff11592b993ed02d7c",
          "catalog/atlas-reference-metadata.json": "67e404b2c1aef9aa5f1cccb16a3ce5c7a35335fc7a5195a63c03e77e2bf3064c",
          "catalog/atlas-reference-supplements.json": "4cf39043693c70e4134cea6de19b89b5c371c910ea5d85a90dcd3e1b2fbb4fef",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "catalog/atlas-test-problems.json": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-nonlinear.png": "9b11bf9725aa4256a36bbfd29ba37c346ea7757456d09aec20505727a1286ff5",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-pattern.png": "5b4e51780084bfed99e5c8ff2d3a35900014c52745f62577f09cba1ef59a1f59",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/amg-conditioning.png": "5f49ba07a6c8041814cb9232a60c60cabd0c606f4045916cad93caf7667716b8",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png": "bd2eb0349f22e5aeea427cc95010c0f7db2dc806553d8724bdf1883b512f2745",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/qr-svd-conditioning.png": "ebc0a58aaaa831fdce8faa446b1ae8b42823fd5d817a7dd9330058ccf2fd65df",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png": "5da9a7a93338c2c9e9349bf22425df1e87a271f5f984a071c6cd1e618613e0f3",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png": "f6b7f8fcb9d96ededd4e215b89d6efca3ac27e62f2ad336984f257c9ed035d84",
          "code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png": "bed0399fc9eb30e8264bace36e5d2faf0ac0bbf6ab822bf60b80cc35dddb6f9d",
          "code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png": "ef3466a17be7d5b7bc2ce99de9d09988c1f2a4cef16bfa10d480fd51eaaa6dd4",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/results/sa-amg.png": "5c45adc8d863129f320884c1ed61a5c1eb5413cfde3c07a8859e99baef58705e",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-diagnostic-reference.png": "92a97dcbf430c557cd8622762c1e8bb291bd98224e37d629f2665ce71f1e0a67",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png": "6448fed83f9d66d852a572ab2f30d2795ef9e54d4cde342152209aaa4dc59037",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-constraint-control.png": "a16bf22ab58330a8a6612a9da16780d4e53999f4fa2606350dbad19b65c33824",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png": "d8b498925ef3fd099b3ec8e5b51fc35ec6033d94a5cc21e2d664e99bdd42dfe2",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png": "ba2ace7b67cc93b4990069a43250de481d998b7e18742e0911748c605fce721b",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/brio-independent.png": "e0c1f27e6b01d82084e20bc37398423411849374aa103133ca4df8db8e9b5c62",
          "code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png": "498cd2842f093fe173c7cc19764d36cac1e12ce019f5b7f0eb9bfa74bbb191c1",
          "code/validated-examples/2026-11-22/mhd/results/glm-fourier-mode.png": "d1e2a41d58baa80ea3910c7bab4d7efa0e6fcaa46a694eb102e2cc172d60795f",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/results/shu-independent.png": "0e5cc09c13e29f99160d4a22b489f98c9f24f4416515f01d1531d8112680a4e1",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
          "code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png": "a84e814bcce77c66f1886d01931a061b2317984e35e6e5fbf71dfa33a85e1c44",
          "code/validated-examples/2026-11-22/models/results/langevin-harmonic.png": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
          "code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png": "ec48f7b2c2f4989b4bf98a5c5895062ea8bc1cfe95cfb40e2d077561758fd801",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png": "d960e2701881dcd027d21d7d17f2a43c9e14157f1ab8a401e4cb69d95be88893",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png": "4e384a77f7d4288841ef1b99fabe92b1021805bcd8958d8f0ca8da9b869b4303",
          "code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png": "377a985727d54477ba021b571b137562f65979026dc848808d4ad50b81b84492",
          "code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png": "9358e2e4e7c7d8cb9f5e0bcb4d6cb7c2cf52f0beb7cc14fe64313261aec5363d",
          "code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png": "3263e20e5502a7ba8cf358ab8f9034acda4ec192a1916bae8316f08217b7e412",
          "code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png": "894bbfc64f1a76efb5ed9f5dc370d916cb8e5dc2d758fddd12f8aed34657f20f",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png": "4207da16dbd3e326736684e40899ced22cd23c00071f5623a1e61d838db52d9e",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/dsmc.png": "a3d1aa68c3e5119d35f9bc51eafe1893d12cb5b763dca4fc552c39eca9e9ffe9",
          "code/validated-examples/2026-11-22/particles/results/ewald.png": "4b92c0acc84d0926cf9a1b0b2f2f7a671831fc8863f66fb7c6fb4fb382501619",
          "code/validated-examples/2026-11-22/particles/results/fmm.png": "4a1ce7d65733be37983a4707a8e29beb6765063d9628027c3f1b202c65b7e967",
          "code/validated-examples/2026-11-22/particles/results/pic.png": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
          "code/validated-examples/2026-11-22/particles/results/radiation-transport.png": "bbf48afe15f5b4ac0cd2a25b0fec0dd8b4a9c0948aad929feaf34f01d938d6ae",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/results/spme.png": "4d8b32bf087ffffd40b23a37c8b93d914eae4155b07be837da752bea4a4f0fea",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/reaction-diffusion-splitting.png": "ac165c53c4832328365e2a2c4bc507a6ab73e053ac712d5f402f2b22137bee1d",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-kinetic-kernel.png": "c4ea7f308b8cd14669bbe11b9d62edf964f2c21db828bcdf2a5aae2ffdc62a43",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-harmonic.png": "f49ebc2c68942b7a946e9954b6cd0bc09e412a377ded606a59615c2ef447a7c4",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png": "6e1ace5cfef29d49e7e500f46acfb64d481d57faf2869598effb70947719952a",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/euler-double-rarefaction-positivity.png": "f1d024c853686c5733c1139f5836392352cfa2cf1390f1f2a69e3215872b0877",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/kh-initial-growth.png": "a3684897868cbe355eac802f7d232dca8b5cc69b8ac55fd7a1ef90faad37fb73",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/rt-initial-growth.png": "349f1c7cb35695180088bb3b66c4b0c8a26407ee0a4c9bccf4de48b37f160bbf",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d.png": "cca6fdfc8f524ee05f729437b38ce064f276aaebe1485ed6e26045c279ac1ae4",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast.png": "40a5d1f86e9aecab42be47d61c7c3b1b2e6e04a0cad8938caaa6d7c3ab5f2146",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png": "264ec174a0aaeb374d6506ba91503f44e6518ebb9f91a7a309ff8a890f372906",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png": "8e85ee6e755ba71c723b19b5222e85e450f88c4383bbce7526b23a6d6f04cdb8",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png": "af3c5bc89657b250436a73571bfb793345c17dc283c08d8f9b278060138918f9",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/noh-shock.png": "11d0f030985cf900b04ce6f8b903be486684c43129f2e3f4226ed81b70041f4f",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion.png": "d64eec93ced27bb3f052e58368a528812aa073d093008d7424cedb8491e34bb0",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion.png": "4ed33ed27a1e4f31f1c7dd980ca117f62b8327acb8c227e848b5f8b08755724a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection.png": "564ab5c372e1c4ce5e468876142858830f6425eca79a7dc34a18568ecc89edff",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette.png": "d122d7866e7a6d2b6d61e11c1d6401d2d9cea4a16a183d65b1e98d3fcf36bcd9",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier.png": "1c8a01a81e2bb848e188aae3d6bb27183ea779f03ca53cd8a355a01dc72aa980",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/fmm3d-inverse-r.png": "0ee54214dba1b696efca45dcbf0749c4ddc7c1c031d473632cb8083c2e9f0eaa",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/forward-step-m3.png": "8f4ad22c5af00347914f9dfee7a84f9a07fdf9da5394674937013fad5f94bf16",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler.png": "9f19e5bd2d2cc822fb0933f883f39255d3cbd4b7c60de2e57e65c51e1f25b026",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short.png": "0c66cdfc63ca13037d6c9f1938c3acd7be577a824c13229d46b88fe020b89821",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/level-set-rotation.png": "54c6d02fd40c0bf702f413f8ce12aaefc43a5f911d681b42ad7634d6a26ebdde",
          "code/validated-examples/2026-11-23/level-set/results/level-set-translation.png": "4e99dec1449e65944b246b2280dd5439a5dbc59a99633b201f57e5cd0453507e",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex.png": "38635f161af26efd48e0c0a2bc463974e3e81e6b506770a4c6f6c19b24be1970",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms.png": "97721e553477917db10427c66a808671bab2ceeff3453f611bd9c01fdd1745bb",
          "code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem.png": "4ba5c9954fea288c712fcf996e80b0d1a71ed89b627389487540bfedeaeee89a",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann.png": "ab54df460dfcd7f3d4490154ed981f95e6c534405a8fbeaf79bc7030875c7412",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin.png": "74ff75f2f29fa9ebb1fdac5f682d9ec25abb45d1599edb0ae7e917d0f2b3b63b",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport.png": "890de149235b3b4eb59127eb2fa19821f8edf2aada5ee42c35ca901db4719d8d",
          "code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave.png": "6cbefd032d2e6324686e5ad43cb9d12687a6b65fe45f0f1b729c879e80ed9f6c",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial.png": "de8677583f27524c02fa336f64f31346092274ef880931f5b84f96f0ec2862f6",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/results/srhd-collision.png": "7d8f6efe75187a64c54f399009f1b26ef8c6ffb9305ff5a33fd1573b9426f7e2",
          "code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven.png": "30955aa6ac1cf89f451811a1050fb3f696fec928512e77b355fd2af340fe9f8a",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/fr-periodic-advection.png": "d4afeebdf38e32dcaf3a2c58288ef4ed2f1f79c7c32e89c80f40d71199a11c37",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d.png": "fdad68cc85073ba5d51bc9b48b34c116896d2c99cf497bdda32faa2d27481ef7",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png": "462d58375af1a86ce16672c5ac827012a17f13902f40b622736382b1ace5fd6a",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png": "3b91bc40a354bebf41dfae5658f077c4a2eb8ffcbfd537a6211c9c96a52dce2c",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb.png": "3eba6d26a3bf4cdde1ed6586f9a740199e73afbaf708e5d706fa3e48aa1e5f2e",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-landau-damping.png": "a6f87bd3c015fffe2ae1c1496e5648aa67bc3fb81d14c0dac3c41f19f84acc01",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-two-stream.png": "e732225e4276913e1764258dda3fa43b7be3e0fc7dbe47bace295c5a007f1736",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/results/weno-critical-epsilon.png": "b2fae938bbb2e2f8b179f079baf86c85ec6ead23cc99ecbf019e4a2c80ec6167",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/results/zalesak-rotation.png": "1d7ed7b6669b25cbe45951d26ffc82974790c5234237eff32e7456064822ed27",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-fold-continuation.png": "bbe9b09cfbefe52de3bd35c667fb86452e425d3fc1baf539329fb8198d344295",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-matrix-free-jfnk.png": "c7818b4919abe37736a8bb683df9624c2ab5f4eacfce91a77503461acec35998",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d.png": "b98bc1a387377a1428efcc57e5e5b987788598f99d9368b924c862118b71121e",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml.png": "55fef04a1f81b1527ecd40df74c6093dc48aa744bb7dadf286c217d69b414218",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp.png": "dd090402eec36d647d7fc8b598bd79502853a28e7ca0fbdaed13fe707c91f489",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png": "6c0034b85c730a1ebc76032ddbc7b5369b2e0cc1dc8eaa80cdb0ac9a8b73898a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png": "0928ef92d1b9c4ec2b502f7f56193f52849bb3e656076ad78dae15b34cdf1670",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png": "08b59e9171944215a9a4329f4f2836ddb9bc16008f81bf4264df0ac4923bb14b",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png": "9b15a3f5b80d23ad8b618411116389eb2057f7ad24a927abb6327e1a444b0f10",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996.png": "964157f16d93c4ac4c67a3301874b08ca2a7ee4f351a59746f5402a57c7bf0bb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997.png": "2a240064c614ffa562b0e0c48a0cfa3f19a748d9286bed484eccc95e03a1fb75",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen.png": "e11b96d613e8926ff6634cec704cc939a47f027573456eceb6db29c5735aac5b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement.png": "8665d2dfac7df143f2866b6631b13473a4a31006ab9a2f1fbae92d47072b147d",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert.png": "8f8a5b33041f5c106a34725d399120fe4e26887129fca43c3d147867f474d84b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres.png": "284a97ea6a236090515681f1691d867300e9a10da2bd0388f647ff6ad4239b46",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png": "0ac69bd544a89a7f831f8b4f1a5a5beccd853d70523b5d99c96aab49f70acef3",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png": "3737963ef529d6e392bbbcd7b3a9cb4e0e50c85ee51bc996cab879d7a2d06678",
          "code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png": "acea428c2a5451bf7f9af8238c0fe3a41efa89178960bd8b97efee04f72d1f20",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png": "2c9ab9c83084ab5d2edae4672b52a53a8a36c027b4977e33815b8ce335e7825d",
          "code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png": "85ceac38e47526e37f66ad9295168ab2d4a5e518c9bbbfea90d0456c5cc38495",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png": "79352aac7310de162443e3692f9fc32898ce8c3f73bb0d6088ae40aead2e1236",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/dsmc-planar-shock.png": "7e0e1af4543efca816a5b900b2f4c9d4fc3fccacbf1eb3e367e6e4775c2cd92c",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png": "43b8dbc48c05c258930ab6466734c3460613fe1372eb66d6c7c826c077b64b21",
          "code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png": "d43c92c73eeae7dbbd83d9d13abdef46d1ed9a408ce3fb5bf958ef7be9172e2a",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png": "1f59c992e01e6258c987ec518a675379cb426e43e1f8b2ad4f60085bcbba9794",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png": "47b63b55ad7ff1fe1fc698e63b13c7b464a915a2f51a353f9ad3abfa63438feb",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png": "59f4889b7cf7902b90266e488c6fddb2efcc9b7e84826120d9989d2b403f69c6",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png": "04478d0ed7086362be1708314eb1d8bf5648f7017bb9efcb729bdec42f67fbe1",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png": "507419bc07f14a0101bc449dddfcd1b89de53895ced77d238b4532681872fede",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/lbm-annular-couette-control.png": "c86a5efb70642d1e1ddc4333aef5900cd6fdf74610f9d4456ba4e49008afcc77",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100.png": "76ebf22ef9d76d6d302a4976a01d0a02d866314f10c37b9aa4af61a214a2abf1",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/lbm-cylinder-re20.png": "b43d756e18fa6d84f5219fc00386da735086c577fe7baab622df97d46530ff3e",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green.png": "6dfa4f79ffabe83e6292ffab222102f557e5b2e6a8a6ea56ce36d308d6e38871",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/circular-alfven-refinement.png": "912e84a14005ad39654a6af4f60d6ad1332cea79aac1d3db62acdf42a2d9a77e",
          "code/validated-examples/2026-11-24/mhd-transport/results/magnetic-loop-independent.png": "0dbe625cefb48f305a884209bc7c1a1083d7473ff25ce29dd51990409505d2fb",
          "code/validated-examples/2026-11-24/mhd-transport/results/postshock-orszag-tang.png": "8bd8a6fc206ce3031c036a00cb9a1af12277e2fa0c934aa2c478de2429c33412",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/opposing-beams2d.png": "27bcf9ed63f5773c8719b6cd70441069b90a0066f30d1a7be6f79b92a53329ca",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/results/shadow-absorber2d.png": "31ed880840e9fb99de2f85001a1584449d0f2afd77402d48c06dbe948bffba6f",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab.png": "3cec1688a221f639f9323e5db61e258798ce6c5761d8e1897ba19d4b8dd13077",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png": "b8a41fc333194a9cc5b39df62c894f9ffaaef5827b9375a1ee88e7839d3d6c61",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png": "7fe40a7026b4a60350785f57d21a937604a2a163a5e10da0a23a641de5f173f5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png": "e75030219736de92e19b2f2ded569a0d19de5fbf3916c1db2ce3d55e9ea0f433",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png": "29bbdcd63dc7154cb330aca395650a32045cb43159dd07b05b47ddc53774f1c7",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong.png": "c685eb0739e84174bb27422cd121b765cd3b9c7997b9a6d7a244bfb2bd3061f1",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments.png": "42bb47be2ff7b39fe649775364a1319e035c89c81fc9d9d08701e442ffbf09ea",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments.png": "bc9f1e1e4b9a8eec3a6a6acb8891876ea642627046bd2395f07d63453762569a",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc.png": "a2ce774443577b3da74150837a0c44d6bbb6e5898a996c840d4fdff9f52419a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance.png": "4e91eb3f42e994cdf26844cbd3fd7188f3397fe0d889a8477786a49440b5fac8",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png": "8515541cb6ae0fb774e093238e0b21983b29749053db2776e45f17dbc7108f51",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png": "8cf8b9c5946bbec3a3c4cef110ff3bed1c5ddc9edf77c94b6a454129e2c536fb",
          "code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png": "c0ebf146b8708eccd7174ee553417c6224f36c03a97ed6e8a09efe7a894e6a52",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png": "103d53258302f2855b7c7c9cca7840245a257909ca12163e8cd7a4d972a5871a",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png": "1f78a6525f5f45a54a61f6a8d1e6a3f95e34d85a3d9211ef386d42fd8c8378a3",
          "code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png": "cf69138e069f3f733193297d9d526814e6d491655054f660a679c3ec530956f1",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png": "f989caee1655dd22ab0a8aa99d3e8b9b4d0805d72bb7e425fffa99ec22e35a33",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png": "54eff6035d84c6fa0bed04722537c85d31653911b6b1196391ea6d538f00cb7e",
          "code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png": "9b45e3cc69ef7af27848683d0e7955c215c90da800cd6313d092f0afba36bd5f",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png": "3f503ee0571df93719f30817552dc5f8152a5042975319acd9a450599f2ecbdc",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png": "c3174a47c54a214446573187e936170f1bb4f1500e2d6beeb8e1e0332718d577",
          "code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png": "39903417b2c3c3c1e763fa687cb35c08f53f781951ec34e29ad25ecb32baee77",
          "code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png": "36b5f3ecf0079052f304681465ca846fef3dba571cecd86311fa4042cff130d5",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png": "15482a6b83ba4d281aa350cc39ad621273694fe0126489b1992f606caa1e51c6",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png": "0209e46d2c2a5690ad05796c1d2077f0f5f34b38aba51cbcfed8deb40d4764f5",
          "code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png": "a14a5ca14665349629e371d2c96992f3f015a7dcab40b745a0c5f9f6c5a34325",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png": "cdd2033e650a54ceb9fb961b3717f7405b12d7fc6983891d03658f1e10a5df2b",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png": "9f8ee2648321815e570a9415a71d42e1b7f8228ece70e9ff797860f23f7eea8c",
          "code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png": "ea28a5f74ffda13ea9bc3261d83e8085994e36345dfab622690ac706ca2c3312",
          "code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png": "2b0fbc061793a1f77310488f6351e2b8315fc2bc4da8c2f5946024d5f4e8d029",
          "code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png": "bd65a9cb67aa5e92d5c81903ad94d2e6afae9eb3c9df85b7930c3e1b9231dad3",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/results/seir-linearization.png": "3ee8e7e8fdab4934bfc1ef679ccc39722c2412e95331bfb26800ae1c4fe80e04",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png": "aecc1b9245f2bf9003cf77c627149b9255606cb728c08b5f00fef00a8fedff2a",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png": "1af28c5089da8b6a578920dbc16ea129fe71fa461d1114951d639038065181ab",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vef-fourier-scattering1d.png": "bf8f354b57aad3bdd6ef72d861b12f04b5369c173b26995502a32d96a7e0d103",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vet-fourier-source2d.png": "eb3792a2826a804fc272a86872f6ea33a45e455a4eff95ba0161bc526ac5a81a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/gsph-sod.png": "a241f52ad25a0448e579a4a93409cb3b985b51bd66786e7f3803dd6b31ae0074",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/saltzman-ale-piston.png": "0556a8dc0d7e640f72a09084e59006581c97b2b25cf8e34eb722d8c54967c67b",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sph-pressure-acoustics.png": "9e9fc0015e4620abdb5f61ab0cd0ba30dd0883e78742b3b95dcacb77f5a7b37a",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sphere-zonal-balance.png": "ba2f7b0ecc5739b3461700026043806349712d6a354962b3933158a2988c9525",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/williamson-sphere-transport.png": "4cae679d964da945d9df03a57c269b8318ada9df361d0c9a502ce53486e202c8",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "numerical-methods-atlas/assets/reference-solutions.json": "c33118198faa7b35b4f66d7aad6353206f6d90c848f12e0a059874b91f897edc",
          "numerical-methods-atlas/code-and-data/examples.json": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
          "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b",
          "numerical-methods-atlas/gallery/preview-manifest.json": "16c2cfdb46833d74cc2ede80e6f73ba5a54206616d12ddfe2ab1261a8ab3b6ba",
          "numerical-methods-atlas/locales/messages.json": "5afdb797b5d4cd4464220baa7112e0c0a68fbb1e344c35182c58bd9111b91253",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "problem_id": "advection-sine",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-sem-fr/#fr-periodic-advection",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-sem-fr/#fr-periodic-advection"
        },
        "references": [
          {
            "author": "H. T. Huynh",
            "doi": "10.2514/6.2007-4079",
            "id": "huynh2007-fr",
            "journal": "18th AIAA Computational Fluid Dynamics Conference",
            "pages": "AIAA 2007-4079",
            "review": {
              "en": "Original 2007 title/author/AIAA number checked in the author's 2014 NASA report, printed p.27. The original AIAA text was not retrieved; correction formulas use the separately cited 2014 report.",
              "ja": "著者の2014年NASA報告の参考文献（本文27頁）で2007年原報の題名・著者・会議番号を確認。AIAA原文は未取得。補正式は別記の2014年本文を参照。"
            },
            "review_level": "metadata",
            "source": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf",
            "source_review": {
              "checked_on": "2026-11-23",
              "level": "metadata",
              "scope": "Original 2007 title/author/AIAA number checked in the author's 2014 NASA report, printed p.27. The original AIAA text was not retrieved; correction formulas use the separately cited 2014 report.",
              "scope_ja": "著者の2014年NASA報告の参考文献（本文27頁）で2007年原報の題名・著者・会議番号を確認。AIAA原文は未取得。補正式は別記の2014年本文を参照。",
              "url": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf"
            },
            "title": "A Flux Reconstruction Approach to High-Order Schemes Including Discontinuous Galerkin Methods",
            "type": "conference",
            "url": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf",
            "year": 2007
          },
          {
            "author": "H. T. Huynh",
            "id": "huynh2014-fr",
            "journal": "NASA/TM-2014-218135",
            "review": {
              "en": "Selected original NASA passages: abstract, differential form/interface correction, printed pp.19–21 equations(6.2)–(6.13) for Radau/DG, and p.27 bibliography. No full-report audit or nonlinear experiment reproduction.",
              "ja": "NASA原文の抄録、微分形と界面補正、本文19–21頁の式(6.2)–(6.13)のRadau補正とDG対応、27頁の書誌を確認。全報告の監査や非線形実験の再現ではない。"
            },
            "review_level": "full-text",
            "source": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf",
            "source_review": {
              "checked_on": "2026-11-23",
              "level": "full-text",
              "scope": "Selected original NASA passages: abstract, differential form/interface correction, printed pp.19–21 equations(6.2)–(6.13) for Radau/DG, and p.27 bibliography. No full-report audit or nonlinear experiment reproduction.",
              "scope_ja": "NASA原文の抄録、微分形と界面補正、本文19–21頁の式(6.2)–(6.13)のRadau補正とDG対応、27頁の書誌を確認。全報告の監査や非線形実験の再現ではない。",
              "url": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf"
            },
            "title": "On Formulations of Discontinuous Galerkin and Related Methods for Conservation Laws",
            "type": "report",
            "url": "https://ntrs.nasa.gov/api/citations/20140009969/downloads/20140009969.pdf",
            "year": 2014
          },
          {
            "author": "PyFR development team",
            "id": "pyfr-implementation",
            "review": {
              "en": "Official overview: FR spatial discretization, unstructured meshes and CPU/GPU platforms. PyFR is not installed, invoked or validated by this small Python example.",
              "ja": "公式サイトのFRによる空間離散化・非構造格子・CPU/GPUの紹介を確認。今回の軽量Python例でPyFRを導入・実行・検証したとはしない。"
            },
            "review_level": "full-text",
            "source": "https://www.pyfr.org/",
            "source_review": {
              "checked_on": "2026-11-23",
              "level": "full-text",
              "scope": "Official overview: FR spatial discretization, unstructured meshes and CPU/GPU platforms. PyFR is not installed, invoked or validated by this small Python example.",
              "scope_ja": "公式サイトのFRによる空間離散化・非構造格子・CPU/GPUの紹介を確認。今回の軽量Python例でPyFRを導入・実行・検証したとはしない。",
              "url": "https://www.pyfr.org/"
            },
            "title": "PyFR: Flux Reconstruction and supported implementation platforms (accessed 2026-11-23)",
            "type": "misc",
            "url": "https://www.pyfr.org/",
            "year": 2026
          }
        ],
        "release": {
          "archive": {
            "archive_directory": "atlas-sem-fr-2026-11-23",
            "bytes": 1343609,
            "file": "atlas-sem-fr-2026-11-23.zip",
            "sha256": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66"
          },
          "base": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/",
          "code_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/run.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/fr.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/polynomials.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/experiments.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/legacy/advection.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/legacy/solvers.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/legacy/riemann.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/legacy/equations.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/legacy/limiters.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/sem.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/legacy/fem.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/legacy/krylov.py"
          ],
          "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip",
          "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/inputs.json",
          "manifest": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/source-manifest.json",
          "passed_tests": 25,
          "results": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/results/result.json",
          "test_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/test_sem_fr.py"
          ],
          "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/sem-fr/verification.json"
        },
        "scope": {
          "en": "These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems.",
          "ja": "共通22実行例の台帳とは別に管理する追加検証集です。配布ZIPを独立展開し、各グループの全固定入力と検査を実行した記録を示します。設定・手法・刻み幅の違いを独立した物理問題の数には加算しません。"
        },
        "source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/ale_piston.py": "a0afb8cfc9372a8865ec1d73fef62cb5516eedc5bb5396f4f281ff5f671d2cae",
          "code/validated-examples/2026-11-25/continuum-particle-controls/gsph.py": "aa9d35837e97a772a46e9aa358f56f1ca9bc7b69e98e34d8626fc3e742bbf5e2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
          "code/validated-examples/2026-11-25/continuum-particle-controls/sphere.py": "b352773dd6418e04e3f44892cb3e89873f9d650153a0da0f7a04ada90d39b56b",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "summary": {
          "en": "Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error.",
          "ja": "0.4+sin(2πx)をT=.25まで移流。Gauss点・Radau補正のFRと既存のmodal DGをp=1/2、8/16/32セルで実行し、誤差・質量・時間積分誤差を測ります。"
        },
        "title": {
          "en": "1D periodic FR advection: Radau correction and published DG comparison",
          "ja": "FR法の1D周期移流：Radau補正と既存DGの比較"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/fr-periodic-advection/",
        "validation": {
          "en": "Integrate continuous L2 error at additional Gauss points and compare final polynomials with the actual published DG at common points. Check weighted mass at every RK stage and quadratic energy at each completed step. A matrix exponential of the same FR operator separately measures RK3 time error and its timestep-halving response.",
          "ja": "追加のGauss点で連続L2誤差を積分し、既存DGの最終多項式と共通点で照合。全RK段階の重み付き質量と各完了ステップの2次エネルギーを検査。同じFR空間演算子の行列指数解で時間誤差を別測定し、刻み半減を確認。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000001",
      "NMA-S-000001",
      "nma-method-dg",
      "nma-method-flux-reconstruction"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/cases/57",
        "record_sha256": "0c5f94464993db2ccd45d519f97f8b2aab99ce19e1f3dd01d13ea4658a2fd952",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-sem-fr/#fr-periodic-advection",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-sem-fr/#fr-periodic-advection"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "1D periodic FR advection: Radau correction and published DG comparison",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000001"
    },
    "coverage": "Resource metadata for case fr-periodic-advection. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000001.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000001-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.",
        "keywords": [
          "case",
          "fr-periodic-advection",
          "FR法の1D周期移流：Radau補正と既存DGの比較",
          "1D periodic FR advection: Radau correction and published DG comparison",
          "flux-reconstruction",
          "dg",
          "NMA-C-000001"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "1D periodic FR advection: Radau correction and published DG comparison",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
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
  "id": "NMA-C-000001",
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
    "fr-periodic-advection",
    "FR法の1D周期移流：Radau補正と既存DGの比較",
    "1D periodic FR advection: Radau correction and published DG comparison",
    "flux-reconstruction",
    "dg",
    "NMA-C-000001"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "1D periodic FR advection: Radau correction and published DG comparison",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000001",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000001",
      "target_label": "Periodic sine-wave advection",
      "type": "references"
    },
    {
      "target": "NMA-S-000001",
      "target_label": "Shared educational SEM/FR package",
      "type": "references"
    },
    {
      "target": "nma-method-dg",
      "target_label": "Discontinuous Galerkin / Legendre",
      "type": "references"
    },
    {
      "target": "nma-method-flux-reconstruction",
      "target_label": "Flux reconstruction (FR)",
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

# 1D periodic FR advection: Radau correction and published DG comparison

Metadata record describing an atlas case resource. Transport0.4+sin(2pi x) toT=.25. Execute Gauss-node/Radau FR and the existing modal DG for p=1/2 and8/16/32 cells; measure analytic error, mass and time-integration error. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Dimensionless u_t+u_x=0 on[0,1), periodic boundary, initial0.4+sin(2pi x), analytic0.4+sin(2pi(x-t)). Constant positive speed1 and uniform affine intervals.

## Identity and scope

- Card ID: NMA-C-000001
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/57
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

FR法の1D周期移流：Radau補正と既存DGの比較

0.4+sin(2πx)をT=.25まで移流。Gauss点・Radau補正のFRと既存のmodal DGをp=1/2、8/16/32セルで実行し、誤差・質量・時間積分誤差を測ります。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000001 — Periodic sine-wave advection
- NMA-S-000001 — Shared educational SEM/FR package
- nma-method-dg — Discontinuous Galerkin / Legendre
- nma-method-flux-reconstruction — Flux reconstruction (FR)
