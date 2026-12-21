---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Scoped ALE piston, sphere transport and SPH/GSPH controls\". Linked methods: ALE uniform-state / geometric-conservation model; Rusanov / local Lax–Friedrichs flux; Semi-Lagrangian transport: a limited prescribed sphere rotation; Centered spatial difference; Classical RK4; Godunov SPH / GSPH; SPH kernel reconstruction; ALE uniform-state / geometric-conservation model; Rusanov / local Lax–Friedrichs flux; Semi-Lagrangian transport: a limited prescribed sphere rotation; Centered spatial difference; Classical RK4; Godunov SPH / GSPH; SPH kernel reconstruction. Scope of linked resources: Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Linked equations: Compressible Euler equations; Prescribed scalar advection on a sphere; Axisymmetric spherical shallow-water subproblem; Compressible Euler equations; Prescribed scalar advection on a sphere; Axisymmetric spherical shallow-water subproblem; This execution’s formulation and conditions; Compressible Euler equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Scope of linked resources: Bind the fixed-input formula, reference, figure and executable code. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Linked code: Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Sod-type particle shock tube with Gaussian-convolution GSPH. Scope of linked resources: Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages. Linked figures: Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Sod-type particle shock tube with Gaussian-convolution GSPH; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Sod shock tube. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-continuum-particle-controls",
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
      "en": "Scoped ALE piston, sphere transport and SPH/GSPH controls",
      "ja": "ALEピストン・球面輸送・SPH/GSPHの限定検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-continuum-particle-controls. See the original record for evidence and limitations."
    },
    "records": [
      {
        "association_status": "registered",
        "directories": {
          "code": {
            "name": {
              "en": "Code, inputs and validation",
              "ja": "コード・入力・検証"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/?lang=ja"
            }
          },
          "equations": {
            "name": {
              "en": "Equations",
              "ja": "方程式"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja"
            }
          },
          "figures": {
            "name": {
              "en": "Test problems by name and figure",
              "ja": "テスト問題の名前と図"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/?lang=ja"
            }
          },
          "methods": {
            "name": {
              "en": "Methods and code reference",
              "ja": "手法・コードの対応表"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/?lang=ja"
            }
          },
          "references": {
            "name": {
              "en": "Exact and reference solutions",
              "ja": "厳密解・参照解"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja"
            }
          }
        },
        "id": "validation-continuum-particle-controls",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "saltzman-ale-piston",
                "method_ids": [
                  "ale",
                  "rusanov"
                ],
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "note": {
                  "en": "Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages.",
                  "ja": "2023年版の歪み格子と有限初期圧力を明示した、所与の格子移動による2次元Eulerピストン計算。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "williamson-sphere-transport",
                "method_ids": [
                  "semi-lagrangian"
                ],
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
                },
                "note": {
                  "en": "Limitedprescribedscalartransport, radius1/3 nondimensionalvariant; not nonlinearSWE or exact1992fullpaperreproduction. Nair1999 selectedformulascrosscheck; bilinear method isAtlasoriginal.",
                  "ja": "所与の固体回転速度で球面上のcosine bellを輸送し、傾いた軸・極通過・1周後の誤差を調べる限定例。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "sphere-zonal-balance",
                "method_ids": [
                  "centered-difference",
                  "rk4"
                ],
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分"
                },
                "note": {
                  "en": "NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim.",
                  "ja": "球面浅水波の軸対称な無次元定常状態を実際に時間積分し、釣合い残差と格子依存を分ける。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "sph-pressure-acoustics",
                "method_ids": [
                  "gsph",
                  "sph"
                ],
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
                },
                "note": {
                  "en": "Regular/deterministicallyjitteredperiodicparticles, fixedhSPHcontrol vs adaptivehGSPH. Separateinitialkernelerror and fluidupdate, finiteamplitudeO(A²)linearizedreference remainder. No universalGSPHsuperiorityclaim.",
                  "ja": "規則・摂動粒子の一様圧力と小振幅音波について、初期カーネル誤差と時間発展誤差を区別する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "gsph-sod",
                "method_ids": [
                  "gsph",
                  "sph"
                ],
                "name": {
                  "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
                  "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
                },
                "note": {
                  "en": "ActualInutsuka-linear-overlap variablehGSPH approximation withfirstorderpair states, comparedwithdistinctstandardSPHcontrol. Periodictwointerfaces; centralwindowbeforeouterwaves. Not cubic/MUSCLpaperreproduction or plainSPH-pressure-star surrogate.",
                  "ja": "Gaussian畳込みの線形比体積近似と対称な可変平滑化長を使う、限定GSPH粒子流体計算。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "saltzman-ale-piston",
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              },
              {
                "context_problem_id": "williamson-sphere-transport",
                "id": "sphere-scalar-advection",
                "name": {
                  "en": "Prescribed scalar advection on a sphere",
                  "ja": "球面上の所与速度スカラー移流"
                },
                "note": {
                  "en": "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#sphere-scalar-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#sphere-scalar-advection-ja"
                }
              },
              {
                "context_problem_id": "sphere-zonal-balance",
                "id": "spherical-shallow-water",
                "name": {
                  "en": "Axisymmetric spherical shallow-water subproblem",
                  "ja": "球面浅水波の軸対称部分問題"
                },
                "note": {
                  "en": "Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#spherical-shallow-water-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#spherical-shallow-water-ja"
                }
              },
              {
                "context_problem_id": "sph-pressure-acoustics",
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              },
              {
                "id": "sphere-scalar-advection",
                "name": {
                  "en": "Prescribed scalar advection on a sphere",
                  "ja": "球面上の所与速度スカラー移流"
                },
                "note": {
                  "en": "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
                  "ja": "単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#sphere-scalar-advection-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#sphere-scalar-advection-ja"
                }
              },
              {
                "id": "spherical-shallow-water",
                "name": {
                  "en": "Axisymmetric spherical shallow-water subproblem",
                  "ja": "球面浅水波の軸対称部分問題"
                },
                "note": {
                  "en": "Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                  "ja": "a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#spherical-shallow-water-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#spherical-shallow-water-ja"
                }
              },
              {
                "id": "formulation-saltzman-ale-piston",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages.",
                  "ja": "固定入力・宣言したアルゴリズム・補正しない停止条件を用います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=en#saltzman-ale-piston-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=ja#saltzman-ale-piston-ja-algorithm"
                }
              },
              {
                "id": "euler",
                "name": {
                  "en": "Compressible Euler equations",
                  "ja": "圧縮性Euler方程式"
                },
                "note": {
                  "en": "The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries.",
                  "ja": "1次元の保存形。状態方程式と初期・境界条件は各テストの定義を参照する。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#euler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#euler-ja"
                }
              },
              {
                "id": "formulation-williamson-sphere-transport",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Limitedprescribedscalartransport, radius1/3 nondimensionalvariant; not nonlinearSWE or exact1992fullpaperreproduction. Nair1999 selectedformulascrosscheck; bilinear method isAtlasoriginal.",
                  "ja": "固定入力・宣言したアルゴリズム・補正しない停止条件を用います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=en#williamson-sphere-transport-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=ja#williamson-sphere-transport-ja-algorithm"
                }
              },
              {
                "id": "formulation-sphere-zonal-balance",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim.",
                  "ja": "固定入力・宣言したアルゴリズム・補正しない停止条件を用います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=en#sphere-zonal-balance-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=ja#sphere-zonal-balance-ja-algorithm"
                }
              },
              {
                "id": "formulation-gsph-sod",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "ActualInutsuka-linear-overlap variablehGSPH approximation withfirstorderpair states, comparedwithdistinctstandardSPHcontrol. Periodictwointerfaces; centralwindowbeforeouterwaves. Not cubic/MUSCLpaperreproduction or plainSPH-pressure-star surrogate.",
                  "ja": "固定入力・宣言したアルゴリズム・補正しない停止条件を用います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=en#gsph-sod-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=ja#gsph-sod-ja-algorithm"
                }
              },
              {
                "id": "formulation-sph-pressure-acoustics",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Regular/deterministicallyjitteredperiodicparticles, fixedhSPHcontrol vs adaptivehGSPH. Separateinitialkernelerror and fluidupdate, finiteamplitudeO(A²)linearizedreference remainder. No universalGSPHsuperiorityclaim.",
                  "ja": "固定入力・宣言したアルゴリズム・補正しない停止条件を用います。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=en#sph-pressure-acoustics-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=ja#sph-pressure-acoustics-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "saltzman-ale-piston",
                "image": {
                  "caption": {
                    "en": "Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
                    "ja": "2023年版の歪み格子と有限初期圧力を明示した、所与の格子移動による2次元Eulerピストン計算。 Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
                  },
                  "height": 900,
                  "sha256": "e1a51556c809261a2dbd47e5d06acc113780f3cc42be82e0225be18f05d09e05",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/saltzman-ale-piston.png",
                  "width": 1500
                },
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/saltzman-ale-piston/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/saltzman-ale-piston/?lang=ja"
                }
              },
              {
                "id": "williamson-sphere-transport",
                "image": {
                  "caption": {
                    "en": "Limitedprescribedscalartransport, radius1/3 nondimensionalvariant; not nonlinearSWE or exact1992fullpaperreproduction. Nair1999 selectedformulascrosscheck; bilinear method isAtlasoriginal. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
                    "ja": "所与の固体回転速度で球面上のcosine bellを輸送し、傾いた軸・極通過・1周後の誤差を調べる限定例。 単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
                  },
                  "height": 600,
                  "sha256": "be017ade9a054d91fc83cc743cedae9a5bbeee367c60892f0b731e5c17f36ca1",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/williamson-sphere-transport.png",
                  "width": 1650
                },
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/williamson-sphere-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/williamson-sphere-transport/?lang=ja"
                }
              },
              {
                "id": "sphere-zonal-balance",
                "image": {
                  "caption": {
                    "en": "NondimensionalWilliamson2-type axisymmetricsubproblem. Analyticstaticstatevsactualtimeintegration; not fullglobaldynamicalcore/PVclaim. Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                    "ja": "球面浅水波の軸対称な無次元定常状態を実際に時間積分し、釣合い残差と格子依存を分ける。 a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
                  },
                  "height": 540,
                  "sha256": "74876bf29005e8968fe5c5fe51157d0be99f57cc76c18da88e663ad85ae061c6",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/sphere-zonal-balance.png",
                  "width": 1800
                },
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sphere-zonal-balance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sphere-zonal-balance/?lang=ja"
                }
              },
              {
                "id": "sph-pressure-acoustics",
                "image": {
                  "caption": {
                    "en": "Regular/deterministicallyjitteredperiodicparticles, fixedhSPHcontrol vs adaptivehGSPH. Separateinitialkernelerror and fluidupdate, finiteamplitudeO(A²)linearizedreference remainder. No universalGSPHsuperiorityclaim. GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
                    "ja": "規則・摂動粒子の一様圧力と小振幅音波について、初期カーネル誤差と時間発展誤差を区別する。 GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
                  },
                  "height": 555,
                  "sha256": "1eae2a6441afcc1fe5adbeb9d84b7b0cc0bc4ca117bf75f14be5a49cd617740e",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/continuum-particle-controls/results/sph-pressure-acoustics.png",
                  "width": 1650
                },
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sph-pressure-acoustics/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sph-pressure-acoustics/?lang=ja"
                }
              },
              {
                "id": "saltzman-ale-piston",
                "image": {
                  "caption": {
                    "en": "Saltzman-type skew-grid piston: 2D Euler and ALE: saved validation figure for this execution.",
                    "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE：この実行例の保存済み検証図。"
                  },
                  "height": 900,
                  "kind": "case-validation",
                  "sha256": "0556a8dc0d7e640f72a09084e59006581c97b2b25cf8e34eb722d8c54967c67b",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/saltzman-ale-piston.png",
                  "width": 1500
                },
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "saltzman-ale-piston",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/saltzman-ale-piston.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/saltzman-ale-piston.png"
                }
              },
              {
                "id": "williamson-sphere-transport",
                "image": {
                  "caption": {
                    "en": "Williamson-type spherical rotation: tilted axes and pole crossing: saved validation figure for this execution.",
                    "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過：この実行例の保存済み検証図。"
                  },
                  "height": 600,
                  "kind": "case-validation",
                  "sha256": "4cae679d964da945d9df03a57c269b8318ada9df361d0c9a502ce53486e202c8",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/williamson-sphere-transport.png",
                  "width": 1650
                },
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "williamson-sphere-transport",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/williamson-sphere-transport.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/williamson-sphere-transport.png"
                }
              },
              {
                "id": "sphere-zonal-balance",
                "image": {
                  "caption": {
                    "en": "Time evolution of axisymmetric spherical shallow-water balance: saved validation figure for this execution.",
                    "ja": "球面浅水波の軸対称定常釣合いを時間積分：この実行例の保存済み検証図。"
                  },
                  "height": 540,
                  "kind": "case-validation",
                  "sha256": "ba2f7b0ecc5739b3461700026043806349712d6a354962b3933158a2988c9525",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/sphere-zonal-balance.png",
                  "width": 1800
                },
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "sphere-zonal-balance",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/sphere-zonal-balance.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/sphere-zonal-balance.png"
                }
              },
              {
                "id": "gsph-sod",
                "image": {
                  "caption": {
                    "en": "Sod-type particle shock tube with Gaussian-convolution GSPH: saved validation figure for this execution.",
                    "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管：この実行例の保存済み検証図。"
                  },
                  "height": 555,
                  "kind": "case-validation",
                  "sha256": "a241f52ad25a0448e579a4a93409cb3b985b51bd66786e7f3803dd6b31ae0074",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/gsph-sod.png",
                  "width": 1800
                },
                "name": {
                  "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
                  "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "sod",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/gsph-sod.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/gsph-sod.png"
                }
              },
              {
                "id": "sph-pressure-acoustics",
                "image": {
                  "caption": {
                    "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH: saved validation figure for this execution.",
                    "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存：この実行例の保存済み検証図。"
                  },
                  "height": 555,
                  "kind": "case-validation",
                  "sha256": "9e9fc0015e4620abdb5f61ab0cd0ba30dd0883e78742b3b95dcacb77f5a7b37a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/sph-pressure-acoustics.png",
                  "width": 1650
                },
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "sph-pressure-acoustics",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/sph-pressure-acoustics.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-12-18/continuum-particle-controls/results/sph-pressure-acoustics.png"
                }
              },
              {
                "context_chapter_id": "validation-continuum-particle-controls",
                "id": "sod",
                "image": {
                  "caption": {
                    "en": "Stored final-time numerical profile and reference.",
                    "ja": "保存した最終時刻の数値波形と参照解。"
                  },
                  "height": 494,
                  "sha256": "a9d8f817001a737123543672067c9e575e8e835b159c3507c187ce9d85a8141c",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/sod.png",
                  "width": 832
                },
                "name": {
                  "en": "Sod shock tube",
                  "ja": "Sod衝撃波管"
                },
                "note": {
                  "en": "Five cases for four scoped extensions; not every original-paper setting or general accuracy qualification. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "4拡張候補に対応する5ケース。元論文の全設定や一般的な精度の検証には広げません。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sod/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sod/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "saltzman-ale-piston",
                "id": "ale",
                "name": {
                  "en": "ALE uniform-state / geometric-conservation model",
                  "ja": "ALE一様状態・幾何保存モデル"
                },
                "note": {
                  "en": "Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
                  "ja": "Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=ja"
                }
              },
              {
                "context_problem_id": "saltzman-ale-piston",
                "id": "rusanov",
                "name": {
                  "en": "Rusanov / local Lax–Friedrichs flux",
                  "ja": "Rusanov／局所Lax–Friedrichs流束"
                },
                "note": {
                  "en": "Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
                  "ja": "Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rusanov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rusanov/?lang=ja"
                }
              },
              {
                "context_problem_id": "williamson-sphere-transport",
                "id": "semi-lagrangian",
                "name": {
                  "en": "Semi-Lagrangian transport: a limited prescribed sphere rotation",
                  "ja": "セミラグランジュ法：所与球面回転の限定例"
                },
                "note": {
                  "en": "Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
                  "ja": "単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=ja"
                }
              },
              {
                "context_problem_id": "sphere-zonal-balance",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                  "ja": "a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "sphere-zonal-balance",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                  "ja": "a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "context_problem_id": "sph-pressure-acoustics",
                "id": "gsph",
                "name": {
                  "en": "Godunov SPH / GSPH",
                  "ja": "Godunov SPH／GSPH"
                },
                "note": {
                  "en": "GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
                  "ja": "GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=ja"
                }
              },
              {
                "context_problem_id": "sph-pressure-acoustics",
                "id": "sph",
                "name": {
                  "en": "SPH kernel reconstruction",
                  "ja": "SPHカーネル再構成"
                },
                "note": {
                  "en": "GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
                  "ja": "GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sph/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sph/?lang=ja"
                }
              },
              {
                "id": "ale",
                "name": {
                  "en": "ALE uniform-state / geometric-conservation model",
                  "ja": "ALE一様状態・幾何保存モデル"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/ale/?lang=ja"
                }
              },
              {
                "id": "rusanov",
                "name": {
                  "en": "Rusanov / local Lax–Friedrichs flux",
                  "ja": "Rusanov／局所Lax–Friedrichs流束"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rusanov/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rusanov/?lang=ja"
                }
              },
              {
                "id": "semi-lagrangian",
                "name": {
                  "en": "Semi-Lagrangian transport: a limited prescribed sphere rotation",
                  "ja": "セミラグランジュ法：所与球面回転の限定例"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/semi-lagrangian/?lang=ja"
                }
              },
              {
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              },
              {
                "id": "gsph",
                "name": {
                  "en": "Godunov SPH / GSPH",
                  "ja": "Godunov SPH／GSPH"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/gsph/?lang=ja"
                }
              },
              {
                "id": "sph",
                "name": {
                  "en": "SPH kernel reconstruction",
                  "ja": "SPHカーネル再構成"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sph/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sph/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-saltzman-ale-piston",
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE — references and comparison conditions",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE：参照・比較条件"
                },
                "note": {
                  "en": "Bind the fixed-input formula, reference, figure and executable code. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
                  "ja": "固定入力の式・参照・図と実行コードを対応付けます。 Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/saltzman-ale-piston/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/saltzman-ale-piston/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "saltzman-ale-piston",
                "id": "saltzman-ale-piston",
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "note": {
                  "en": "Analytic reference Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Bind the fixed-input formula, reference, figure and executable code. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
                  "ja": "解析解 Tan–Lv–Zhu（2023）Example 8に対応するe0=10⁻⁴・有限初期圧力の変種です。規定したアフィンALE、2次元Euler、Rusanovを用います。同論文の物質Lagrange格子・WENO/remap法や、未読の1985年原報全体の再現ではありません。 固定入力の式・参照・図と実行コードを対応付けます。 Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-saltzman-ale-piston-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-saltzman-ale-piston-ja"
                }
              },
              {
                "id": "problem-williamson-sphere-transport",
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing — references and comparison conditions",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過：参照・比較条件"
                },
                "note": {
                  "en": "Bind the fixed-input formula, reference, figure and executable code. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
                  "ja": "固定入力の式・参照・図と実行コードを対応付けます。 単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/williamson-sphere-transport/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/williamson-sphere-transport/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "williamson-sphere-transport",
                "id": "williamson-sphere-transport",
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
                },
                "note": {
                  "en": "Analytic reference Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core. Bind the fixed-input formula, reference, figure and executable code. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
                  "ja": "解析解 単位球上の規定スカラー剛体回転に限定します。W92原著の式は未読で、Nair著者資料の選択式から規約を照合。両格子で整合しない位相の11回再配置を用います。双線形補間は非保存なので質量変動を報告し、時間収束や非線形の全球浅水コアは主張しません。 固定入力の式・参照・図と実行コードを対応付けます。 単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-williamson-sphere-transport-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-williamson-sphere-transport-ja"
                }
              },
              {
                "id": "problem-sphere-zonal-balance",
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance — references and comparison conditions",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分：参照・比較条件"
                },
                "note": {
                  "en": "Bind the fixed-input formula, reference, figure and executable code. Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                  "ja": "固定入力の式・参照・図と実行コードを対応付けます。 a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sphere-zonal-balance/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sphere-zonal-balance/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "sphere-zonal-balance",
                "id": "sphere-zonal-balance",
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分"
                },
                "note": {
                  "en": "Analytic reference Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim. Bind the fixed-input formula, reference, figure and executable code. Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                  "ja": "解析解 a=g=1、Ω=2、u0=0.5、h0=10の無次元軸対称部分問題です。中心差分のprimitive運動量、有限体積の質量、RK4で実際に時間発展させます。標準地球パラメータ、多次元の全球浅水コア、離散厳密釣合い、渦位保存の主張は含みません。 固定入力の式・参照・図と実行コードを対応付けます。 a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sphere-zonal-balance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sphere-zonal-balance-ja"
                }
              },
              {
                "id": "problem-sph-pressure-acoustics",
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH — references and comparison conditions",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存：参照・比較条件"
                },
                "note": {
                  "en": "Bind the fixed-input formula, reference, figure and executable code. GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
                  "ja": "固定入力の式・参照・図と実行コードを対応付けます。 GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sph-pressure-acoustics/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sph-pressure-acoustics/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "sph-pressure-acoustics",
                "id": "sph-pressure-acoustics",
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
                },
                "note": {
                  "en": "Analytic reference GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority. Bind the fixed-input formula, reference, figure and executable code. GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
                  "ja": "解析解 t=0.2、位置を揺らした128粒子のGSPHです。初期kernel再構成誤差は0.011834に達し、音波振幅0.001を上回って左の密度波形に残ります。右図はその初期誤差です。合格条件は基本Fourierモードの位相・振幅と固定した保存検査であり、各点の高精度や一般的な優位性ではありません。 固定入力の式・参照・図と実行コードを対応付けます。 GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sph-pressure-acoustics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sph-pressure-acoustics-ja"
                }
              },
              {
                "id": "saltzman-ale-piston",
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "note": {
                  "en": "Analytic reference Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
                  "ja": "解析解 Tan–Lv–Zhu（2023）Example 8に対応するe0=10⁻⁴・有限初期圧力の変種です。規定したアフィンALE、2次元Euler、Rusanovを用います。同論文の物質Lagrange格子・WENO/remap法や、未読の1985年原報全体の再現ではありません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-saltzman-ale-piston-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-saltzman-ale-piston-ja"
                }
              },
              {
                "id": "williamson-sphere-transport",
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
                },
                "note": {
                  "en": "Analytic reference Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
                  "ja": "解析解 単位球上の規定スカラー剛体回転に限定します。W92原著の式は未読で、Nair著者資料の選択式から規約を照合。両格子で整合しない位相の11回再配置を用います。双線形補間は非保存なので質量変動を報告し、時間収束や非線形の全球浅水コアは主張しません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-williamson-sphere-transport-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-williamson-sphere-transport-ja"
                }
              },
              {
                "id": "sphere-zonal-balance",
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分"
                },
                "note": {
                  "en": "Analytic reference Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                  "ja": "解析解 a=g=1、Ω=2、u0=0.5、h0=10の無次元軸対称部分問題です。中心差分のprimitive運動量、有限体積の質量、RK4で実際に時間発展させます。標準地球パラメータ、多次元の全球浅水コア、離散厳密釣合い、渦位保存の主張は含みません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sphere-zonal-balance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sphere-zonal-balance-ja"
                }
              },
              {
                "id": "gsph-sod",
                "name": {
                  "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
                  "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
                },
                "note": {
                  "en": "Semi-analytic reference Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim.",
                  "ja": "半解析解 Gaussianの線形比体積GSPH重なり積分、対称な可変h、独立な対Riemann解、反対称な全エネルギー交換を実装します。通常SPHへの星状態圧力の代入とは区別。再構築は1次に限定し、原著の3次/MUSCL実装や一般的な高精度は主張しません。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gsph-sod-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gsph-sod-ja"
                }
              },
              {
                "id": "sph-pressure-acoustics",
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
                },
                "note": {
                  "en": "Analytic reference GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
                  "ja": "解析解 t=0.2、位置を揺らした128粒子のGSPHです。初期kernel再構成誤差は0.011834に達し、音波振幅0.001を上回って左の密度波形に残ります。右図はその初期誤差です。合格条件は基本Fourierモードの位相・振幅と固定した保存検査であり、各点の高精度や一般的な優位性ではありません。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sph-pressure-acoustics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sph-pressure-acoustics-ja"
                }
              },
              {
                "id": "validation-saltzman-ale-piston",
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE — references and checks",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE：参照・検証"
                },
                "note": {
                  "en": "Separate analytic/reference errors, conservation, refinement, independent component qualification and deliberately wrong-formula controls.",
                  "ja": "解析参照、保存量、細分化、独立成分検査と意図した誤式の負例を区別して保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=en#saltzman-ale-piston-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/saltzman-ale-piston/?lang=ja#saltzman-ale-piston-ja-validation"
                }
              },
              {
                "context_execution_id": "saltzman-ale-piston",
                "id": "saltzman-ale-piston",
                "name": {
                  "en": "Saltzman-type skew-grid piston: 2D Euler and ALE",
                  "ja": "Saltzman型の歪み格子ピストン：2次元EulerとALE"
                },
                "note": {
                  "en": "Analytic reference Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Bind the fixed-input formula, reference, figure and executable code. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report.",
                  "ja": "解析解 Tan–Lv–Zhu（2023）Example 8に対応するe0=10⁻⁴・有限初期圧力の変種です。規定したアフィンALE、2次元Euler、Rusanovを用います。同論文の物質Lagrange格子・WENO/remap法や、未読の1985年原報全体の再現ではありません。 固定入力の式・参照・図と実行コードを対応付けます。 Tan–Lv–Zhu (2023) Example 8 の e0=10^-4 を明示した有限圧力版。所与のアフィンALE格子を使う2D Euler/Rusanov例で、物質追従格子、WENO、remapや1985原報の全面再現ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-saltzman-ale-piston-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-saltzman-ale-piston-ja"
                }
              },
              {
                "id": "validation-williamson-sphere-transport",
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing — references and checks",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過：参照・検証"
                },
                "note": {
                  "en": "Separate analytic/reference errors, conservation, refinement, independent component qualification and deliberately wrong-formula controls.",
                  "ja": "解析参照、保存量、細分化、独立成分検査と意図した誤式の負例を区別して保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=en#williamson-sphere-transport-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/williamson-sphere-transport/?lang=ja#williamson-sphere-transport-ja-validation"
                }
              },
              {
                "context_execution_id": "williamson-sphere-transport",
                "id": "williamson-sphere-transport",
                "name": {
                  "en": "Williamson-type spherical rotation: tilted axes and pole crossing",
                  "ja": "Williamson型の球面固体回転輸送：傾いた軸と極通過"
                },
                "note": {
                  "en": "Analytic reference Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core. Bind the fixed-input formula, reference, figure and executable code. Only prescribed scalar solid-body rotation on a unit sphere. Original W92 equations remain unread; selected Nair author formulas cross-check conventions. Both grids use eleven noncommensurate remaps. Bilinear interpolation is nonconservative; report mass drift and do not claim temporal convergence or a nonlinear global SWE core.",
                  "ja": "解析解 単位球上の規定スカラー剛体回転に限定します。W92原著の式は未読で、Nair著者資料の選択式から規約を照合。両格子で整合しない位相の11回再配置を用います。双線形補間は非保存なので質量変動を報告し、時間収束や非線形の全球浅水コアは主張しません。 固定入力の式・参照・図と実行コードを対応付けます。 単位球の所与の剛体回転によるスカラー輸送だけです。原W92全文の式は未閲読で、Nairらの選択した著者資料との規約照合に限ります。両格子とも11回の非整合なremap。非保存の双線形補間で質量ずれを報告し、時間収束とは呼びません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-williamson-sphere-transport-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-williamson-sphere-transport-ja"
                }
              },
              {
                "id": "validation-sphere-zonal-balance",
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance — references and checks",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分：参照・検証"
                },
                "note": {
                  "en": "Separate analytic/reference errors, conservation, refinement, independent component qualification and deliberately wrong-formula controls.",
                  "ja": "解析参照、保存量、細分化、独立成分検査と意図した誤式の負例を区別して保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=en#sphere-zonal-balance-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sphere-zonal-balance/?lang=ja#sphere-zonal-balance-ja-validation"
                }
              },
              {
                "context_execution_id": "sphere-zonal-balance",
                "id": "sphere-zonal-balance",
                "name": {
                  "en": "Time evolution of axisymmetric spherical shallow-water balance",
                  "ja": "球面浅水波の軸対称定常釣合いを時間積分"
                },
                "note": {
                  "en": "Analytic reference Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim. Bind the fixed-input formula, reference, figure and executable code. Axisymmetric nondimensional subproblem with a=g=1, Omega=2, u0=.5 and h0=10. Actual time evolution uses centered primitive momentum, finite-volume mass and RK4. Not standard Earth parameters, a full global multidimensional SWE core, exact discrete balance or a PV-conservation claim.",
                  "ja": "解析解 a=g=1、Ω=2、u0=0.5、h0=10の無次元軸対称部分問題です。中心差分のprimitive運動量、有限体積の質量、RK4で実際に時間発展させます。標準地球パラメータ、多次元の全球浅水コア、離散厳密釣合い、渦位保存の主張は含みません。 固定入力の式・参照・図と実行コードを対応付けます。 a=g=1, Ω=2, u0=.5, h0=10 の軸対称な無次元部分問題。運動量中心差分・質量FV・RK4の混成で実際に時間発展させます。標準地球条件や全球多次元SWE、厳密な離散釣合い・PV保存の再現ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sphere-zonal-balance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sphere-zonal-balance-ja"
                }
              },
              {
                "id": "validation-gsph-sod",
                "name": {
                  "en": "Sod-type particle shock tube with Gaussian-convolution GSPH — references and checks",
                  "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管：参照・検証"
                },
                "note": {
                  "en": "Separate analytic/reference errors, conservation, refinement, independent component qualification and deliberately wrong-formula controls.",
                  "ja": "解析参照、保存量、細分化、独立成分検査と意図した誤式の負例を区別して保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=en#gsph-sod-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gsph-sod/?lang=ja#gsph-sod-ja-validation"
                }
              },
              {
                "context_execution_id": "gsph-sod",
                "id": "euler-sod",
                "name": {
                  "en": "Euler / Sod",
                  "ja": "Euler／Sod問題"
                },
                "note": {
                  "en": "Semi-analytic reference Ideal gas; gamma>1; planar 1D waves; vacuum has zero conserved state and undefined velocity. γ=1.4, primitive states (1,0,1)/(0.125,0,0.1), x0=0.5, [0,1] and t=0.2 match. Inspect point/conserved-cell-average sampling and error norms separately. Physical inputs match, but the card’s point samples and the saved computation’s finite-volume cell averages/discrete grid are different representations.",
                  "ja": "半解析解 比熱比gamma>1の理想気体、平面1次元波。真空の保存変数はゼロ、速度は未定義です。 γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、x0=0.5、[0,1]、t=0.2が一致します。点値・保存セル平均・誤差ノルムは別に確認します。 物理的な入力は一致しますが、参照カードの点値標本と保存計算の有限体積セル平均・離散格子は別表現です。"
                },
                "reference_kind": "semi-analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-euler-sod-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-euler-sod-ja"
                }
              },
              {
                "context_execution_id": "gsph-sod",
                "id": "gsph-sod",
                "name": {
                  "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
                  "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
                },
                "note": {
                  "en": "Semi-analytic reference Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim. Bind the fixed-input formula, reference, figure and executable code. Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim.",
                  "ja": "半解析解 Gaussianの線形比体積GSPH重なり積分、対称な可変h、独立な対Riemann解、反対称な全エネルギー交換を実装します。通常SPHへの星状態圧力の代入とは区別。再構築は1次に限定し、原著の3次/MUSCL実装や一般的な高精度は主張しません。 固定入力の式・参照・図と実行コードを対応付けます。 Gaussianの線形比体積畳み込み、対称な可変h、独立な対Riemann解と反対称な全エネルギー交換を持つGSPHです。通常SPHへp*を代入する代用ではありません。一次再構成に限定し、論文のcubic/MUSCLや一般精度を主張しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gsph-sod-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gsph-sod-ja"
                }
              },
              {
                "id": "validation-sph-pressure-acoustics",
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH — references and checks",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存：参照・検証"
                },
                "note": {
                  "en": "Separate analytic/reference errors, conservation, refinement, independent component qualification and deliberately wrong-formula controls.",
                  "ja": "解析参照、保存量、細分化、独立成分検査と意図した誤式の負例を区別して保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=en#sph-pressure-acoustics-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/sph-pressure-acoustics/?lang=ja#sph-pressure-acoustics-ja-validation"
                }
              },
              {
                "context_execution_id": "sph-pressure-acoustics",
                "id": "sph-pressure-acoustics",
                "name": {
                  "en": "Uniform pressure and acoustics: particle-layout effects in SPH/GSPH",
                  "ja": "一様圧力と線形音波：SPH/GSPHの粒子配置依存"
                },
                "note": {
                  "en": "Analytic reference GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority. Bind the fixed-input formula, reference, figure and executable code. GSPH with 128 jittered particles at t=0.2. The initial kernel reconstruction error reaches 0.011834, exceeding the acoustic amplitude 0.001 and remaining visible in the left density profile; the right panel shows that initial error. Acceptance concerns the fundamental Fourier mode phase/amplitude and other fixed conservation controls, not pointwise high accuracy or general superiority.",
                  "ja": "解析解 t=0.2、位置を揺らした128粒子のGSPHです。初期kernel再構成誤差は0.011834に達し、音波振幅0.001を上回って左の密度波形に残ります。右図はその初期誤差です。合格条件は基本Fourierモードの位相・振幅と固定した保存検査であり、各点の高精度や一般的な優位性ではありません。 固定入力の式・参照・図と実行コードを対応付けます。 GSPH、摂動した128粒子、t=0.2。初期カーネル再構成誤差は最大0.011834で、音波振幅0.001より大きく、左の密度分布にその影響が残ります。右は初期誤差です。判定は基本Fourierモードの位相・振幅と保存量などの固定条件であり、点ごとの高精度や一般的な優位性を示しません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sph-pressure-acoustics-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sph-pressure-acoustics-ja"
                }
              },
              {
                "context_chapter_id": "validation-continuum-particle-controls",
                "id": "problem-sod",
                "name": {
                  "en": "Sod shock tube — references and comparison conditions",
                  "ja": "Sod衝撃波管：参照・比較条件"
                },
                "note": {
                  "en": "Five cases for four scoped extensions; not every original-paper setting or general accuracy qualification. Use the semi-analytic Riemann solution for standard Sod data with γ=1.4. A matching problem does not imply identical point/cell-average sampling, grid or error norm.",
                  "ja": "4拡張候補に対応する5ケース。元論文の全設定や一般的な精度の検証には広げません。 理想気体γ=1.4の標準Sod初期値に対する半解析的Riemann解が基準です。同じ問題でも点値・保存変数のセル平均・格子と誤差ノルムは同一とは限りません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sod/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/sod/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-continuum-particle-controls",
                "context_problem_id": "sod",
                "id": "euler-sod",
                "name": {
                  "en": "Euler / Sod",
                  "ja": "Euler／Sod問題"
                },
                "note": {
                  "en": "Five cases for four scoped extensions; not every original-paper setting or general accuracy qualification. Semi-analytic reference Ideal gas; gamma>1; planar 1D waves; vacuum has zero conserved state and undefined velocity. γ=1.4, primitive states (1,0,1)/(0.125,0,0.1), x0=0.5, [0,1] and t=0.2 match. Inspect point/conserved-cell-average sampling and error norms separately. Physical inputs match, but the card’s point samples and the saved computation’s finite-volume cell averages/discrete grid are different representations.",
                  "ja": "4拡張候補に対応する5ケース。元論文の全設定や一般的な精度の検証には広げません。 半解析解 比熱比gamma>1の理想気体、平面1次元波。真空の保存変数はゼロ、速度は未定義です。 γ=1.4、左右(ρ,u,p)=(1,0,1)/(0.125,0,0.1)、x0=0.5、[0,1]、t=0.2が一致します。点値・保存セル平均・誤差ノルムは別に確認します。 物理的な入力は一致しますが、参照カードの点値標本と保存計算の有限体積セル平均・離散格子は別表現です。"
                },
                "reference_kind": "semi-analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-euler-sod-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-euler-sod-ja"
                }
              },
              {
                "context_chapter_id": "validation-continuum-particle-controls",
                "context_problem_id": "sod",
                "id": "gsph-sod",
                "name": {
                  "en": "Sod-type particle shock tube with Gaussian-convolution GSPH",
                  "ja": "Gaussian畳込みGSPHによるSod型粒子衝撃管"
                },
                "note": {
                  "en": "Five cases for four scoped extensions; not every original-paper setting or general accuracy qualification. Semi-analytic reference Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim. Bind the fixed-input formula, reference, figure and executable code. Actual Gaussian linear-specific-volume GSPH overlap with symmetric variable h, independent pair Riemann solves and antisymmetric total-energy exchange; not substitution of star pressure into ordinary SPH. First-order reconstruction only, not the paper cubic/MUSCL implementation or a general accuracy claim.",
                  "ja": "4拡張候補に対応する5ケース。元論文の全設定や一般的な精度の検証には広げません。 半解析解 Gaussianの線形比体積GSPH重なり積分、対称な可変h、独立な対Riemann解、反対称な全エネルギー交換を実装します。通常SPHへの星状態圧力の代入とは区別。再構築は1次に限定し、原著の3次/MUSCL実装や一般的な高精度は主張しません。 固定入力の式・参照・図と実行コードを対応付けます。 Gaussianの線形比体積畳み込み、対称な可変h、独立な対Riemann解と反対称な全エネルギー交換を持つGSPHです。通常SPHへp*を代入する代用ではありません。一次再構成に限定し、論文のcubic/MUSCLや一般精度を主張しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gsph-sod-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gsph-sod-ja"
                }
              }
            ]
          },
          "id": "validation-continuum-particle-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Five cases for four scoped extensions; not every original-paper setting or general accuracy qualification.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 4拡張候補に対応する5ケース。元論文の全設定や一般的な精度の検証には広げません。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-continuum-particle-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/"
        },
        "title": {
          "en": "Scoped ALE piston, sphere transport and SPH/GSPH controls",
          "ja": "ALEピストン・球面輸送・SPH/GSPHの限定検証"
        }
      }
    ],
    "related_cards": [],
    "resource_kind": "chapter",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/reading-resources.json",
        "pointer": "/chapters/validation-continuum-particle-controls",
        "record_sha256": "1a954e9f4ec84bcdc7a2d3588df49aed2507162652fe5356f945c7f28389f9fa",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-continuum-particle-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-continuum-particle-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Scoped ALE piston, sphere transport and SPH/GSPH controls\". Linked methods: ALE uniform-state / geometric-conservation model; Rusanov / local Lax–Friedrichs flux; Semi-Lagrangian transport: a limited prescribed sphere rotation; Centered spatial difference; Classical RK4; Godunov SPH / GSPH; SPH kernel reconstruction; ALE uniform-state / geometric-conservation model; Rusanov / local Lax–Friedrichs flux; Semi-Lagrangian transport: a limited prescribed sphere rotation; Centered spatial difference; Classical RK4; Godunov SPH / GSPH; SPH kernel reconstruction. Scope of linked resources: Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Linked equations: Compressible Euler equations; Prescribed scalar advection on a sphere; Axisymmetric spherical shallow-water subproblem; Compressible Euler equations; Prescribed scalar advection on a sphere; Axisymmetric spherical shallow-water subproblem; This execution’s formulation and conditions; Compressible Euler equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Scope of linked resources: Bind the fixed-input formula, reference, figure and executable code. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Linked code: Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Sod-type particle shock tube with Gaussian-convolution GSPH. Scope of linked resources: Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages. Linked figures: Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Sod-type particle shock tube with Gaussian-convolution GSPH; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Sod shock tube. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Scoped ALE piston, sphere transport and SPH/GSPH controls",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-continuum-particle-controls"
    },
    "coverage": "Resource metadata for chapter validation-continuum-particle-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_continuum_particle_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-continuum-particle-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Scoped ALE piston, sphere transport and SPH/GSPH controls\". Linked methods: ALE uniform-state / geometric-conservation model; Rusanov / local Lax–Friedrichs flux; Semi-Lagrangian transport: a limited prescribed sphere rotation; Centered spatial difference; Classical RK4; Godunov SPH / GSPH; SPH kernel reconstruction; ALE uniform-state / geometric-conservation model; Rusanov / local Lax–Friedrichs flux; Semi-Lagrangian transport: a limited prescribed sphere rotation; Centered spatial difference; Classical RK4; Godunov SPH / GSPH; SPH kernel reconstruction. Scope of linked resources: Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Linked equations: Compressible Euler equations; Prescribed scalar advection on a sphere; Axisymmetric spherical shallow-water subproblem; Compressible Euler equations; Prescribed scalar advection on a sphere; Axisymmetric spherical shallow-water subproblem; This execution’s formulation and conditions; Compressible Euler equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Scope of linked resources: Bind the fixed-input formula, reference, figure and executable code. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Linked code: Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Sod-type particle shock tube with Gaussian-convolution GSPH. Scope of linked resources: Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages. Linked figures: Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Sod-type particle shock tube with Gaussian-convolution GSPH; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Sod shock tube. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-continuum-particle-controls",
          "ALEピストン・球面輸送・SPH/GSPHの限定検証",
          "Scoped ALE piston, sphere transport and SPH/GSPH controls",
          "nma-chapter-validation-continuum-particle-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Scoped ALE piston, sphere transport and SPH/GSPH controls",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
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
  "id": "nma-chapter-validation-continuum-particle-controls",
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
    "chapter",
    "validation-continuum-particle-controls",
    "ALEピストン・球面輸送・SPH/GSPHの限定検証",
    "Scoped ALE piston, sphere transport and SPH/GSPH controls",
    "nma-chapter-validation-continuum-particle-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Scoped ALE piston, sphere transport and SPH/GSPH controls",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-continuum-particle-controls",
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

# Scoped ALE piston, sphere transport and SPH/GSPH controls

NaN metadata entry for the chapter "Scoped ALE piston, sphere transport and SPH/GSPH controls". Linked methods: ALE uniform-state / geometric-conservation model; Rusanov / local Lax–Friedrichs flux; Semi-Lagrangian transport: a limited prescribed sphere rotation; Centered spatial difference; Classical RK4; Godunov SPH / GSPH; SPH kernel reconstruction; ALE uniform-state / geometric-conservation model; Rusanov / local Lax–Friedrichs flux; Semi-Lagrangian transport: a limited prescribed sphere rotation; Centered spatial difference; Classical RK4; Godunov SPH / GSPH; SPH kernel reconstruction. Scope of linked resources: Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Linked equations: Compressible Euler equations; Prescribed scalar advection on a sphere; Axisymmetric spherical shallow-water subproblem; Compressible Euler equations; Prescribed scalar advection on a sphere; Axisymmetric spherical shallow-water subproblem; This execution’s formulation and conditions; Compressible Euler equations; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: The one-dimensional conservative form. Consult each test for its equation of state, initial data and boundaries. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Scope of linked resources: Bind the fixed-input formula, reference, figure and executable code. Tan–Lv–Zhu (2023) Example 8 variant with e0=1e-4 and finite initial pressure. Prescribed affine ALE, 2D Euler and Rusanov; not their material Lagrangian mesh, WENO/remap scheme or a full reproduction of the unread 1985 report. Linked code: Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Sod-type particle shock tube with Gaussian-convolution GSPH. Scope of linked resources: Tan–Lv–Zhu2023 Example8 e0=1e-4 initialvariant. PrescribedaffineALEmesh, not theirWENO/materialLagrangian/remap scheme. Finitepressure RH cellaverages. Linked figures: Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Saltzman-type skew-grid piston: 2D Euler and ALE; Williamson-type spherical rotation: tilted axes and pole crossing; Time evolution of axisymmetric spherical shallow-water balance; Sod-type particle shock tube with Gaussian-convolution GSPH; Uniform pressure and acoustics: particle-layout effects in SPH/GSPH; Sod shock tube. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-continuum-particle-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-continuum-particle-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

ALEピストン・球面輸送・SPH/GSPHの限定検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
