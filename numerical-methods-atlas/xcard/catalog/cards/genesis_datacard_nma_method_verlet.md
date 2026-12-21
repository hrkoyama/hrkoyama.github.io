---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas method resource. Existing releases: A second-order reversible symplectic method using half kick, drift and half kick for position-dependent forces. Released unit-mass harmonic/quartic oscillators illustrate why energy error and geometric structure preservation are different properties. Additional fixed examples: Unsoftened Kepler two-body time error, Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Additional fixed examples: Warm PIC linear Landau damping, Warm PIC two-stream initial growth. See each release for assumptions and checked scope. Additional fixed examples: Independently coded PIC spatial pipeline. See each release for assumptions and checked scope. Additional fixed examples: Kepler eccentricity and time-step controls, Coupled frequencies and finite-window resonance. See each release for assumptions and checked scope.",
      "ja": "既存配布版：位置だけに依存する力を、半分のkick・drift・半分のkickで進める2次の可逆・シンプレクティック法。公開例は単位質量の調和/四次振動子で、エネルギー誤差と構造保存が同じでないことを確かめる。 追加固定例：無軟化Kepler二体の時間誤差、冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。 追加固定例：温かいPICの線形Landau減衰、温かいPICの二流初期成長。条件と検証範囲は各配布版で確認してください。 追加固定例：PIC空間演算の独立実装照合。条件と検証範囲は各配布版で確認してください。 追加固定例：離心率を変えたKepler軌道と時間刻み、結合した2周波数系と共鳴の有限窓。条件と検証範囲は各配布版で確認してください。"
    },
    "discovery_description_sources": [
      "/atlas/name"
    ],
    "legacy_id": "verlet",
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
      "en": "Velocity Verlet / particle leapfrog",
      "ja": "速度Verlet／粒子leapfrog法"
    },
    "original_metadata_description": {
      "en": "Existing releases: A second-order reversible symplectic method using half kick, drift and half kick for position-dependent forces. Released unit-mass harmonic/quartic oscillators illustrate why energy error and geometric structure preservation are different properties. Additional fixed examples: Unsoftened Kepler two-body time error, Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Additional fixed examples: Warm PIC linear Landau damping, Warm PIC two-stream initial growth. See each release for assumptions and checked scope. Additional fixed examples: Independently coded PIC spatial pipeline. See each release for assumptions and checked scope. Additional fixed examples: Kepler eccentricity and time-step controls, Coupled frequencies and finite-window resonance. See each release for assumptions and checked scope.",
      "ja": "既存配布版：位置だけに依存する力を、半分のkick・drift・半分のkickで進める2次の可逆・シンプレクティック法。公開例は単位質量の調和/四次振動子で、エネルギー誤差と構造保存が同じでないことを確かめる。 追加固定例：無軟化Kepler二体の時間誤差、冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。 追加固定例：温かいPICの線形Landau減衰、温かいPICの二流初期成長。条件と検証範囲は各配布版で確認してください。 追加固定例：PIC空間演算の独立実装照合。条件と検証範囲は各配布版で確認してください。 追加固定例：離心率を変えたKepler軌道と時間刻み、結合した2周波数系と共鳴の有限窓。条件と検証範囲は各配布版で確認してください。"
    },
    "records": [
      {
        "aliases": [
          "Verlet法",
          "ベルレ法",
          "速度ベルレ法",
          "velocity Verlet",
          "particle leapfrog"
        ],
        "assumptions": [
          "The released example is an autonomous separable one-degree-of-freedom Hamiltonian H(q,p)=p²/2+V(q) with unit mass and V=q²/2 or q²/2+q⁴/4.",
          "The force is −V'(q), depending only on position. The update is p_half=p−h V'(q)/2, q_new=q+h p_half, p_new=p_half−h V'(q_new)/2.",
          "Reversibility and symplecticity refer to the same fixed-step map. Dynamical time scales must still be resolved for accuracy and stability."
        ],
        "assumptions_ja": [
          "公開例は1自由度、単位質量の自律・分離Hamiltonian H(q,p)=p²/2+V(q)。V=q²/2またはq²/2+q⁴/4。",
          "力は−V'(q)で位置のみに依存する。p_half=p−h V'(q)/2、q_new=q+h p_half、p_new=p_half−h V'(q_new)/2を用いる。",
          "可逆性とシンプレクティック性の説明は固定刻みの同じ写像に対するもの。精度と安定性のため力学的時間尺度を解像する。"
        ],
        "batch28_existing_variant_labels": true,
        "boundary_conditions": "Spatial boundary conditions do not apply to this oscillator phase-space map. It is a different problem from the original periodic Lennard-Jones fluid; particle periodicity, walls and constraints are not implemented here.",
        "boundary_conditions_ja": "この振動子の位相空間写像に空間境界条件は該当しない。原報の周期Lennard–Jones流体とは別の問題であり、粒子の周期境界や壁・拘束はこの実装にない。",
        "code_mapping_scope": "Related chapter modules and test files; not a claim that each test covers every named method.",
        "code_modules": [
          "hamiltonian"
        ],
        "depth_additional_releases": [
          {
            "case_ids": [
              "thermal-landau-damping",
              "thermal-two-stream"
            ],
            "edition": "2026-11-23",
            "group": "warm-pic"
          },
          {
            "case_ids": [
              "pic-independent-spatial"
            ],
            "edition": "2026-11-23",
            "group": "pic-spatial"
          },
          {
            "case_ids": [
              "kepler-eccentricity",
              "multifrequency-resonance"
            ],
            "edition": "2026-11-24",
            "group": "geometric-controls"
          },
          {
            "case_ids": [
              "two-state-bo-cp-ou"
            ],
            "edition": "2026-11-25",
            "group": "quantum-small"
          }
        ],
        "depth_release": {
          "case_ids": [
            "gravity-kepler",
            "gravity-plummer-short"
          ],
          "edition": "2026-11-23",
          "group": "gravity-dynamics"
        },
        "depth_scope": {
          "en": "Additional fixed examples: Unsoftened Kepler two-body time error, Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Additional fixed examples: Warm PIC linear Landau damping, Warm PIC two-stream initial growth. See each release for assumptions and checked scope. Additional fixed examples: Independently coded PIC spatial pipeline. See each release for assumptions and checked scope.",
          "ja": "追加固定例：無軟化Kepler二体の時間誤差、冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。 追加固定例：温かいPICの線形Landau減衰、温かいPICの二流初期成長。条件と検証範囲は各配布版で確認してください。 追加固定例：PIC空間演算の独立実装照合。条件と検証範囲は各配布版で確認してください。"
        },
        "group": {
          "en": "Time integration",
          "id": "time",
          "ja": "時間積分"
        },
        "id": "verlet",
        "limitations": {
          "en": "Limits of existing releases: The original Hamiltonian is not exactly preserved at each step. A symplectic map can still be unstable at large steps; for the ω=1 harmonic oscillator, |h|<2 is the interior stability interval. Velocity-dependent forces, friction/thermostats, constraints, generic variable steps and nonseparable Hamiltonians require different treatment. This function is not a general molecular-dynamics solver. Additional fixed examples: One orbit at fixed eccentricity only; softened binaries and long-time behavior are outside this exact reference. Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim. Additional fixed examples: Small fixed1D1V collisionless electrons with fixed ions. Every positive-weight Gauss-velocity full-f carrier moves. Seed SE/t intervals are conditional on quiet spatial shifts, not iid particle noise or N^(-1/2) convergence. Velocity-quadrature bias has a separate doubling probe. The independent reference is a derived linear continuum IVP, not a second nonlinear Vlasov engine. Late two-stream behavior is diagnostic; no saturation-value gate. Even-grid Nyquist charge is separately reported rather than included in a full-spectrum Gauss claim. Four-shift Student-t intervals are nominal conditional summaries; neither coverage of the exact rate nor total error is established. Small fixed1D1V collisionless electrons with fixed ions. Every positive-weight Gauss-velocity full-f carrier moves. Seed SE/t intervals are conditional on quiet spatial shifts, not iid particle noise or N^(-1/2) convergence. Velocity-quadrature bias has a separate doubling probe. The independent reference is a derived linear continuum IVP, not a second nonlinear Vlasov engine. Late two-stream behavior is diagnostic; no saturation-value gate. Even-grid Nyquist charge is separately reported rather than included in a full-spectrum Gauss claim. Four-shift Student-t intervals are nominal conditional summaries; neither coverage of the exact rate nor total error is established. Additional fixed examples: Independent coding check of discrete spatial operators. It does not change the time integrator/continuum model, establish continuum convergence, or reproduce the cold-plasma oscillation reference. A related supplement of cold-plasma-pic; the finite warm velocity spread is explicit. The preceding limitations describe earlier editions. This additional release: Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration. The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem.",
          "ja": "既存配布版の制約：元のHamiltonianを各ステップで厳密保存するわけではない。シンプレクティックでも大刻みは不安定になり得て、ω=1の調和振動子では|h|<2が安定域の内部。速度依存力、摩擦・サーモスタット、拘束、一般の可変刻みや非分離Hamiltonianでは、同じ性質をそのまま保証できない。公開関数は一般分子動力学solverではない。 今回の追加固定例：1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。 冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。 今回の追加固定例：1D1V・固定イオン・無衝突の小規模例です。正のGauss速度重みのfull-f粒子を全て動かします。4シードのSEとt区間は静かな空間シフトに条件付けられ、i.i.d.粒子雑音やN^(-1/2)収束の証明ではありません。速度積分の偏りは別の倍増計算で検査。線形参照は独立した連続モデルの導出で、独立非線形Vlasovエンジンではありません。二流の後期は診断表示で飽和値を合否に用いません。偶数格子のNyquist電荷を別記し、そのモードまでGauss則を満たすとは表示しません。 4シフトのStudent-t区間は名目上の条件付き要約で、真の率に対する被覆率や全誤差を検証したものではありません。 1D1V・固定イオン・無衝突の小規模例です。正のGauss速度重みのfull-f粒子を全て動かします。4シードのSEとt区間は静かな空間シフトに条件付けられ、i.i.d.粒子雑音やN^(-1/2)収束の証明ではありません。速度積分の偏りは別の倍増計算で検査。線形参照は独立した連続モデルの導出で、独立非線形Vlasovエンジンではありません。二流の後期は診断表示で飽和値を合否に用いません。偶数格子のNyquist電荷を別記し、そのモードまでGauss則を満たすとは表示しません。 4シフトのStudent-t区間は名目上の条件付き要約で、真の率に対する被覆率や全誤差を検証したものではありません。 今回の追加固定例：離散演算の独立したコーディング照合です。時間積分法や連続方程式を変えた独立エンジン、連続極限の収束、冷たいプラズマの振動参照の再現を意味しません。既存cold-plasma-picの関連補助検証として扱い、温かい初期速度の軌道を冷たい解と同一視しません。 上記の制限は既存配布版の範囲です。今回の追加配布版：保存量の小さい誤差から位相精度を推論しません。変動刻み写像の正準symplectic defectは測定せず、固定hの性質をそのまま移しません。初期解像度R1は数値実行前の漸近解析でR2へ改訂。 中心の実浮動係数写像はunresolvedとし、理想πのJordan性を移しません。64刻み増幅と小さい固定入力の観測であり、走査した共鳴図・一般安定性・長時間の普遍誤差定理は主張しません。"
        },
        "metadata_review": {
          "level": "method-specific source-and-code inspection; no numerical rerun; reference access recorded individually",
          "on": "2026-11-22",
          "supplemental_review": {
            "level": "Frozen fixed inputs, independently reviewed references and criteria, actual pytest/main and independently extracted ZIP. See release-specific scope and retained failure history.",
            "on": "2026-11-24"
          }
        },
        "method_review": {
          "avoid_when": {
            "en": [
              "The same geometric guarantees are expected to survive added velocity forces, friction or constraints automatically.",
              "A general-mass, many-particle or adaptive-step implementation is required."
            ],
            "ja": [
              "速度依存力や摩擦、拘束を追加しても同じ構造保存が自動的に成り立つと期待する。",
              "任意質量・多粒子系や適応刻みの汎用実装を必要とする。"
            ]
          },
          "fields": {
            "assumptions": {
              "reason": {
                "en": "Inspected _gradient, _verlet and both supported potentials.",
                "ja": "_gradient・_verletと選択できる2ポテンシャルを確認。"
              },
              "state": "specified"
            },
            "boundary_conditions": {
              "reason": {
                "en": "The finite-dimensional oscillator map has no boundary input.",
                "ja": "有限次元の振動子写像で境界の入力はない。"
              },
              "state": "not-applicable"
            },
            "limitations": {
              "reason": {
                "en": "Separates energy error, map geometry and step stability.",
                "ja": "エネルギー誤差、写像の構造、刻みの安定性を分離。"
              },
              "state": "specified"
            },
            "units": {
              "reason": {
                "en": "Unit mass/frequency follow from the drift coefficient and potential.",
                "ja": "driftの係数1とポテンシャルからm=ω=1の尺度を明示。"
              },
              "state": "specified"
            }
          },
          "on": "2026-11-22",
          "problem": {
            "en": "Trajectories and long-time geometric behaviour of Hamiltonian systems with a position-dependent potential.",
            "ja": "位置依存ポテンシャルを持つHamilton系の軌道と長時間の幾何学的挙動。"
          },
          "use_when": {
            "en": [
              "Compare fixed-step reversibility/symplecticity with energy error for a separable Hamiltonian.",
              "An oscillator teaching example with resolved position-dependent-force time scales is useful."
            ],
            "ja": [
              "固定刻みで、分離Hamiltonianの可逆性・シンプレクティック性とエネルギー誤差を比較したい。",
              "位置依存力の時間尺度を解像できる振動子の教材例が欲しい。"
            ]
          },
          "variant": {
            "en": "Kick–drift–kick (velocity-Verlet form) in hamiltonian._verlet, restricted to unit-mass one-dimensional harmonic/quartic oscillators; distinguished from the original paper's position recurrence.",
            "ja": "hamiltonian._verletのkick–drift–kick（velocity-Verlet形）。公開の対象は単位質量の1次元調和・四次振動子で、Verlet原報の位置漸化式とは表現を区別する。"
          },
          "verification": {
            "evidence": [
              {
                "kind": "implementation",
                "label": "_gradient; _verlet; canonical_step; trajectory; energy",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/numart/hamiltonian.py"
              },
              {
                "kind": "test",
                "label": "test_canonical_oscillator_refinement_order; test_map_jacobians_against_independent_differences_and_symplectic_form; test_symmetric_maps_reverse_fixed_steps_for_nonlinear_system; test_energy_is_distinct_from_symplecticity; test_large_step_can_be_symplectic_and_unstable",
                "url": "https://hrkoyama.github.io/code/numerical-methods-atlas/2026-11-21/tests/test_hamiltonian.py"
              }
            ],
            "kind": "source-and-code-inspection",
            "not_checked": {
              "en": [
                "Reproduction of the original Lennard-Jones fluid or historical priority of the velocity-Verlet representation.",
                "New numerical runs, many-particle systems, constraints, velocity-dependent forces or adaptive steps."
              ],
              "ja": [
                "原報のLennard–Jones流体の再現、velocity-Verlet表現の歴史的優先権。",
                "新しい数値実行、多粒子・拘束・速度依存力・適応刻み。"
              ]
            },
            "summary": {
              "en": "Read _gradient, _verlet, canonical_step and trajectory in hamiltonian.py. Inspected existing tests for second-order convergence, the Jacobian symplectic condition, time reversal, non-exact original energy conservation and large-step instability. No rerun was performed.",
              "ja": "hamiltonian.pyの_gradient・_verlet・canonical_step・trajectoryを読んだ。既存test_hamiltonian.pyの2次収束、Jacobianのシンプレクティック条件、逆時間、元エネルギーの非厳密保存、大刻み不安定を確認。今回の再実行なし。"
            }
          },
          "version": 1
        },
        "name": {
          "en": "Velocity Verlet / particle leapfrog",
          "ja": "速度Verlet／粒子leapfrog法"
        },
        "origin": "existing-coverage-catalog",
        "reading": {
          "en": "/numerical-methods-atlas/en/read/symplectic/#split-the-hamiltonian-compose-exact-subflows",
          "ja": "/numerical-methods-atlas/ja/read/symplectic/#split-the-hamiltonian-compose-exact-subflows"
        },
        "references": [
          {
            "bibliography_id": "verlet1967-7d42ed",
            "kind": "primary-research",
            "label": "Verlet (1967). Computer “Experiments” on Classical Fluids. I. Thermodynamical Properties of Lennard-Jones Molecules.",
            "role": "original-method",
            "scope": "Original position-Verlet recurrence in molecular dynamics. The atlas implements its kick–drift–kick phase-space form for a unit-mass oscillator, not the paper's Lennard-Jones simulation.",
            "supports": {
              "en": "The original position recurrence was inspected. The atlas adopts a kick–drift–kick oscillator form and does not reproduce the paper's Lennard-Jones experiment.",
              "ja": "原報の位置Verlet漸化式を本文で確認。本サイトは単位質量の振動子に対するkick–drift–kick形であり、原報のLennard–Jones流体を再現する実装ではない。"
            },
            "url": "https://doi.org/10.1103/PhysRev.159.98",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "full-text",
              "locator": "Section II, p. 99, equation (4); relevant integration passage read.",
              "url": "https://journals.aps.org/pr/pdf/10.1103/PhysRev.159.98"
            }
          },
          {
            "bibliography_id": "hairer2003",
            "kind": "primary-research",
            "label": "Hairer, Lubich & Wanner (2003). Geometric numerical integration illustrated by the Störmer–Verlet method.",
            "role": "formulation",
            "scope": "Research exposition of the method's reversibility, symplecticity and long-time behaviour; no claim that all constrained/manifold extensions are implemented.",
            "supports": {
              "en": "Research treatment of geometric and long-time properties. Only the abstract was checked; its manifold and constrained-system extensions are outside the local implementation.",
              "ja": "可逆性・シンプレクティック性と長時間挙動を整理する研究論文。抄録確認に限り、多様体・拘束系への拡張を本実装の機能とはしない。"
            },
            "url": "https://doi.org/10.1017/S0962492902000144",
            "verification": {
              "checked_on": "2026-11-22",
              "level": "abstract-and-metadata",
              "locator": "Publisher abstract and metadata; author-hosted PDF was inaccessible.",
              "url": "https://www.cambridge.org/core/journals/acta-numerica/article/abs/geometric-numerical-integration-illustrated-by-the-stormerverlet-method/E55395D5DD7A4E0526D10EA74DA6C46B"
            }
          }
        ],
        "status": "educational-example",
        "summary": {
          "en": "Existing releases: A second-order reversible symplectic method using half kick, drift and half kick for position-dependent forces. Released unit-mass harmonic/quartic oscillators illustrate why energy error and geometric structure preservation are different properties. Additional fixed examples: Unsoftened Kepler two-body time error, Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Additional fixed examples: Warm PIC linear Landau damping, Warm PIC two-stream initial growth. See each release for assumptions and checked scope. Additional fixed examples: Independently coded PIC spatial pipeline. See each release for assumptions and checked scope. Additional fixed examples: Kepler eccentricity and time-step controls, Coupled frequencies and finite-window resonance. See each release for assumptions and checked scope.",
          "ja": "既存配布版：位置だけに依存する力を、半分のkick・drift・半分のkickで進める2次の可逆・シンプレクティック法。公開例は単位質量の調和/四次振動子で、エネルギー誤差と構造保存が同じでないことを確かめる。 追加固定例：無軟化Kepler二体の時間誤差、冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。 追加固定例：温かいPICの線形Landau減衰、温かいPICの二流初期成長。条件と検証範囲は各配布版で確認してください。 追加固定例：PIC空間演算の独立実装照合。条件と検証範囲は各配布版で確認してください。 追加固定例：離心率を変えたKepler軌道と時間刻み、結合した2周波数系と共鳴の有限窓。条件と検証範囲は各配布版で確認してください。"
        },
        "supplemental_scope_profiles": [
          {
            "limits": [
              {
                "en": "One orbit at fixed eccentricity only; softened binaries and long-time behavior are outside this exact reference.",
                "ja": "1周期・固定離心率のみ。軟化軌道や長時間安定性はこの参照の範囲外。"
              },
              {
                "en": "Cold finite-N initial value,not an equilibrium Plummer DF or exact continuum orbit. No general BH reciprocity/global symplecticity claim.",
                "ja": "冷たい有限N初期値で平衡Plummer分布/連続球厳密軌道ではありません。BHの一般相反性・大域symplectic性は主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "gravity-kepler",
                "gravity-plummer-short"
              ],
              "edition": "2026-11-23",
              "group": "gravity-dynamics"
            },
            "scope": {
              "en": "Additional fixed examples: Unsoftened Kepler two-body time error, Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope.",
              "ja": "追加固定例：無軟化Kepler二体の時間誤差、冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "Small fixed1D1V collisionless electrons with fixed ions. Every positive-weight Gauss-velocity full-f carrier moves. Seed SE/t intervals are conditional on quiet spatial shifts, not iid particle noise or N^(-1/2) convergence. Velocity-quadrature bias has a separate doubling probe. The independent reference is a derived linear continuum IVP, not a second nonlinear Vlasov engine. Late two-stream behavior is diagnostic; no saturation-value gate. Even-grid Nyquist charge is separately reported rather than included in a full-spectrum Gauss claim. Four-shift Student-t intervals are nominal conditional summaries; neither coverage of the exact rate nor total error is established.",
                "ja": "1D1V・固定イオン・無衝突の小規模例です。正のGauss速度重みのfull-f粒子を全て動かします。4シードのSEとt区間は静かな空間シフトに条件付けられ、i.i.d.粒子雑音やN^(-1/2)収束の証明ではありません。速度積分の偏りは別の倍増計算で検査。線形参照は独立した連続モデルの導出で、独立非線形Vlasovエンジンではありません。二流の後期は診断表示で飽和値を合否に用いません。偶数格子のNyquist電荷を別記し、そのモードまでGauss則を満たすとは表示しません。 4シフトのStudent-t区間は名目上の条件付き要約で、真の率に対する被覆率や全誤差を検証したものではありません。"
              },
              {
                "en": "Small fixed1D1V collisionless electrons with fixed ions. Every positive-weight Gauss-velocity full-f carrier moves. Seed SE/t intervals are conditional on quiet spatial shifts, not iid particle noise or N^(-1/2) convergence. Velocity-quadrature bias has a separate doubling probe. The independent reference is a derived linear continuum IVP, not a second nonlinear Vlasov engine. Late two-stream behavior is diagnostic; no saturation-value gate. Even-grid Nyquist charge is separately reported rather than included in a full-spectrum Gauss claim. Four-shift Student-t intervals are nominal conditional summaries; neither coverage of the exact rate nor total error is established.",
                "ja": "1D1V・固定イオン・無衝突の小規模例です。正のGauss速度重みのfull-f粒子を全て動かします。4シードのSEとt区間は静かな空間シフトに条件付けられ、i.i.d.粒子雑音やN^(-1/2)収束の証明ではありません。速度積分の偏りは別の倍増計算で検査。線形参照は独立した連続モデルの導出で、独立非線形Vlasovエンジンではありません。二流の後期は診断表示で飽和値を合否に用いません。偶数格子のNyquist電荷を別記し、そのモードまでGauss則を満たすとは表示しません。 4シフトのStudent-t区間は名目上の条件付き要約で、真の率に対する被覆率や全誤差を検証したものではありません。"
              }
            ],
            "release": {
              "case_ids": [
                "thermal-landau-damping",
                "thermal-two-stream"
              ],
              "edition": "2026-11-23",
              "group": "warm-pic"
            },
            "scope": {
              "en": "Additional fixed examples: Warm PIC linear Landau damping, Warm PIC two-stream initial growth. See each release for assumptions and checked scope.",
              "ja": "追加固定例：温かいPICの線形Landau減衰、温かいPICの二流初期成長。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "Independent coding check of discrete spatial operators. It does not change the time integrator/continuum model, establish continuum convergence, or reproduce the cold-plasma oscillation reference. A related supplement of cold-plasma-pic; the finite warm velocity spread is explicit.",
                "ja": "離散演算の独立したコーディング照合です。時間積分法や連続方程式を変えた独立エンジン、連続極限の収束、冷たいプラズマの振動参照の再現を意味しません。既存cold-plasma-picの関連補助検証として扱い、温かい初期速度の軌道を冷たい解と同一視しません。"
              }
            ],
            "release": {
              "case_ids": [
                "pic-independent-spatial"
              ],
              "edition": "2026-11-23",
              "group": "pic-spatial"
            },
            "scope": {
              "en": "Additional fixed examples: Independently coded PIC spatial pipeline. See each release for assumptions and checked scope.",
              "ja": "追加固定例：PIC空間演算の独立実装照合。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "Small invariant errors do not establish phase accuracy. No canonical symplectic-defect measurement is claimed for the variable-step map, and fixed-h properties are not transferred automatically. R1 resolution was revised to R2 using pre-execution asymptotic planning, not measured calibration.",
                "ja": "保存量の小さい誤差から位相精度を推論しません。変動刻み写像の正準symplectic defectは測定せず、固定hの性質をそのまま移しません。初期解像度R1は数値実行前の漸近解析でR2へ改訂。"
              },
              {
                "en": "The central actual floating map remains unresolved; ideal-pi Jordan structure is not transferred to it. Results concern 64-step amplification and small fixed inputs, not a scanned resonance diagram, general stability or a universal long-time error theorem.",
                "ja": "中心の実浮動係数写像はunresolvedとし、理想πのJordan性を移しません。64刻み増幅と小さい固定入力の観測であり、走査した共鳴図・一般安定性・長時間の普遍誤差定理は主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "kepler-eccentricity",
                "multifrequency-resonance"
              ],
              "edition": "2026-11-24",
              "group": "geometric-controls"
            },
            "scope": {
              "en": "Additional fixed examples: Kepler eccentricity and time-step controls, Coupled frequencies and finite-window resonance. See each release for assumptions and checked scope.",
              "ja": "追加固定例：離心率を変えたKepler軌道と時間刻み、結合した2周波数系と共鳴の有限窓。条件と検証範囲は各配布版で確認してください。"
            }
          },
          {
            "limits": [
              {
                "en": "Long first-principles NVE and general electronic/nuclear thermostat equilibration remain deferred. No material prediction, multi-orbital CPMD or canonical/ergodic sampling certificate.",
                "ja": "短い自作教育模型です。第一原理・長いNVE・一般CPMD・正準平衡・エルゴード性の成功は主張しません。"
              }
            ],
            "release": {
              "case_ids": [
                "two-state-bo-cp-ou"
              ],
              "edition": "2026-11-25",
              "group": "quantum-small"
            },
            "scope": {
              "en": "Restricted fixed examples: A two-state BO / CP-type model with a short nuclear thermostat coupling. Saved-reference audits are not new electronic calculations.",
              "ja": "固定した小規模例に限定：2準位模型のBO/CP型連成と短い核熱浴。保存参照監査は新しい電子計算ではありません。"
            }
          }
        ],
        "test_files": [
          "test_hamiltonian"
        ],
        "units": "The released oscillator is nondimensional with m=1 and harmonic ω=1. A general-mass formulation would require drift h p/m and consistent position, momentum, force and time scales; that generalization is not an input feature of this released function.",
        "units_ja": "公開振動子は質量m=1、調和角振動数ω=1に無次元化している。一般の質量に転用する場合はdriftをh p/mとし、q・p・力・時間の尺度を整合させる必要があるが、その一般化はこの公開関数の入力では提供しない。"
      }
    ],
    "related_cards": [],
    "resource_kind": "method",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "catalog/atlas-methods.json",
        "pointer": "/methods/45",
        "record_sha256": "43fa4cacad4d80ae5f158f5c9252dbd9a0d4bc8ea15b88370596f651ee7c2184",
        "sha256": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
        "url": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      }
    ],
    "status": "educational-example",
    "urls": {
      "en": "/numerical-methods-atlas/en/read/symplectic/#split-the-hamiltonian-compose-exact-subflows",
      "ja": "/numerical-methods-atlas/ja/read/symplectic/#split-the-hamiltonian-compose-exact-subflows"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas method resource. Existing releases: A second-order reversible symplectic method using half kick, drift and half kick for position-dependent forces. Released unit-mass harmonic/quartic oscillators illustrate why energy error and geometric structure preservation are different properties. Additional fixed examples: Unsoftened Kepler two-body time error, Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Additional fixed examples: Warm PIC linear Landau damping, Warm PIC two-stream initial growth. See each release for assumptions and checked scope. Additional fixed examples: Independently coded PIC spatial pipeline. See each release for assumptions and checked scope. Additional fixed examples: Kepler eccentricity and time-step controls, Coupled frequencies and finite-window resonance. See each release for assumptions and checked scope.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/catalog/atlas-methods.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "Velocity Verlet / particle leapfrog",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-verlet"
    },
    "coverage": "Resource metadata for method verlet. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_method_verlet.md",
        "id": {
          "type": "local",
          "value": "nma-method-verlet-metadata"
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
        "dataset_summary": "Metadata record describing an atlas method resource. Existing releases: A second-order reversible symplectic method using half kick, drift and half kick for position-dependent forces. Released unit-mass harmonic/quartic oscillators illustrate why energy error and geometric structure preservation are different properties. Additional fixed examples: Unsoftened Kepler two-body time error, Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Additional fixed examples: Warm PIC linear Landau damping, Warm PIC two-stream initial growth. See each release for assumptions and checked scope. Additional fixed examples: Independently coded PIC spatial pipeline. See each release for assumptions and checked scope. Additional fixed examples: Kepler eccentricity and time-step controls, Coupled frequencies and finite-window resonance. See each release for assumptions and checked scope.",
        "keywords": [
          "method",
          "verlet",
          "速度Verlet／粒子leapfrog法",
          "Velocity Verlet / particle leapfrog",
          "Verlet法",
          "ベルレ法",
          "速度ベルレ法",
          "velocity Verlet",
          "particle leapfrog",
          "nma-method-verlet"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Velocity Verlet / particle leapfrog",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/catalog/atlas-methods.json"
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
  "id": "nma-method-verlet",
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
    "method",
    "verlet",
    "速度Verlet／粒子leapfrog法",
    "Velocity Verlet / particle leapfrog",
    "Verlet法",
    "ベルレ法",
    "速度ベルレ法",
    "velocity Verlet",
    "particle leapfrog",
    "nma-method-verlet"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Velocity Verlet / particle leapfrog",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-method-verlet",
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

# Velocity Verlet / particle leapfrog

Metadata record describing an atlas method resource. Existing releases: A second-order reversible symplectic method using half kick, drift and half kick for position-dependent forces. Released unit-mass harmonic/quartic oscillators illustrate why energy error and geometric structure preservation are different properties. Additional fixed examples: Unsoftened Kepler two-body time error, Short-time32body dynamics from a cold Plummer-density sample. See each release for assumptions and checked scope. Additional fixed examples: Warm PIC linear Landau damping, Warm PIC two-stream initial growth. See each release for assumptions and checked scope. Additional fixed examples: Independently coded PIC spatial pipeline. See each release for assumptions and checked scope. Additional fixed examples: Kepler eccentricity and time-step controls, Coupled frequencies and finite-window resonance. See each release for assumptions and checked scope.

## Identity and scope

- Card ID: nma-method-verlet
- Record type: method
- Status: educational-example

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/catalog/atlas-methods.json

- JSON pointer: /methods/45
- Source SHA256: 3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5

## 日本語

速度Verlet／粒子leapfrog法

既存配布版：位置だけに依存する力を、半分のkick・drift・半分のkickで進める2次の可逆・シンプレクティック法。公開例は単位質量の調和/四次振動子で、エネルギー誤差と構造保存が同じでないことを確かめる。 追加固定例：無軟化Kepler二体の時間誤差、冷たいPlummer密度由来32粒子の短時間力学。条件と検証範囲は各配布版で確認してください。 追加固定例：温かいPICの線形Landau減衰、温かいPICの二流初期成長。条件と検証範囲は各配布版で確認してください。 追加固定例：PIC空間演算の独立実装照合。条件と検証範囲は各配布版で確認してください。 追加固定例：離心率を変えたKepler軌道と時間刻み、結合した2周波数系と共鳴の有限窓。条件と検証範囲は各配布版で確認してください。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
