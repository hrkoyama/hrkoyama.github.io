---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Deterministic thermostats and constrained degrees of freedom\". Linked methods: Langevin thermostat; Stochastic velocity rescaling (CSVR); Nosé–Hoover thermostat; Nosé–Hoover chains; Berendsen weak-coupling thermostat; Direct velocity rescaling; Langevin thermostat; Stochastic velocity rescaling (CSVR). Scope of linked resources: Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately. Linked equations: Canonical momentum under fixed linear constraints; Two-mode deterministic thermostat model; Canonical momentum under fixed linear constraints; This execution’s formulation and conditions; Hamiltonian systems and oscillators; This execution’s formulation and conditions. Scope of linked resources: These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Linked references: Constraints,centre-of-mass removal and canonical statistics — references and comparison conditions; Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts — references and checks; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics — references and checks; Constraints,centre-of-mass removal and canonical statistics; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions; NH,chains,weak coupling and fixed-speed contrasts. Scope of linked resources: Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. Scope of linked resources: Separate effectiveDOF,momentum covariance,transient distributions and time correlations. Linked figures: Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-thermostat-constraint-controls",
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
      "en": "Deterministic thermostats and constrained degrees of freedom",
      "ja": "決定論的温度制御と拘束自由度"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-thermostat-constraint-controls. See the original record for evidence and limitations."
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
        "id": "validation-thermostat-constraint-controls",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "projected-canonical-dof",
                "method_ids": [
                  "langevin-thermostat",
                  "stochastic-velocity-rescaling"
                ],
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "note": {
                  "en": "Separate effectiveDOF,momentum covariance,transient distributions and time correlations.",
                  "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "deterministic-thermostat-contrasts",
                "method_ids": [
                  "nose-hoover",
                  "nose-hoover-chains",
                  "berendsen-thermostat",
                  "velocity-rescaling"
                ],
                "name": {
                  "en": "NH,chains,weak coupling and fixed-speed contrasts",
                  "ja": "NH・chain・弱結合・速度固定の比較"
                },
                "note": {
                  "en": "Compare distributions,fluctuations and correlations as well as mean temperature on the same two-mode systems.",
                  "ja": "同じ2モード系で、温度平均に加えて分布・揺らぎ・相関を比べます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "projected-canonical-dof",
                "id": "projected-canonical-model",
                "name": {
                  "en": "Canonical momentum under fixed linear constraints",
                  "ja": "固定線形拘束の正準運動量"
                },
                "note": {
                  "en": "These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas.",
                  "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。 質量1/2/3の1D3粒子と1つの共通調和ポテンシャル。拘束なし・COM・COM＋相対・冗長行を含む同じ拘束でf=3/2/1/1、各1,024レプリカを用います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#projected-canonical-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#projected-canonical-model-ja"
                }
              },
              {
                "id": "finite-mode-thermostat-model",
                "name": {
                  "en": "Two-mode deterministic thermostat model",
                  "ja": "2モードの決定論的温度浴"
                },
                "note": {
                  "en": "This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity.",
                  "ja": "著者作成の分割でありLAMMPS/MKT実装の完全再現ではありません。時刻20は混合・平衡化の証明でなく、平均温度一致だけで正準分布や一般的なエルゴード性を認定しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-mode-thermostat-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-mode-thermostat-model-ja"
                }
              },
              {
                "id": "projected-canonical-model",
                "name": {
                  "en": "Canonical momentum under fixed linear constraints",
                  "ja": "固定線形拘束の正準運動量"
                },
                "note": {
                  "en": "These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
                  "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#projected-canonical-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#projected-canonical-model-ja"
                }
              },
              {
                "id": "formulation-deterministic-thermostat-contrasts",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Symmetrically compose exact frozen-variable bath subflows,two subcycles per half bath. Advance eta only in E subflows and compare short trajectories against independent full extendedODE references.",
                  "ja": "明示した凍結変数の厳密bath部分流を対称合成し、各半bathを2副周期で計算します。etaはE部分流だけで進め、独立な全拡張ODEの短時間参照と照合します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=en#deterministic-thermostat-contrasts-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=ja#deterministic-thermostat-contrasts-ja-algorithm"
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
                "id": "formulation-projected-canonical-dof",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately.",
                  "ja": "質量重み付き接空間でLangevin/CSVRをOBABO分割します。初期正準共分散からの有限時刻写像・雑音共分散を直接組み、連続参照と離散定常Lyapunov解を別に求めます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en#projected-canonical-dof-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja#projected-canonical-dof-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "projected-canonical-dof",
                "image": {
                  "caption": {
                    "en": "Separate effectiveDOF,momentum covariance,transient distributions and time correlations. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
                    "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。 固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
                  },
                  "height": 942,
                  "sha256": "1af28c5089da8b6a578920dbc16ea129fe71fa461d1114951d639038065181ab",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png",
                  "width": 1914
                },
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=ja"
                }
              },
              {
                "id": "deterministic-thermostat-contrasts",
                "image": {
                  "caption": {
                    "en": "NH,chains,weak coupling and fixed-speed contrasts: saved validation figure for this execution.",
                    "ja": "NH・chain・弱結合・速度固定の比較：この実行例の保存済み検証図。"
                  },
                  "height": 1131,
                  "kind": "case-validation",
                  "sha256": "aecc1b9245f2bf9003cf77c627149b9255606cb728c08b5f00fef00a8fedff2a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png",
                  "width": 1450
                },
                "name": {
                  "en": "NH,chains,weak coupling and fixed-speed contrasts",
                  "ja": "NH・chain・弱結合・速度固定の比較"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "thermostatted-quartic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png"
                }
              },
              {
                "id": "projected-canonical-dof",
                "image": {
                  "caption": {
                    "en": "Constraints,centre-of-mass removal and canonical statistics: saved validation figure for this execution.",
                    "ja": "拘束・重心除去と正準統計：この実行例の保存済み検証図。"
                  },
                  "height": 942,
                  "kind": "case-validation",
                  "sha256": "1af28c5089da8b6a578920dbc16ea129fe71fa461d1114951d639038065181ab",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png",
                  "width": 1914
                },
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "projected-canonical-dof",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png"
                }
              },
              {
                "context_chapter_id": "validation-thermostat-constraint-controls",
                "id": "thermostatted-quartic",
                "image": {
                  "caption": {
                    "en": "Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references.",
                    "ja": "弱い四次ポテンシャルを持つ2自由度で、CSVRとLangevinの分布・温度とエネルギーの揺らぎ・相関を比較。正準分布を独立なBoltzmann求積から得ます。"
                  },
                  "height": 936,
                  "sha256": "6e1ace5cfef29d49e7e500f46acfb64d481d57faf2869598effb70947719952a",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png",
                  "width": 1690
                },
                "name": {
                  "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
                  "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
                },
                "note": {
                  "en": "Compare thermostats on small harmonic/quartic systems and check effective degrees of freedom, momentum covariance and transient distributions under fixed linear constraints. Retain unmet statistical goals. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "小さな調和・四次系で温度制御の違いを比較し、固定線形拘束の有効自由度・運動量共分散・過渡分布を検証します。未達の統計目標も表示します。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "projected-canonical-dof",
                "id": "langevin-thermostat",
                "name": {
                  "en": "Langevin thermostat",
                  "ja": "Langevinサーモスタット"
                },
                "note": {
                  "en": "Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately.",
                  "ja": "質量重み付き接空間でLangevin/CSVRをOBABO分割します。初期正準共分散からの有限時刻写像・雑音共分散を直接組み、連続参照と離散定常Lyapunov解を別に求めます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
                }
              },
              {
                "context_problem_id": "projected-canonical-dof",
                "id": "stochastic-velocity-rescaling",
                "name": {
                  "en": "Stochastic velocity rescaling (CSVR)",
                  "ja": "確率的速度リスケーリング（CSVR）"
                },
                "note": {
                  "en": "Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately.",
                  "ja": "質量重み付き接空間でLangevin/CSVRをOBABO分割します。初期正準共分散からの有限時刻写像・雑音共分散を直接組み、連続参照と離散定常Lyapunov解を別に求めます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=ja"
                }
              },
              {
                "id": "nose-hoover",
                "name": {
                  "en": "Nosé–Hoover thermostat",
                  "ja": "Nosé–Hooverサーモスタット"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover/?lang=ja"
                }
              },
              {
                "id": "nose-hoover-chains",
                "name": {
                  "en": "Nosé–Hoover chains",
                  "ja": "Nosé–Hoover chain"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover-chains/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover-chains/?lang=ja"
                }
              },
              {
                "id": "berendsen-thermostat",
                "name": {
                  "en": "Berendsen weak-coupling thermostat",
                  "ja": "Berendsen弱結合サーモスタット"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/berendsen-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/berendsen-thermostat/?lang=ja"
                }
              },
              {
                "id": "velocity-rescaling",
                "name": {
                  "en": "Direct velocity rescaling",
                  "ja": "単純な速度スケーリング"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/velocity-rescaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/velocity-rescaling/?lang=ja"
                }
              },
              {
                "id": "langevin-thermostat",
                "name": {
                  "en": "Langevin thermostat",
                  "ja": "Langevinサーモスタット"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
                }
              },
              {
                "id": "stochastic-velocity-rescaling",
                "name": {
                  "en": "Stochastic velocity rescaling (CSVR)",
                  "ja": "確率的速度リスケーリング（CSVR）"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-projected-canonical-dof",
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics — references and comparison conditions",
                  "ja": "拘束・重心除去と正準統計：参照・比較条件"
                },
                "note": {
                  "en": "Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators.",
                  "ja": "Fractionによる独立なrank/共分散、符号付きf1浴、正しい投影OU恒等式と誤ったambient自由度の負例を照合。220分布族、符号付き2時刻積、正しい/誤った温度分母を保存します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "projected-canonical-dof",
                "id": "projected-canonical-dof",
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "note": {
                  "en": "Semi-analytic reference Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Dimensionless; masses 1/2/3 and kBT=1. Fixed linear constraints Cq=0 and CM⁻¹p=0; redundant rows are compared on the same tangent space. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
                  "ja": "半解析解 共通の調和ポテンシャル中の1次元3粒子で質量1/2/3、kBT=1。無拘束・COM・COM相対・冗長行の等価拘束で有効自由度3/2/1/1、各1,024標本を比較します。固定線形拘束Cq=0、CM⁻¹p=0を用い、冗長行は同じ接空間上で比較します。 固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-projected-canonical-dof-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-projected-canonical-dof-ja"
                }
              },
              {
                "id": "deterministic-thermostat-contrasts",
                "name": {
                  "en": "NH,chains,weak coupling and fixed-speed contrasts",
                  "ja": "NH・chain・弱結合・速度固定の比較"
                },
                "note": {
                  "en": "Semi-analytic reference Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas. Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau². Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles.",
                  "ja": "半解析解 質量1、kBT=1、振動数1/1.7、四次係数0/0.2。NH1・NHC3・Berendsen・固定速さの熱浴を、2結合・2刻み、正準256/加熱128標本で比較します。無次元でQ1=2τ²、Qj=τ²。空間境界のない2モード初期値問題で、正準・加熱アンサンブルを固定します。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-deterministic-thermostat-contrasts-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-deterministic-thermostat-contrasts-ja"
                }
              },
              {
                "id": "projected-canonical-dof",
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "note": {
                  "en": "Semi-analytic reference Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Dimensionless; masses 1/2/3 and kBT=1. Fixed linear constraints Cq=0 and CM⁻¹p=0; redundant rows are compared on the same tangent space.",
                  "ja": "半解析解 共通の調和ポテンシャル中の1次元3粒子で質量1/2/3、kBT=1。無拘束・COM・COM相対・冗長行の等価拘束で有効自由度3/2/1/1、各1,024標本を比較します。固定線形拘束Cq=0、CM⁻¹p=0を用い、冗長行は同じ接空間上で比較します。"
                },
                "reference_kind": "semi-analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-projected-canonical-dof-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-projected-canonical-dof-ja"
                }
              },
              {
                "id": "validation-deterministic-thermostat-contrasts",
                "name": {
                  "en": "NH,chains,weak coupling and fixed-speed contrasts — references and checks",
                  "ja": "NH・chain・弱結合・速度固定の比較：参照・検証"
                },
                "note": {
                  "en": "Separately test physical reversal,Hext derivative,phi1,local weak-coupling inverses and noninjective rescaling. Retain four distributions,fluctuations,signed correlations and unresolved DKW precision at time20.",
                  "ja": "物理的時間反転、Hextの微分、phi1、弱結合の局所逆と非可逆な速度固定を別に検査。時刻20の4分布・揺らぎ・符号付き相関とDKWの未確定範囲を残します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=en#deterministic-thermostat-contrasts-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/deterministic-thermostat-contrasts/?lang=ja#deterministic-thermostat-contrasts-ja-validation"
                }
              },
              {
                "context_execution_id": "deterministic-thermostat-contrasts",
                "id": "deterministic-thermostat-contrasts",
                "name": {
                  "en": "NH,chains,weak coupling and fixed-speed contrasts",
                  "ja": "NH・chain・弱結合・速度固定の比較"
                },
                "note": {
                  "en": "Semi-analytic reference Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas. Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau². Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles. Same two-mode quartic system plus a harmonic control; short-time and finite-sample deterministic-bath comparisons.",
                  "ja": "半解析解 質量1、kBT=1、振動数1/1.7、四次係数0/0.2。NH1・NHC3・Berendsen・固定速さの熱浴を、2結合・2刻み、正準256/加熱128標本で比較します。無次元でQ1=2τ²、Qj=τ²。空間境界のない2モード初期値問題で、正準・加熱アンサンブルを固定します。 同じ2モード四次系と調和対照。決定論的浴の短時間・有限標本比較。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-deterministic-thermostat-contrasts-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-deterministic-thermostat-contrasts-ja"
                }
              },
              {
                "id": "validation-projected-canonical-dof",
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics — references and checks",
                  "ja": "拘束・重心除去と正準統計：参照・検証"
                },
                "note": {
                  "en": "Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators.",
                  "ja": "Fractionによる独立なrank/共分散、符号付きf1浴、正しい投影OU恒等式と誤ったambient自由度の負例を照合。220分布族、符号付き2時刻積、正しい/誤った温度分母を保存します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en#projected-canonical-dof-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja#projected-canonical-dof-ja-validation"
                }
              },
              {
                "context_execution_id": "projected-canonical-dof",
                "id": "projected-canonical-dof",
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "note": {
                  "en": "Semi-analytic reference Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Dimensionless; masses 1/2/3 and kBT=1. Fixed linear constraints Cq=0 and CM⁻¹p=0; redundant rows are compared on the same tangent space. These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
                  "ja": "半解析解 共通の調和ポテンシャル中の1次元3粒子で質量1/2/3、kBT=1。無拘束・COM・COM相対・冗長行の等価拘束で有効自由度3/2/1/1、各1,024標本を比較します。固定線形拘束Cq=0、CM⁻¹p=0を用い、冗長行は同じ接空間上で比較します。 固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-projected-canonical-dof-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-projected-canonical-dof-ja"
                }
              },
              {
                "context_chapter_id": "validation-thermostat-constraint-controls",
                "id": "problem-thermostatted-quartic",
                "name": {
                  "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions",
                  "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較：参照・比較条件"
                },
                "note": {
                  "en": "Compare thermostats on small harmonic/quartic systems and check effective degrees of freedom, momentum covariance and transient distributions under fixed linear constraints. Retain unmet statistical goals. Independently integrate the anharmonic Boltzmann distribution and compare finite-step CSVR/Langevin distributions and moments, not exact stochastic trajectories.",
                  "ja": "小さな調和・四次系で温度制御の違いを比較し、固定線形拘束の有効自由度・運動量共分散・過渡分布を検証します。未達の統計目標も表示します。 非調和ポテンシャルのBoltzmann分布を独立数値求積し、CSVR・Langevinの有限刻み分布とモーメントを比較します。厳密な確率軌道の比較ではありません。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-thermostat-constraint-controls",
                "context_problem_id": "thermostatted-quartic",
                "id": "deterministic-thermostat-contrasts",
                "name": {
                  "en": "NH,chains,weak coupling and fixed-speed contrasts",
                  "ja": "NH・chain・弱結合・速度固定の比較"
                },
                "note": {
                  "en": "Compare thermostats on small harmonic/quartic systems and check effective degrees of freedom, momentum covariance and transient distributions under fixed linear constraints. Retain unmet statistical goals. Semi-analytic reference Fix unit masses,kBT1,frequencies1/1.7 and quartic0/.2. Compare NH1,NHC3,Berendsen and fixed-speed baths at two couplings/two steps with256canonical and128heated replicas. Dimensionless, unit masses, kBT=1, frequencies 1/1.7; Q1=2tau², Qj=tau². Two-mode initial-value problem without spatial boundaries; fixed canonical/heated ensembles. Same two-mode quartic system plus a harmonic control; short-time and finite-sample deterministic-bath comparisons.",
                  "ja": "小さな調和・四次系で温度制御の違いを比較し、固定線形拘束の有効自由度・運動量共分散・過渡分布を検証します。未達の統計目標も表示します。 半解析解 質量1、kBT=1、振動数1/1.7、四次係数0/0.2。NH1・NHC3・Berendsen・固定速さの熱浴を、2結合・2刻み、正準256/加熱128標本で比較します。無次元でQ1=2τ²、Qj=τ²。空間境界のない2モード初期値問題で、正準・加熱アンサンブルを固定します。 同じ2モード四次系と調和対照。決定論的浴の短時間・有限標本比較。"
                },
                "reference_kind": "semi-analytic",
                "relation": "same-problem",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-deterministic-thermostat-contrasts-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-deterministic-thermostat-contrasts-ja"
                }
              }
            ]
          },
          "id": "validation-thermostat-constraint-controls",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Compare thermostats on small harmonic/quartic systems and check effective degrees of freedom, momentum covariance and transient distributions under fixed linear constraints. Retain unmet statistical goals.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 小さな調和・四次系で温度制御の違いを比較し、固定線形拘束の有効自由度・運動量共分散・過渡分布を検証します。未達の統計目標も表示します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-thermostat-constraint-controls/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/"
        },
        "title": {
          "en": "Deterministic thermostats and constrained degrees of freedom",
          "ja": "決定論的温度制御と拘束自由度"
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
        "pointer": "/chapters/validation-thermostat-constraint-controls",
        "record_sha256": "18d6dd1d8617d930b75de522345ab3d23430ab79a2428681b5cc6768afaf8005",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-thermostat-constraint-controls/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Deterministic thermostats and constrained degrees of freedom\". Linked methods: Langevin thermostat; Stochastic velocity rescaling (CSVR); Nosé–Hoover thermostat; Nosé–Hoover chains; Berendsen weak-coupling thermostat; Direct velocity rescaling; Langevin thermostat; Stochastic velocity rescaling (CSVR). Scope of linked resources: Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately. Linked equations: Canonical momentum under fixed linear constraints; Two-mode deterministic thermostat model; Canonical momentum under fixed linear constraints; This execution’s formulation and conditions; Hamiltonian systems and oscillators; This execution’s formulation and conditions. Scope of linked resources: These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Linked references: Constraints,centre-of-mass removal and canonical statistics — references and comparison conditions; Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts — references and checks; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics — references and checks; Constraints,centre-of-mass removal and canonical statistics; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions; NH,chains,weak coupling and fixed-speed contrasts. Scope of linked resources: Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. Scope of linked resources: Separate effectiveDOF,momentum covariance,transient distributions and time correlations. Linked figures: Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Deterministic thermostats and constrained degrees of freedom",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-thermostat-constraint-controls"
    },
    "coverage": "Resource metadata for chapter validation-thermostat-constraint-controls. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_thermostat_constraint_controls.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-thermostat-constraint-controls-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Deterministic thermostats and constrained degrees of freedom\". Linked methods: Langevin thermostat; Stochastic velocity rescaling (CSVR); Nosé–Hoover thermostat; Nosé–Hoover chains; Berendsen weak-coupling thermostat; Direct velocity rescaling; Langevin thermostat; Stochastic velocity rescaling (CSVR). Scope of linked resources: Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately. Linked equations: Canonical momentum under fixed linear constraints; Two-mode deterministic thermostat model; Canonical momentum under fixed linear constraints; This execution’s formulation and conditions; Hamiltonian systems and oscillators; This execution’s formulation and conditions. Scope of linked resources: These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Linked references: Constraints,centre-of-mass removal and canonical statistics — references and comparison conditions; Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts — references and checks; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics — references and checks; Constraints,centre-of-mass removal and canonical statistics; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions; NH,chains,weak coupling and fixed-speed contrasts. Scope of linked resources: Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. Scope of linked resources: Separate effectiveDOF,momentum covariance,transient distributions and time correlations. Linked figures: Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-thermostat-constraint-controls",
          "決定論的温度制御と拘束自由度",
          "Deterministic thermostats and constrained degrees of freedom",
          "nma-chapter-validation-thermostat-constraint-controls"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Deterministic thermostats and constrained degrees of freedom",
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
  "id": "nma-chapter-validation-thermostat-constraint-controls",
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
    "validation-thermostat-constraint-controls",
    "決定論的温度制御と拘束自由度",
    "Deterministic thermostats and constrained degrees of freedom",
    "nma-chapter-validation-thermostat-constraint-controls"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Deterministic thermostats and constrained degrees of freedom",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-thermostat-constraint-controls",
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

# Deterministic thermostats and constrained degrees of freedom

NaN metadata entry for the chapter "Deterministic thermostats and constrained degrees of freedom". Linked methods: Langevin thermostat; Stochastic velocity rescaling (CSVR); Nosé–Hoover thermostat; Nosé–Hoover chains; Berendsen weak-coupling thermostat; Direct velocity rescaling; Langevin thermostat; Stochastic velocity rescaling (CSVR). Scope of linked resources: Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately. Linked equations: Canonical momentum under fixed linear constraints; Two-mode deterministic thermostat model; Canonical momentum under fixed linear constraints; This execution’s formulation and conditions; Hamiltonian systems and oscillators; This execution’s formulation and conditions. Scope of linked resources: These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas. Linked references: Constraints,centre-of-mass removal and canonical statistics — references and comparison conditions; Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts — references and checks; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics — references and checks; Constraints,centre-of-mass removal and canonical statistics; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions; NH,chains,weak coupling and fixed-speed contrasts. Scope of linked resources: Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators. Scope of linked resources: Separate effectiveDOF,momentum covariance,transient distributions and time correlations. Linked figures: Constraints,centre-of-mass removal and canonical statistics; NH,chains,weak coupling and fixed-speed contrasts; Constraints,centre-of-mass removal and canonical statistics; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-thermostat-constraint-controls
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-thermostat-constraint-controls
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

決定論的温度制御と拘束自由度



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
