---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Lattice Boltzmann: collide, stream, recover fluid motion\". Linked methods: D2Q9–BGK collision and streaming; Guo forcing; D2Q9–BGK collision and streaming; D2Q9–BGK collision and streaming; Guo forcing; Half-way bounce-back. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Isothermal lattice BGK; Incompressible Navier–Stokes; Isothermal lattice BGK; Incompressible Navier–Stokes; Isothermal lattice BGK. Scope of linked resources: Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Lattice BGK is the computed model; incompressible Navier–Stokes supplies the low-Mach macroscopic decay comparison. Linked references: Viscous decay of a periodic shear wave — references and comparison conditions; Heat / Fourier-mode decay; Plane Poiseuille channel flow — references and comparison conditions; Viscous channel / Poiseuille. Scope of linked resources: For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model. Linked code: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; LBM Re100 cavity: actual2D fields and Ghia centerlines; Curved LBM annular Couette control: velocity,pressure andtorque; Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet; D2Q9–BGK collision and streaming — code and checks; Guo forcing — code and checks; Viscous decay of a periodic shear wave — code and validation status; Plane Poiseuille channel flow — code and validation status. Scope of linked resources: Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe. Linked figures: Viscous decay of a periodic shear wave; Plane Poiseuille channel flow. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "lattice-boltzmann",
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
      "en": "Lattice Boltzmann: collide, stream, recover fluid motion",
      "ja": "格子Boltzmann法：衝突、並進、流体運動の回復"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter lattice-boltzmann. See the original record for evidence and limitations."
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
        "id": "lattice-boltzmann",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "lbm-taylor-green",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity",
                  "ja": "LBM Taylor–Green渦：格子・刻み・Machの結合感度"
                },
                "note": {
                  "en": "Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe.",
                  "ja": "周期2Dの非線形渦を実際に時間発展し、連続解析場への速度・圧力・エネルギー誤差を保存します。amplitude感度と同格子のcoupled刻み感度も分けて示します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-taylor-green/?lang=ja"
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
                "id": "lbm-annular-couette-control",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "Curved LBM annular Couette control: velocity,pressure andtorque",
                  "ja": "曲面LBMの環状Couette制御：速度・圧力・torque"
                },
                "note": {
                  "en": "Compare true-circle quadratic Lagrange link interpolation andstair halfway against analytic rotating-inner-wall Navier–Stokes flow; anadditional control distinct fromcylinderwake.",
                  "ja": "実円弧交点の2次Lagrange補間とstair-halfwayを、回転内壁の解析Navier–Stokes場に比較します。円柱wakeとは別の追加制御です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-annular-couette-control/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-annular-couette-control/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "lbm-cylinder-re20",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet",
                  "ja": "LBMの実円柱Re20：Schäfer–Turek形状と明示出口"
                },
                "note": {
                  "en": "Evolve the full-length original2D-1channel andoff-center cylinder on twogrids,checking drag,lift,surface pressure difference,recirculation length andstationarity.",
                  "ja": "標準2D-1の全長channelと偏心円柱を実際に発展し、抗力・揚力・表面圧力差・再循環長と定常性を2格子で検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cylinder-re20/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lbm-cylinder-re20/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-d2q9-bgk",
                "method_ids": [
                  "d2q9-bgk"
                ],
                "name": {
                  "en": "D2Q9–BGK collision and streaming — code and checks",
                  "ja": "D2Q9–BGK衝突・並進：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-guo",
                "method_ids": [
                  "guo"
                ],
                "name": {
                  "en": "Guo forcing — code and checks",
                  "ja": "Guo外力：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/guo/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/guo/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-lbm-shear",
                "name": {
                  "en": "Viscous decay of a periodic shear wave — code and validation status",
                  "ja": "周期せん断波の粘性減衰：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=ja#code-ja"
                }
              },
              {
                "availability": "source",
                "id": "problem-channel-poiseuille",
                "name": {
                  "en": "Plane Poiseuille channel flow — code and validation status",
                  "ja": "平行平板Poiseuille流：コード・検証状況"
                },
                "note": {
                  "en": "Inspect the corresponding public checks and distribution conditions.",
                  "ja": "対応する公開検査と配布版の条件を確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "lbm-shear",
                "id": "bgk",
                "name": {
                  "en": "Isothermal lattice BGK",
                  "ja": "等温格子BGK"
                },
                "note": {
                  "en": "Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Lattice BGK is the computed model; incompressible Navier–Stokes supplies the low-Mach macroscopic decay comparison.",
                  "ja": "格子単位Δx=Δt=1の衝突・並進更新。D2Q9等温・低Mach数のせん断波とPoiseuille流を扱います。 格子BGKが計算モデル、非圧縮Navier–Stokesは低Mach数で比較する巨視的な減衰モデルです。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bgk-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bgk-ja"
                }
              },
              {
                "context_problem_id": "lbm-shear",
                "id": "navier-stokes",
                "name": {
                  "en": "Incompressible Navier–Stokes",
                  "ja": "非圧縮Navier–Stokes"
                },
                "note": {
                  "en": "Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity. Lattice BGK is the computed model; incompressible Navier–Stokes supplies the low-Mach macroscopic decay comparison.",
                  "ja": "一定密度・粘性の代表形。周期2D MAC射影・Taylor–Green渦に加え、圧力を消去する非周期Re100キャビティを別配布で検証します。 格子BGKが計算モデル、非圧縮Navier–Stokesは低Mach数で比較する巨視的な減衰モデルです。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#navier-stokes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#navier-stokes-ja"
                }
              },
              {
                "context_problem_id": "channel-poiseuille",
                "id": "bgk",
                "name": {
                  "en": "Isothermal lattice BGK",
                  "ja": "等温格子BGK"
                },
                "note": {
                  "en": "Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Links the lattice-BGK/body-force/halfway-wall calculation to its macroscopic steady incompressible channel solution.",
                  "ja": "格子単位Δx=Δt=1の衝突・並進更新。D2Q9等温・低Mach数のせん断波とPoiseuille流を扱います。 格子BGK・体積力・半格子壁を使う計算と、巨視的な定常非圧縮流路解を結びます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bgk-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bgk-ja"
                }
              },
              {
                "context_problem_id": "channel-poiseuille",
                "id": "navier-stokes",
                "name": {
                  "en": "Incompressible Navier–Stokes",
                  "ja": "非圧縮Navier–Stokes"
                },
                "note": {
                  "en": "Representative constant-density/viscosity flow. In addition to periodic2D MAC projection/Taylor–Green, a separate release verifies a pressure-eliminated nonperiodic Re100 cavity. Links the lattice-BGK/body-force/halfway-wall calculation to its macroscopic steady incompressible channel solution.",
                  "ja": "一定密度・粘性の代表形。周期2D MAC射影・Taylor–Green渦に加え、圧力を消去する非周期Re100キャビティを別配布で検証します。 格子BGK・体積力・半格子壁を使う計算と、巨視的な定常非圧縮流路解を結びます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#navier-stokes-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#navier-stokes-ja"
                }
              },
              {
                "id": "bgk",
                "name": {
                  "en": "Isothermal lattice BGK",
                  "ja": "等温格子BGK"
                },
                "note": {
                  "en": "Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow.",
                  "ja": "格子単位Δx=Δt=1の衝突・並進更新。D2Q9等温・低Mach数のせん断波とPoiseuille流を扱います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#bgk-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#bgk-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "lbm-shear",
                "image": {
                  "caption": {
                    "en": "Stored shear amplitudes and viscous-decay reference.",
                    "ja": "保存済みせん断波振幅と粘性減衰の参照値。"
                  },
                  "height": 494,
                  "sha256": "5421c2ce7f4a7882b35d0c16742c8aa4f1efb0062096bbb597e8be4f24aa8712",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/lbm-shear.png",
                  "width": 832
                },
                "name": {
                  "en": "Viscous decay of a periodic shear wave",
                  "ja": "周期せん断波の粘性減衰"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=ja"
                }
              },
              {
                "id": "channel-poiseuille",
                "image": {
                  "caption": {
                    "en": "Stored half-way-wall Poiseuille velocity profile and reference.",
                    "ja": "保存済み半格子壁Poiseuille速度分布と参照値。"
                  },
                  "height": 494,
                  "sha256": "b660e19b000519cd226ae544c25a716a2a943df34a7e3865c6fe5918ab7a6a8b",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/channel-poiseuille.png",
                  "width": 832
                },
                "name": {
                  "en": "Plane Poiseuille channel flow",
                  "ja": "平行平板Poiseuille流"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "d2q9-bgk",
                "name": {
                  "en": "D2Q9–BGK collision and streaming",
                  "ja": "D2Q9–BGK衝突・並進"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=ja"
                }
              },
              {
                "id": "guo",
                "name": {
                  "en": "Guo forcing",
                  "ja": "Guo外力"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/guo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/guo/?lang=ja"
                }
              },
              {
                "context_problem_id": "lbm-shear",
                "id": "d2q9-bgk",
                "name": {
                  "en": "D2Q9–BGK collision and streaming",
                  "ja": "D2Q9–BGK衝突・並進"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=ja"
                }
              },
              {
                "context_problem_id": "channel-poiseuille",
                "id": "d2q9-bgk",
                "name": {
                  "en": "D2Q9–BGK collision and streaming",
                  "ja": "D2Q9–BGK衝突・並進"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/d2q9-bgk/?lang=ja"
                }
              },
              {
                "context_problem_id": "channel-poiseuille",
                "id": "guo",
                "name": {
                  "en": "Guo forcing",
                  "ja": "Guo外力"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/guo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/guo/?lang=ja"
                }
              },
              {
                "context_problem_id": "channel-poiseuille",
                "id": "bounce-back",
                "name": {
                  "en": "Half-way bounce-back",
                  "ja": "中間壁バウンスバック"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/bounce-back/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-lbm-shear",
                "name": {
                  "en": "Viscous decay of a periodic shear wave — references and comparison conditions",
                  "ja": "周期せん断波の粘性減衰：参照・比較条件"
                },
                "note": {
                  "en": "For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model.",
                  "ja": "低Mach数の周期せん断波について、粘性Fourier減衰から測定した粘性と収束を確認します。熱方程式の参照カードは同型の減衰の関連例です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lbm-shear/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "lbm-shear",
                "id": "sine-heat",
                "name": {
                  "en": "Heat / Fourier-mode decay",
                  "ja": "熱拡散／Fourierモードの減衰"
                },
                "note": {
                  "en": "Analytic reference Periodic unit interval; viscosity 0.02. Linear viscous shear decay and scalar heat modes have the same form, but LBM lattice units, wavenumber and viscosity differ from the card’s ν=0.02.",
                  "ja": "解析解 単位区間の周期境界、拡散係数0.02。 周期せん断速度の線形粘性減衰とスカラー熱モードは同型ですが、LBMの格子単位・波数・粘性と参照カードのν=0.02は異なります。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-sine-heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-sine-heat-ja"
                }
              },
              {
                "id": "problem-channel-poiseuille",
                "name": {
                  "en": "Plane Poiseuille channel flow — references and comparison conditions",
                  "ja": "平行平板Poiseuille流：参照・比較条件"
                },
                "note": {
                  "en": "The analytic standard is the lattice-unit parabola with halfway bounce-back walls and Guo body forcing. The library unit-width channel with G=1 uses a different length and drive.",
                  "ja": "半格子bounce-back壁とGuo体積力を使う格子単位の放物線速度が解析基準です。参照解一覧の単位幅・G=1の流路とは駆動力と長さが異なります。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/channel-poiseuille/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "channel-poiseuille",
                "id": "poiseuille",
                "name": {
                  "en": "Viscous channel / Poiseuille",
                  "ja": "粘性チャネル／Poiseuille流"
                },
                "note": {
                  "en": "Analytic reference Fully developed planar steady channel, no slip, unit density; −dp/dx=G or body acceleration G. Both have parabolic profiles, but the computation uses lattice height ny and forcing for peak speed 0.01; the card uses unit width, G=1 and ν=0.1.",
                  "ja": "解析解 十分に発達した平面定常チャネル、no-slip、単位密度。−dp/dx=G、または体積力加速度G。 放物線形は共通ですが、計算は格子幅ny・目標最大速度0.01に応じた体積力、カードは単位幅・G=1・ν=0.1です。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-poiseuille-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-poiseuille-ja"
                }
              }
            ]
          },
          "id": "lattice-boltzmann",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/lattice-boltzmann/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/lattice-boltzmann/"
        },
        "title": {
          "en": "Lattice Boltzmann: collide, stream, recover fluid motion",
          "ja": "格子Boltzmann法：衝突、並進、流体運動の回復"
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
        "pointer": "/chapters/lattice-boltzmann",
        "record_sha256": "afb9ec54490b7e81d66b3f06f971963b7f75eacaa24e4e32f9f6411b13c6b886",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/lattice-boltzmann/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/lattice-boltzmann/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Lattice Boltzmann: collide, stream, recover fluid motion\". Linked methods: D2Q9–BGK collision and streaming; Guo forcing; D2Q9–BGK collision and streaming; D2Q9–BGK collision and streaming; Guo forcing; Half-way bounce-back. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Isothermal lattice BGK; Incompressible Navier–Stokes; Isothermal lattice BGK; Incompressible Navier–Stokes; Isothermal lattice BGK. Scope of linked resources: Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Lattice BGK is the computed model; incompressible Navier–Stokes supplies the low-Mach macroscopic decay comparison. Linked references: Viscous decay of a periodic shear wave — references and comparison conditions; Heat / Fourier-mode decay; Plane Poiseuille channel flow — references and comparison conditions; Viscous channel / Poiseuille. Scope of linked resources: For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model. Linked code: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; LBM Re100 cavity: actual2D fields and Ghia centerlines; Curved LBM annular Couette control: velocity,pressure andtorque; Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet; D2Q9–BGK collision and streaming — code and checks; Guo forcing — code and checks; Viscous decay of a periodic shear wave — code and validation status; Plane Poiseuille channel flow — code and validation status. Scope of linked resources: Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe. Linked figures: Viscous decay of a periodic shear wave; Plane Poiseuille channel flow. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Lattice Boltzmann: collide, stream, recover fluid motion",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-lattice-boltzmann"
    },
    "coverage": "Resource metadata for chapter lattice-boltzmann. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_lattice_boltzmann.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-lattice-boltzmann-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Lattice Boltzmann: collide, stream, recover fluid motion\". Linked methods: D2Q9–BGK collision and streaming; Guo forcing; D2Q9–BGK collision and streaming; D2Q9–BGK collision and streaming; Guo forcing; Half-way bounce-back. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Isothermal lattice BGK; Incompressible Navier–Stokes; Isothermal lattice BGK; Incompressible Navier–Stokes; Isothermal lattice BGK. Scope of linked resources: Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Lattice BGK is the computed model; incompressible Navier–Stokes supplies the low-Mach macroscopic decay comparison. Linked references: Viscous decay of a periodic shear wave — references and comparison conditions; Heat / Fourier-mode decay; Plane Poiseuille channel flow — references and comparison conditions; Viscous channel / Poiseuille. Scope of linked resources: For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model. Linked code: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; LBM Re100 cavity: actual2D fields and Ghia centerlines; Curved LBM annular Couette control: velocity,pressure andtorque; Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet; D2Q9–BGK collision and streaming — code and checks; Guo forcing — code and checks; Viscous decay of a periodic shear wave — code and validation status; Plane Poiseuille channel flow — code and validation status. Scope of linked resources: Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe. Linked figures: Viscous decay of a periodic shear wave; Plane Poiseuille channel flow. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "lattice-boltzmann",
          "格子Boltzmann法：衝突、並進、流体運動の回復",
          "Lattice Boltzmann: collide, stream, recover fluid motion",
          "nma-chapter-lattice-boltzmann"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Lattice Boltzmann: collide, stream, recover fluid motion",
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
  "id": "nma-chapter-lattice-boltzmann",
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
    "lattice-boltzmann",
    "格子Boltzmann法：衝突、並進、流体運動の回復",
    "Lattice Boltzmann: collide, stream, recover fluid motion",
    "nma-chapter-lattice-boltzmann"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Lattice Boltzmann: collide, stream, recover fluid motion",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-lattice-boltzmann",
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

# Lattice Boltzmann: collide, stream, recover fluid motion

NaN metadata entry for the chapter "Lattice Boltzmann: collide, stream, recover fluid motion". Linked methods: D2Q9–BGK collision and streaming; Guo forcing; D2Q9–BGK collision and streaming; D2Q9–BGK collision and streaming; Guo forcing; Half-way bounce-back. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Isothermal lattice BGK; Incompressible Navier–Stokes; Isothermal lattice BGK; Incompressible Navier–Stokes; Isothermal lattice BGK. Scope of linked resources: Collision/streaming in lattice units Δx=Δt=1. Examples cover D2Q9 isothermal low-Mach shear waves and Poiseuille flow. Lattice BGK is the computed model; incompressible Navier–Stokes supplies the low-Mach macroscopic decay comparison. Linked references: Viscous decay of a periodic shear wave — references and comparison conditions; Heat / Fourier-mode decay; Plane Poiseuille channel flow — references and comparison conditions; Viscous channel / Poiseuille. Scope of linked resources: For a low-Mach periodic shear wave, infer viscosity from Fourier decay and check refinement. The heat reference card is a related scalar decay model. Linked code: LBM Taylor–Green vortex: coupled grid/time/Mach sensitivity; LBM Re100 cavity: actual2D fields and Ghia centerlines; Curved LBM annular Couette control: velocity,pressure andtorque; Actual LBM cylinderRe20: Schäfer–Turek geometry anddeclared outlet; D2Q9–BGK collision and streaming — code and checks; Guo forcing — code and checks; Viscous decay of a periodic shear wave — code and validation status; Plane Poiseuille channel flow — code and validation status. Scope of linked resources: Evolve a nonlinear periodic2D vortex and save velocity/pressure/energy errors against the continuous analytic field. Distinguish amplitude probes from a fixed-grid coupled-step probe. Linked figures: Viscous decay of a periodic shear wave; Plane Poiseuille channel flow. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-lattice-boltzmann
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/lattice-boltzmann
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

格子Boltzmann法：衝突、並進、流体運動の回復



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
