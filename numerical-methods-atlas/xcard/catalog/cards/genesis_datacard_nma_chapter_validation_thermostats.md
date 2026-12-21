---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"CSVR and Langevin: distributions, fluctuations and correlations\". Linked methods: Stochastic velocity rescaling (CSVR); Langevin thermostat; Nosé–Hoover thermostat; Nosé–Hoover chains; Berendsen weak-coupling thermostat; Direct velocity rescaling; Stochastic velocity rescaling (CSVR); Langevin thermostat. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Hamiltonian systems and oscillators; Two-mode deterministic thermostat model; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the anharmonic mechanical part; validation concerns distributions with added stochastic CSVR/Langevin heat baths. Linked references: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions; NH,chains,weak coupling and fixed-speed contrasts; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation — references and checks; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes — references and checks; OU weak moments with joint Brownian coupling; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and checks; NH,chains,weak coupling and fixed-speed contrasts. Scope of linked resources: Independently integrate the anharmonic Boltzmann distribution and compare finite-step CSVR/Langevin distributions and moments, not exact stochastic trajectories. Linked code: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; NH,chains,weak coupling and fixed-speed contrasts; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes. Scope of linked resources: Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references. Linked figures: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-thermostats",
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
      "en": "CSVR and Langevin: distributions, fluctuations and correlations",
      "ja": "CSVRとLangevin：分布・揺らぎ・相関"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-thermostats. See the original record for evidence and limitations."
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
        "id": "validation-thermostats",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "csvr-langevin-quartic",
                "method_ids": [
                  "stochastic-velocity-rescaling",
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
                  "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
                },
                "note": {
                  "en": "Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references.",
                  "ja": "弱い四次ポテンシャルを持つ2自由度で、CSVRとLangevinの分布・温度とエネルギーの揺らぎ・相関を比較。正準分布を独立なBoltzmann求積から得ます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=ja"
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
              },
              {
                "availability": "run",
                "id": "csvr-kinetic-kernel",
                "method_ids": [
                  "stochastic-velocity-rescaling"
                ],
                "name": {
                  "en": "Exact CSVR bath: conditional laws, fluctuations and kinetic correlation",
                  "ja": "CSVRの厳密浴：条件付き分布・揺らぎ・運動エネルギー相関"
                },
                "note": {
                  "en": "Implement the bath-only CSVR update for 1, 2 and 6 degrees of freedom; compare exact conditional moments/noncentral-chi-square laws, canonical Gamma fluctuations and kinetic correlations.",
                  "ja": "自由度1・2・6のCSVR浴だけを実装し、厳密な条件付きモーメントと非心χ²分布、正準Gamma分布と運動エネルギー相関を照合します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-kinetic-kernel/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-kinetic-kernel/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "csvr-langevin-harmonic",
                "method_ids": [
                  "stochastic-velocity-rescaling",
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
                  "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
                },
                "note": {
                  "en": "Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
                  "ja": "異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "thermostatted-quartic",
                "id": "hamiltonian",
                "name": {
                  "en": "Hamiltonian systems and oscillators",
                  "ja": "Hamilton系・振動子"
                },
                "note": {
                  "en": "Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the anharmonic mechanical part; validation concerns distributions with added stochastic CSVR/Langevin heat baths.",
                  "ja": "正準方程式と分離可能なHamiltonianの代表形。調和・4次ポテンシャルの振動子で、エネルギー誤差とシンプレクティック性を比べます。 Hamilton系へのリンクは非調和ポテンシャルの力学部分です。確率温度浴を加えたCSVR・Langevinの分布検証を行います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#hamiltonian-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#hamiltonian-ja"
                }
              },
              {
                "context_problem_id": "thermostatted-quartic",
                "id": "finite-mode-thermostat-model",
                "name": {
                  "en": "Two-mode deterministic thermostat model",
                  "ja": "2モードの決定論的温度浴"
                },
                "note": {
                  "en": "This authored splitting is not a full LAMMPS/MKT reproduction. Time20does not prove mixing/equilibration; correct mean temperature alone does not establish canonical sampling or general ergodicity. The Hamiltonian link identifies the anharmonic mechanical part; validation concerns distributions with added stochastic CSVR/Langevin heat baths.",
                  "ja": "著者作成の分割でありLAMMPS/MKT実装の完全再現ではありません。時刻20は混合・平衡化の証明でなく、平均温度一致だけで正準分布や一般的なエルゴード性を認定しません。 Hamilton系へのリンクは非調和ポテンシャルの力学部分です。確率温度浴を加えたCSVR・Langevinの分布検証を行います。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#finite-mode-thermostat-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#finite-mode-thermostat-model-ja"
                }
              },
              {
                "id": "formulation-csvr-kinetic-kernel",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Use the completed-square exact CIR transition with normal R and independent chi-square(Nf−1) S. The same R sets the sign of global alpha; S=0 for Nf=1. Reconstruct momentum from its unit direction and new radius without a tiny-K energy ratio. Reject K=0 because its direction is undefined.",
                  "ja": "平方完成した厳密CIR遷移を、標準正規Rと独立χ²(Nf−1)のSから作ります。同じRでglobal αの符号を決め、Nf=1ではS=0。単位方向と新しい半径からpを再構成し、極小KでKnew/Kを作りません。K=0は方向が未定義として拒否します。"
                },
                "role": "diagnostic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-kinetic-kernel/?lang=en#csvr-kinetic-kernel-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-kinetic-kernel/?lang=ja#csvr-kinetic-kernel-ja-algorithm"
                }
              },
              {
                "id": "formulation-csvr-langevin-harmonic",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Both use exact O(h/2)–velocity-Verlet–O(h/2), or OBABO. CSVR applies one factor to all momenta; Langevin uses independent component-wise OU noise. gamma=1/(2 tau) matches bath-only K relaxation. The earlier BAOAB release is retained as a different splitting.",
                  "ja": "両方式とも厳密な浴O(h/2)–velocity-Verlet–O(h/2)（OBABO）。CSVRは全運動量に同じ係数、Langevinは各成分に独立OU雑音を作用。γ=1/(2τ)で自由浴のK緩和時間をそろえます。以前のBAOAB例は変更せず別の分割として残します。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en#csvr-langevin-harmonic-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja#csvr-langevin-harmonic-ja-algorithm"
                }
              },
              {
                "id": "formulation-csvr-langevin-quartic",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Compare global CSVR and local OU with the same OBABO splitting. Draw initial canonical positions by independent Gaussian-envelope rejection and momenta from Maxwell distributions, and evolve a separate heated initial ensemble.",
                  "ja": "同じOBABO分割でglobal CSVRとlocal OUを比較。正準初期座標はGaussianを包絡にした独立棄却法、運動量はMaxwell分布から生成し、別の温度摂動初期集団も進めます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=en#csvr-langevin-quartic-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=ja#csvr-langevin-quartic-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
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
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=ja"
                }
              },
              {
                "id": "csvr-kinetic-kernel",
                "image": {
                  "caption": {
                    "en": "Exact CSVR bath: conditional laws, fluctuations and kinetic correlation: saved validation figure for this execution.",
                    "ja": "CSVRの厳密浴：条件付き分布・揺らぎ・運動エネルギー相関：この実行例の保存済み検証図。"
                  },
                  "height": 533,
                  "kind": "case-validation",
                  "sha256": "c4ea7f308b8cd14669bbe11b9d62edf964f2c21db828bcdf2a5aae2ffdc62a43",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-kinetic-kernel.png",
                  "width": 1430
                },
                "name": {
                  "en": "Exact CSVR bath: conditional laws, fluctuations and kinetic correlation",
                  "ja": "CSVRの厳密浴：条件付き分布・揺らぎ・運動エネルギー相関"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": null,
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-kinetic-kernel.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-kinetic-kernel.png"
                }
              },
              {
                "id": "csvr-langevin-harmonic",
                "image": {
                  "caption": {
                    "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes: saved validation figure for this execution.",
                    "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関：この実行例の保存済み検証図。"
                  },
                  "height": 936,
                  "kind": "case-validation",
                  "sha256": "f49ebc2c68942b7a946e9954b6cd0bc09e412a377ded606a59615c2ef447a7c4",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-harmonic.png",
                  "width": 1690
                },
                "name": {
                  "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
                  "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "langevin-harmonic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-harmonic.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-harmonic.png"
                }
              },
              {
                "id": "csvr-langevin-quartic",
                "image": {
                  "caption": {
                    "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature: saved validation figure for this execution.",
                    "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較：この実行例の保存済み検証図。"
                  },
                  "height": 936,
                  "kind": "case-validation",
                  "sha256": "6e1ace5cfef29d49e7e500f46acfb64d481d57faf2869598effb70947719952a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png",
                  "width": 1690
                },
                "name": {
                  "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature",
                  "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "thermostatted-quartic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "thermostatted-quartic",
                "id": "stochastic-velocity-rescaling",
                "name": {
                  "en": "Stochastic velocity rescaling (CSVR)",
                  "ja": "確率的速度リスケーリング（CSVR）"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/stochastic-velocity-rescaling/?lang=ja"
                }
              },
              {
                "context_problem_id": "thermostatted-quartic",
                "id": "langevin-thermostat",
                "name": {
                  "en": "Langevin thermostat",
                  "ja": "Langevinサーモスタット"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
                }
              },
              {
                "context_problem_id": "thermostatted-quartic",
                "id": "nose-hoover",
                "name": {
                  "en": "Nosé–Hoover thermostat",
                  "ja": "Nosé–Hooverサーモスタット"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover/?lang=ja"
                }
              },
              {
                "context_problem_id": "thermostatted-quartic",
                "id": "nose-hoover-chains",
                "name": {
                  "en": "Nosé–Hoover chains",
                  "ja": "Nosé–Hoover chain"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover-chains/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/nose-hoover-chains/?lang=ja"
                }
              },
              {
                "context_problem_id": "thermostatted-quartic",
                "id": "berendsen-thermostat",
                "name": {
                  "en": "Berendsen weak-coupling thermostat",
                  "ja": "Berendsen弱結合サーモスタット"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/berendsen-thermostat/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/berendsen-thermostat/?lang=ja"
                }
              },
              {
                "context_problem_id": "thermostatted-quartic",
                "id": "velocity-rescaling",
                "name": {
                  "en": "Direct velocity rescaling",
                  "ja": "単純な速度スケーリング"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/velocity-rescaling/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/velocity-rescaling/?lang=ja"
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
              }
            ],
            "references": [
              {
                "id": "problem-thermostatted-quartic",
                "name": {
                  "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions",
                  "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較：参照・比較条件"
                },
                "note": {
                  "en": "Independently integrate the anharmonic Boltzmann distribution and compare finite-step CSVR/Langevin distributions and moments, not exact stochastic trajectories.",
                  "ja": "非調和ポテンシャルのBoltzmann分布を独立数値求積し、CSVR・Langevinの有限刻み分布とモーメントを比較します。厳密な確率軌道の比較ではありません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/thermostatted-quartic/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "thermostatted-quartic",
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
                "id": "validation-csvr-kinetic-kernel",
                "name": {
                  "en": "Exact CSVR bath: conditional laws, fluctuations and kinetic correlation — references and checks",
                  "ja": "CSVRの厳密浴：条件付き分布・揺らぎ・運動エネルギー相関：参照・検証"
                },
                "note": {
                  "en": "Compare with separate CIR conditional moments, three SciPy noncentral-chi-square quantile probabilities, stationary Gamma K and bath-only exp(−t/tau) correlation. A separate noiseless mean-relaxation control demonstrates loss of fluctuations.",
                  "ja": "条件付き平均・分散は独立なCIR式、CDFの3確率点はSciPyの非心χ²分位点、定常KはGamma分布、浴単独ACFはexp(−t/τ)と照合。無雑音の平均緩和は分散を失う対照として別表示します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-kinetic-kernel/?lang=en#csvr-kinetic-kernel-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-kinetic-kernel/?lang=ja#csvr-kinetic-kernel-ja-validation"
                }
              },
              {
                "id": "validation-csvr-langevin-harmonic",
                "name": {
                  "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes — references and checks",
                  "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関：参照・検証"
                },
                "note": {
                  "en": "Check canonical Gaussian/Gamma distributions and K/U/H means/variances. For finite steps, compare the Verlet-shadow position variance T/[omega²(1−h² omega²/4)] and momentum variance T against a separately constructed Lyapunov solution. Deterministic biases at h=0.2/0.1/0.05 establish second order. Check Langevin q,p,K,H correlations against independent discrete propagation; report CSVR correlations with independent-replica standard errors and tau/h dependence.",
                  "ja": "正準Gaussian・Gamma分布とK/U/Hの平均・分散を照合。有限刻みではVerletのshadow二次形式を使い、位置分散T/[ω²(1−h²ω²/4)]、運動量分散Tを別導出したLyapunov解と比較します。h=0.2/0.1/0.05の決定論的偏りで2次性を確認。Langevinのq,p,K,H相関は独立の離散伝播と照合し、CSVRの相関は独立複製の標準誤差とτ・h依存を表示します。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en#csvr-langevin-harmonic-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja#csvr-langevin-harmonic-ja-validation"
                }
              },
              {
                "context_execution_id": "csvr-langevin-harmonic",
                "id": "ou-weak-moments",
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "note": {
                  "en": "Analytic reference dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析解 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ou-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ou-weak-moments-ja"
                }
              },
              {
                "id": "validation-csvr-langevin-quartic",
                "name": {
                  "en": "Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and checks",
                  "ja": "非調和CSVRとLangevin：Boltzmann求積との分布比較：参照・検証"
                },
                "note": {
                  "en": "Obtain coordinate normalizers/CDFs and U moments by 1D quadrature, and the H CDF by convolving exponential K with the 2D positional Boltzmann density. Save the difference between quadrature tolerances 2e−10 and 2e−12; a separate rejection ensemble also checks H. Report independent-replica standard errors for q,p,K,H correlations, keeping step differences distinct from sampling noise.",
                  "ja": "座標の正規化・CDF・Uの平均/分散を1D求積、HのCDFをKの指数分布と2D座標Boltzmann密度の畳込み積分で得ます。求積公差2e−10と2e−12の差を保存し、独立棄却集団でもH分布を検査。q,p,K,Hの相関には複製間の標準誤差を併記し、刻み差と標本誤差を混同しません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=en#csvr-langevin-quartic-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-quartic/?lang=ja#csvr-langevin-quartic-ja-validation"
                }
              },
              {
                "context_execution_id": "csvr-langevin-quartic",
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
              }
            ]
          },
          "id": "validation-thermostats",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-thermostats/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostats/"
        },
        "title": {
          "en": "CSVR and Langevin: distributions, fluctuations and correlations",
          "ja": "CSVRとLangevin：分布・揺らぎ・相関"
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
        "pointer": "/chapters/validation-thermostats",
        "record_sha256": "a608d9a563cf375eb66bac61527ed72af497a03350163dcaadcd56c753358f69",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-thermostats/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostats/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"CSVR and Langevin: distributions, fluctuations and correlations\". Linked methods: Stochastic velocity rescaling (CSVR); Langevin thermostat; Nosé–Hoover thermostat; Nosé–Hoover chains; Berendsen weak-coupling thermostat; Direct velocity rescaling; Stochastic velocity rescaling (CSVR); Langevin thermostat. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Hamiltonian systems and oscillators; Two-mode deterministic thermostat model; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the anharmonic mechanical part; validation concerns distributions with added stochastic CSVR/Langevin heat baths. Linked references: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions; NH,chains,weak coupling and fixed-speed contrasts; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation — references and checks; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes — references and checks; OU weak moments with joint Brownian coupling; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and checks; NH,chains,weak coupling and fixed-speed contrasts. Scope of linked resources: Independently integrate the anharmonic Boltzmann distribution and compare finite-step CSVR/Langevin distributions and moments, not exact stochastic trajectories. Linked code: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; NH,chains,weak coupling and fixed-speed contrasts; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes. Scope of linked resources: Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references. Linked figures: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "CSVR and Langevin: distributions, fluctuations and correlations",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-thermostats"
    },
    "coverage": "Resource metadata for chapter validation-thermostats. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_thermostats.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-thermostats-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"CSVR and Langevin: distributions, fluctuations and correlations\". Linked methods: Stochastic velocity rescaling (CSVR); Langevin thermostat; Nosé–Hoover thermostat; Nosé–Hoover chains; Berendsen weak-coupling thermostat; Direct velocity rescaling; Stochastic velocity rescaling (CSVR); Langevin thermostat. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Hamiltonian systems and oscillators; Two-mode deterministic thermostat model; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the anharmonic mechanical part; validation concerns distributions with added stochastic CSVR/Langevin heat baths. Linked references: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions; NH,chains,weak coupling and fixed-speed contrasts; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation — references and checks; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes — references and checks; OU weak moments with joint Brownian coupling; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and checks; NH,chains,weak coupling and fixed-speed contrasts. Scope of linked resources: Independently integrate the anharmonic Boltzmann distribution and compare finite-step CSVR/Langevin distributions and moments, not exact stochastic trajectories. Linked code: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; NH,chains,weak coupling and fixed-speed contrasts; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes. Scope of linked resources: Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references. Linked figures: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-thermostats",
          "CSVRとLangevin：分布・揺らぎ・相関",
          "CSVR and Langevin: distributions, fluctuations and correlations",
          "nma-chapter-validation-thermostats"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "CSVR and Langevin: distributions, fluctuations and correlations",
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
  "id": "nma-chapter-validation-thermostats",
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
    "validation-thermostats",
    "CSVRとLangevin：分布・揺らぎ・相関",
    "CSVR and Langevin: distributions, fluctuations and correlations",
    "nma-chapter-validation-thermostats"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "CSVR and Langevin: distributions, fluctuations and correlations",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-thermostats",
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

# CSVR and Langevin: distributions, fluctuations and correlations

NaN metadata entry for the chapter "CSVR and Langevin: distributions, fluctuations and correlations". Linked methods: Stochastic velocity rescaling (CSVR); Langevin thermostat; Nosé–Hoover thermostat; Nosé–Hoover chains; Berendsen weak-coupling thermostat; Direct velocity rescaling; Stochastic velocity rescaling (CSVR); Langevin thermostat. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: Hamiltonian systems and oscillators; Two-mode deterministic thermostat model; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Canonical equations and a representative separable Hamiltonian. Harmonic and quartic oscillators distinguish energy error from symplecticity. The Hamiltonian link identifies the anharmonic mechanical part; validation concerns distributions with added stochastic CSVR/Langevin heat baths. Linked references: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and comparison conditions; NH,chains,weak coupling and fixed-speed contrasts; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation — references and checks; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes — references and checks; OU weak moments with joint Brownian coupling; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature — references and checks; NH,chains,weak coupling and fixed-speed contrasts. Scope of linked resources: Independently integrate the anharmonic Boltzmann distribution and compare finite-step CSVR/Langevin distributions and moments, not exact stochastic trajectories. Linked code: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; NH,chains,weak coupling and fixed-speed contrasts; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes. Scope of linked resources: Compare CSVR and Langevin distributions, temperature/energy fluctuations and correlations for two weakly quartic modes. Independent Boltzmann quadrature provides equilibrium references. Linked figures: Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature; Exact CSVR bath: conditional laws, fluctuations and kinetic correlation; CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes; Anharmonic CSVR versus Langevin: distribution checks against Boltzmann quadrature. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-thermostats
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-thermostats
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

CSVRとLangevin：分布・揺らぎ・相関



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
