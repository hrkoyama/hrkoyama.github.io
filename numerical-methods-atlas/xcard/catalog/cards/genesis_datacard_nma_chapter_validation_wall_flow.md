---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Nonperiodic walls: cavity and manufactured flow\". Linked methods: Centered spatial difference; Heun / SSPRK(2,2); D2Q9–BGK collision and streaming; Centered spatial difference; Heun / SSPRK(2,2); Centered spatial difference; Heun / SSPRK(2,2). Scope of linked resources: Advance vorticity transport with centered differences and Heun. Each stage solves−Delta_h psi=omega using a nonperiodic Dirichlet DST, then formsu=psi_y,v=−psi_x. Use local first-order Thom wall vorticity; this is an independent method, not Ghia CSI-MG or its higher-order wall formula. Linked equations: Incompressible Navier–Stokes; Isothermal lattice BGK; Forced incompressible flow and wall manufactured solutions; Forced incompressible flow and wall manufactured solutions; This execution’s formulation and conditions; Incompressible Navier–Stokes; This execution’s formulation and conditions. Scope of linked resources: Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity. Dimensionless unit square, viscosity.01, lid speed1, Re100. Top interior nodes haveu1; other walls and all four corners have zero velocity. Psi0 on every wall; initial interior vorticity0. Reapply Thom wall vorticity at every Heun stage. Linked references: Re100 lid-driven cavity — references and comparison conditions; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Manufactured incompressible flow with nonperiodic walls — references and comparison conditions; Wall manufactured solution: polynomial velocity and separate pressure operator; Ghia Re100: original finite-grid velocity centerlines; Wall manufactured solution: polynomial velocity and separate pressure operator; Re100 lid-driven cavity: Ghia centerline comparison — references and checks; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Nonperiodic wall MMS: velocity, shear and pressure operator — references and checks; Wall manufactured solution: polynomial velocity and separate pressure operator. Scope of linked resources: Freeze21 pytest checks and94group gates. Linearly interpolate to17points per velocity transcribed after direct visual reading of original TablesI/II, printed398–399. Require finest component maximum errors≤.03, refinement decrease and steady residual≤1e−7. Also check primary-vortex grid location from TableV, wall values, Poisson residual and discrete divergence. Linked code: Re100 lid-driven cavity: Ghia centerline comparison; LBM Re100 cavity: actual2D fields and Ghia centerlines; Nonperiodic wall MMS: velocity, shear and pressure operator. Scope of linked resources: March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence. Linked figures: Re100 lid-driven cavity; Manufactured incompressible flow with nonperiodic walls; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/methods",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/equations",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/references",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/code",
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-wall-flow",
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
      "en": "Nonperiodic walls: cavity and manufactured flow",
      "ja": "非周期壁面：キャビティと製造解"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-wall-flow. See the original record for evidence and limitations."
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
        "id": "validation-wall-flow",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "cavity-ghia-re100",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "Re100 lid-driven cavity: Ghia centerline comparison",
                  "ja": "Re=100蓋駆動キャビティ：Ghia中心線との比較"
                },
                "note": {
                  "en": "March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence.",
                  "ja": "非周期・粘性非圧縮の実際の2D計算を17/33/65点格子で定常化し、Ghia原著の速度中心線と比較します。流線・渦中心・真の残差と発散を同時に保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "lbm-cavity-re100",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBM Re100蓋駆動キャビティ：実2D場とGhia中心線"
                },
                "note": {
                  "en": "Advance genuine four-wall BGK flow on three fixed grids, checking nominal-lid Ghia centerlines, primary vortex, stationarity and wall momentum budgets.",
                  "ja": "4壁のBGK更新を3固定格子で実行し、nominal蓋速度で正規化したGhia中心線、主渦、定常性と壁運動量収支を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cavity-re100/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "wall-manufactured",
                "method_ids": [
                  "centered-difference",
                  "heun"
                ],
                "name": {
                  "en": "Nonperiodic wall MMS: velocity, shear and pressure operator",
                  "ja": "非周期壁面の製造解：速度・剪断・圧力演算子"
                },
                "note": {
                  "en": "Apply analytic forcing to the same wall-bounded2D solver, measuring grid convergence of velocity/streamfunction and actual wall-vorticity/shear errors. A separate nonzero-Dirichlet manufactured pressure verifies Poisson and boundary-gradient operators.",
                  "ja": "キャビティと同じ壁条件付き2Dソルバーに解析外力を与え、速度と流れ関数の格子収束、壁渦度・壁剪断の誤差を測ります。別の非零Dirichlet圧力製造解でPoisson・勾配の境界演算子も検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "lid-driven-cavity",
                "id": "navier-stokes",
                "name": {
                  "en": "Incompressible Navier–Stokes",
                  "ja": "非圧縮Navier–Stokes"
                },
                "note": {
                  "en": "Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity. Dimensionless unit square, viscosity.01, lid speed1, Re100. Top interior nodes haveu1; other walls and all four corners have zero velocity. Psi0 on every wall; initial interior vorticity0. Reapply Thom wall vorticity at every Heun stage.",
                  "ja": "一定密度・粘性の代表形。周期2D MAC射影・Taylor–Green渦に加え、圧力を消去する非周期Re100キャビティを別配布で検証します。 無次元の単位正方形、ν=.01、蓋速度U=1、Re=100。上面の内部節点だけu=1、他壁と四隅の速度は0、全壁ψ=0。初期内部渦度は0。壁渦度はThom条件で各Heun段に再設定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#navier-stokes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#navier-stokes-ja"
                }
              },
              {
                "context_problem_id": "lid-driven-cavity",
                "id": "bgk",
                "name": {
                  "en": "Isothermal lattice BGK",
                  "ja": "等温格子BGK"
                },
                "note": {
                  "en": "Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Dimensionless unit square, viscosity.01, lid speed1, Re100. Top interior nodes haveu1; other walls and all four corners have zero velocity. Psi0 on every wall; initial interior vorticity0. Reapply Thom wall vorticity at every Heun stage.",
                  "ja": "格子単位Δx=Δt=1の衝突・並進更新。D2Q9等温・低Mach数のせん断波とPoiseuille流を扱います。 無次元の単位正方形、ν=.01、蓋速度U=1、Re=100。上面の内部節点だけu=1、他壁と四隅の速度は0、全壁ψ=0。初期内部渦度は0。壁渦度はThom条件で各Heun段に再設定します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bgk-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bgk-ja"
                }
              },
              {
                "context_problem_id": "wall-manufactured",
                "id": "forced-incompressible",
                "name": {
                  "en": "Forced incompressible flow and wall manufactured solutions",
                  "ja": "外力付き非圧縮流と壁面製造解"
                },
                "note": {
                  "en": "Constant-density-one forced incompressible flow. The actual solver uses the curl forcing in a pressure-eliminated vorticity/streamfunction form. p_op is a separate nonzero-Dirichlet Poisson/gradient manufactured operator problem, not a coupled flow pressure or cavity pressure. Unit square, viscosity.01,17/33/65nodes,psi8f(x)f(y), f(z)=z²(1−z)². All walls are impermeable/no-slip. Derive the curl forcing from the continuous PDE and use the same actual Thom closure as the cavity on every wall; never inject exact wall vorticity.",
                  "ja": "一定密度1の外力付き非圧縮系です。実際の流れは外力のcurlを使う渦度・流れ関数形で圧力を消去します。p_opは独立の非零Dirichlet Poisson・勾配演算子の製造問題で、流れと結合した圧力場やキャビティ圧力ではありません。 単位正方形、ν=.01、17/33/65点、ψ=8f(x)f(y),f(z)=z²(1−z)²。全壁で非浸透・滑りなし。渦度外力は連続方程式から解析的に導出し、全壁にキャビティと同じThom条件を使用します。厳密壁渦度は注入しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#forced-incompressible-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#forced-incompressible-ja"
                }
              },
              {
                "id": "forced-incompressible",
                "name": {
                  "en": "Forced incompressible flow and wall manufactured solutions",
                  "ja": "外力付き非圧縮流と壁面製造解"
                },
                "note": {
                  "en": "Constant-density-one forced incompressible flow. The actual solver uses the curl forcing in a pressure-eliminated vorticity/streamfunction form. p_op is a separate nonzero-Dirichlet Poisson/gradient manufactured operator problem, not a coupled flow pressure or cavity pressure.",
                  "ja": "一定密度1の外力付き非圧縮系です。実際の流れは外力のcurlを使う渦度・流れ関数形で圧力を消去します。p_opは独立の非零Dirichlet Poisson・勾配演算子の製造問題で、流れと結合した圧力場やキャビティ圧力ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#forced-incompressible-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#forced-incompressible-ja"
                }
              },
              {
                "id": "formulation-cavity-ghia-re100",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Advance vorticity transport with centered differences and Heun. Each stage solves−Delta_h psi=omega using a nonperiodic Dirichlet DST, then forms u=psi_y,v=−psi_x. Use local first-order Thom wall vorticity; this is an independent method, not Ghia CSI-MG or its higher-order wall formula.",
                  "ja": "ωt+uωx+vωy=νΔωを中央差分とHeun法で進め、各段で−Δhψ=ωを非周期Dirichlet DSTで解きます。u=ψy,v=−ψx。局所一次のThom壁渦度を使用し、原著のCSI-MGと高次壁公式は実装していません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=en#cavity-ghia-re100-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=ja#cavity-ghia-re100-ja-algorithm"
                }
              },
              {
                "id": "navier-stokes",
                "name": {
                  "en": "Incompressible Navier–Stokes",
                  "ja": "非圧縮Navier–Stokes"
                },
                "note": {
                  "en": "Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity.",
                  "ja": "一定密度・粘性の代表形。周期2D MAC射影・Taylor–Green渦に加え、圧力を消去する非周期Re100キャビティを別配布で検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#navier-stokes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#navier-stokes-ja"
                }
              },
              {
                "id": "formulation-wall-manufactured",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use the shared centered FD/Heun/nonperiodic Dirichlet DST solver. Qualify explicit analytic derivatives against independently differentiated tensor coefficients. Separately solve nonzero-Dirichlet Poisson for p=x²+y²+sin(pi*x)sin(pi*y), checking central interior and second-order one-sided boundary gradients.",
                  "ja": "共通の中央差分・Heun・非周期Dirichlet DST Poissonを使用します。多項式の明示微分と、独立な係数行列の微分を照合します。別途p=x²+y²+sinπx sinπyの非零Dirichlet Poisson問題を解き、内部中央差分・壁上の二次片側差分勾配を検査します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=en#wall-manufactured-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=ja#wall-manufactured-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "lid-driven-cavity",
                "image": {
                  "caption": {
                    "en": "Saved finest Re100 streamlines and speed. Red dot: computed grid primary vortex; hollow dot: original Ghia TableV location.",
                    "ja": "保存した最細Re100計算の流線と速さ。赤点は格子上の主渦、白抜き点はGhia表Vの主渦位置です。"
                  },
                  "height": 909,
                  "sha256": "ce88c820d7513d83c054892f36ee234d938cf180428f3a6783899deb3b9f77b5",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100-preview.png",
                  "width": 1038
                },
                "name": {
                  "en": "Re100 lid-driven cavity",
                  "ja": "Re100の蓋駆動キャビティ"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=ja"
                }
              },
              {
                "id": "wall-manufactured",
                "image": {
                  "caption": {
                    "en": "Computed finest manufactured-flow streamlines and velocity error, using the same Thom closure as the cavity without exact wall-vorticity injection.",
                    "ja": "実計算した最細の製造流れの流線と速度誤差。厳密壁渦度を注入せず、キャビティと同じThom閉鎖を使います。"
                  },
                  "height": 901,
                  "sha256": "edb1f81d131734b64f5056b10209f6a93ba3e8148ea6d5f50bcd9af312acf4d7",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured-preview.png",
                  "width": 1040
                },
                "name": {
                  "en": "Manufactured incompressible flow with nonperiodic walls",
                  "ja": "非周期壁面の製造非圧縮流"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/wall-manufactured/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/wall-manufactured/?lang=ja"
                }
              },
              {
                "id": "cavity-ghia-re100",
                "image": {
                  "caption": {
                    "en": "Re100 lid-driven cavity: Ghia centerline comparison: saved validation figure for this execution.",
                    "ja": "Re=100蓋駆動キャビティ：Ghia中心線との比較：この実行例の保存済み検証図。"
                  },
                  "height": 1298,
                  "kind": "case-validation",
                  "sha256": "264ec174a0aaeb374d6506ba91503f44e6518ebb9f91a7a309ff8a890f372906",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png",
                  "width": 1778
                },
                "name": {
                  "en": "Re100 lid-driven cavity: Ghia centerline comparison",
                  "ja": "Re=100蓋駆動キャビティ：Ghia中心線との比較"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "lid-driven-cavity",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png"
                }
              },
              {
                "id": "wall-manufactured",
                "image": {
                  "caption": {
                    "en": "Nonperiodic wall MMS: velocity, shear and pressure operator: saved validation figure for this execution.",
                    "ja": "非周期壁面の製造解：速度・剪断・圧力演算子：この実行例の保存済み検証図。"
                  },
                  "height": 1298,
                  "kind": "case-validation",
                  "sha256": "8e85ee6e755ba71c723b19b5222e85e450f88c4383bbce7526b23a6d6f04cdb8",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png",
                  "width": 1777
                },
                "name": {
                  "en": "Nonperiodic wall MMS: velocity, shear and pressure operator",
                  "ja": "非周期壁面の製造解：速度・剪断・圧力演算子"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "wall-manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "lid-driven-cavity",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Advance vorticity transport with centered differences and Heun. Each stage solves−Delta_h psi=omega using a nonperiodic Dirichlet DST, then formsu=psi_y,v=−psi_x. Use local first-order Thom wall vorticity; this is an independent method, not Ghia CSI-MG or its higher-order wall formula.",
                  "ja": "ωt+uωx+vωy=νΔωを中央差分とHeun法で進め、各段で−Δhψ=ωを非周期Dirichlet DSTで解きます。u=ψy,v=−ψx。局所一次のThom壁渦度を使用し、原著のCSI-MGと高次壁公式は実装していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "lid-driven-cavity",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Advance vorticity transport with centered differences and Heun. Each stage solves−Delta_h psi=omega using a nonperiodic Dirichlet DST, then formsu=psi_y,v=−psi_x. Use local first-order Thom wall vorticity; this is an independent method, not Ghia CSI-MG or its higher-order wall formula.",
                  "ja": "ωt+uωx+vωy=νΔωを中央差分とHeun法で進め、各段で−Δhψ=ωを非周期Dirichlet DSTで解きます。u=ψy,v=−ψx。局所一次のThom壁渦度を使用し、原著のCSI-MGと高次壁公式は実装していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "context_problem_id": "lid-driven-cavity",
                "id": "d2q9-bgk",
                "name": {
                  "en": "D2Q9–BGK collision and streaming",
                  "ja": "D2Q9–BGK衝突・並進"
                },
                "note": {
                  "en": "Advance vorticity transport with centered differences and Heun. Each stage solves−Delta_h psi=omega using a nonperiodic Dirichlet DST, then formsu=psi_y,v=−psi_x. Use local first-order Thom wall vorticity; this is an independent method, not Ghia CSI-MG or its higher-order wall formula.",
                  "ja": "ωt+uωx+vωy=νΔωを中央差分とHeun法で進め、各段で−Δhψ=ωを非周期Dirichlet DSTで解きます。u=ψy,v=−ψx。局所一次のThom壁渦度を使用し、原著のCSI-MGと高次壁公式は実装していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=ja"
                }
              },
              {
                "context_problem_id": "wall-manufactured",
                "id": "centered-difference",
                "name": {
                  "en": "Centered spatial difference",
                  "ja": "空間中心差分"
                },
                "note": {
                  "en": "Use the shared centered FD/Heun/nonperiodic Dirichlet DST solver. Qualify explicit analytic derivatives against independently differentiated tensor coefficients. Separately solve nonzero-Dirichlet Poisson forp=x²+y²+sin(pi*x)sin(pi*y), checking central interior and second-order one-sided boundary gradients.",
                  "ja": "共通の中央差分・Heun・非周期Dirichlet DST Poissonを使用します。多項式の明示微分と、独立な係数行列の微分を照合します。別途p=x²+y²+sinπx sinπyの非零Dirichlet Poisson問題を解き、内部中央差分・壁上の二次片側差分勾配を検査します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/centered-difference/?lang=ja"
                }
              },
              {
                "context_problem_id": "wall-manufactured",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Use the shared centered FD/Heun/nonperiodic Dirichlet DST solver. Qualify explicit analytic derivatives against independently differentiated tensor coefficients. Separately solve nonzero-Dirichlet Poisson forp=x²+y²+sin(pi*x)sin(pi*y), checking central interior and second-order one-sided boundary gradients.",
                  "ja": "共通の中央差分・Heun・非周期Dirichlet DST Poissonを使用します。多項式の明示微分と、独立な係数行列の微分を照合します。別途p=x²+y²+sinπx sinπyの非零Dirichlet Poisson問題を解き、内部中央差分・壁上の二次片側差分勾配を検査します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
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
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-lid-driven-cavity",
                "name": {
                  "en": "Re100 lid-driven cavity — references and comparison conditions",
                  "ja": "Re100の蓋駆動キャビティ：参照・比較条件"
                },
                "note": {
                  "en": "Freeze21 pytest checks and94group gates. Linearly interpolate to17points per velocity transcribed after direct visual reading of original TablesI/II, printed398–399. Require finest component maximum errors≤.03, refinement decrease and steady residual≤1e−7. Also check primary-vortex grid location from TableV, wall values, Poisson residual and discrete divergence.",
                  "ja": "21単体検査と群全体94判定を事前固定。原著の表I/II（印刷398–399頁）を直接確認して転記した17点ずつへ線形補間し、最細の各速度最大誤差≤.03、細分化で減少、定常残差≤1e−7を検査します。表Vの主渦位置・壁値・Poisson残差・離散発散も確認します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lid-driven-cavity/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "lid-driven-cavity",
                "id": "ghia-re100",
                "name": {
                  "en": "Ghia Re100: original finite-grid velocity centerlines",
                  "ja": "Ghia Re100：原著の有限格子速度中心線"
                },
                "note": {
                  "en": "Finite-grid numerical reference Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver. Educational Re100 checks on three fixed grids. Lid/sidewall corner velocities are discontinuous; stationary corners take precedence. Ghia values are rounded numerical references, not an exact solution, and printed four-decimal coordinates are preserved. No high-Re, turbulence, original-algorithm reproduction or cavity-pressure validation is claimed.",
                  "ja": "有限格子の数値参照 単位正方形、Re100、蓋速度1、他壁静止。Ghia原著の表I/IIのRe100列から速度u(0.5,y)とv(x,0.5)各17点を直接確認して転記し、印刷された4桁座標を保持します。表Vの格子上の主渦位置(.6172,.7344)を別に比較します。丸めを含む有限格子数値表で、厳密な連続解でも今回のソルバー出力でもありません。 Re=100・3固定格子の教育用検査です。蓋と側壁の角に速度の不連続があり、角の速度は静止側を優先します。Ghia値は丸めた数値参照で厳密解ではなく、4桁座標をそのまま使います。高Re・乱流・原著アルゴリズムの再現・キャビティ圧力を検証したとは主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ghia-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ghia-re100-ja"
                }
              },
              {
                "context_problem_id": "lid-driven-cavity",
                "id": "lbm-cavity-re100",
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBMのRe100キャビティ：実2D場とGhia中心線"
                },
                "note": {
                  "en": "Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest.",
                  "ja": "有限格子の数値参照 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lbm-cavity-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lbm-cavity-re100-ja"
                }
              },
              {
                "id": "problem-wall-manufactured",
                "name": {
                  "en": "Manufactured incompressible flow with nonperiodic walls — references and comparison conditions",
                  "ja": "非周期壁面の製造非圧縮流：参照・比較条件"
                },
                "note": {
                  "en": "Require finest-pair psi/velocity orders≥1.7, decreasing and bounded errors, and decreasing actual wall-vorticity/velocity-gradient shear errors. Separate pressure orders must be≥1.8 forp and≥1.7 for full/boundary gradients. Record five independent polynomial-reference checks, four-wall values, true steady residual and nonperiodic Poisson residual.",
                  "ja": "ψと速度の最細刻み対の次数≥1.7、誤差減少・絶対誤差、実際の壁渦度と速度勾配剪断の誤差減少を検査します。圧力演算子はp次数≥1.8、全体と境界の勾配次数≥1.7。独立多項式照合5項目、全壁値、真の定常残差、非周期Poisson残差も記録します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/wall-manufactured/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/wall-manufactured/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "wall-manufactured",
                "id": "wall-mms",
                "name": {
                  "en": "Wall manufactured solution: polynomial velocity and separate pressure operator",
                  "ja": "壁面製造解：多項式速度と独立した圧力演算子"
                },
                "note": {
                  "en": "Manufactured solution Unit square,viscosity.01,no-slip,psi*=8x²(1−x)²y²(1−y)²,u*=psi*_y,v*=−psi*_x,omega*=−Delta psi*. Construct s=u*omega*_x+v*omega*_y−nu*Delta omega* from the continuous vorticity PDE, qualified by independent tensor-coefficient differentiation. PDE wall vorticity uses the same Thom closure as the cavity without exact injection. Nonzero-Dirichlet Poisson/gradient for p_op=x²+y²+sin(pi*x)sin(pi*y) is a separate operator problem, not coupled flow or cavity pressure. Thom wall vorticity has first-order local truncation; publish observed shear rates without promising second order. Pressure is eliminated from streamfunction evolution, so a pressure gauge is inapplicable. The separate operator MMS does not verify cavity pressure, traction boundaries or MAC projection. Independent polynomial differentiation is distinct from comparison with an independent flow solver.",
                  "ja": "製造解 単位正方形・ν.01・滑りなし、ψ*=8x²(1−x)²y²(1−y)²、u*=ψ*y、v*=−ψ*x、ω*=−Δψ*。連続の渦度式からs=u*ω*x+v*ω*y−νΔω*を構成し、独立の係数行列微分と照合します。PDE計算の壁渦度はキャビティと同じThom式で、厳密値を注入しません。p_op=x²+y²+sinπx sinπyの非零Dirichlet Poisson・勾配は別の演算子問題で、流れに結合した圧力やキャビティ圧力ではありません。 Thomの壁渦度局所打切りは一次で、壁剪断の二次精度は主張せず観測次数を示します。流れ関数の発展では圧力を消去するためゲージは該当しません。圧力診断は独立した演算子製造問題であり、キャビティの圧力・応力境界やMAC射影の検証ではありません。多項式の別微分は独立な流体ソルバーとの比較とは区別します。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-wall-mms-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-wall-mms-ja"
                }
              },
              {
                "id": "ghia-re100",
                "name": {
                  "en": "Ghia Re100: original finite-grid velocity centerlines",
                  "ja": "Ghia Re100：原著の有限格子速度中心線"
                },
                "note": {
                  "en": "Finite-grid numerical reference Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver.",
                  "ja": "有限格子の数値参照 単位正方形、Re100、蓋速度1、他壁静止。Ghia原著の表I/IIのRe100列から速度u(0.5,y)とv(x,0.5)各17点を直接確認して転記し、印刷された4桁座標を保持します。表Vの格子上の主渦位置(.6172,.7344)を別に比較します。丸めを含む有限格子数値表で、厳密な連続解でも今回のソルバー出力でもありません。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ghia-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ghia-re100-ja"
                }
              },
              {
                "id": "wall-mms",
                "name": {
                  "en": "Wall manufactured solution: polynomial velocity and separate pressure operator",
                  "ja": "壁面製造解：多項式速度と独立した圧力演算子"
                },
                "note": {
                  "en": "Manufactured solution Unit square,viscosity.01,no-slip,psi*=8x²(1−x)²y²(1−y)²,u*=psi*_y,v*=−psi*_x,omega*=−Delta psi*. Construct s=u*omega*_x+v*omega*_y−nu*Delta omega* from the continuous vorticity PDE, qualified by independent tensor-coefficient differentiation. PDE wall vorticity uses the same Thom closure as the cavity without exact injection. Nonzero-Dirichlet Poisson/gradient for p_op=x²+y²+sin(pi*x)sin(pi*y) is a separate operator problem, not coupled flow or cavity pressure.",
                  "ja": "製造解 単位正方形・ν.01・滑りなし、ψ*=8x²(1−x)²y²(1−y)²、u*=ψ*y、v*=−ψ*x、ω*=−Δψ*。連続の渦度式からs=u*ω*x+v*ω*y−νΔω*を構成し、独立の係数行列微分と照合します。PDE計算の壁渦度はキャビティと同じThom式で、厳密値を注入しません。p_op=x²+y²+sinπx sinπyの非零Dirichlet Poisson・勾配は別の演算子問題で、流れに結合した圧力やキャビティ圧力ではありません。"
                },
                "reference_kind": "manufactured",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-wall-mms-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-wall-mms-ja"
                }
              },
              {
                "id": "validation-cavity-ghia-re100",
                "name": {
                  "en": "Re100 lid-driven cavity: Ghia centerline comparison — references and checks",
                  "ja": "Re=100蓋駆動キャビティ：Ghia中心線との比較：参照・検証"
                },
                "note": {
                  "en": "Freeze 22 pytest checks and 94 group gates. Linearly interpolate to 17 points per velocity transcribed after direct visual reading of original TablesI/II, printed 398–399. Require finest component maximum errors≤.03, refinement decrease and steady residual≤1e−7. Also check primary-vortex grid location from TableV, wall values, Poisson residual and discrete divergence.",
                  "ja": "22単体検査と群全体94判定を事前固定。原著の表I/II（印刷398–399頁）を直接確認して転記した17点ずつへ線形補間し、最細の各速度最大誤差≤.03、細分化で減少、定常残差≤1e−7を検査します。表Vの主渦位置・壁値・Poisson残差・離散発散も確認します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=en#cavity-ghia-re100-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/cavity-ghia-re100/?lang=ja#cavity-ghia-re100-ja-validation"
                }
              },
              {
                "context_execution_id": "cavity-ghia-re100",
                "id": "ghia-re100",
                "name": {
                  "en": "Ghia Re100: original finite-grid velocity centerlines",
                  "ja": "Ghia Re100：原著の有限格子速度中心線"
                },
                "note": {
                  "en": "Finite-grid numerical reference Unit square,Re100,unit top lid and stationary other walls. Transcribe17points each of u(.5,y) and v(x,.5) after direct inspection of original TablesI/II Re100 columns, preserving printed four-decimal coordinates. Separately compare the grid primary vortex(.6172,.7344) from TableV. These rounded finite-grid numerical tables are neither continuum exact values nor outputs from the present solver. Educational Re100 checks on three fixed grids. Lid/sidewall corner velocities are discontinuous; stationary corners take precedence. Ghia values are rounded numerical references, not an exact solution, and printed four-decimal coordinates are preserved. No high-Re, turbulence, original-algorithm reproduction or cavity-pressure validation is claimed.",
                  "ja": "有限格子の数値参照 単位正方形、Re100、蓋速度1、他壁静止。Ghia原著の表I/IIのRe100列から速度u(0.5,y)とv(x,0.5)各17点を直接確認して転記し、印刷された4桁座標を保持します。表Vの格子上の主渦位置(.6172,.7344)を別に比較します。丸めを含む有限格子数値表で、厳密な連続解でも今回のソルバー出力でもありません。 Re=100・3固定格子の教育用検査です。蓋と側壁の角に速度の不連続があり、角の速度は静止側を優先します。Ghia値は丸めた数値参照で厳密解ではなく、4桁座標をそのまま使います。高Re・乱流・原著アルゴリズムの再現・キャビティ圧力を検証したとは主張しません。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ghia-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ghia-re100-ja"
                }
              },
              {
                "context_execution_id": "cavity-ghia-re100",
                "id": "lbm-cavity-re100",
                "name": {
                  "en": "LBM Re100 cavity: actual2D fields and Ghia centerlines",
                  "ja": "LBMのRe100キャビティ：実2D場とGhia中心線"
                },
                "note": {
                  "en": "Finite-grid numerical reference Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest. Physical unit square, lid1, viscosity.01, Re100; N24/32/48, lattice lid.04, dt=.04/N. Three stationary walls/rightward lid; stationary side owns a simultaneous top/side link. Initialrho1/rest.",
                  "ja": "有限格子の数値参照 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。 物理単位正方形、蓋U1、ν.01、Re100。N24/32/48、格子蓋速度.04、dt=.04/N。3壁静止、上壁右向き、同時上面/側面crossingは静止側を優先。初期rho1・静止。"
                },
                "reference_kind": "numerical-reference",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lbm-cavity-re100-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lbm-cavity-re100-ja"
                }
              },
              {
                "id": "validation-wall-manufactured",
                "name": {
                  "en": "Nonperiodic wall MMS: velocity, shear and pressure operator — references and checks",
                  "ja": "非周期壁面の製造解：速度・剪断・圧力演算子：参照・検証"
                },
                "note": {
                  "en": "Require finest-pair psi/velocity orders ≥1.7, decreasing and bounded errors, and decreasing actual wall-vorticity/velocity-gradient shear errors. Separate pressure orders must be≥1.8 for p and≥1.7 for full/boundary gradients. Record five independent polynomial-reference checks, four-wall values, true steady residual and nonperiodic Poisson residual.",
                  "ja": "ψと速度の最細刻み対の次数≥1.7、誤差減少・絶対誤差、実際の壁渦度と速度勾配剪断の誤差減少を検査します。圧力演算子はp次数≥1.8、全体と境界の勾配次数≥1.7。独立多項式照合5項目、全壁値、真の定常残差、非周期Poisson残差も記録します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=en#wall-manufactured-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/wall-manufactured/?lang=ja#wall-manufactured-ja-validation"
                }
              },
              {
                "context_execution_id": "wall-manufactured",
                "id": "wall-mms",
                "name": {
                  "en": "Wall manufactured solution: polynomial velocity and separate pressure operator",
                  "ja": "壁面製造解：多項式速度と独立した圧力演算子"
                },
                "note": {
                  "en": "Manufactured solution Unit square,viscosity.01,no-slip,psi*=8x²(1−x)²y²(1−y)²,u*=psi*_y,v*=−psi*_x,omega*=−Delta psi*. Construct s=u*omega*_x+v*omega*_y−nu*Delta omega* from the continuous vorticity PDE, qualified by independent tensor-coefficient differentiation. PDE wall vorticity uses the same Thom closure as the cavity without exact injection. Nonzero-Dirichlet Poisson/gradient for p_op=x²+y²+sin(pi*x)sin(pi*y) is a separate operator problem, not coupled flow or cavity pressure. Thom wall vorticity has first-order local truncation; publish observed shear rates without promising second order. Pressure is eliminated from streamfunction evolution, so a pressure gauge is inapplicable. The separate operator MMS does not verify cavity pressure, traction boundaries or MAC projection. Independent polynomial differentiation is distinct from comparison with an independent flow solver.",
                  "ja": "製造解 単位正方形・ν.01・滑りなし、ψ*=8x²(1−x)²y²(1−y)²、u*=ψ*y、v*=−ψ*x、ω*=−Δψ*。連続の渦度式からs=u*ω*x+v*ω*y−νΔω*を構成し、独立の係数行列微分と照合します。PDE計算の壁渦度はキャビティと同じThom式で、厳密値を注入しません。p_op=x²+y²+sinπx sinπyの非零Dirichlet Poisson・勾配は別の演算子問題で、流れに結合した圧力やキャビティ圧力ではありません。 Thomの壁渦度局所打切りは一次で、壁剪断の二次精度は主張せず観測次数を示します。流れ関数の発展では圧力を消去するためゲージは該当しません。圧力診断は独立した演算子製造問題であり、キャビティの圧力・応力境界やMAC射影の検証ではありません。多項式の別微分は独立な流体ソルバーとの比較とは区別します。"
                },
                "reference_kind": "manufactured",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-wall-mms-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-wall-mms-ja"
                }
              }
            ]
          },
          "id": "validation-wall-flow",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-wall-flow/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-wall-flow/"
        },
        "title": {
          "en": "Nonperiodic walls: cavity and manufactured flow",
          "ja": "非周期壁面：キャビティと製造解"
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
        "pointer": "/chapters/validation-wall-flow",
        "record_sha256": "1e423ac52f1c95d4346696fc6f79780b52c28e87da7bed5a813df2a90ae9edf7",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-wall-flow/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-wall-flow/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Nonperiodic walls: cavity and manufactured flow\". Linked methods: Centered spatial difference; Heun / SSPRK(2,2); D2Q9–BGK collision and streaming; Centered spatial difference; Heun / SSPRK(2,2); Centered spatial difference; Heun / SSPRK(2,2). Scope of linked resources: Advance vorticity transport with centered differences and Heun. Each stage solves−Delta_h psi=omega using a nonperiodic Dirichlet DST, then formsu=psi_y,v=−psi_x. Use local first-order Thom wall vorticity; this is an independent method, not Ghia CSI-MG or its higher-order wall formula. Linked equations: Incompressible Navier–Stokes; Isothermal lattice BGK; Forced incompressible flow and wall manufactured solutions; Forced incompressible flow and wall manufactured solutions; This execution’s formulation and conditions; Incompressible Navier–Stokes; This execution’s formulation and conditions. Scope of linked resources: Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity. Dimensionless unit square, viscosity.01, lid speed1, Re100. Top interior nodes haveu1; other walls and all four corners have zero velocity. Psi0 on every wall; initial interior vorticity0. Reapply Thom wall vorticity at every Heun stage. Linked references: Re100 lid-driven cavity — references and comparison conditions; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Manufactured incompressible flow with nonperiodic walls — references and comparison conditions; Wall manufactured solution: polynomial velocity and separate pressure operator; Ghia Re100: original finite-grid velocity centerlines; Wall manufactured solution: polynomial velocity and separate pressure operator; Re100 lid-driven cavity: Ghia centerline comparison — references and checks; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Nonperiodic wall MMS: velocity, shear and pressure operator — references and checks; Wall manufactured solution: polynomial velocity and separate pressure operator. Scope of linked resources: Freeze21 pytest checks and94group gates. Linearly interpolate to17points per velocity transcribed after direct visual reading of original TablesI/II, printed398–399. Require finest component maximum errors≤.03, refinement decrease and steady residual≤1e−7. Also check primary-vortex grid location from TableV, wall values, Poisson residual and discrete divergence. Linked code: Re100 lid-driven cavity: Ghia centerline comparison; LBM Re100 cavity: actual2D fields and Ghia centerlines; Nonperiodic wall MMS: velocity, shear and pressure operator. Scope of linked resources: March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence. Linked figures: Re100 lid-driven cavity; Manufactured incompressible flow with nonperiodic walls; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Nonperiodic walls: cavity and manufactured flow",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-wall-flow"
    },
    "coverage": "Resource metadata for chapter validation-wall-flow. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_wall_flow.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-wall-flow-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Nonperiodic walls: cavity and manufactured flow\". Linked methods: Centered spatial difference; Heun / SSPRK(2,2); D2Q9–BGK collision and streaming; Centered spatial difference; Heun / SSPRK(2,2); Centered spatial difference; Heun / SSPRK(2,2). Scope of linked resources: Advance vorticity transport with centered differences and Heun. Each stage solves−Delta_h psi=omega using a nonperiodic Dirichlet DST, then formsu=psi_y,v=−psi_x. Use local first-order Thom wall vorticity; this is an independent method, not Ghia CSI-MG or its higher-order wall formula. Linked equations: Incompressible Navier–Stokes; Isothermal lattice BGK; Forced incompressible flow and wall manufactured solutions; Forced incompressible flow and wall manufactured solutions; This execution’s formulation and conditions; Incompressible Navier–Stokes; This execution’s formulation and conditions. Scope of linked resources: Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity. Dimensionless unit square, viscosity.01, lid speed1, Re100. Top interior nodes haveu1; other walls and all four corners have zero velocity. Psi0 on every wall; initial interior vorticity0. Reapply Thom wall vorticity at every Heun stage. Linked references: Re100 lid-driven cavity — references and comparison conditions; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Manufactured incompressible flow with nonperiodic walls — references and comparison conditions; Wall manufactured solution: polynomial velocity and separate pressure operator; Ghia Re100: original finite-grid velocity centerlines; Wall manufactured solution: polynomial velocity and separate pressure operator; Re100 lid-driven cavity: Ghia centerline comparison — references and checks; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Nonperiodic wall MMS: velocity, shear and pressure operator — references and checks; Wall manufactured solution: polynomial velocity and separate pressure operator. Scope of linked resources: Freeze21 pytest checks and94group gates. Linearly interpolate to17points per velocity transcribed after direct visual reading of original TablesI/II, printed398–399. Require finest component maximum errors≤.03, refinement decrease and steady residual≤1e−7. Also check primary-vortex grid location from TableV, wall values, Poisson residual and discrete divergence. Linked code: Re100 lid-driven cavity: Ghia centerline comparison; LBM Re100 cavity: actual2D fields and Ghia centerlines; Nonperiodic wall MMS: velocity, shear and pressure operator. Scope of linked resources: March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence. Linked figures: Re100 lid-driven cavity; Manufactured incompressible flow with nonperiodic walls; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-wall-flow",
          "非周期壁面：キャビティと製造解",
          "Nonperiodic walls: cavity and manufactured flow",
          "nma-chapter-validation-wall-flow"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Nonperiodic walls: cavity and manufactured flow",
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
  "id": "nma-chapter-validation-wall-flow",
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
    "validation-wall-flow",
    "非周期壁面：キャビティと製造解",
    "Nonperiodic walls: cavity and manufactured flow",
    "nma-chapter-validation-wall-flow"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Nonperiodic walls: cavity and manufactured flow",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-wall-flow",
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

# Nonperiodic walls: cavity and manufactured flow

NaN metadata entry for the chapter "Nonperiodic walls: cavity and manufactured flow". Linked methods: Centered spatial difference; Heun / SSPRK(2,2); D2Q9–BGK collision and streaming; Centered spatial difference; Heun / SSPRK(2,2); Centered spatial difference; Heun / SSPRK(2,2). Scope of linked resources: Advance vorticity transport with centered differences and Heun. Each stage solves−Delta_h psi=omega using a nonperiodic Dirichlet DST, then formsu=psi_y,v=−psi_x. Use local first-order Thom wall vorticity; this is an independent method, not Ghia CSI-MG or its higher-order wall formula. Linked equations: Incompressible Navier–Stokes; Isothermal lattice BGK; Forced incompressible flow and wall manufactured solutions; Forced incompressible flow and wall manufactured solutions; This execution’s formulation and conditions; Incompressible Navier–Stokes; This execution’s formulation and conditions. Scope of linked resources: Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity. Dimensionless unit square, viscosity.01, lid speed1, Re100. Top interior nodes haveu1; other walls and all four corners have zero velocity. Psi0 on every wall; initial interior vorticity0. Reapply Thom wall vorticity at every Heun stage. Linked references: Re100 lid-driven cavity — references and comparison conditions; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Manufactured incompressible flow with nonperiodic walls — references and comparison conditions; Wall manufactured solution: polynomial velocity and separate pressure operator; Ghia Re100: original finite-grid velocity centerlines; Wall manufactured solution: polynomial velocity and separate pressure operator; Re100 lid-driven cavity: Ghia centerline comparison — references and checks; Ghia Re100: original finite-grid velocity centerlines; LBM Re100 cavity: actual2D fields and Ghia centerlines; Nonperiodic wall MMS: velocity, shear and pressure operator — references and checks; Wall manufactured solution: polynomial velocity and separate pressure operator. Scope of linked resources: Freeze21 pytest checks and94group gates. Linearly interpolate to17points per velocity transcribed after direct visual reading of original TablesI/II, printed398–399. Require finest component maximum errors≤.03, refinement decrease and steady residual≤1e−7. Also check primary-vortex grid location from TableV, wall values, Poisson residual and discrete divergence. Linked code: Re100 lid-driven cavity: Ghia centerline comparison; LBM Re100 cavity: actual2D fields and Ghia centerlines; Nonperiodic wall MMS: velocity, shear and pressure operator. Scope of linked resources: March a real nonperiodic 2D viscous incompressible solver to steady state on 17/33/65 node grids and compare against original Ghia centerlines. Retain streamlines, grid vortex center, true PDE residual and discrete divergence. Linked figures: Re100 lid-driven cavity; Manufactured incompressible flow with nonperiodic walls; Re100 lid-driven cavity: Ghia centerline comparison; Nonperiodic wall MMS: velocity, shear and pressure operator. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-wall-flow
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-wall-flow
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

非周期壁面：キャビティと製造解



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
