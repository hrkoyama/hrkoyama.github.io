---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Oblique s/p incidence on a Lorentz-dispersive slab\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint; Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint. Scope of linked resources: Use the single-ky Yee spatial operator and local implicit-midpoint Lorentz ADE. Couple both p-polarized electric components to polarization, and remove incident propagation with a matched vacuum pulse on the same grid. Accumulate direct Ohmic and material-damping work separately from modified energy. Linked equations: Passive Lorentz–Ohmic Maxwell fields; Passive Lorentz–Ohmic Maxwell fields; This execution’s formulation and conditions. Scope of linked resources: A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use a two-dimensional field restricted to periodic transverse wave number ky = 4 and c = 1. The slab [4, 5] has epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Outer vacuum ends at PEC caps [-24, 36]; T = 60. Linked references: Oblique s/p incidence on a Lorentz-dispersive slab — references and comparison conditions; Complex oblique Fresnel coefficients and direct Lorentz-slab loss; Complex oblique Fresnel coefficients and direct Lorentz-slab loss; Oblique s/p incidence on a Lorentz-dispersive slab — references and checks; Complex oblique Fresnel coefficients and direct Lorentz-slab loss. Scope of linked resources: Measure omega = 5.1/6/6.9 from 12 actual material/vacuum evolutions across three resolutions and both polarizations. Check an independent finite-window vacuum geometric sum, complex Fresnel coefficients, direct volume dissipation, all-step PEC budgets and final monitor tails. Scope of linked resources: Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references. Linked figures: Oblique s/p incidence on a Lorentz-dispersive slab; Oblique s/p incidence on a Lorentz-dispersive slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
      "/atlas/records/0/resource_navigation/groups/figures",
      "/atlas/records/0/resource_navigation/groups/figures"
    ],
    "legacy_id": "validation-maxwell-lorentz",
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
      "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
      "ja": "Lorentz分散板へのs/p斜め入射"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-maxwell-lorentz. See the original record for evidence and limitations."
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
        "id": "validation-maxwell-lorentz",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "lorentz-oblique-sp",
                "method_ids": [
                  "fdtd",
                  "leapfrog",
                  "implicit-midpoint"
                ],
                "name": {
                  "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
                  "ja": "Lorentz分散板へのs/p斜め入射"
                },
                "note": {
                  "en": "Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references.",
                  "ja": "有限波束の実進行から複素r/t・R/T・直接散逸を求め、複素Fresnel参照と比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "lorentz-oblique-sp",
                "id": "maxwell-lorentz",
                "name": {
                  "en": "Passive Lorentz–Ohmic Maxwell fields",
                  "ja": "受動Lorentz・Ohmic分散Maxwell場"
                },
                "note": {
                  "en": "A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use a two-dimensional field restricted to periodic transverse wave number ky = 4 and c = 1. The slab [4, 5] has epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Outer vacuum ends at PEC caps [-24, 36]; T = 60.",
                  "ja": "正の物質エネルギーと直接Ohmic/γ仕事を持つ単一受動Lorentz極。代表式は3Dですが、実装は周期y単一kyの2D s/p成分制限です。PML数値仕事は物理散逸と同一視しません。 周期y方向のky=4に制限した2D場、c=1。板[4,5]のε∞=1.5、Δε=0.75、ω0=9、γ=0.5、σ=0.04。外側は真空、PEC端は[-24,36]、T=60です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#maxwell-lorentz-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#maxwell-lorentz-ja"
                }
              },
              {
                "id": "maxwell-lorentz",
                "name": {
                  "en": "Passive Lorentz–Ohmic Maxwell fields",
                  "ja": "受動Lorentz・Ohmic分散Maxwell場"
                },
                "note": {
                  "en": "A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation.",
                  "ja": "正の物質エネルギーと直接Ohmic/γ仕事を持つ単一受動Lorentz極。代表式は3Dですが、実装は周期y単一kyの2D s/p成分制限です。PML数値仕事は物理散逸と同一視しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#maxwell-lorentz-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#maxwell-lorentz-ja"
                }
              },
              {
                "id": "formulation-lorentz-oblique-sp",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use the single-ky Yee spatial operator and local implicit-midpoint Lorentz ADE. Couple both p-polarized electric components to polarization, and remove incident propagation with a matched vacuum pulse on the same grid. Accumulate direct Ohmic and material-damping work separately from modified energy.",
                  "ja": "単一ky Yee空間演算と局所の陰的中点Lorentz ADE。p偏光の両電場に分極を結合し、同格子の真空波束で入射・伝播位相を除きます。直接Ohmic・物質減衰仕事と修正エネルギーを別々に集計します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=en#lorentz-oblique-sp-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=ja#lorentz-oblique-sp-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "lorentz-oblique-sp",
                "image": {
                  "caption": {
                    "en": "Actual saved p-polarized electric field reconstructed over the periodic y direction at ky=4. One transverse y period is shown. The displayed x and y scales differ to make the fields visible.",
                    "ja": "保存したp偏光の実電場をky=4の周期y方向へ再構成した場。 周期y方向の1周期を表示しています。波形を見やすくするため、x軸とy軸の表示縮尺は異なります。"
                  },
                  "height": 520,
                  "sha256": "b85480fcaeb675536ed6da9f82006b72cb86954d36ee08958ba957b850c4c9ca",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp-preview.png",
                  "width": 1050
                },
                "name": {
                  "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
                  "ja": "Lorentz分散板へのs/p斜め入射"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lorentz-oblique-sp/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lorentz-oblique-sp/?lang=ja"
                }
              },
              {
                "id": "lorentz-oblique-sp",
                "image": {
                  "caption": {
                    "en": "Oblique s/p incidence on a Lorentz-dispersive slab: saved validation figure for this execution.",
                    "ja": "Lorentz分散板へのs/p斜め入射：この実行例の保存済み検証図。"
                  },
                  "height": 690,
                  "kind": "case-validation",
                  "sha256": "dd090402eec36d647d7fc8b598bd79502853a28e7ca0fbdaed13fe707c91f489",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp.png",
                  "width": 2259
                },
                "name": {
                  "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
                  "ja": "Lorentz分散板へのs/p斜め入射"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "lorentz-oblique-sp",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "lorentz-oblique-sp",
                "id": "fdtd",
                "name": {
                  "en": "Yee finite-difference time-domain method",
                  "ja": "Yee FDTD"
                },
                "note": {
                  "en": "Use the single-ky Yee spatial operator and local implicit-midpoint Lorentz ADE. Couple both p-polarized electric components to polarization, and remove incident propagation with a matched vacuum pulse on the same grid. Accumulate direct Ohmic and material-damping work separately from modified energy.",
                  "ja": "単一ky Yee空間演算と局所の陰的中点Lorentz ADE。p偏光の両電場に分極を結合し、同格子の真空波束で入射・伝播位相を除きます。直接Ohmic・物質減衰仕事と修正エネルギーを別々に集計します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=ja"
                }
              },
              {
                "context_problem_id": "lorentz-oblique-sp",
                "id": "leapfrog",
                "name": {
                  "en": "Two-step leapfrog",
                  "ja": "2ステップleapfrog法"
                },
                "note": {
                  "en": "Use the single-ky Yee spatial operator and local implicit-midpoint Lorentz ADE. Couple both p-polarized electric components to polarization, and remove incident propagation with a matched vacuum pulse on the same grid. Accumulate direct Ohmic and material-damping work separately from modified energy.",
                  "ja": "単一ky Yee空間演算と局所の陰的中点Lorentz ADE。p偏光の両電場に分極を結合し、同格子の真空波束で入射・伝播位相を除きます。直接Ohmic・物質減衰仕事と修正エネルギーを別々に集計します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=ja"
                }
              },
              {
                "context_problem_id": "lorentz-oblique-sp",
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "note": {
                  "en": "Use the single-ky Yee spatial operator and local implicit-midpoint Lorentz ADE. Couple both p-polarized electric components to polarization, and remove incident propagation with a matched vacuum pulse on the same grid. Accumulate direct Ohmic and material-damping work separately from modified energy.",
                  "ja": "単一ky Yee空間演算と局所の陰的中点Lorentz ADE。p偏光の両電場に分極を結合し、同格子の真空波束で入射・伝播位相を除きます。直接Ohmic・物質減衰仕事と修正エネルギーを別々に集計します。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              },
              {
                "id": "fdtd",
                "name": {
                  "en": "Yee finite-difference time-domain method",
                  "ja": "Yee FDTD"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/fdtd/?lang=ja"
                }
              },
              {
                "id": "leapfrog",
                "name": {
                  "en": "Two-step leapfrog",
                  "ja": "2ステップleapfrog法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/leapfrog/?lang=ja"
                }
              },
              {
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-lorentz-oblique-sp",
                "name": {
                  "en": "Oblique s/p incidence on a Lorentz-dispersive slab — references and comparison conditions",
                  "ja": "Lorentz分散板へのs/p斜め入射：参照・比較条件"
                },
                "note": {
                  "en": "Measure omega = 5.1/6/6.9 from 12 actual material/vacuum evolutions across three resolutions and both polarizations. Check an independent finite-window vacuum geometric sum, complex Fresnel coefficients, direct volume dissipation, all-step PEC budgets and final monitor tails.",
                  "ja": "s/p各3解像度の物質・真空12進行からω=5.1/6/6.9を測定。独立な有限窓の真空幾何級数、複素Fresnel係数、直接体積散逸、全stepのPEC収支と末尾を検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lorentz-oblique-sp/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/lorentz-oblique-sp/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "lorentz-oblique-sp",
                "id": "lorentz-oblique-sp",
                "name": {
                  "en": "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
                  "ja": "斜め入射の複素Fresnel係数とLorentz板の直接散逸"
                },
                "note": {
                  "en": "Analytic reference Vacuum surroundings, ky = 4, slab [4, 5], epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Compare omega = 5.1/6/6.9 for both s = Ez and p = Hz. This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed.",
                  "ja": "解析解 外側真空、ky=4、板[4,5]、ε∞=1.5、Δε=0.75、ω0=9、γ=0.5、σ=0.04。s=Ezとp=Hzをω=5.1/6/6.9で比較します。 任意の横方向分布ではなく単一kyの実空間制限です。1つの受動Lorentz極と有限帯域・有限窓のみ。Gaussian尾は厳密には非零で、窓診断と参照誤差を別記します。 全周波数で厳密にcap反射が未到達という証明ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lorentz-oblique-sp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lorentz-oblique-sp-ja"
                }
              },
              {
                "id": "lorentz-oblique-sp",
                "name": {
                  "en": "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
                  "ja": "斜め入射の複素Fresnel係数とLorentz板の直接散逸"
                },
                "note": {
                  "en": "Analytic reference Vacuum surroundings, ky = 4, slab [4, 5], epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Compare omega = 5.1/6/6.9 for both s = Ez and p = Hz.",
                  "ja": "解析解 外側真空、ky=4、板[4,5]、ε∞=1.5、Δε=0.75、ω0=9、γ=0.5、σ=0.04。s=Ezとp=Hzをω=5.1/6/6.9で比較します。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lorentz-oblique-sp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lorentz-oblique-sp-ja"
                }
              },
              {
                "id": "validation-lorentz-oblique-sp",
                "name": {
                  "en": "Oblique s/p incidence on a Lorentz-dispersive slab — references and checks",
                  "ja": "Lorentz分散板へのs/p斜め入射：参照・検証"
                },
                "note": {
                  "en": "Measure omega = 5.1/6/6.9 from 12 actual material/vacuum evolutions across three resolutions and both polarizations. Check an independent finite-window vacuum geometric sum, complex Fresnel coefficients, direct volume dissipation, all-step PEC budgets and final monitor tails.",
                  "ja": "s/p各3解像度の物質・真空12進行からω=5.1/6/6.9を測定。独立な有限窓の真空幾何級数、複素Fresnel係数、直接体積散逸、全stepのPEC収支と末尾を検査します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=en#lorentz-oblique-sp-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/lorentz-oblique-sp/?lang=ja#lorentz-oblique-sp-ja-validation"
                }
              },
              {
                "context_execution_id": "lorentz-oblique-sp",
                "id": "lorentz-oblique-sp",
                "name": {
                  "en": "Complex oblique Fresnel coefficients and direct Lorentz-slab loss",
                  "ja": "斜め入射の複素Fresnel係数とLorentz板の直接散逸"
                },
                "note": {
                  "en": "Analytic reference Vacuum surroundings, ky = 4, slab [4, 5], epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Compare omega = 5.1/6/6.9 for both s = Ez and p = Hz. This is a genuine single-ky restriction rather than arbitrary transverse data. It covers one passive Lorentz pole and a fixed finite band/window. Gaussian tails are nonzero; window diagnostics and reference errors are reported separately. No strict all-frequency no-return proof is claimed.",
                  "ja": "解析解 外側真空、ky=4、板[4,5]、ε∞=1.5、Δε=0.75、ω0=9、γ=0.5、σ=0.04。s=Ezとp=Hzをω=5.1/6/6.9で比較します。 任意の横方向分布ではなく単一kyの実空間制限です。1つの受動Lorentz極と有限帯域・有限窓のみ。Gaussian尾は厳密には非零で、窓診断と参照誤差を別記します。 全周波数で厳密にcap反射が未到達という証明ではありません。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-lorentz-oblique-sp-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-lorentz-oblique-sp-ja"
                }
              }
            ]
          },
          "id": "validation-maxwell-lorentz",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 有限波束の実進行から複素r/t・R/T・直接散逸を求め、複素Fresnel参照と比較します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-maxwell-lorentz/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-lorentz/"
        },
        "title": {
          "en": "Oblique s/p incidence on a Lorentz-dispersive slab",
          "ja": "Lorentz分散板へのs/p斜め入射"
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
        "pointer": "/chapters/validation-maxwell-lorentz",
        "record_sha256": "3f230a6630f500050aaf21c818c15907014f1d3e83cbc0610b786cef19f74ffc",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-maxwell-lorentz/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-maxwell-lorentz/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Oblique s/p incidence on a Lorentz-dispersive slab\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint; Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint. Scope of linked resources: Use the single-ky Yee spatial operator and local implicit-midpoint Lorentz ADE. Couple both p-polarized electric components to polarization, and remove incident propagation with a matched vacuum pulse on the same grid. Accumulate direct Ohmic and material-damping work separately from modified energy. Linked equations: Passive Lorentz–Ohmic Maxwell fields; Passive Lorentz–Ohmic Maxwell fields; This execution’s formulation and conditions. Scope of linked resources: A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use a two-dimensional field restricted to periodic transverse wave number ky = 4 and c = 1. The slab [4, 5] has epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Outer vacuum ends at PEC caps [-24, 36]; T = 60. Linked references: Oblique s/p incidence on a Lorentz-dispersive slab — references and comparison conditions; Complex oblique Fresnel coefficients and direct Lorentz-slab loss; Complex oblique Fresnel coefficients and direct Lorentz-slab loss; Oblique s/p incidence on a Lorentz-dispersive slab — references and checks; Complex oblique Fresnel coefficients and direct Lorentz-slab loss. Scope of linked resources: Measure omega = 5.1/6/6.9 from 12 actual material/vacuum evolutions across three resolutions and both polarizations. Check an independent finite-window vacuum geometric sum, complex Fresnel coefficients, direct volume dissipation, all-step PEC budgets and final monitor tails. Scope of linked resources: Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references. Linked figures: Oblique s/p incidence on a Lorentz-dispersive slab; Oblique s/p incidence on a Lorentz-dispersive slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Oblique s/p incidence on a Lorentz-dispersive slab",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-maxwell-lorentz"
    },
    "coverage": "Resource metadata for chapter validation-maxwell-lorentz. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_maxwell_lorentz.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-maxwell-lorentz-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Oblique s/p incidence on a Lorentz-dispersive slab\". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint; Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint. Scope of linked resources: Use the single-ky Yee spatial operator and local implicit-midpoint Lorentz ADE. Couple both p-polarized electric components to polarization, and remove incident propagation with a matched vacuum pulse on the same grid. Accumulate direct Ohmic and material-damping work separately from modified energy. Linked equations: Passive Lorentz–Ohmic Maxwell fields; Passive Lorentz–Ohmic Maxwell fields; This execution’s formulation and conditions. Scope of linked resources: A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use a two-dimensional field restricted to periodic transverse wave number ky = 4 and c = 1. The slab [4, 5] has epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Outer vacuum ends at PEC caps [-24, 36]; T = 60. Linked references: Oblique s/p incidence on a Lorentz-dispersive slab — references and comparison conditions; Complex oblique Fresnel coefficients and direct Lorentz-slab loss; Complex oblique Fresnel coefficients and direct Lorentz-slab loss; Oblique s/p incidence on a Lorentz-dispersive slab — references and checks; Complex oblique Fresnel coefficients and direct Lorentz-slab loss. Scope of linked resources: Measure omega = 5.1/6/6.9 from 12 actual material/vacuum evolutions across three resolutions and both polarizations. Check an independent finite-window vacuum geometric sum, complex Fresnel coefficients, direct volume dissipation, all-step PEC budgets and final monitor tails. Scope of linked resources: Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references. Linked figures: Oblique s/p incidence on a Lorentz-dispersive slab; Oblique s/p incidence on a Lorentz-dispersive slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-maxwell-lorentz",
          "Lorentz分散板へのs/p斜め入射",
          "Oblique s/p incidence on a Lorentz-dispersive slab",
          "nma-chapter-validation-maxwell-lorentz"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Oblique s/p incidence on a Lorentz-dispersive slab",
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
  "id": "nma-chapter-validation-maxwell-lorentz",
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
    "validation-maxwell-lorentz",
    "Lorentz分散板へのs/p斜め入射",
    "Oblique s/p incidence on a Lorentz-dispersive slab",
    "nma-chapter-validation-maxwell-lorentz"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Oblique s/p incidence on a Lorentz-dispersive slab",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-maxwell-lorentz",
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

# Oblique s/p incidence on a Lorentz-dispersive slab

NaN metadata entry for the chapter "Oblique s/p incidence on a Lorentz-dispersive slab". Linked methods: Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint; Yee finite-difference time-domain method; Two-step leapfrog; Implicit midpoint. Scope of linked resources: Use the single-ky Yee spatial operator and local implicit-midpoint Lorentz ADE. Couple both p-polarized electric components to polarization, and remove incident propagation with a matched vacuum pulse on the same grid. Accumulate direct Ohmic and material-damping work separately from modified energy. Linked equations: Passive Lorentz–Ohmic Maxwell fields; Passive Lorentz–Ohmic Maxwell fields; This execution’s formulation and conditions. Scope of linked resources: A single passive Lorentz pole with positive material energy and direct Ohmic/gamma work. The representative equations are three-dimensional; the implemented solver is the two-dimensional s/p component restriction at one periodic ky. Numerical PML work is not identified with physical dissipation. Use a two-dimensional field restricted to periodic transverse wave number ky = 4 and c = 1. The slab [4, 5] has epsilon_inf = 1.5, delta_epsilon = 0.75, omega_0 = 9, gamma = 0.5 and sigma = 0.04. Outer vacuum ends at PEC caps [-24, 36]; T = 60. Linked references: Oblique s/p incidence on a Lorentz-dispersive slab — references and comparison conditions; Complex oblique Fresnel coefficients and direct Lorentz-slab loss; Complex oblique Fresnel coefficients and direct Lorentz-slab loss; Oblique s/p incidence on a Lorentz-dispersive slab — references and checks; Complex oblique Fresnel coefficients and direct Lorentz-slab loss. Scope of linked resources: Measure omega = 5.1/6/6.9 from 12 actual material/vacuum evolutions across three resolutions and both polarizations. Check an independent finite-window vacuum geometric sum, complex Fresnel coefficients, direct volume dissipation, all-step PEC budgets and final monitor tails. Scope of linked resources: Measure complex r/t, power fractions and direct dissipation from actual finite-pulse evolutions and compare them with complex Fresnel slab references. Linked figures: Oblique s/p incidence on a Lorentz-dispersive slab; Oblique s/p incidence on a Lorentz-dispersive slab. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-maxwell-lorentz
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-maxwell-lorentz
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

Lorentz分散板へのs/p斜め入射



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
