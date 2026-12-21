---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Symplectic integration: a canonical map, not an exact energy promise\". Linked methods: Symplectic Euler; Velocity Verlet / particle leapfrog; Yoshida fourth-order composition; Symplectic Euler; Velocity Verlet / particle leapfrog; Yoshida fourth-order composition; Implicit midpoint; Classical RK4. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Hamiltonian systems and oscillators; Hamiltonian systems and oscillators; Kepler two-body problem; Coupled two-frequency harmonic oscillators; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Nonlinear quartic-potential oscillator — references and comparison conditions; Harmonic oscillator: Verlet phase error and energy; Harmonic oscillator: Verlet phase error and energy — references and checks; Harmonic oscillator: Verlet phase error and energy. Scope of linked resources: Compare conserved energy and long-time numerical trajectories/map properties in the nonlinear potential. The stored figure is not labeled a closed-form exact trajectory. Linked code: Symplectic Euler — code and checks; Harmonic oscillator: Verlet phase error and energy; Independently coded PIC spatial pipeline; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Coupled frequencies and finite-window resonance; A two-state BO / CP-type model with a short nuclear thermostat coupling; Velocity Verlet / particle leapfrog — code and checks; Yoshida fourth-order composition — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Linked figures: Nonlinear quartic-potential oscillator; Harmonic oscillator: Verlet phase error and energy. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "symplectic",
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
      "en": "Symplectic integration: a canonical map, not an exact energy promise",
      "ja": "シンプレクティック積分：正準写像とエネルギーを分ける"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter symplectic. See the original record for evidence and limitations."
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
        "id": "symplectic",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "source",
                "id": "method-symplectic-euler",
                "method_ids": [
                  "symplectic-euler"
                ],
                "name": {
                  "en": "Symplectic Euler — code and checks",
                  "ja": "シンプレクティックEuler法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/symplectic-euler/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/symplectic-euler/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "run",
                "id": "harmonic-oscillator",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Harmonic oscillator: Verlet phase error and energy",
                  "ja": "調和振動子：Verletの位相誤差とエネルギー"
                },
                "note": {
                  "en": "Advance the existing unit-mass, unit-frequency harmonic oscillator with velocity Verlet. Compare analytic states over 20 time units at 200/400/800 steps, original-energy deviation and reversal.",
                  "ja": "既存の単位質量・単位角振動数の調和振動子をvelocity Verletで進める。20時間単位、200/400/800刻みの解析解比較、元のエネルギー偏差、時間反転を出力。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/harmonic-oscillator/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/harmonic-oscillator/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "pic-independent-spatial",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Independently coded PIC spatial pipeline",
                  "ja": "PIC空間演算の独立実装照合"
                },
                "note": {
                  "en": "Compare vectorized CIC/FFT with separately authored scalar-particle CIC/dense DFT; each trajectory sources its own field at every kick.",
                  "ja": "ベクトル化CIC/FFTと、別に書いた粒子ループCIC・密なDFTを、それぞれが自己無撞着な場を毎kick計算する軌道全体で照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/pic-independent-spatial/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "gravity-kepler",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Advance an unequal-mass binary for one orbit with KDK and compare independent Kepler positions/velocities and conservation.",
                  "ja": "非等質量二体をKDKで1周し、独立Kepler方程式の位置・速度とエネルギー/角運動量を照合。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-kepler/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "kepler-eccentricity",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "note": {
                  "en": "Sixteen fixed evolutions at e=0.1/0.7 compare invariants, same-time phase error, physical periapsis times and reversal.",
                  "ja": "e=0.1/0.7の16固定軌道で、保存量と同時刻の位相誤差、実際の近日点時刻と逆積分を比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "gravity-plummer-short",
                "method_ids": [
                  "verlet",
                  "barnes-hut"
                ],
                "name": {
                  "en": "Short-time32body dynamics from a cold Plummer-density sample",
                  "ja": "冷たいPlummer密度由来32粒子の短時間力学"
                },
                "note": {
                  "en": "Separate time and tree-force errors for the same softened finite-N ODE with independent DOP853/direct-force references and budgets.",
                  "ja": "同じ軟化有限N ODEで時間誤差と木近似誤差を分け、独立DOP853・直接力と収支を比較。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gravity-plummer-short/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "thermal-landau-damping",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Warm PIC linear Landau damping",
                  "ja": "温かいPICの線形Landau減衰"
                },
                "note": {
                  "en": "Advance thermal Maxwellian full-f particles and compare damping rate, frequency and signed-field history with qualified independent linear references.",
                  "ja": "熱速度1のMaxwell分布を自己無撞着に動かし、減衰率・周波数・符号付き場の履歴を独立した線形参照で調べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-landau-damping/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-landau-damping/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "thermal-two-stream",
                "method_ids": [
                  "pic",
                  "cic",
                  "verlet"
                ],
                "name": {
                  "en": "Warm PIC two-stream initial growth",
                  "ja": "温かいPICの二流初期成長"
                },
                "note": {
                  "en": "Evolve counter-streaming warm Maxwellians; distinguish fixed-window growth and transients using dielectric and Volterra references.",
                  "ja": "温度を持つ対向Maxwell二流を時間発展し、固定した線形窓の成長率と過渡を分散式・Volterra参照から分けて検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-two-stream/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/thermal-two-stream/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "multifrequency-resonance",
                "method_ids": [
                  "verlet",
                  "strang-splitting"
                ],
                "name": {
                  "en": "Coupled frequencies and finite-window resonance",
                  "ja": "結合した2周波数系と共鳴の有限窓"
                },
                "note": {
                  "en": "A genuinely coupled two-degree-of-freedom system uses twelve 64-step probes and six accuracy trajectories to separate normal modes, coordinate exchange, discrete maps and roundoff.",
                  "ja": "2自由度の実結合系で、12の64刻みprobeと6の精度軌道を使い、真のモード、座標間交換、離散写像と丸めを分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "two-state-bo-cp-ou",
                "method_ids": [
                  "born-oppenheimer-md",
                  "car-parrinello-md",
                  "langevin-thermostat",
                  "verlet"
                ],
                "name": {
                  "en": "A two-state BO / CP-type model with a short nuclear thermostat coupling",
                  "ja": "2準位模型のBO/CP型連成と短い核熱浴"
                },
                "note": {
                  "en": "Compare a normalized two-state electronic degree of freedom coupled to a nuclear coordinate, short NVE and one nuclear OU bath.",
                  "ja": "電子角と核座標を実際に結合した2準位模型を、短いNVEと核熱浴で比較します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/two-state-bo-cp-ou/?lang=ja"
                }
              },
              {
                "availability": "source",
                "id": "method-verlet",
                "method_ids": [
                  "verlet"
                ],
                "name": {
                  "en": "Velocity Verlet / particle leapfrog — code and checks",
                  "ja": "速度Verlet／粒子leapfrog法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja#method-execution-ja"
                }
              },
              {
                "availability": "source",
                "id": "method-yoshida4",
                "method_ids": [
                  "yoshida4"
                ],
                "name": {
                  "en": "Yoshida fourth-order composition — code and checks",
                  "ja": "吉田の4次合成法：コード・検証"
                },
                "note": {
                  "en": "Method-specific editions and related sources; fixed-input runs are listed separately.",
                  "ja": "手法固有の配布版と関連ソースを案内します。固定入力例は別の項目で区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/yoshida4/?lang=en#method-execution-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/yoshida4/?lang=ja#method-execution-ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "quartic-oscillator",
                "id": "hamiltonian",
                "name": {
                  "en": "Hamiltonian systems and oscillators",
                  "ja": "Hamilton系・振動子"
                },
                "note": {
                  "en": "Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters.",
                  "ja": "正準方程式と分離可能なHamiltonianの代表形。調和・4次ポテンシャルの振動子で、エネルギー誤差とシンプレクティック性を比べます。 この問題に関連する代表式です。初期条件・境界条件・パラメータは「図と問題の条件・根拠」と各実行例で確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hamiltonian-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hamiltonian-ja"
                }
              },
              {
                "id": "hamiltonian",
                "name": {
                  "en": "Hamiltonian systems and oscillators",
                  "ja": "Hamilton系・振動子"
                },
                "note": {
                  "en": "Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity.",
                  "ja": "正準方程式と分離可能なHamiltonianの代表形。調和・4次ポテンシャルの振動子で、エネルギー誤差とシンプレクティック性を比べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hamiltonian-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hamiltonian-ja"
                }
              },
              {
                "id": "kepler-two-body",
                "name": {
                  "en": "Kepler two-body problem",
                  "ja": "Kepler二体問題"
                },
                "note": {
                  "en": "Nondimensional planar ellipses separate phase, angular momentum, energy and step-selection effects.",
                  "ja": "無次元化した平面楕円軌道で位相、角運動量、エネルギーと刻みの影響を分けます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#kepler-two-body-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#kepler-two-body-ja"
                }
              },
              {
                "id": "coupled-harmonic-oscillators",
                "name": {
                  "en": "Coupled two-frequency harmonic oscillators",
                  "ja": "二周波数の結合調和振動子"
                },
                "note": {
                  "en": "Separate continuous normal modes, the ideal split map, a map with stored floating-point coefficients, and repeated rounded updates.",
                  "ja": "連続正規モード、理想分割写像、保存した浮動小数点係数の写像、実際の反復丸めを区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#coupled-harmonic-oscillators-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#coupled-harmonic-oscillators-ja"
                }
              },
              {
                "id": "formulation-harmonic-oscillator",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Unit mass/frequency, t=20, velocity Verlet with 200/400/800 steps. Reversibility or symplecticity does not imply exact conservation of the original energy.",
                  "ja": "単位質量・単位角振動数、t=20。速度Verletで200/400/800刻み。時間反転の一致やシンプレクティック性は元のエネルギーの厳密保存を意味しない。"
                },
                "role": "problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#execution-harmonic-oscillator-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#execution-harmonic-oscillator-ja"
                }
              }
            ],
            "figures": [
              {
                "id": "quartic-oscillator",
                "image": {
                  "caption": {
                    "en": "Stored canonical phase orbits for t≤10; methods remain variants of one problem.",
                    "ja": "保存済みのt≤10の正準位相軌道。手法違いは同一問題の比較。"
                  },
                  "height": 494,
                  "sha256": "1655466d9e547f243929a188e3b84ae30c9f9c7b9f9496e9bf0df2cac19ffbd1",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/quartic-oscillator.png",
                  "width": 832
                },
                "name": {
                  "en": "Nonlinear quartic-potential oscillator",
                  "ja": "4次ポテンシャルの非線形振動子"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quartic-oscillator/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quartic-oscillator/?lang=ja"
                }
              },
              {
                "id": "harmonic-oscillator",
                "image": {
                  "caption": {
                    "en": "Stored canonical phase orbits for t≤10; methods remain variants of one problem.",
                    "ja": "保存済みのt≤10の正準位相軌道。手法違いは同一問題の比較。"
                  },
                  "height": 494,
                  "kind": "problem-representative",
                  "sha256": "7b2eedfce8ba315a2062cfa67b1c1645bd97ac12f9c07d2d190f65f81aa8089a",
                  "source_kind": "stored-data-plot",
                  "url": "https://hrkoyama.github.io/numerical-methods-atlas/gallery/previews/harmonic-oscillator.png",
                  "width": 832
                },
                "name": {
                  "en": "Harmonic oscillator: Verlet phase error and energy",
                  "ja": "調和振動子：Verletの位相誤差とエネルギー"
                },
                "note": {
                  "en": "A representative problem figure; its grid, time and initial data may differ from this fixed input.",
                  "ja": "問題の代表図です。固定入力の格子・時刻・初期値とは異なる場合があります。"
                },
                "problem_id": "harmonic-oscillator",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/harmonic-oscillator/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/harmonic-oscillator/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "symplectic-euler",
                "name": {
                  "en": "Symplectic Euler",
                  "ja": "シンプレクティックEuler法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/symplectic-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/symplectic-euler/?lang=ja"
                }
              },
              {
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "id": "yoshida4",
                "name": {
                  "en": "Yoshida fourth-order composition",
                  "ja": "吉田の4次合成法"
                },
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/yoshida4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/yoshida4/?lang=ja"
                }
              },
              {
                "context_problem_id": "quartic-oscillator",
                "id": "symplectic-euler",
                "name": {
                  "en": "Symplectic Euler",
                  "ja": "シンプレクティックEuler法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/symplectic-euler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/symplectic-euler/?lang=ja"
                }
              },
              {
                "context_problem_id": "quartic-oscillator",
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "context_problem_id": "quartic-oscillator",
                "id": "yoshida4",
                "name": {
                  "en": "Yoshida fourth-order composition",
                  "ja": "吉田の4次合成法"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/yoshida4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/yoshida4/?lang=ja"
                }
              },
              {
                "context_problem_id": "quartic-oscillator",
                "id": "implicit-midpoint",
                "name": {
                  "en": "Implicit midpoint",
                  "ja": "陰的中点則"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/implicit-midpoint/?lang=ja"
                }
              },
              {
                "context_problem_id": "quartic-oscillator",
                "id": "rk4",
                "name": {
                  "en": "Classical RK4",
                  "ja": "古典的RK4"
                },
                "note": {
                  "en": "Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability.",
                  "ja": "この問題の保存済み比較データまたは対応する公開検査で使われる手法です。一般的な適用可能性だけでは追加していません。"
                },
                "role": "related",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rk4/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-quartic-oscillator",
                "name": {
                  "en": "Nonlinear quartic-potential oscillator — references and comparison conditions",
                  "ja": "4次ポテンシャルの非線形振動子：参照・比較条件"
                },
                "note": {
                  "en": "Compare conserved energy and long-time numerical trajectories/map properties in the nonlinear potential. The stored figure is not labeled a closed-form exact trajectory.",
                  "ja": "非線形ポテンシャルの保存エネルギーと長時間の数値軌道・写像の性質を比較します。保存図を閉形式の厳密軌道と呼びません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quartic-oscillator/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/quartic-oscillator/?lang=ja#references-ja"
                }
              },
              {
                "id": "harmonic-oscillator-exact",
                "name": {
                  "en": "Harmonic oscillator: Verlet phase error and energy",
                  "ja": "調和振動子：Verletの位相誤差とエネルギー"
                },
                "note": {
                  "en": "Analytic reference H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2.",
                  "ja": "解析解 H=(q²+p²)/2、(q₀,p₀)=(1,0.2)。固定刻み、非散逸1自由度。初期値・終端時刻・刻み数は入力に明記。最大刻みh=0.1はhω<2の安定域。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-harmonic-oscillator-exact-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-harmonic-oscillator-exact-ja"
                }
              },
              {
                "id": "validation-harmonic-oscillator",
                "name": {
                  "en": "Harmonic oscillator: Verlet phase error and energy — references and checks",
                  "ja": "調和振動子：Verletの位相誤差とエネルギー：参照・検証"
                },
                "note": {
                  "en": "CSV aligns numerical/analytic q,p and energy on the finest time grid. Observed order uses endpoint-state errors; energy deviation uses all recorded times.",
                  "ja": "CSVは最細刻みの時刻ごとに数値・解析のq,pとエネルギーを整列。観測次数は終端状態誤差から、エネルギー偏差は全保存時刻から計算。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/harmonic-oscillator/?lang=en#harmonic-oscillator-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/code-and-data/examples/harmonic-oscillator/?lang=ja#harmonic-oscillator-ja-validation"
                }
              },
              {
                "context_execution_id": "harmonic-oscillator",
                "id": "harmonic-oscillator-exact",
                "name": {
                  "en": "Harmonic oscillator: Verlet phase error and energy",
                  "ja": "調和振動子：Verletの位相誤差とエネルギー"
                },
                "note": {
                  "en": "Analytic reference H=(q²+p²)/2 and (q0,p0)=(1,0.2); one nondissipative degree of freedom, fixed steps. Inputs explicitly provide initial state, final time and counts. Largest h=0.1 lies in h*omega<2. An analytic reference card now links the existing fixed inputs and saved results: formula, point/time/radial sampling, edition SHA and executable code. This metadata registration is not a new execution. The existing gallery shows t≤10; the common fixed input ends at20.",
                  "ja": "解析解 H=(q²+p²)/2、(q₀,p₀)=(1,0.2)。固定刻み、非散逸1自由度。初期値・終端時刻・刻み数は入力に明記。最大刻みh=0.1はhω<2の安定域。 既存の固定入力・保存結果に対応する解析参照カードを追加。解析式、点・時刻・動径の標本化、配布版SHAと実行コードを相互に辿れます。過去の計算を再実行した記録ではありません。 既存ギャラリーはt≤10、共通固定入力は終端20です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-harmonic-oscillator-exact-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-harmonic-oscillator-exact-ja"
                }
              }
            ]
          },
          "id": "symplectic",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/symplectic/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/"
        },
        "title": {
          "en": "Symplectic integration: a canonical map, not an exact energy promise",
          "ja": "シンプレクティック積分：正準写像とエネルギーを分ける"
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
        "pointer": "/chapters/symplectic",
        "record_sha256": "5359c20d4f9fd506c6f5164846b821b8f98a5919ec3f120ee0cd675f749a032c",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/symplectic/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/symplectic/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Symplectic integration: a canonical map, not an exact energy promise\". Linked methods: Symplectic Euler; Velocity Verlet / particle leapfrog; Yoshida fourth-order composition; Symplectic Euler; Velocity Verlet / particle leapfrog; Yoshida fourth-order composition; Implicit midpoint; Classical RK4. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Hamiltonian systems and oscillators; Hamiltonian systems and oscillators; Kepler two-body problem; Coupled two-frequency harmonic oscillators; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Nonlinear quartic-potential oscillator — references and comparison conditions; Harmonic oscillator: Verlet phase error and energy; Harmonic oscillator: Verlet phase error and energy — references and checks; Harmonic oscillator: Verlet phase error and energy. Scope of linked resources: Compare conserved energy and long-time numerical trajectories/map properties in the nonlinear potential. The stored figure is not labeled a closed-form exact trajectory. Linked code: Symplectic Euler — code and checks; Harmonic oscillator: Verlet phase error and energy; Independently coded PIC spatial pipeline; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Coupled frequencies and finite-window resonance; A two-state BO / CP-type model with a short nuclear thermostat coupling; Velocity Verlet / particle leapfrog — code and checks; Yoshida fourth-order composition — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Linked figures: Nonlinear quartic-potential oscillator; Harmonic oscillator: Verlet phase error and energy. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Symplectic integration: a canonical map, not an exact energy promise",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-symplectic"
    },
    "coverage": "Resource metadata for chapter symplectic. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_symplectic.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-symplectic-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Symplectic integration: a canonical map, not an exact energy promise\". Linked methods: Symplectic Euler; Velocity Verlet / particle leapfrog; Yoshida fourth-order composition; Symplectic Euler; Velocity Verlet / particle leapfrog; Yoshida fourth-order composition; Implicit midpoint; Classical RK4. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Hamiltonian systems and oscillators; Hamiltonian systems and oscillators; Kepler two-body problem; Coupled two-frequency harmonic oscillators; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Nonlinear quartic-potential oscillator — references and comparison conditions; Harmonic oscillator: Verlet phase error and energy; Harmonic oscillator: Verlet phase error and energy — references and checks; Harmonic oscillator: Verlet phase error and energy. Scope of linked resources: Compare conserved energy and long-time numerical trajectories/map properties in the nonlinear potential. The stored figure is not labeled a closed-form exact trajectory. Linked code: Symplectic Euler — code and checks; Harmonic oscillator: Verlet phase error and energy; Independently coded PIC spatial pipeline; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Coupled frequencies and finite-window resonance; A two-state BO / CP-type model with a short nuclear thermostat coupling; Velocity Verlet / particle leapfrog — code and checks; Yoshida fourth-order composition — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Linked figures: Nonlinear quartic-potential oscillator; Harmonic oscillator: Verlet phase error and energy. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "symplectic",
          "シンプレクティック積分：正準写像とエネルギーを分ける",
          "Symplectic integration: a canonical map, not an exact energy promise",
          "nma-chapter-symplectic"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Symplectic integration: a canonical map, not an exact energy promise",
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
  "id": "nma-chapter-symplectic",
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
    "symplectic",
    "シンプレクティック積分：正準写像とエネルギーを分ける",
    "Symplectic integration: a canonical map, not an exact energy promise",
    "nma-chapter-symplectic"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Symplectic integration: a canonical map, not an exact energy promise",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-symplectic",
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

# Symplectic integration: a canonical map, not an exact energy promise

NaN metadata entry for the chapter "Symplectic integration: a canonical map, not an exact energy promise". Linked methods: Symplectic Euler; Velocity Verlet / particle leapfrog; Yoshida fourth-order composition; Symplectic Euler; Velocity Verlet / particle leapfrog; Yoshida fourth-order composition; Implicit midpoint; Classical RK4. Scope of linked resources: Methods used by this problem’s stored comparison data or corresponding public checks, rather than added solely for general applicability. Linked equations: Hamiltonian systems and oscillators; Hamiltonian systems and oscillators; Kepler two-body problem; Coupled two-frequency harmonic oscillators; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. Representative equations related to this problem. See the image/problem conditions and each execution example for initial conditions, boundary conditions and parameters. Linked references: Nonlinear quartic-potential oscillator — references and comparison conditions; Harmonic oscillator: Verlet phase error and energy; Harmonic oscillator: Verlet phase error and energy — references and checks; Harmonic oscillator: Verlet phase error and energy. Scope of linked resources: Compare conserved energy and long-time numerical trajectories/map properties in the nonlinear potential. The stored figure is not labeled a closed-form exact trajectory. Linked code: Symplectic Euler — code and checks; Harmonic oscillator: Verlet phase error and energy; Independently coded PIC spatial pipeline; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Short-time32body dynamics from a cold Plummer-density sample; Warm PIC linear Landau damping; Warm PIC two-stream initial growth; Coupled frequencies and finite-window resonance; A two-state BO / CP-type model with a short nuclear thermostat coupling; Velocity Verlet / particle leapfrog — code and checks; Yoshida fourth-order composition — code and checks. Scope of linked resources: Method-specific editions and related sources; fixed-input runs are listed separately. Linked figures: Nonlinear quartic-potential oscillator; Harmonic oscillator: Verlet phase error and energy. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-symplectic
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/symplectic
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

シンプレクティック積分：正準写像とエネルギーを分ける



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
