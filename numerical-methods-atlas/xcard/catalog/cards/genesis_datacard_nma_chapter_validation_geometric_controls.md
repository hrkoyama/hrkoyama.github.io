---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Geometric integration of constraints, orbits and multiple frequencies\". Linked methods: Velocity Verlet / particle leapfrog; Strang splitting; SHAKE constrained integration; RATTLE constrained integration; Velocity Verlet / particle leapfrog; Strang splitting. Scope of linked resources: Full-potential Verlet and a Strang impulse composition: half B kick, exact A flow, half B kick. A contains the fast oscillator and slow free drift; B contains the slow potential and the coupling. Linked equations: Coupled two-frequency harmonic oscillators; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Constrained planar pendulum; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Kepler two-body problem; Gravitational particle model; This execution’s formulation and conditions; Coupled two-frequency harmonic oscillators. Scope of linked resources: Separate continuous normal modes, the ideal split map, a map with stored floating-point coefficients, and repeated rounded updates. alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. Linked references: Coupled frequencies and finite-window resonance — references and comparison conditions; Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership — references and checks; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls — references and checks; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance — references and checks; Coupled frequencies and finite-window resonance; Constrained planar pendulum — references and comparison conditions; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Unsoftened Kepler two-body time error — references and comparison conditions; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls. Scope of linked resources: The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. Scope of linked resources: A genuinely coupled two-degree-of-freedom system uses twelve 64-step probes and six accuracy trajectories to separate normal modes, coordinate exchange, discrete maps and roundoff. Linked figures: Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance; Constrained planar pendulum; Unsoftened Kepler two-body time error. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-geometric-controls",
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
      "en": "Geometric integration of constraints, orbits and multiple frequencies",
      "ja": "拘束・軌道・多周波数の幾何積分"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-geometric-controls. See the original record for evidence and limitations."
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
        "id": "validation-geometric-controls",
        "resource_navigation": {
          "groups": {
            "code": [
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
                "id": "shake-rattle-pendulum",
                "method_ids": [
                  "shake",
                  "rattle"
                ],
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "Ten fixed pendulum evolutions distinguish position constraints, full-time tangent momentum and interior centered momentum.",
                  "ja": "単振り子の10固定軌道で、位置拘束、全時刻の接線運動量と内部点の中心化運動量を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja"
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
              }
            ],
            "equations": [
              {
                "context_problem_id": "multifrequency-resonance",
                "id": "coupled-harmonic-oscillators",
                "name": {
                  "en": "Coupled two-frequency harmonic oscillators",
                  "ja": "二周波数の結合調和振動子"
                },
                "note": {
                  "en": "Separate continuous normal modes, the ideal split map, a map with stored floating-point coefficients, and repeated rounded updates. alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi.",
                  "ja": "連続正規モード、理想分割写像、保存した浮動小数点係数の写像、実際の反復丸めを区別します。 α=1、ω=10/20、q0=(1,1/ω)、p0=0。中心probeは保存binary64のhとsin/cosをそのまま使い、πへ丸め直しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#coupled-harmonic-oscillators-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#coupled-harmonic-oscillators-ja"
                }
              },
              {
                "context_problem_id": "multifrequency-resonance",
                "id": "hamiltonian",
                "name": {
                  "en": "Hamiltonian systems and oscillators",
                  "ja": "Hamilton系・振動子"
                },
                "note": {
                  "en": "Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi.",
                  "ja": "正準方程式と分離可能なHamiltonianの代表形。調和・4次ポテンシャルの振動子で、エネルギー誤差とシンプレクティック性を比べます。 α=1、ω=10/20、q0=(1,1/ω)、p0=0。中心probeは保存binary64のhとsin/cosをそのまま使い、πへ丸め直しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hamiltonian-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hamiltonian-ja"
                }
              },
              {
                "id": "formulation-shake-rattle-pendulum",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Original scalar Newton position constraints, RATTLE final tangent impulses and SHAKE position pairs. SHAKE momentum is centered only at interior nodes; endpoint momenta are absent. SHAKE solves columns are eta, eta/h^2, position residual and Newton updates. Column1 uses the uniform recurrence normalization eta/h^2. For the first constrained half-step startup, the physical multiplier is 2*eta/h^2; later full position-Verlet steps use eta/h^2. Reverse-pair steps all use the later recurrence convention. RATTLE has its separate five-column normalization. No scientific gate or plot uses SHAKE column1.",
                  "ja": "独自のスカラーNewton位置拘束、RATTLE終端接線impulse、SHAKE位置対。SHAKEの運動量は内部点だけで中心化し、端点を作りません。 SHAKEのsolves列はeta、eta/h^2、位置残差、Newton更新数です。列1は一律にeta/h^2ですが、初回半刻みの物理乗数は2eta/h^2、以後の位置Verletではeta/h^2です。逆位置対はすべて後者です。判定と図はこの列1を使いません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=en#shake-rattle-pendulum-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja#shake-rattle-pendulum-ja-algorithm"
                }
              },
              {
                "id": "constrained-pendulum",
                "name": {
                  "en": "Constrained planar pendulum",
                  "ja": "拘束付き平面振り子"
                },
                "note": {
                  "en": "Distinguish the original position-constrained DAE, an underlying ODE based on differentiated constraints, and the SHAKE/RATTLE discrete maps.",
                  "ja": "元の位置拘束DAE、微分した拘束に基づくODE、SHAKE/RATTLEの離散写像を区別します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#constrained-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#constrained-pendulum-ja"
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
                "id": "formulation-kepler-eccentricity",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Original central-force KDK Verlet. Fixed, replayed and regenerated schedules are distinct. Positive radial crossings of cubic Hermite trajectories are localized by brentq.",
                  "ja": "独自の中心力KDK Verlet。固定・保存刻み再生・再生成刻みを区別し、cubic Hermite軌道の正の動径速度での交差をbrentqで局在化。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=en#kepler-eccentricity-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=ja#kepler-eccentricity-ja-algorithm"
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
                "id": "particle-gravity",
                "name": {
                  "en": "Gravitational particle model",
                  "ja": "重力粒子モデル"
                },
                "note": {
                  "en": "Isolated Plummer-softened forces and periodic mean-subtracted Poisson are distinct boundary problems. Public examples check static forces and kernels, not coupled self-gravitating flow evolution.",
                  "ja": "孤立系のPlummer軟化力と、周期・平均密度除去のPoisson式は異なる境界問題です。公開例は静的な力と境界核の検証で、自己重力流体の時間発展ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#particle-gravity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#particle-gravity-ja"
                }
              },
              {
                "id": "formulation-multifrequency-resonance",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Full-potential Verlet and a Strang impulse composition: half B kick, exact A flow, half B kick. A contains the fast oscillator and slow free drift; B contains the slow potential and the coupling.",
                  "ja": "全ポテンシャルVerletと、B半kick・A厳密flow・B半kickのStrang impulse。Aには高速調和振動子と低速自由流、Bには低速位置項と結合を含めます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=en#multifrequency-resonance-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=ja#multifrequency-resonance-ja-algorithm"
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
              }
            ],
            "figures": [
              {
                "id": "multifrequency-resonance",
                "image": {
                  "caption": {
                    "en": "Saved q1–q2 coordinates of the finest impulse trajectory, colored by physical time. This is one coupled trajectory, not a scanned phase diagram. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "保存した最細impulse軌道の実q1–q2座標と物理時刻。これは走査相図ではなく、結合した1軌道です。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 870,
                  "sha256": "971cc717fea17fc6184f618778728aa4b3929c651fe9b835dfa1e9bb4340a8c8",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance-preview.png",
                  "width": 1170
                },
                "name": {
                  "en": "Coupled frequencies and finite-window resonance",
                  "ja": "結合した2周波数系と共鳴の有限窓"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/multifrequency-resonance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/multifrequency-resonance/?lang=ja"
                }
              },
              {
                "id": "shake-rattle-pendulum",
                "image": {
                  "caption": {
                    "en": "SHAKE and RATTLE: constraints and momentum ownership: saved validation figure for this execution.",
                    "ja": "SHAKEとRATTLE：拘束と運動量の違い：この実行例の保存済み検証図。"
                  },
                  "height": 1200,
                  "kind": "case-validation",
                  "sha256": "1f59c992e01e6258c987ec518a675379cb426e43e1f8b2ad4f60085bcbba9794",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png",
                  "width": 1650
                },
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "high-index-pendulum",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png"
                }
              },
              {
                "id": "kepler-eccentricity",
                "image": {
                  "caption": {
                    "en": "Kepler eccentricity and time-step controls: saved validation figure for this execution.",
                    "ja": "離心率を変えたKepler軌道と時間刻み：この実行例の保存済み検証図。"
                  },
                  "height": 1200,
                  "kind": "case-validation",
                  "sha256": "43b8dbc48c05c258930ab6466734c3460613fe1372eb66d6c7c826c077b64b21",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png",
                  "width": 1650
                },
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "gravity-kepler",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png"
                }
              },
              {
                "id": "multifrequency-resonance",
                "image": {
                  "caption": {
                    "en": "Coupled frequencies and finite-window resonance: saved validation figure for this execution.",
                    "ja": "結合した2周波数系と共鳴の有限窓：この実行例の保存済み検証図。"
                  },
                  "height": 1200,
                  "kind": "case-validation",
                  "sha256": "d43c92c73eeae7dbbd83d9d13abdef46d1ed9a408ce3fb5bf958ef7be9172e2a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png",
                  "width": 1650
                },
                "name": {
                  "en": "Coupled frequencies and finite-window resonance",
                  "ja": "結合した2周波数系と共鳴の有限窓"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "multifrequency-resonance",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png"
                }
              },
              {
                "context_chapter_id": "validation-geometric-controls",
                "id": "high-index-pendulum",
                "image": {
                  "caption": {
                    "en": "Derive an explicit ODE from an index-three position constraint and compare drift and stabilization for consistent and inconsistent starts. Drawn from saved arrays. Axes for trajectories, states, time or iterations do not represent physical spatial dimensions.",
                    "ja": "位置拘束の指数3系から明示ODEを導き、整合・非整合初期値の拘束ドリフトと安定化を比較します。 保存配列から作図。 図の軌道・状態・時刻・反復の軸は、物理空間の次元を表しません。"
                  },
                  "height": 424,
                  "sha256": "5c9e7d6c1ffbdaac74b1ffd39702ac14caa6e17bf75d338359671bc5594a91a8",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum-preview.png",
                  "width": 1090
                },
                "name": {
                  "en": "Constrained planar pendulum",
                  "ja": "拘束付き振り子"
                },
                "note": {
                  "en": "Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-geometric-controls",
                "id": "gravity-kepler",
                "image": {
                  "caption": {
                    "en": "Validation figure from actual saved fixed-input calculation arrays.",
                    "ja": "固定入力を実際に計算した保存配列からの検証図。"
                  },
                  "height": 592,
                  "sha256": "12b3902c4f90faa30226cf0ca1c14e35c9f1de85339c09acbb7818a47a8ae758",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler-preview.png",
                  "width": 920
                },
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "multifrequency-resonance",
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "note": {
                  "en": "Full-potential Verlet and a Strang impulse composition: half B kick, exact A flow, half B kick. A contains the fast oscillator and slow free drift; B contains the slow potential and the coupling.",
                  "ja": "全ポテンシャルVerletと、B半kick・A厳密flow・B半kickのStrang impulse。Aには高速調和振動子と低速自由流、Bには低速位置項と結合を含めます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "context_problem_id": "multifrequency-resonance",
                "id": "strang-splitting",
                "name": {
                  "en": "Strang splitting",
                  "ja": "Strang分割"
                },
                "note": {
                  "en": "Full-potential Verlet and a Strang impulse composition: half B kick, exact A flow, half B kick. A contains the fast oscillator and slow free drift; B contains the slow potential and the coupling.",
                  "ja": "全ポテンシャルVerletと、B半kick・A厳密flow・B半kickのStrang impulse。Aには高速調和振動子と低速自由流、Bには低速位置項と結合を含めます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja"
                }
              },
              {
                "id": "shake",
                "name": {
                  "en": "SHAKE constrained integration",
                  "ja": "SHAKE拘束積分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/shake/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/shake/?lang=ja"
                }
              },
              {
                "id": "rattle",
                "name": {
                  "en": "RATTLE constrained integration",
                  "ja": "RATTLE拘束積分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rattle/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/rattle/?lang=ja"
                }
              },
              {
                "id": "verlet",
                "name": {
                  "en": "Velocity Verlet / particle leapfrog",
                  "ja": "速度Verlet／粒子leapfrog法"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/verlet/?lang=ja"
                }
              },
              {
                "id": "strang-splitting",
                "name": {
                  "en": "Strang splitting",
                  "ja": "Strang分割"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/strang-splitting/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-multifrequency-resonance",
                "name": {
                  "en": "Coupled frequencies and finite-window resonance — references and comparison conditions",
                  "ja": "結合した2周波数系と共鳴の有限窓：参照・比較条件"
                },
                "note": {
                  "en": "The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80.",
                  "ja": "116主判定。独立の結合固有モード解析、保存係数Decimal80/120・Fraction写像、段階別γ8丸め上界を区別。理想πのJordan構造は有理恒等式で別確認。 各probeは現在保存した係数hexからDecimal80/120を評価し、6精度軌道はDecimal80を用います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/multifrequency-resonance/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/multifrequency-resonance/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "multifrequency-resonance",
                "id": "multifrequency-resonance",
                "name": {
                  "en": "Coupled frequencies and finite-window resonance",
                  "ja": "結合した2周波数系と共鳴の有限窓"
                },
                "note": {
                  "en": "Semi-analytic reference alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem.",
                  "ja": "半解析解 α=1、ω=10/20、q0=(1,1/ω)、p0=0。中心probeは保存binary64のhとsin/cosをそのまま使い、πへ丸め直しません。 中心の実浮動係数写像はunresolvedとし、理想πのJordan性を移しません。64刻み増幅と小さい固定入力の観測であり、走査した共鳴図・一般安定性・長時間の普遍誤差定理は主張しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-multifrequency-resonance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-multifrequency-resonance-ja"
                }
              },
              {
                "id": "shake-rattle-pendulum",
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "Semi-analytic reference L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion.",
                  "ja": "半解析解 L=m=g=1、初期角0.7、初期角速度0。C=(q·q−1)/2、T=100、h=0.04/0.02/0.01。拘束目標1e−13と粗格子の1e−10比較を固定。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-shake-rattle-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-shake-rattle-pendulum-ja"
                }
              },
              {
                "id": "kepler-eccentricity",
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "note": {
                  "en": "Semi-analytic reference a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint.",
                  "ja": "半解析解 a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-kepler-eccentricity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-kepler-eccentricity-ja"
                }
              },
              {
                "id": "multifrequency-resonance",
                "name": {
                  "en": "Coupled frequencies and finite-window resonance",
                  "ja": "結合した2周波数系と共鳴の有限窓"
                },
                "note": {
                  "en": "Semi-analytic reference alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi.",
                  "ja": "半解析解 α=1、ω=10/20、q0=(1,1/ω)、p0=0。中心probeは保存binary64のhとsin/cosをそのまま使い、πへ丸め直しません。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-multifrequency-resonance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-multifrequency-resonance-ja"
                }
              },
              {
                "id": "validation-shake-rattle-pendulum",
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership — references and checks",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い：参照・検証"
                },
                "note": {
                  "en": "A separately qualified Jacobi family and angular DOP853 reference support 74 main decisions. Finite-C centered identities, two-delta reduced-map diagnostics and position-pair versus full-state reversals are distinct.",
                  "ja": "独立Jacobi解析族と角度系DOP853の資格、74主判定。有限Cの中心化恒等式、2段階FDの縮約写像診断、位置対／全状態の逆積分を分離。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=en#shake-rattle-pendulum-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/shake-rattle-pendulum/?lang=ja#shake-rattle-pendulum-ja-validation"
                }
              },
              {
                "context_execution_id": "shake-rattle-pendulum",
                "id": "high-index-pendulum",
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "Semi-analytic reference m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
                  "ja": "半解析解 m=L=g=1、初期角0.7、初期角速度0。非整合制御では半径方向速度を明示的に加えます。 投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-high-index-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-high-index-pendulum-ja"
                }
              },
              {
                "context_execution_id": "shake-rattle-pendulum",
                "id": "shake-rattle-pendulum",
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "Semi-analytic reference L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency.",
                  "ja": "半解析解 L=m=g=1、初期角0.7、初期角速度0。C=(q·q−1)/2、T=100、h=0.04/0.02/0.01。拘束目標1e−13と粗格子の1e−10比較を固定。 原著SHAKE/RATTLE本文は未読で、著者講義ノートの選択箇所を確認。有限差分のsymplectic defectは一般証明ではなく、中心化SHAKE速度にRATTLEの接線拘束を要求しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-shake-rattle-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-shake-rattle-pendulum-ja"
                }
              },
              {
                "id": "validation-kepler-eccentricity",
                "name": {
                  "en": "Kepler eccentricity and time-step controls — references and checks",
                  "ja": "離心率を変えたKepler軌道と時間刻み：参照・検証"
                },
                "note": {
                  "en": "An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects.",
                  "ja": "独立のKepler方程式brentq／二分法解析族、92主判定。全状態誤差とエネルギー・角運動量、8回以上の近日点、有限窓の順序と反転誤差を検査。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=en#kepler-eccentricity-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/kepler-eccentricity/?lang=ja#kepler-eccentricity-ja-validation"
                }
              },
              {
                "context_execution_id": "kepler-eccentricity",
                "id": "gravity-kepler",
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Analytic reference G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. One orbit at fixed eccentricity only; softened binaries and long-time behavior are outside this exact reference.",
                  "ja": "解析解 G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gravity-kepler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gravity-kepler-ja"
                }
              },
              {
                "context_execution_id": "kepler-eccentricity",
                "id": "kepler-eccentricity",
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "note": {
                  "en": "Semi-analytic reference a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration.",
                  "ja": "半解析解 a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。 保存量の小さい誤差から位相精度を推論しません。変動刻み写像の正準symplectic defectは測定せず、固定hの性質をそのまま移しません。初期解像度R1は数値実行前の漸近解析でR2へ改訂。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-kepler-eccentricity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-kepler-eccentricity-ja"
                }
              },
              {
                "id": "validation-multifrequency-resonance",
                "name": {
                  "en": "Coupled frequencies and finite-window resonance — references and checks",
                  "ja": "結合した2周波数系と共鳴の有限窓：参照・検証"
                },
                "note": {
                  "en": "The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80.",
                  "ja": "116主判定。独立の結合固有モード解析、保存係数Decimal80/120・Fraction写像、段階別γ8丸め上界を区別。理想πのJordan構造は有理恒等式で別確認。 各probeは現在保存した係数hexからDecimal80/120を評価し、6精度軌道はDecimal80を用います。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=en#multifrequency-resonance-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/multifrequency-resonance/?lang=ja#multifrequency-resonance-ja-validation"
                }
              },
              {
                "context_execution_id": "multifrequency-resonance",
                "id": "multifrequency-resonance",
                "name": {
                  "en": "Coupled frequencies and finite-window resonance",
                  "ja": "結合した2周波数系と共鳴の有限窓"
                },
                "note": {
                  "en": "Semi-analytic reference alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem.",
                  "ja": "半解析解 α=1、ω=10/20、q0=(1,1/ω)、p0=0。中心probeは保存binary64のhとsin/cosをそのまま使い、πへ丸め直しません。 中心の実浮動係数写像はunresolvedとし、理想πのJordan性を移しません。64刻み増幅と小さい固定入力の観測であり、走査した共鳴図・一般安定性・長時間の普遍誤差定理は主張しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-multifrequency-resonance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-multifrequency-resonance-ja"
                }
              },
              {
                "context_chapter_id": "validation-geometric-controls",
                "id": "problem-high-index-pendulum",
                "name": {
                  "en": "Constrained planar pendulum — references and comparison conditions",
                  "ja": "拘束付き振り子：参照・比較条件"
                },
                "note": {
                  "en": "Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately. Qualify the Jacobi family against two independent angular ODE runs, then compare states, exact constraint laws and energy/work budgets. A separately qualified Jacobi family and angular DOP853 reference support 74 main decisions. Finite-C centered identities, two-delta reduced-map diagnostics and position-pair versus full-state reversals are distinct.",
                  "ja": "SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。 Jacobi解析族と独立角度ODE2計算を資格確認し、場・拘束の厳密法則・エネルギー仕事収支を比較します。 独立Jacobi解析族と角度系DOP853の資格、74主判定。有限Cの中心化恒等式、2段階FDの縮約写像診断、位置対／全状態の逆積分を分離。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/high-index-pendulum/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-geometric-controls",
                "context_problem_id": "high-index-pendulum",
                "id": "high-index-pendulum",
                "name": {
                  "en": "Index reduction, constraint drift and explicit stabilization for a pendulum",
                  "ja": "振り子の指数低減・拘束ドリフト・明示安定化"
                },
                "note": {
                  "en": "Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately. Semi-analytic reference m=L=g=1, initial angle 0.7 and zero angular velocity; off-manifold controls explicitly add radial velocity. No projection, normalization or SHAKE/RATTLE; no general index-three-solver or symplecticity claim.",
                  "ja": "SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。 半解析解 m=L=g=1、初期角0.7、初期角速度0。非整合制御では半径方向速度を明示的に加えます。 投影・正規化・SHAKE/RATTLEなし。一般指数3ソルバーやシンプレクティック性の検証ではありません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-high-index-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-high-index-pendulum-ja"
                }
              },
              {
                "context_chapter_id": "validation-geometric-controls",
                "context_problem_id": "high-index-pendulum",
                "id": "shake-rattle-pendulum",
                "name": {
                  "en": "SHAKE and RATTLE: constraints and momentum ownership",
                  "ja": "SHAKEとRATTLE：拘束と運動量の違い"
                },
                "note": {
                  "en": "Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately. Semi-analytic reference L=m=g=1, initial angle 0.7 and zero angular velocity. C=(q·q−1)/2, T=100 and h=0.04/0.02/0.01; position targets are fixed at 1e−13, with a coarse 1e−10 companion. Original SHAKE and RATTLE full texts remain unread; selected author lecture notes were inspected. The finite-difference symplectic defect is a local proxy, not a general proof, and centered SHAKE velocity is not assigned RATTLE tangency.",
                  "ja": "SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。 半解析解 L=m=g=1、初期角0.7、初期角速度0。C=(q·q−1)/2、T=100、h=0.04/0.02/0.01。拘束目標1e−13と粗格子の1e−10比較を固定。 原著SHAKE/RATTLE本文は未読で、著者講義ノートの選択箇所を確認。有限差分のsymplectic defectは一般証明ではなく、中心化SHAKE速度にRATTLEの接線拘束を要求しません。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-shake-rattle-pendulum-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-shake-rattle-pendulum-ja"
                }
              },
              {
                "context_chapter_id": "validation-geometric-controls",
                "id": "problem-gravity-kepler",
                "name": {
                  "en": "Unsoftened Kepler two-body time error — references and comparison conditions",
                  "ja": "無軟化Kepler二体の時間誤差：参照・比較条件"
                },
                "note": {
                  "en": "Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately. Time refinement/phase, synchronized all-step energy,P/L/COM,independent pair force and root residuals. An independent Kepler-equation family, qualified with brentq and bisection, supports 92 main decisions: full-state error, energy/angular momentum, at least eight periapses, finite-window order and reversal defects.",
                  "ja": "SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。 位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。 独立のKepler方程式brentq／二分法解析族、92主判定。全状態誤差とエネルギー・角運動量、8回以上の近日点、有限窓の順序と反転誤差を検査。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gravity-kepler/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-geometric-controls",
                "context_problem_id": "gravity-kepler",
                "id": "gravity-kepler",
                "name": {
                  "en": "Unsoftened Kepler two-body time error",
                  "ja": "無軟化Kepler二体の時間誤差"
                },
                "note": {
                  "en": "Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately. Analytic reference G=M=a1,e.4,masses.6/.4,epsilon0,128/256/512steps,initialCOM/P0. One orbit at fixed eccentricity only; softened binaries and long-time behavior are outside this exact reference.",
                  "ja": "SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。 解析解 G=M=a1,e.4,masses.6/.4、epsilon0、128/256/512steps、初期COM/P0。 位相/時間次数、全同期stepエネルギー、P/L/COM、独立pair力とroot残差。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。 1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gravity-kepler-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gravity-kepler-ja"
                }
              },
              {
                "context_chapter_id": "validation-geometric-controls",
                "context_problem_id": "gravity-kepler",
                "id": "kepler-eccentricity",
                "name": {
                  "en": "Kepler eccentricity and time-step controls",
                  "ja": "離心率を変えたKepler軌道と時間刻み"
                },
                "note": {
                  "en": "Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately. Semi-analytic reference a=mu=reduced mass=1, without softening. One-period runs use 512/1024/2048 steps; ten-period controls use h0=2π/2048. Variable steps use h=h0|q| at the current state, with only the final step shortened to the physical endpoint. Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration.",
                  "ja": "SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。 半解析解 a=μ=換算質量=1、軟化なし。1周期は512/1024/2048刻み、10周期は基準2048刻み/周期。変動刻みh=h0|q|を現在状態から定め、最後だけ物理終端へ短縮。 保存量の小さい誤差から位相精度を推論しません。変動刻み写像の正準symplectic defectは測定せず、固定hの性質をそのまま移しません。初期解像度R1は数値実行前の漸近解析でR2へ改訂。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-kepler-eccentricity-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-kepler-eccentricity-ja"
                }
              }
            ]
          },
          "id": "validation-geometric-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Fixed small examples compare SHAKE/RATTLE, Kepler orbits and coupled oscillators. Constraints, phase, energy and rounding effects are reported separately.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 SHAKE/RATTLE、Kepler軌道、結合振動子を固定した小規模条件で比較します。拘束、位相、エネルギーと丸め誤差を別々に示します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-geometric-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-geometric-controls/"
        },
        "title": {
          "en": "Geometric integration of constraints, orbits and multiple frequencies",
          "ja": "拘束・軌道・多周波数の幾何積分"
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
        "pointer": "/chapters/validation-geometric-controls",
        "record_sha256": "ba1df42f393204f8a7773a3c6436d3387cac0b64b2f555c28eecc3ca0b35f6cd",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-geometric-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-geometric-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Geometric integration of constraints, orbits and multiple frequencies\". Linked methods: Velocity Verlet / particle leapfrog; Strang splitting; SHAKE constrained integration; RATTLE constrained integration; Velocity Verlet / particle leapfrog; Strang splitting. Scope of linked resources: Full-potential Verlet and a Strang impulse composition: half B kick, exact A flow, half B kick. A contains the fast oscillator and slow free drift; B contains the slow potential and the coupling. Linked equations: Coupled two-frequency harmonic oscillators; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Constrained planar pendulum; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Kepler two-body problem; Gravitational particle model; This execution’s formulation and conditions; Coupled two-frequency harmonic oscillators. Scope of linked resources: Separate continuous normal modes, the ideal split map, a map with stored floating-point coefficients, and repeated rounded updates. alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. Linked references: Coupled frequencies and finite-window resonance — references and comparison conditions; Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership — references and checks; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls — references and checks; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance — references and checks; Coupled frequencies and finite-window resonance; Constrained planar pendulum — references and comparison conditions; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Unsoftened Kepler two-body time error — references and comparison conditions; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls. Scope of linked resources: The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. Scope of linked resources: A genuinely coupled two-degree-of-freedom system uses twelve 64-step probes and six accuracy trajectories to separate normal modes, coordinate exchange, discrete maps and roundoff. Linked figures: Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance; Constrained planar pendulum; Unsoftened Kepler two-body time error. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Geometric integration of constraints, orbits and multiple frequencies",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-geometric-controls"
    },
    "coverage": "Resource metadata for chapter validation-geometric-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_geometric_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-geometric-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Geometric integration of constraints, orbits and multiple frequencies\". Linked methods: Velocity Verlet / particle leapfrog; Strang splitting; SHAKE constrained integration; RATTLE constrained integration; Velocity Verlet / particle leapfrog; Strang splitting. Scope of linked resources: Full-potential Verlet and a Strang impulse composition: half B kick, exact A flow, half B kick. A contains the fast oscillator and slow free drift; B contains the slow potential and the coupling. Linked equations: Coupled two-frequency harmonic oscillators; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Constrained planar pendulum; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Kepler two-body problem; Gravitational particle model; This execution’s formulation and conditions; Coupled two-frequency harmonic oscillators. Scope of linked resources: Separate continuous normal modes, the ideal split map, a map with stored floating-point coefficients, and repeated rounded updates. alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. Linked references: Coupled frequencies and finite-window resonance — references and comparison conditions; Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership — references and checks; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls — references and checks; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance — references and checks; Coupled frequencies and finite-window resonance; Constrained planar pendulum — references and comparison conditions; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Unsoftened Kepler two-body time error — references and comparison conditions; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls. Scope of linked resources: The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. Scope of linked resources: A genuinely coupled two-degree-of-freedom system uses twelve 64-step probes and six accuracy trajectories to separate normal modes, coordinate exchange, discrete maps and roundoff. Linked figures: Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance; Constrained planar pendulum; Unsoftened Kepler two-body time error. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-geometric-controls",
          "拘束・軌道・多周波数の幾何積分",
          "Geometric integration of constraints, orbits and multiple frequencies",
          "nma-chapter-validation-geometric-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Geometric integration of constraints, orbits and multiple frequencies",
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
  "id": "nma-chapter-validation-geometric-controls",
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
    "validation-geometric-controls",
    "拘束・軌道・多周波数の幾何積分",
    "Geometric integration of constraints, orbits and multiple frequencies",
    "nma-chapter-validation-geometric-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Geometric integration of constraints, orbits and multiple frequencies",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-geometric-controls",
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

# Geometric integration of constraints, orbits and multiple frequencies

NaN metadata entry for the chapter "Geometric integration of constraints, orbits and multiple frequencies". Linked methods: Velocity Verlet / particle leapfrog; Strang splitting; SHAKE constrained integration; RATTLE constrained integration; Velocity Verlet / particle leapfrog; Strang splitting. Scope of linked resources: Full-potential Verlet and a Strang impulse composition: half B kick, exact A flow, half B kick. A contains the fast oscillator and slow free drift; B contains the slow potential and the coupling. Linked equations: Coupled two-frequency harmonic oscillators; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Constrained planar pendulum; Hamiltonian systems and oscillators; This execution’s formulation and conditions; Kepler two-body problem; Gravitational particle model; This execution’s formulation and conditions; Coupled two-frequency harmonic oscillators. Scope of linked resources: Separate continuous normal modes, the ideal split map, a map with stored floating-point coefficients, and repeated rounded updates. alpha=1, omega=10/20, q0=(1,1/omega) and p0=0. Central probes retain the evaluated binary64 h and sin/cos coefficients without snapping to mathematical pi. Linked references: Coupled frequencies and finite-window resonance — references and comparison conditions; Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership — references and checks; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls — references and checks; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance — references and checks; Coupled frequencies and finite-window resonance; Constrained planar pendulum — references and comparison conditions; Index reduction, constraint drift and explicit stabilization for a pendulum; SHAKE and RATTLE: constraints and momentum ownership; Unsoftened Kepler two-body time error — references and comparison conditions; Unsoftened Kepler two-body time error; Kepler eccentricity and time-step controls. Scope of linked resources: The 116 main decisions distinguish independent coupled normal modes, Decimal80/120 and Fraction frozen-coefficient maps, and stagewise gamma8 roundoff allowances. Ideal-pi Jordan structure is checked separately by rational identities. Each probe uses the current saved coefficient hex for its own Decimal80/120 actions; six accuracy actions use Decimal80. Scope of linked resources: A genuinely coupled two-degree-of-freedom system uses twelve 64-step probes and six accuracy trajectories to separate normal modes, coordinate exchange, discrete maps and roundoff. Linked figures: Coupled frequencies and finite-window resonance; SHAKE and RATTLE: constraints and momentum ownership; Kepler eccentricity and time-step controls; Coupled frequencies and finite-window resonance; Constrained planar pendulum; Unsoftened Kepler two-body time error. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-geometric-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-geometric-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

拘束・軌道・多周波数の幾何積分



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
