---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Non-equilibrium radiation: distinct diffusion and transport\". Linked methods: Radiation transport and moment methods; Backward Euler; Radiation transport and moment methods; Upwind finite differences; Heun / SSPRK(2,2); Radiation transport and moment methods; Backward Euler; Upwind finite differences; Heun / SSPRK(2,2). Scope of linked resources: Conservative FV/backwardEuler with opposite exchange sources coupled by a shared Schur complement and Robin half-cell resistance beta+h/2. Analytic nonunitepsilon.25/2controls exercise the same exchange operators. Linked equations: Su–Olson1996 non-equilibrium diffusion and material exchange; Static grey radiative transfer,scattering and linear exchange; Heat / diffusion equation; Static grey radiative transfer,scattering and linear exchange; Su–Olson1996 non-equilibrium diffusion and material exchange; This execution’s formulation and conditions; This execution’s formulation and conditions; Heat / diffusion equation. Scope of linked resources: x=sqrt(3)kappa*z,distinct from x=kappa*z in1997 transport. Boundary data and references remain separate; non-unit-epsilon closed cells are separate controls. Nondimensionalepsilon1,x0..16,initialu=v0,leftRobin inflow/right0;128/256/512cells plus half-step/domain24probes. Linked references: Su–Olson1996 non-equilibrium diffusion — references and comparison conditions; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport with an independently published analytical table — references and comparison conditions; Su–Olson transport: primary2023author-provided analytical benchmark data; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport: primary2023author-provided analytical benchmark data; Su–Olson1996 non-equilibrium diffusion — references and checks; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport with an independently published analytical table — references and checks; Su–Olson transport: primary2023author-provided analytical benchmark data. Scope of linked resources: The independent54check reference study is shared with transport. Five primary runs separate u/vreferenceerror,all-step capacity-weighted budgets/positivity,time and finite-domain sensitivity. Linked code: Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table. Scope of linked resources: Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals. Linked figures: Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-radiation-matter",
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
      "en": "Non-equilibrium radiation: distinct diffusion and transport",
      "ja": "非平衡輻射：拡散と輸送を分ける"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-radiation-matter. See the original record for evidence and limitations."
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
        "id": "validation-radiation-matter",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "su-olson-diffusion1996",
                "method_ids": [
                  "radiation-transport",
                  "backward-euler"
                ],
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion",
                  "ja": "Su–Olson1996非平衡拡散"
                },
                "note": {
                  "en": "Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals.",
                  "ja": "実際の輻射・物質2場とMarshak境界を進め、固定版ExactPackの独立積分参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "su-olson-transport1997",
                "method_ids": [
                  "radiation-transport",
                  "upwind",
                  "heun"
                ],
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較"
                },
                "note": {
                  "en": "Evolve actual signed-angle transport/material exchange and compare with pinned analytical benchmark tables provided by the2023primary author.",
                  "ja": "物質交換を含む実際の正負角度輸送を進め、2023原著者公開の解析benchmark表と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "su-olson-diffusion1996",
                "id": "non-equilibrium-diffusion-exchange",
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion and material exchange",
                  "ja": "Su–Olson1996の非平衡拡散・物質交換"
                },
                "note": {
                  "en": "x=sqrt(3)kappa*z,distinct from x=kappa*z in1997 transport. Boundary data and references remain separate; non-unit-epsilon closed cells are separate controls. Nondimensionalepsilon1,x0..16,initialu=v0,leftRobin inflow/right0;128/256/512cells plus half-step/domain24probes.",
                  "ja": "x=√3κz。1997輸送のx=κzとは規格化も境界・参照も分けます。非単位epsilonの閉セル検査を別に行います。 無次元ε1、区間[0,16]、初期u=v0、左Robin入射、右0。128/256/512セルと時間半減・区間24probe。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#non-equilibrium-diffusion-exchange-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#non-equilibrium-diffusion-exchange-ja"
                }
              },
              {
                "context_problem_id": "su-olson-transport1997",
                "id": "static-grey-transfer",
                "name": {
                  "en": "Static grey radiative transfer,scattering and linear exchange",
                  "ja": "静止媒質の灰色輻射輸送・散乱・線形交換"
                },
                "note": {
                  "en": "Use a normalized angular mean. Material exchange is evolved in the1997 transport example and periodic Fourier controls. The1997 optical coordinates give a unit exchange coefficient; physical-coordinate controls multiply both exchange terms by kappa. The main benchmark uses1997-type radiation/material transport. The heat equation is a limiting companion for separate periodic Fourier controls with E approximately V and diffusivity1/[3kappa(epsilon+1)],not the1996Marshak boundary problem or an exact solution of full transport.",
                  "ja": "正規化した角度平均を使います。物質交換は1997輸送例と周期Fourier比較で進めます。1997の光学座標では係数1、物理座標の比較ではκを輻射・物質の両交換項に掛けます。 主検証は1997型の輻射輸送・物質交換です。熱・拡散方程式への関連は、別の周期Fourier制御におけるE約V、拡散係数1/[3κ(ε+1)]の極限に限ります。1996Marshak境界や輸送全体の厳密解とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#static-grey-transfer-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#static-grey-transfer-ja"
                }
              },
              {
                "context_problem_id": "su-olson-transport1997",
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries. The main benchmark uses1997-type radiation/material transport. The heat equation is a limiting companion for separate periodic Fourier controls with E approximately V and diffusivity1/[3kappa(epsilon+1)],not the1996Marshak boundary problem or an exact solution of full transport.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。 主検証は1997型の輻射輸送・物質交換です。熱・拡散方程式への関連は、別の周期Fourier制御におけるE約V、拡散係数1/[3κ(ε+1)]の極限に限ります。1996Marshak境界や輸送全体の厳密解とは区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              },
              {
                "id": "static-grey-transfer",
                "name": {
                  "en": "Static grey radiative transfer,scattering and linear exchange",
                  "ja": "静止媒質の灰色輻射輸送・散乱・線形交換"
                },
                "note": {
                  "en": "Use a normalized angular mean. Material exchange is evolved in the1997 transport example and periodic Fourier controls. The1997 optical coordinates give a unit exchange coefficient; physical-coordinate controls multiply both exchange terms by kappa.",
                  "ja": "正規化した角度平均を使います。物質交換は1997輸送例と周期Fourier比較で進めます。1997の光学座標では係数1、物理座標の比較ではκを輻射・物質の両交換項に掛けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#static-grey-transfer-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#static-grey-transfer-ja"
                }
              },
              {
                "id": "non-equilibrium-diffusion-exchange",
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion and material exchange",
                  "ja": "Su–Olson1996の非平衡拡散・物質交換"
                },
                "note": {
                  "en": "x=sqrt(3)kappa*z,distinct from x=kappa*z in1997 transport. Boundary data and references remain separate; non-unit-epsilon closed cells are separate controls.",
                  "ja": "x=√3κz。1997輸送のx=κzとは規格化も境界・参照も分けます。非単位epsilonの閉セル検査を別に行います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#non-equilibrium-diffusion-exchange-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#non-equilibrium-diffusion-exchange-ja"
                }
              },
              {
                "id": "formulation-su-olson-diffusion1996",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Conservative FV/backwardEuler with opposite exchange sources coupled by a shared Schur complement and Robin half-cell resistance beta+h/2. Analytic nonunitepsilon.25/2controls exercise the same exchange operators.",
                  "ja": "保存的FVと後退Euler。輻射物質の反対sourceを同じSchur補元で結合し、Robinのβ+h/2半セル抵抗を用います。ε.25/2の同じ交換operatorも解析検査します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en#su-olson-diffusion1996-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja#su-olson-diffusion1996-ja-algorithm"
                }
              },
              {
                "id": "formulation-su-olson-transport1997",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Full signed-angle upwind FV/SSPRK2 advancesIandV. WithI=2U,E=halfangularintegral,the weightedbudgetisepsilonE+V;nodiffusionsubstitution. Only the thick-limit control constructs the same upwind operator from actual real cos/sin responses and evolves one Fourier mode by an exact-time matrix exponential.",
                  "ja": "全方向の風上FVとSSPRK2でIとVを実進行。I=2U、E=半角積分、εE+Vの収支を追跡し、拡散への置換はしません。 厚い極限制御だけは同じ風上演算子を実cos/sin応答から構成し、単一モードを行列指数で時間厳密に進めます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en#su-olson-transport1997-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja#su-olson-transport1997-ja-algorithm"
                }
              },
              {
                "id": "heat",
                "name": {
                  "en": "Heat / diffusion equation",
                  "ja": "熱・拡散方程式"
                },
                "note": {
                  "en": "A representative constant-diffusivity form: mode decay, time integration and boundaries.",
                  "ja": "一定拡散係数νの代表形。モードの減衰、時間積分、境界条件へ。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#heat-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#heat-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "su-olson-diffusion1996",
                "image": {
                  "caption": {
                    "en": "Scientific preview from the actual saved numerical fields.",
                    "ja": "保存した実計算場の科学プレビュー。"
                  },
                  "height": 568,
                  "sha256": "88eb23f634971127b70e93f6a373937d45e1701807685268223f850fb3a7dceb",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996-preview.png",
                  "width": 1098
                },
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion",
                  "ja": "Su–Olson1996非平衡拡散"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-diffusion1996/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-diffusion1996/?lang=ja"
                }
              },
              {
                "id": "su-olson-transport1997",
                "image": {
                  "caption": {
                    "en": "Scientific preview from the actual saved numerical fields.",
                    "ja": "保存した実計算場の科学プレビュー。"
                  },
                  "height": 568,
                  "sha256": "00ed0c00d9a00b8c994b9aede72db9659dd505b5fecc12fa3b819471e7015dc8",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997-preview.png",
                  "width": 1098
                },
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-transport1997/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-transport1997/?lang=ja"
                }
              },
              {
                "id": "su-olson-diffusion1996",
                "image": {
                  "caption": {
                    "en": "Su–Olson1996 non-equilibrium diffusion: saved validation figure for this execution.",
                    "ja": "Su–Olson1996非平衡拡散：この実行例の保存済み検証図。"
                  },
                  "height": 1111,
                  "kind": "case-validation",
                  "sha256": "964157f16d93c4ac4c67a3301874b08ca2a7ee4f351a59746f5402a57c7bf0bb",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996.png",
                  "width": 1625
                },
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion",
                  "ja": "Su–Olson1996非平衡拡散"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "su-olson-diffusion1996",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996.png"
                }
              },
              {
                "id": "su-olson-transport1997",
                "image": {
                  "caption": {
                    "en": "Su–Olson transport with an independently published analytical table: saved validation figure for this execution.",
                    "ja": "Su–Olson1997角度輸送の独立公開表比較：この実行例の保存済み検証図。"
                  },
                  "height": 1111,
                  "kind": "case-validation",
                  "sha256": "2a240064c614ffa562b0e0c48a0cfa3f19a748d9286bed484eccc95e03a1fb75",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997.png",
                  "width": 1625
                },
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "su-olson-transport1997",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "su-olson-diffusion1996",
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "note": {
                  "en": "Conservative FV/backwardEuler with opposite exchange sources coupled by a shared Schur complement and Robin half-cell resistance beta+h/2. Analytic nonunitepsilon.25/2controls exercise the same exchange operators.",
                  "ja": "保存的FVと後退Euler。輻射物質の反対sourceを同じSchur補元で結合し、Robinのβ+h/2半セル抵抗を用います。ε.25/2の同じ交換operatorも解析検査します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              },
              {
                "context_problem_id": "su-olson-diffusion1996",
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "note": {
                  "en": "Conservative FV/backwardEuler with opposite exchange sources coupled by a shared Schur complement and Robin half-cell resistance beta+h/2. Analytic nonunitepsilon.25/2controls exercise the same exchange operators.",
                  "ja": "保存的FVと後退Euler。輻射物質の反対sourceを同じSchur補元で結合し、Robinのβ+h/2半セル抵抗を用います。ε.25/2の同じ交換operatorも解析検査します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "su-olson-transport1997",
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "note": {
                  "en": "Full signed-angle upwind FV/SSPRK2 advancesIandV. WithI=2U,E=halfangularintegral,the weightedbudgetisepsilonE+V;nodiffusionsubstitution. Only the thick-limit control constructs the same upwind operator from actual real cos/sin responses and evolves one Fourier mode by an exact-time matrix exponential.",
                  "ja": "全方向の風上FVとSSPRK2でIとVを実進行。I=2U、E=半角積分、εE+Vの収支を追跡し、拡散への置換はしません。 厚い極限制御だけは同じ風上演算子を実cos/sin応答から構成し、単一モードを行列指数で時間厳密に進めます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              },
              {
                "context_problem_id": "su-olson-transport1997",
                "id": "upwind",
                "name": {
                  "en": "Upwind finite differences",
                  "ja": "風上差分（upwind）"
                },
                "note": {
                  "en": "Full signed-angle upwind FV/SSPRK2 advancesIandV. WithI=2U,E=halfangularintegral,the weightedbudgetisepsilonE+V;nodiffusionsubstitution. Only the thick-limit control constructs the same upwind operator from actual real cos/sin responses and evolves one Fourier mode by an exact-time matrix exponential.",
                  "ja": "全方向の風上FVとSSPRK2でIとVを実進行。I=2U、E=半角積分、εE+Vの収支を追跡し、拡散への置換はしません。 厚い極限制御だけは同じ風上演算子を実cos/sin応答から構成し、単一モードを行列指数で時間厳密に進めます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja"
                }
              },
              {
                "context_problem_id": "su-olson-transport1997",
                "id": "heun",
                "name": {
                  "en": "Heun / SSPRK(2,2)",
                  "ja": "Heun法／SSPRK(2,2)"
                },
                "note": {
                  "en": "Full signed-angle upwind FV/SSPRK2 advancesIandV. WithI=2U,E=halfangularintegral,the weightedbudgetisepsilonE+V;nodiffusionsubstitution. Only the thick-limit control constructs the same upwind operator from actual real cos/sin responses and evolves one Fourier mode by an exact-time matrix exponential.",
                  "ja": "全方向の風上FVとSSPRK2でIとVを実進行。I=2U、E=半角積分、εE+Vの収支を追跡し、拡散への置換はしません。 厚い極限制御だけは同じ風上演算子を実cos/sin応答から構成し、単一モードを行列指数で時間厳密に進めます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/heun/?lang=ja"
                }
              },
              {
                "id": "radiation-transport",
                "name": {
                  "en": "Radiation transport and moment methods",
                  "ja": "輻射輸送・モーメント法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/radiation-transport/?lang=ja"
                }
              },
              {
                "id": "backward-euler",
                "name": {
                  "en": "Backward Euler",
                  "ja": "後退Euler法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/backward-euler/?lang=ja"
                }
              },
              {
                "id": "upwind",
                "name": {
                  "en": "Upwind finite differences",
                  "ja": "風上差分（upwind）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/upwind/?lang=ja"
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
                "id": "problem-su-olson-diffusion1996",
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion — references and comparison conditions",
                  "ja": "Su–Olson1996非平衡拡散：参照・比較条件"
                },
                "note": {
                  "en": "The independent54check reference study is shared with transport. Five primary runs separate u/vreferenceerror,all-step capacity-weighted budgets/positivity,time and finite-domain sensitivity.",
                  "ja": "独立参照54項目を輸送ケースと共有して資格済み。5主計算で独立u/v誤差、全stepの容量重み収支・正値、時間・有限領域差を分離します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-diffusion1996/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-diffusion1996/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "su-olson-diffusion1996",
                "id": "su-olson-diffusion1996",
                "name": {
                  "en": "Su–Olson1996 diffusion: pinned independent integral evaluator",
                  "ja": "Su–Olson1996拡散：固定版の独立積分評価関数"
                },
                "note": {
                  "en": "Semi-analytic reference Half-space Marshak diffusion with zero initial radiation/material variables and epsilon1. Direct dimensionless evaluator; no ambiguous physical mass-opacity wrapper convention. This1996diffusion model is distinct from1997angular transport. Original paper fulltext unread;officialsoftware selected values qualified. Direct dimensionless functions avoid ambiguous mass-opacity physical-wrapper units.",
                  "ja": "半解析解 初期の輻射・物質変数が0、ε=1の半無限Marshak拡散です。無次元評価関数を直接用い、物理単位の質量吸収係数ラッパーに起因する曖昧な規約は持ち込みません。 1996拡散であり1997角度輸送とは別です。原典本文は未読、公式ソフトの選択値を資格。物理単位の質量opacity解釈は使わず無次元関数を直接参照します。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-su-olson-diffusion1996-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-su-olson-diffusion1996-ja"
                }
              },
              {
                "id": "problem-su-olson-transport1997",
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table — references and comparison conditions",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較：参照・比較条件"
                },
                "note": {
                  "en": "Fiveprimaryrunsseparatespace,32/64angles,timeandindependentW/Verrors. Finite/causalzero/homogeneousanalyticsource normalization oftheprovidedtableswerequalifiedbeforemain. A matched-IC/BC/source control separates FV-space,angular and continuum-limit errors against independent continuum angular matrices and analytic diffusion;141 reference checks use GL64/128,exact nonunit-capacity k0 exchange and independent DOP853 before primary mode evaluation.",
                  "ja": "5主計算で空間・32/64角・時間差と独立W/V誤差を分けます。参照表の有限性・因果零・一様解析source極限はmain前に資格済みです。 同じ初期・境界・sourceで別の連続空間角度行列と解析拡散極限を比較し、空間・角度・連続体極限誤差を分離。GL64/128、非単位容量の一様厳密解、独立DOP853で新参照141項目を先に資格します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-transport1997/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/su-olson-transport1997/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "su-olson-transport1997",
                "id": "su-olson-transport1997",
                "name": {
                  "en": "Su–Olson transport: primary2023author-provided analytical benchmark data",
                  "ja": "Su–Olson輸送：2023著者公開の独立解析ベンチマーク表"
                },
                "note": {
                  "en": "Finite-grid numerical reference Infinite symmetric1D angular transport/material exchange,epsilon1,no elastic scattering,cold initial state. Source Q1 for |x|<.5 and0<tau<10. Primary half-domain uses reflecting left and distant incoming-vacuum right; comparison times precede boundary influence. A separate matched periodic cell-mean companion uses physical x in [0,2*pi), c=epsilon=1, kappa4/8/16, N128/512/2048, Q0, initial I=V=1+.1cos(x), and t=kappa*s for s=0,.0625,.125,.25. Its IC/BC/source differ from the source-driven1997 benchmark; the FV, continuum-angular and diffusion comparisons within this companion use matched inputs. No direct original1997fulltext/tablecomparison claim. TheauthorREADMEdoesnotstate transcriptionversusregeneration. Source-offprofiles,generalscattering,globalcontinuumerrorandangularorderarenotcertified. The addition is a resolved N~kappa^2 semidiscrete periodic control,not fixed-grid AP or an SSPRK2 diffusion-time order certificate. Initial F0 versus nonzero Fick flux is retained;limit gates use final s=.25 only. SciPy sparse expm_multiply is shared;DOP853 qualifies the reference propagator.",
                  "ja": "有限格子の数値参照 無限領域の対称1次元角度輸送と物質交換で、ε=1、弾性散乱なし、低温の零初期状態です。Q=1を|x|<0.5、0<τ<10に与えます。主計算は左反射・十分遠い右入射真空の半領域で、比較時刻は境界の影響前です。別の同条件比較用の周期セル平均制御は、物理座標x∈[0,2π)、c=ε=1、κ=4/8/16、N=128/512/2048、Q=0、初期I=V=1+0.1cos(x)、s=0/.0625/.125/.25に対するt=κsを用います。この制御は1997のsource駆動問題とは初期・境界・sourceが異なり、制御内のFV・連続角度参照・拡散比較に同じ入力を用います。 原1997本文・原表と直接照合したとはしません。公開表の転記か再生成かは著者READMEに未記載。source停止後、一般散乱、全時空間の連続体誤差や角度次数は未認証です。 この追加はκhを解像したN∝κ²の半離散周期制御で、固定格子AP性や主SSPRK2の拡散時間次数を認証しません。初期F0と非零Fick流束の初期層を保持し、極限判定は最終s=.25のみ。両行列伝播にSciPy sparse expm_multiplyを共有し、DOP853照合は参照伝播器の資格です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-su-olson-transport1997-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-su-olson-transport1997-ja"
                }
              },
              {
                "id": "su-olson-diffusion1996",
                "name": {
                  "en": "Su–Olson1996 diffusion: pinned independent integral evaluator",
                  "ja": "Su–Olson1996拡散：固定版の独立積分評価関数"
                },
                "note": {
                  "en": "Semi-analytic reference Half-space Marshak diffusion with zero initial radiation/material variables and epsilon1. Direct dimensionless evaluator; no ambiguous physical mass-opacity wrapper convention.",
                  "ja": "半解析解 初期の輻射・物質変数が0、ε=1の半無限Marshak拡散です。無次元評価関数を直接用い、物理単位の質量吸収係数ラッパーに起因する曖昧な規約は持ち込みません。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-su-olson-diffusion1996-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-su-olson-diffusion1996-ja"
                }
              },
              {
                "id": "su-olson-transport1997",
                "name": {
                  "en": "Su–Olson transport: primary2023author-provided analytical benchmark data",
                  "ja": "Su–Olson輸送：2023著者公開の独立解析ベンチマーク表"
                },
                "note": {
                  "en": "Finite-grid numerical reference Infinite symmetric1D angular transport/material exchange,epsilon1,no elastic scattering,cold initial state. Source Q1 for |x|<.5 and0<tau<10. Primary half-domain uses reflecting left and distant incoming-vacuum right; comparison times precede boundary influence. A separate matched periodic cell-mean companion uses physical x in [0,2*pi), c=epsilon=1, kappa4/8/16, N128/512/2048, Q0, initial I=V=1+.1cos(x), and t=kappa*s for s=0,.0625,.125,.25. Its IC/BC/source differ from the source-driven1997 benchmark; the FV, continuum-angular and diffusion comparisons within this companion use matched inputs.",
                  "ja": "有限格子の数値参照 無限領域の対称1次元角度輸送と物質交換で、ε=1、弾性散乱なし、低温の零初期状態です。Q=1を|x|<0.5、0<τ<10に与えます。主計算は左反射・十分遠い右入射真空の半領域で、比較時刻は境界の影響前です。別の同条件比較用の周期セル平均制御は、物理座標x∈[0,2π)、c=ε=1、κ=4/8/16、N=128/512/2048、Q=0、初期I=V=1+0.1cos(x)、s=0/.0625/.125/.25に対するt=κsを用います。この制御は1997のsource駆動問題とは初期・境界・sourceが異なり、制御内のFV・連続角度参照・拡散比較に同じ入力を用います。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-su-olson-transport1997-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-su-olson-transport1997-ja"
                }
              },
              {
                "id": "validation-su-olson-diffusion1996",
                "name": {
                  "en": "Su–Olson1996 non-equilibrium diffusion — references and checks",
                  "ja": "Su–Olson1996非平衡拡散：参照・検証"
                },
                "note": {
                  "en": "The independent54check reference study is shared with transport. Five primary runs separate u/vreferenceerror,all-step capacity-weighted budgets/positivity,time and finite-domain sensitivity.",
                  "ja": "独立参照54項目を輸送ケースと共有して資格済み。5主計算で独立u/v誤差、全stepの容量重み収支・正値、時間・有限領域差を分離します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=en#su-olson-diffusion1996-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-diffusion1996/?lang=ja#su-olson-diffusion1996-ja-validation"
                }
              },
              {
                "context_execution_id": "su-olson-diffusion1996",
                "id": "su-olson-diffusion1996",
                "name": {
                  "en": "Su–Olson1996 diffusion: pinned independent integral evaluator",
                  "ja": "Su–Olson1996拡散：固定版の独立積分評価関数"
                },
                "note": {
                  "en": "Semi-analytic reference Half-space Marshak diffusion with zero initial radiation/material variables and epsilon1. Direct dimensionless evaluator; no ambiguous physical mass-opacity wrapper convention. This1996diffusion model is distinct from1997angular transport. Original paper fulltext unread;officialsoftware selected values qualified. Direct dimensionless functions avoid ambiguous mass-opacity physical-wrapper units.",
                  "ja": "半解析解 初期の輻射・物質変数が0、ε=1の半無限Marshak拡散です。無次元評価関数を直接用い、物理単位の質量吸収係数ラッパーに起因する曖昧な規約は持ち込みません。 1996拡散であり1997角度輸送とは別です。原典本文は未読、公式ソフトの選択値を資格。物理単位の質量opacity解釈は使わず無次元関数を直接参照します。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-su-olson-diffusion1996-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-su-olson-diffusion1996-ja"
                }
              },
              {
                "id": "validation-su-olson-transport1997",
                "name": {
                  "en": "Su–Olson transport with an independently published analytical table — references and checks",
                  "ja": "Su–Olson1997角度輸送の独立公開表比較：参照・検証"
                },
                "note": {
                  "en": "Fiveprimaryrunsseparatespace,32/64angles,timeandindependentW/Verrors. Finite/causalzero/homogeneousanalyticsource normalization oftheprovidedtableswerequalifiedbeforemain. A matched-IC/BC/source control separates FV-space,angular and continuum-limit errors against independent continuum angular matrices and analytic diffusion;141 reference checks use GL64/128,exact nonunit-capacity k0 exchange and independent DOP853 before primary mode evaluation.",
                  "ja": "5主計算で空間・32/64角・時間差と独立W/V誤差を分けます。参照表の有限性・因果零・一様解析source極限はmain前に資格済みです。 同じ初期・境界・sourceで別の連続空間角度行列と解析拡散極限を比較し、空間・角度・連続体極限誤差を分離。GL64/128、非単位容量の一様厳密解、独立DOP853で新参照141項目を先に資格します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=en#su-olson-transport1997-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/su-olson-transport1997/?lang=ja#su-olson-transport1997-ja-validation"
                }
              },
              {
                "context_execution_id": "su-olson-transport1997",
                "id": "su-olson-transport1997",
                "name": {
                  "en": "Su–Olson transport: primary2023author-provided analytical benchmark data",
                  "ja": "Su–Olson輸送：2023著者公開の独立解析ベンチマーク表"
                },
                "note": {
                  "en": "Finite-grid numerical reference Infinite symmetric1D angular transport/material exchange,epsilon1,no elastic scattering,cold initial state. Source Q1 for |x|<.5 and0<tau<10. Primary half-domain uses reflecting left and distant incoming-vacuum right; comparison times precede boundary influence. A separate matched periodic cell-mean companion uses physical x in [0,2*pi), c=epsilon=1, kappa4/8/16, N128/512/2048, Q0, initial I=V=1+.1cos(x), and t=kappa*s for s=0,.0625,.125,.25. Its IC/BC/source differ from the source-driven1997 benchmark; the FV, continuum-angular and diffusion comparisons within this companion use matched inputs. No direct original1997fulltext/tablecomparison claim. TheauthorREADMEdoesnotstate transcriptionversusregeneration. Source-offprofiles,generalscattering,globalcontinuumerrorandangularorderarenotcertified. The addition is a resolved N~kappa^2 semidiscrete periodic control,not fixed-grid AP or an SSPRK2 diffusion-time order certificate. Initial F0 versus nonzero Fick flux is retained;limit gates use final s=.25 only. SciPy sparse expm_multiply is shared;DOP853 qualifies the reference propagator.",
                  "ja": "有限格子の数値参照 無限領域の対称1次元角度輸送と物質交換で、ε=1、弾性散乱なし、低温の零初期状態です。Q=1を|x|<0.5、0<τ<10に与えます。主計算は左反射・十分遠い右入射真空の半領域で、比較時刻は境界の影響前です。別の同条件比較用の周期セル平均制御は、物理座標x∈[0,2π)、c=ε=1、κ=4/8/16、N=128/512/2048、Q=0、初期I=V=1+0.1cos(x)、s=0/.0625/.125/.25に対するt=κsを用います。この制御は1997のsource駆動問題とは初期・境界・sourceが異なり、制御内のFV・連続角度参照・拡散比較に同じ入力を用います。 原1997本文・原表と直接照合したとはしません。公開表の転記か再生成かは著者READMEに未記載。source停止後、一般散乱、全時空間の連続体誤差や角度次数は未認証です。 この追加はκhを解像したN∝κ²の半離散周期制御で、固定格子AP性や主SSPRK2の拡散時間次数を認証しません。初期F0と非零Fick流束の初期層を保持し、極限判定は最終s=.25のみ。両行列伝播にSciPy sparse expm_multiplyを共有し、DOP853照合は参照伝播器の資格です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-su-olson-transport1997-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-su-olson-transport1997-ja"
                }
              }
            ]
          },
          "id": "validation-radiation-matter",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Separate Su-Olson diffusion and transport by normalization,boundaries and sources,with an additional matched periodic Fourier control for the resolved diffusion limit.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 Su–Olsonの拡散問題と輸送問題を規格化・境界・出典で分け、同条件の周期Fourier制御による拡散極限も別に確認します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-radiation-matter/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-radiation-matter/"
        },
        "title": {
          "en": "Non-equilibrium radiation: distinct diffusion and transport",
          "ja": "非平衡輻射：拡散と輸送を分ける"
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
        "pointer": "/chapters/validation-radiation-matter",
        "record_sha256": "3639df7b5eb6cebc9690f8e831ab3e0d11b5726da839998d585b0e3a5de977f1",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-radiation-matter/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-radiation-matter/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Non-equilibrium radiation: distinct diffusion and transport\". Linked methods: Radiation transport and moment methods; Backward Euler; Radiation transport and moment methods; Upwind finite differences; Heun / SSPRK(2,2); Radiation transport and moment methods; Backward Euler; Upwind finite differences; Heun / SSPRK(2,2). Scope of linked resources: Conservative FV/backwardEuler with opposite exchange sources coupled by a shared Schur complement and Robin half-cell resistance beta+h/2. Analytic nonunitepsilon.25/2controls exercise the same exchange operators. Linked equations: Su–Olson1996 non-equilibrium diffusion and material exchange; Static grey radiative transfer,scattering and linear exchange; Heat / diffusion equation; Static grey radiative transfer,scattering and linear exchange; Su–Olson1996 non-equilibrium diffusion and material exchange; This execution’s formulation and conditions; This execution’s formulation and conditions; Heat / diffusion equation. Scope of linked resources: x=sqrt(3)kappa*z,distinct from x=kappa*z in1997 transport. Boundary data and references remain separate; non-unit-epsilon closed cells are separate controls. Nondimensionalepsilon1,x0..16,initialu=v0,leftRobin inflow/right0;128/256/512cells plus half-step/domain24probes. Linked references: Su–Olson1996 non-equilibrium diffusion — references and comparison conditions; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport with an independently published analytical table — references and comparison conditions; Su–Olson transport: primary2023author-provided analytical benchmark data; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport: primary2023author-provided analytical benchmark data; Su–Olson1996 non-equilibrium diffusion — references and checks; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport with an independently published analytical table — references and checks; Su–Olson transport: primary2023author-provided analytical benchmark data. Scope of linked resources: The independent54check reference study is shared with transport. Five primary runs separate u/vreferenceerror,all-step capacity-weighted budgets/positivity,time and finite-domain sensitivity. Linked code: Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table. Scope of linked resources: Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals. Linked figures: Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Non-equilibrium radiation: distinct diffusion and transport",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-radiation-matter"
    },
    "coverage": "Resource metadata for chapter validation-radiation-matter. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_radiation_matter.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-radiation-matter-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Non-equilibrium radiation: distinct diffusion and transport\". Linked methods: Radiation transport and moment methods; Backward Euler; Radiation transport and moment methods; Upwind finite differences; Heun / SSPRK(2,2); Radiation transport and moment methods; Backward Euler; Upwind finite differences; Heun / SSPRK(2,2). Scope of linked resources: Conservative FV/backwardEuler with opposite exchange sources coupled by a shared Schur complement and Robin half-cell resistance beta+h/2. Analytic nonunitepsilon.25/2controls exercise the same exchange operators. Linked equations: Su–Olson1996 non-equilibrium diffusion and material exchange; Static grey radiative transfer,scattering and linear exchange; Heat / diffusion equation; Static grey radiative transfer,scattering and linear exchange; Su–Olson1996 non-equilibrium diffusion and material exchange; This execution’s formulation and conditions; This execution’s formulation and conditions; Heat / diffusion equation. Scope of linked resources: x=sqrt(3)kappa*z,distinct from x=kappa*z in1997 transport. Boundary data and references remain separate; non-unit-epsilon closed cells are separate controls. Nondimensionalepsilon1,x0..16,initialu=v0,leftRobin inflow/right0;128/256/512cells plus half-step/domain24probes. Linked references: Su–Olson1996 non-equilibrium diffusion — references and comparison conditions; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport with an independently published analytical table — references and comparison conditions; Su–Olson transport: primary2023author-provided analytical benchmark data; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport: primary2023author-provided analytical benchmark data; Su–Olson1996 non-equilibrium diffusion — references and checks; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport with an independently published analytical table — references and checks; Su–Olson transport: primary2023author-provided analytical benchmark data. Scope of linked resources: The independent54check reference study is shared with transport. Five primary runs separate u/vreferenceerror,all-step capacity-weighted budgets/positivity,time and finite-domain sensitivity. Linked code: Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table. Scope of linked resources: Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals. Linked figures: Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-radiation-matter",
          "非平衡輻射：拡散と輸送を分ける",
          "Non-equilibrium radiation: distinct diffusion and transport",
          "nma-chapter-validation-radiation-matter"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Non-equilibrium radiation: distinct diffusion and transport",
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
  "id": "nma-chapter-validation-radiation-matter",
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
    "validation-radiation-matter",
    "非平衡輻射：拡散と輸送を分ける",
    "Non-equilibrium radiation: distinct diffusion and transport",
    "nma-chapter-validation-radiation-matter"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Non-equilibrium radiation: distinct diffusion and transport",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-radiation-matter",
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

# Non-equilibrium radiation: distinct diffusion and transport

NaN metadata entry for the chapter "Non-equilibrium radiation: distinct diffusion and transport". Linked methods: Radiation transport and moment methods; Backward Euler; Radiation transport and moment methods; Upwind finite differences; Heun / SSPRK(2,2); Radiation transport and moment methods; Backward Euler; Upwind finite differences; Heun / SSPRK(2,2). Scope of linked resources: Conservative FV/backwardEuler with opposite exchange sources coupled by a shared Schur complement and Robin half-cell resistance beta+h/2. Analytic nonunitepsilon.25/2controls exercise the same exchange operators. Linked equations: Su–Olson1996 non-equilibrium diffusion and material exchange; Static grey radiative transfer,scattering and linear exchange; Heat / diffusion equation; Static grey radiative transfer,scattering and linear exchange; Su–Olson1996 non-equilibrium diffusion and material exchange; This execution’s formulation and conditions; This execution’s formulation and conditions; Heat / diffusion equation. Scope of linked resources: x=sqrt(3)kappa*z,distinct from x=kappa*z in1997 transport. Boundary data and references remain separate; non-unit-epsilon closed cells are separate controls. Nondimensionalepsilon1,x0..16,initialu=v0,leftRobin inflow/right0;128/256/512cells plus half-step/domain24probes. Linked references: Su–Olson1996 non-equilibrium diffusion — references and comparison conditions; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport with an independently published analytical table — references and comparison conditions; Su–Olson transport: primary2023author-provided analytical benchmark data; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport: primary2023author-provided analytical benchmark data; Su–Olson1996 non-equilibrium diffusion — references and checks; Su–Olson1996 diffusion: pinned independent integral evaluator; Su–Olson transport with an independently published analytical table — references and checks; Su–Olson transport: primary2023author-provided analytical benchmark data. Scope of linked resources: The independent54check reference study is shared with transport. Five primary runs separate u/vreferenceerror,all-step capacity-weighted budgets/positivity,time and finite-domain sensitivity. Linked code: Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table. Scope of linked resources: Advance actual radiation/material fields with the Marshak boundary and compare with independently qualified pinned ExactPack integrals. Linked figures: Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table; Su–Olson1996 non-equilibrium diffusion; Su–Olson transport with an independently published analytical table. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-radiation-matter
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-radiation-matter
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

非平衡輻射：拡散と輸送を分ける



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
