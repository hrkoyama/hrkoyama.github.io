---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. m=kB=T=1, omega=(1,1.7), Nf=2. tau=0.25/1, h=0.1/0.05. Evolve 8192 canonically initialized replicas and a separate 4096-replica ensemble with q,p scaled by 1.4 to t=20. Correlation lags are 0/0.5/1/2/4.",
      "ja": "異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000026",
      "kind": "case",
      "legacy_ids": [
        "csvr-langevin-harmonic"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-22/thermostats/cases.json",
              "pointer": "/1",
              "role": "case-definition",
              "sha256": "c4fd3cc5cbd74ad8628569f97e38c7327a98014516957502c24a93358abc9c9e"
            },
            {
              "path": "code/validated-examples/2026-11-22/thermostats/inputs.json",
              "role": "input",
              "sha256": "8097b48107f42800ce6883aeaf73f22cf37f01e2269884f2f965d85a315f2a38"
            },
            {
              "path": "code/validated-examples/2026-11-22/thermostats/inputs.json",
              "pointer": "/cases/csvr-langevin-harmonic",
              "role": "input",
              "sha256": "25aab78293d9be95ae1d69bea1419b04e565e19ccf7c8e6d24c41be410aa86ee"
            },
            {
              "path": "code/validated-examples/2026-11-22/thermostats/inputs.json",
              "role": "acceptance",
              "sha256": "8097b48107f42800ce6883aeaf73f22cf37f01e2269884f2f965d85a315f2a38"
            },
            {
              "path": "code/validated-examples/2026-11-22/thermostats/cases.json",
              "pointer": "/1/formulas",
              "role": "reference",
              "sha256": "31ed229dc799b950f5f50ec4f72e018a72ce2a0b86b656a93fd3fba34cd557a6"
            },
            {
              "path": "code/validated-examples/2026-11-22/thermostats/cases.json",
              "pointer": "/1/validation",
              "role": "reference",
              "sha256": "172dbb0ba3f1ce489ddc87b3fb7b966f088a2ffa050408f6d52420f5ff3a6ff0"
            },
            {
              "path": "code/validated-examples/2026-11-22/thermostats/results/result.json",
              "pointer": "/cases/1",
              "role": "saved-result",
              "sha256": "d1614d752108149456562ca2fd7b3c7b963b940ea28b743861a7afbb40ec9bf6"
            },
            {
              "path": "code/validated-examples/2026-11-22/thermostats/verification.json",
              "role": "saved-verification",
              "sha256": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905"
            }
          ],
          "label": {
            "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
            "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
          },
          "problem_refs": [
            "NMA-P-000078@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000079@00"
          ]
        }
      ]
    },
    "legacy_id": "csvr-langevin-harmonic",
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
      "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
      "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
    },
    "original_metadata_description": {
      "en": "Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
      "ja": "異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。"
    },
    "records": [
      {
        "algorithm": {
          "en": "Both use exact O(h/2)–velocity-Verlet–O(h/2), or OBABO. CSVR applies one factor to all momenta; Langevin uses independent component-wise OU noise. gamma=1/(2 tau) matches bath-only K relaxation. The earlier BAOAB release is retained as a different splitting.",
          "ja": "両方式とも厳密な浴O(h/2)–velocity-Verlet–O(h/2)（OBABO）。CSVRは全運動量に同じ係数、Langevinは各成分に独立OU雑音を作用。γ=1/(2τ)で自由浴のK緩和時間をそろえます。以前のBAOAB例は変更せず別の分割として残します。"
        },
        "assumptions": {
          "en": "m=kB=T=1, omega=(1,1.7), Nf=2. tau=0.25/1, h=0.1/0.05. Evolve 8192 canonically initialized replicas and a separate 4096-replica ensemble with q,p scaled by 1.4 to t=20. Correlation lags are 0/0.5/1/2/4.",
          "ja": "m=kB=T=1、ω=(1,1.7)、Nf=2。τ=0.25/1、h=0.1/0.05。正準初期8192複製とq,pを1.4倍した4096複製を別にt=20まで進めます。相関lagは0/0.5/1/2/4。"
        },
        "code_files": [
          "run.py",
          "thermostats.py"
        ],
        "domains": [
          "temperature",
          "time"
        ],
        "edition": "2026-11-22",
        "editorial_note": null,
        "entry": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja"
        },
        "execution_navigation": {
          "equations": [],
          "figure": {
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
          "formulation": {
            "latex": [
              "U(q)=\\frac12\\sum_{i=1}^2\\omega_i^2q_i^2,\\quad H=K+U,\\quad\\gamma=\\frac1{2\\tau}",
              "\\Sigma_{h,i}=\\operatorname{diag}\\left(\\frac{T}{\\omega_i^2(1-h^2\\omega_i^2/4)},T\\right),\\quad\\Sigma_h=M\\Sigma_hM^T+Q",
              "K\\sim\\operatorname{Gamma}(1,T),\\quad H\\sim\\operatorname{Gamma}(2,T),\\quad\\operatorname{Var}K=T^2,\\quad\\operatorname{Var}H=2T^2",
              "C_X(t)=\\frac{\\mathbb E[(X_t-\\mu_X)(X_0-\\mu_X)]}{\\sigma_X^2},\\quad\\operatorname{SE}(\\widehat C_X)=\\frac{s_{\\rm products}}{\\sqrt{N_{\\rm replicas}}}"
            ],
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
          "id": "csvr-langevin-harmonic",
          "kind": "supplement",
          "methods": [
            {
              "id": "stochastic-velocity-rescaling",
              "name": {
                "en": "Stochastic velocity rescaling (CSVR)",
                "ja": "確率的速度リスケーリング（CSVR）"
              },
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
              "status": "educational-example",
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/langevin-thermostat/?lang=ja"
              }
            }
          ],
          "name": {
            "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
            "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
          },
          "problem": {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/langevin-harmonic/?lang=ja"
                },
                "id": "langevin-harmonic",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
                },
                "scope": {
                  "en": "Compare harmonic BAOAB with canonical and discrete-Lyapunov stationary distributions, and with continuous/discrete time correlations.",
                  "ja": "調和振動子のBAOABを、正準分布と離散Lyapunov定常分布、連続・離散の時間相関へ照合します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja"
                },
                "id": "csvr-langevin-harmonic",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "stochastic-velocity-rescaling",
                  "langevin-thermostat"
                ],
                "name": {
                  "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
                  "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
                },
                "scope": {
                  "en": "Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
                  "ja": "異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/verification.json"
              },
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=ja"
                },
                "id": "ou-weak-moments",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "scope": {
                  "en": "Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE.",
                  "ja": "連続真値、離散EM期待値、同一経路差とMCSEを分離する固定入力です。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=ja"
            },
            "id": "langevin-harmonic",
            "image": {
              "caption": {
                "en": "Stored harmonic-BAOAB steps 0.4/0.2/0.1 separate discrete stationary-covariance bias, sampling error, canonical-CDF errors and position correlation at lag 2.",
                "ja": "調和振動子BAOABの刻み0.4/0.2/0.1。離散定常共分散の偏り、有限標本誤差、正準CDF誤差とlag2の位置相関を保存値から分離表示。"
              },
              "height": 504,
              "sha256": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
              "source_kind": "existing-figure",
              "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/models/results/langevin-harmonic.png",
              "width": 1680
            },
            "name": {
              "en": "Langevin thermostat: canonical distributions, timestep bias and correlation",
              "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関"
            }
          },
          "references": {
            "cases": [
              {
                "id": "ou-weak-moments",
                "kind": "analytic",
                "note": {
                  "en": "dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "relation": "related-model",
                "title": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ou-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ou-weak-moments-ja"
                }
              }
            ],
            "note": {
              "en": "Check canonical Gaussian/Gamma distributions and K/U/H means/variances. For finite steps, compare the Verlet-shadow position variance T/[omega²(1−h² omega²/4)] and momentum variance T against a separately constructed Lyapunov solution. Deterministic biases at h=0.2/0.1/0.05 establish second order. Check Langevin q,p,K,H correlations against independent discrete propagation; report CSVR correlations with independent-replica standard errors and tau/h dependence.",
              "ja": "正準Gaussian・Gamma分布とK/U/Hの平均・分散を照合。有限刻みではVerletのshadow二次形式を使い、位置分散T/[ω²(1−h²ω²/4)]、運動量分散Tを別導出したLyapunov解と比較します。h=0.2/0.1/0.05の決定論的偏りで2次性を確認。Langevinのq,p,K,H相関は独立の離散伝播と照合し、CSVRの相関は独立複製の標準誤差とτ・h依存を表示します。"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=en#csvr-langevin-harmonic-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/?lang=ja#csvr-langevin-harmonic-ja-validation"
            }
          }
        },
        "formulas": [
          "U(q)=\\frac12\\sum_{i=1}^2\\omega_i^2q_i^2,\\quad H=K+U,\\quad\\gamma=\\frac1{2\\tau}",
          "\\Sigma_{h,i}=\\operatorname{diag}\\left(\\frac{T}{\\omega_i^2(1-h^2\\omega_i^2/4)},T\\right),\\quad\\Sigma_h=M\\Sigma_hM^T+Q",
          "K\\sim\\operatorname{Gamma}(1,T),\\quad H\\sim\\operatorname{Gamma}(2,T),\\quad\\operatorname{Var}K=T^2,\\quad\\operatorname{Var}H=2T^2",
          "C_X(t)=\\frac{\\mathbb E[(X_t-\\mu_X)(X_0-\\mu_X)]}{\\sigma_X^2},\\quad\\operatorname{SE}(\\widehat C_X)=\\frac{s_{\\rm products}}{\\sqrt{N_{\\rm replicas}}}"
        ],
        "group": "thermostats",
        "id": "csvr-langevin-harmonic",
        "limits": {
          "en": "Global-CSVR and local-Langevin dynamical correlations are not required to agree. CDF errors are maxima over five declared points, not whole-line KS distances. Canonical-start preservation and the heated-start finite-time check do not prove ergodicity; tests retain an invariant unexcited-axis counterexample. No extrapolation to molecules, constraints or BOMD.",
          "ja": "global CSVRとlocal Langevinの運動相関が等しいとは要求しません。CDF差は指定5点の最大であり全実数上のKS距離ではありません。正準初期分布の保存と温度摂動からの有限時間確認は一般のエルゴード性証明ではなく、軸上の励起されない自由度が残る反例もテストします。分子・拘束・BOMDには外挿しません。"
        },
        "measured": {
          "canonical_reference": {
            "energy_cdf": [
              0.09020401043104986,
              0.2642411176571153,
              0.5939941502901616,
              0.9084218055563291,
              0.9826487347633355
            ],
            "h_mean": 2.0,
            "h_variance": 2.0000000000000004,
            "k_mean": 1.0,
            "k_variance": 1.0,
            "normalizers": [
              2.5066282746310002,
              1.4744872203711767
            ],
            "position_cdf": [
              [
                0.02275013194817921,
                0.15865525393145707,
                0.5,
                0.841344746068543,
                0.9772498680518208
              ],
              [
                0.000336929265676881,
                0.04456546275854304,
                0.5,
                0.9554345372414571,
                0.9996630707343233
              ]
            ],
            "q_variance": [
              1.0,
              0.3460207612456748
            ],
            "u_mean": 1.0,
            "u_variance": 1.0000000000000004
          },
          "checks": {
            "canonical_energy_fluctuations": true,
            "canonical_energy_means": true,
            "canonical_position_momentum_energy_cdfs": true,
            "deterministic_second_order_bias": true,
            "finest_shadow_bias": true,
            "heated_start_cdfs": true,
            "heated_start_energy_fluctuations": true,
            "heated_start_energy_means": true,
            "independent_replica_correlation_uncertainty": true,
            "langevin_independent_discrete_correlation": true,
            "quadrature_reference_refined": true,
            "shadow_covariance_identity": true
          },
          "comparison_policy": {
            "canonical_start": "Tests invariance, not ergodicity.",
            "correlation_policy": "Measure q,p,K,H separately. Global and local full-MD correlations need not agree.",
            "coupling_match": "gamma=1/(2*tau), equal bath-only kinetic relaxation",
            "heated_start": "Finite-time full-support ensemble check, not a general mixing proof.",
            "splitting": "O/2 - velocity-Verlet - O/2 (OBABO)"
          },
          "duration_seconds": 2.6368119579983613,
          "id": "csvr-langevin-harmonic",
          "input_sha256": "93b2950037a0b0bf51c489608f0519aa2ccc40da104f61606d37d1b5f1d939df",
          "metrics": {
            "finest_shadow_position_bias": 0.0006261309490266931,
            "maximum_acf_standard_error": 0.03519420852454281,
            "maximum_canonical_cdf": 0.015625,
            "maximum_canonical_mean": 0.013405172680857502,
            "maximum_canonical_variance": 0.05977288750654294,
            "maximum_heated_cdf": 0.01733397470983844,
            "maximum_heated_mean": 0.026796700361769732,
            "maximum_heated_variance": 0.11505796375558419,
            "maximum_langevin_acf_absolute_error": 0.05177769481005279,
            "maximum_langevin_acf_z": 2.526881902370831,
            "maximum_shadow_covariance_error": 2.4424906541753444e-15,
            "minimum_shadow_bias_order": 2.0078530846410816,
            "quadrature_refinement_error": 4.440892098500626e-16
          },
          "passed": true,
          "records": [
            {
              "dt": 0.1,
              "energy_means": {
                "kinetic": 1.0097555234781934,
                "potential": 0.9964876354903964,
                "total": 2.00624315896859
              },
              "energy_variances": {
                "kinetic": 1.0322858397982833,
                "potential": 0.9704615326770869,
                "total": 1.986230165228439
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 2.0,
              "h_cdf": [
                0.0830078125,
                0.2587890625,
                0.5919189453125,
                0.910888671875,
                0.983154296875
              ],
              "h_mean_relative_error": 0.003121579484294923,
              "h_variance_relative_error": 0.006884917385780674,
              "initial_ensemble": "canonical",
              "k_cdf": [
                0.38330078125,
                0.630126953125,
                0.864501953125,
                0.982177734375,
                0.9964599609375
              ],
              "k_mean_relative_error": 0.009755523478193417,
              "k_variance_relative_error": 0.032285839798283256,
              "kinetic_cdf_error": 0.01016855903736652,
              "method": "csvr",
              "momentum_cdf_error": 0.007970722631042926,
              "p_cdf": [
                [
                  0.0230712890625,
                  0.1600341796875,
                  0.4949951171875,
                  0.84130859375,
                  0.98046875
                ],
                [
                  0.02197265625,
                  0.1593017578125,
                  0.4949951171875,
                  0.8333740234375,
                  0.977783203125
                ]
              ],
              "p_variance": [
                0.9961671662229573,
                1.023343880733429
              ],
              "position_cdf_error": 0.0023643897606792086,
              "q_cdf": [
                [
                  0.0220947265625,
                  0.1602783203125,
                  0.501953125,
                  0.8392333984375,
                  0.9796142578125
                ],
                [
                  0.0,
                  0.0455322265625,
                  0.501708984375,
                  0.95458984375,
                  0.9996337890625
                ]
              ],
              "q_variance": [
                0.9922997377696702,
                0.3462545097616351
              ],
              "replicas": 8192,
              "series": "distribution",
              "tau": 0.25,
              "temperature_mean": 1.0097555234781934,
              "temperature_variance": 1.0322858397982833,
              "total_energy_cdf_error": 0.007196197931049864,
              "u_mean_relative_error": 0.0035123645096035716,
              "u_variance_relative_error": 0.029538467322913528
            },
            {
              "dt": 0.1,
              "energy_means": {
                "kinetic": 1.0002392243979261,
                "potential": 0.9903095842811248,
                "total": 1.9905488086790508
              },
              "energy_variances": {
                "kinetic": 0.9921369280401673,
                "potential": 0.9306612417008748,
                "total": 1.9535749178197273
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 2.0,
              "h_cdf": [
                0.088134765625,
                0.264892578125,
                0.589111328125,
                0.91259765625,
                0.981689453125
              ],
              "h_mean_relative_error": 0.004725595660474591,
              "h_variance_relative_error": 0.023212541090136592,
              "initial_ensemble": "heated",
              "k_cdf": [
                0.39453125,
                0.630126953125,
                0.86376953125,
                0.98193359375,
                0.997802734375
              ],
              "k_mean_relative_error": 0.00023922439792611883,
              "k_variance_relative_error": 0.007863071959832713,
              "kinetic_cdf_error": 0.001993605703557666,
              "method": "csvr",
              "momentum_cdf_error": 0.012659160181457074,
              "p_cdf": [
                [
                  0.025390625,
                  0.16064453125,
                  0.512451171875,
                  0.841552734375,
                  0.97705078125
                ],
                [
                  0.02294921875,
                  0.14599609375,
                  0.492919921875,
                  0.835205078125,
                  0.97607421875
                ]
              ],
              "p_variance": [
                1.0049360517238013,
                0.9955423970720485
              ],
              "position_cdf_error": 0.0166015625,
              "q_cdf": [
                [
                  0.02294921875,
                  0.16259765625,
                  0.510498046875,
                  0.8447265625,
                  0.978515625
                ],
                [
                  0.0,
                  0.040771484375,
                  0.5166015625,
                  0.95263671875,
                  1.0
                ]
              ],
              "q_variance": [
                0.9893727993669037,
                0.3429918232509843
              ],
              "replicas": 4096,
              "series": "distribution",
              "tau": 0.25,
              "temperature_mean": 1.0002392243979261,
              "temperature_variance": 0.9921369280401673,
              "total_energy_cdf_error": 0.00488282216516156,
              "u_mean_relative_error": 0.00969041571887519,
              "u_variance_relative_error": 0.06933875829912559
            },
            {
              "dt": 0.1,
              "h_acf": 0.993134571131173,
              "h_acf_standard_error": 0.02551995967665274,
              "k_acf": 1.0323810100366169,
              "k_acf_standard_error": 0.03519420852454281,
              "lag": 0.0,
              "method": "csvr",
              "p_acf": 1.0097555234781934,
              "p_acf_standard_error": 0.011226167609168525,
              "q_acf": 0.9964876354903963,
              "q_acf_standard_error": 0.010884806168799081,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "h_acf": 0.5104724783151244,
              "h_acf_standard_error": 0.01651984412241579,
              "k_acf": 0.048780350493924304,
              "k_acf_standard_error": 0.012807189406729688,
              "lag": 0.5,
              "method": "csvr",
              "p_acf": 0.4304429834911394,
              "p_acf_standard_error": 0.008892544730109149,
              "q_acf": 0.7914863484022907,
              "q_acf_standard_error": 0.009863195176655536,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "h_acf": 0.30591119887908425,
              "h_acf_standard_error": 0.014550208650789778,
              "k_acf": 0.01370358536947444,
              "k_acf_standard_error": 0.011818172072225665,
              "lag": 1.0,
              "method": "csvr",
              "p_acf": -0.04401665029605309,
              "p_acf_standard_error": 0.008399194376996917,
              "q_acf": 0.39507829559555785,
              "q_acf_standard_error": 0.008510464763438742,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "h_acf": 0.02181753978408834,
              "h_acf_standard_error": 0.010917196563388422,
              "k_acf": 0.03544987046840288,
              "k_acf_standard_error": 0.011311249202510905,
              "lag": 2.0,
              "method": "csvr",
              "p_acf": -0.3154965455238718,
              "p_acf_standard_error": 0.008662487350294465,
              "q_acf": -0.10925403797193974,
              "q_acf_standard_error": 0.008716168042136681,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "h_acf": -0.009611163151384284,
              "h_acf_standard_error": 0.010515155281160525,
              "k_acf": -0.0069684102693722775,
              "k_acf_standard_error": 0.010728257643007173,
              "lag": 4.0,
              "method": "csvr",
              "p_acf": 0.015241302665463682,
              "p_acf_standard_error": 0.008315317454035244,
              "q_acf": -0.0012263030466483013,
              "q_acf_standard_error": 0.008138365554142582,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "energy_means": {
                "kinetic": 1.0081137444238824,
                "potential": 1.0079169514120965,
                "total": 2.016030695835979
              },
              "energy_variances": {
                "kinetic": 1.0121618852861627,
                "potential": 1.0191497417345343,
                "total": 2.0265421727936124
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 2.0,
              "h_cdf": [
                0.087646484375,
                0.2620849609375,
                0.5919189453125,
                0.908203125,
                0.9822998046875
              ],
              "h_mean_relative_error": 0.008015347917989413,
              "h_variance_relative_error": 0.013271086396805961,
              "initial_ensemble": "canonical",
              "k_cdf": [
                0.3902587890625,
                0.6295166015625,
                0.86376953125,
                0.9808349609375,
                0.997802734375
              ],
              "k_mean_relative_error": 0.008113744423882352,
              "k_variance_relative_error": 0.012161885286162688,
              "kinetic_cdf_error": 0.0032105512248665202,
              "method": "langevin",
              "momentum_cdf_error": 0.010498046875,
              "p_cdf": [
                [
                  0.0216064453125,
                  0.1556396484375,
                  0.498046875,
                  0.8436279296875,
                  0.97705078125
                ],
                [
                  0.0242919921875,
                  0.157470703125,
                  0.489501953125,
                  0.832275390625,
                  0.9754638671875
                ]
              ],
              "p_variance": [
                0.9880476742701764,
                1.02817981457759
              ],
              "position_cdf_error": 0.004552753881043037,
              "q_cdf": [
                [
                  0.023681640625,
                  0.160400390625,
                  0.499755859375,
                  0.8367919921875,
                  0.9791259765625
                ],
                [
                  0.00048828125,
                  0.0472412109375,
                  0.5040283203125,
                  0.952392578125,
                  0.999755859375
                ]
              ],
              "q_variance": [
                0.9909187718663152,
                0.3546419138262545
              ],
              "replicas": 8192,
              "series": "distribution",
              "tau": 0.25,
              "temperature_mean": 1.0081137444238824,
              "temperature_variance": 1.0121618852861627,
              "total_energy_cdf_error": 0.0025575260560498636,
              "u_mean_relative_error": 0.007916951412096473,
              "u_variance_relative_error": 0.01914974173453387
            },
            {
              "dt": 0.1,
              "energy_means": {
                "kinetic": 0.9774351963191378,
                "potential": 1.0116244565126697,
                "total": 1.9890596528318079
              },
              "energy_variances": {
                "kinetic": 0.9744951936789579,
                "potential": 1.0576429166715928,
                "total": 2.0487744413959765
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 2.0,
              "h_cdf": [
                0.092041015625,
                0.276611328125,
                0.6015625,
                0.900146484375,
                0.98291015625
              ],
              "h_mean_relative_error": 0.005470173584096072,
              "h_variance_relative_error": 0.024387220697988037,
              "initial_ensemble": "heated",
              "k_cdf": [
                0.41064453125,
                0.64501953125,
                0.87353515625,
                0.980712890625,
                0.998291015625
              ],
              "k_mean_relative_error": 0.022564803680862222,
              "k_variance_relative_error": 0.02550480632104213,
              "kinetic_cdf_error": 0.01717519096263348,
              "method": "langevin",
              "momentum_cdf_error": 0.012170878931457074,
              "p_cdf": [
                [
                  0.023681640625,
                  0.15869140625,
                  0.502685546875,
                  0.853515625,
                  0.978515625
                ],
                [
                  0.02294921875,
                  0.147705078125,
                  0.4970703125,
                  0.843017578125,
                  0.97607421875
                ]
              ],
              "p_variance": [
                0.9749013302105001,
                0.9799690624277732
              ],
              "position_cdf_error": 0.007080078125,
              "q_cdf": [
                [
                  0.0234375,
                  0.156982421875,
                  0.507080078125,
                  0.845703125,
                  0.9814453125
                ],
                [
                  0.000244140625,
                  0.044921875,
                  0.4951171875,
                  0.953125,
                  0.99951171875
                ]
              ],
              "q_variance": [
                0.9848790126322388,
                0.3592975433886167
              ],
              "replicas": 4096,
              "series": "distribution",
              "tau": 0.25,
              "temperature_mean": 0.9774351963191378,
              "temperature_variance": 0.9744951936789579,
              "total_energy_cdf_error": 0.012370210467884724,
              "u_mean_relative_error": 0.011624456512669745,
              "u_variance_relative_error": 0.057642916671592354
            },
            {
              "dt": 0.1,
              "h_acf": 1.0133995780012988,
              "h_acf_absolute_error": 0.008480878317375096,
              "h_acf_discrete_reference": 1.0049186996839237,
              "h_acf_standard_error": 0.02537135366233651,
              "h_acf_z": 0.3342698395302756,
              "k_acf": 1.0122277181347386,
              "k_acf_absolute_error": 0.01222771813473722,
              "k_acf_discrete_reference": 1.0000000000000013,
              "k_acf_standard_error": 0.03150953506138051,
              "k_acf_z": 0.38806406095544255,
              "lag": 0.0,
              "method": "langevin",
              "p_acf": 1.0081137444238824,
              "p_acf_absolute_error": 0.008113744423881686,
              "p_acf_discrete_reference": 1.0000000000000007,
              "p_acf_standard_error": 0.011116204472130515,
              "p_acf_z": 0.7299024090663041,
              "q_acf": 1.0079169514120965,
              "q_acf_absolute_error": 0.0030250283203894224,
              "q_acf_continuum_reference": 1.0,
              "q_acf_discrete_reference": 1.004891923091707,
              "q_acf_standard_error": 0.011154511007949208,
              "q_acf_z": 0.271193270438628,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "h_acf": 0.5498781207709381,
              "h_acf_absolute_error": 0.00991339763602117,
              "h_acf_discrete_reference": 0.539964723134917,
              "h_acf_standard_error": 0.018858930981987067,
              "h_acf_z": 0.5256606350322751,
              "k_acf": 0.07174762397387843,
              "k_acf_absolute_error": 0.007373642758674387,
              "k_acf_discrete_reference": 0.06437398121520405,
              "k_acf_standard_error": 0.01299641678019494,
              "k_acf_z": 0.5673596717759144,
              "lag": 0.5,
              "method": "langevin",
              "p_acf": 0.24293117992777208,
              "p_acf_absolute_error": 0.004369754842872997,
              "p_acf_discrete_reference": 0.24730093477064508,
              "p_acf_standard_error": 0.00811003274844896,
              "p_acf_z": 0.5388085323957181,
              "q_acf": 0.8309727695349569,
              "q_acf_absolute_error": 0.0005845961499404417,
              "q_acf_continuum_reference": 0.8292644571825692,
              "q_acf_discrete_reference": 0.8303881733850165,
              "q_acf_standard_error": 0.010340255438646567,
              "q_acf_z": 0.05653594859518861,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "h_acf": 0.3422767614751263,
              "h_acf_absolute_error": 0.003591557459117878,
              "h_acf_discrete_reference": 0.33868520401600843,
              "h_acf_standard_error": 0.01559214768635403,
              "h_acf_z": 0.230343986688963,
              "k_acf": 0.02138757680798029,
              "k_acf_absolute_error": 0.003407485420755637,
              "k_acf_discrete_reference": 0.017980091387224652,
              "k_acf_standard_error": 0.01160073788927624,
              "k_acf_z": 0.29373005866338275,
              "lag": 1.0,
              "method": "langevin",
              "p_acf": -0.10684422931714516,
              "p_acf_absolute_error": 0.012386258302983608,
              "p_acf_discrete_reference": -0.09445797101416155,
              "p_acf_standard_error": 0.007926871400232838,
              "p_acf_z": 1.5625658191729694,
              "q_acf": 0.5265540691211623,
              "q_acf_absolute_error": 0.006601047335207166,
              "q_acf_continuum_reference": 0.5349395985421814,
              "q_acf_discrete_reference": 0.5331551164563695,
              "q_acf_standard_error": 0.009101358489420676,
              "q_acf_z": 0.7252815437256047,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "h_acf": 0.08637894579789909,
              "h_acf_absolute_error": 0.005954022332988168,
              "h_acf_discrete_reference": 0.09233296813088726,
              "h_acf_standard_error": 0.012916757385168088,
              "h_acf_z": 0.46095333027041197,
              "k_acf": 0.014957962660713465,
              "k_acf_absolute_error": 0.007199611823315671,
              "k_acf_discrete_reference": 0.022157574484029136,
              "k_acf_standard_error": 0.012036768274315617,
              "k_acf_z": 0.5981349527745249,
              "lag": 2.0,
              "method": "langevin",
              "p_acf": -0.1522746769391031,
              "p_acf_absolute_error": 0.004028083797605747,
              "p_acf_discrete_reference": -0.14824659314149735,
              "p_acf_standard_error": 0.00790312060071718,
              "p_acf_z": 0.5096826938513646,
              "q_acf": 0.1361729941476098,
              "q_acf_absolute_error": 0.020777375111424884,
              "q_acf_continuum_reference": 0.15927571161433696,
              "q_acf_discrete_reference": 0.1569503692590347,
              "q_acf_standard_error": 0.008222535090354102,
              "q_acf_z": 2.526881902370831,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "h_acf": 0.0006352178454708144,
              "h_acf_absolute_error": 0.005025873279817923,
              "h_acf_discrete_reference": 0.005661091125288738,
              "h_acf_standard_error": 0.01101197871308906,
              "h_acf_z": 0.4564005625840948,
              "k_acf": -0.012268022619451976,
              "k_acf_absolute_error": 0.01400242472758523,
              "k_acf_discrete_reference": 0.001734402108133254,
              "k_acf_standard_error": 0.01054497449343717,
              "k_acf_z": 1.3278765857897388,
              "lag": 4.0,
              "method": "langevin",
              "p_acf": -0.009831984072275504,
              "p_acf_absolute_error": 0.006255571079083148,
              "p_acf_discrete_reference": -0.01608755515135865,
              "p_acf_standard_error": 0.007805138289366583,
              "p_acf_z": 0.8014683208887527,
              "q_acf": 0.04714002387464413,
              "q_acf_absolute_error": 6.041423853931499e-05,
              "q_acf_continuum_reference": 0.04756896074244641,
              "q_acf_discrete_reference": 0.047200438113183446,
              "q_acf_standard_error": 0.007982848116685362,
              "q_acf_z": 0.0075680055108451934,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "energy_means": {
                "kinetic": 0.9865948273191425,
                "potential": 0.9899588781512836,
                "total": 1.976553705470426
              },
              "energy_variances": {
                "kinetic": 0.9765527083471972,
                "potential": 0.9644290910576352,
                "total": 1.9087122029908066
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 2.0,
              "h_cdf": [
                0.0889892578125,
                0.2630615234375,
                0.60009765625,
                0.91455078125,
                0.9840087890625
              ],
              "h_mean_relative_error": 0.01172314726478696,
              "h_variance_relative_error": 0.04564389850459693,
              "initial_ensemble": "canonical",
              "k_cdf": [
                0.394775390625,
                0.6318359375,
                0.8712158203125,
                0.9813232421875,
                0.997314453125
              ],
              "k_mean_relative_error": 0.013405172680857502,
              "k_variance_relative_error": 0.023447291652802793,
              "kinetic_cdf_error": 0.006551103549112702,
              "method": "csvr",
              "momentum_cdf_error": 0.0054931640625,
              "p_cdf": [
                [
                  0.0194091796875,
                  0.1572265625,
                  0.4996337890625,
                  0.8433837890625,
                  0.9775390625
                ],
                [
                  0.02001953125,
                  0.161376953125,
                  0.4945068359375,
                  0.841552734375,
                  0.978515625
                ]
              ],
              "p_variance": [
                0.982376180121432,
                0.9908134745168556
              ],
              "position_cdf_error": 0.005212871118956963,
              "q_cdf": [
                [
                  0.0185546875,
                  0.157470703125,
                  0.4986572265625,
                  0.8465576171875,
                  0.979736328125
                ],
                [
                  0.0001220703125,
                  0.0443115234375,
                  0.49560546875,
                  0.955810546875,
                  0.999755859375
                ]
              ],
              "q_variance": [
                0.9645264346407592,
                0.3513464780836703
              ],
              "replicas": 8192,
              "series": "distribution",
              "tau": 0.25,
              "temperature_mean": 0.9865948273191425,
              "temperature_variance": 0.9765527083471972,
              "total_energy_cdf_error": 0.0061289756936708795,
              "u_mean_relative_error": 0.010041121848716417,
              "u_variance_relative_error": 0.03557090894236524
            },
            {
              "dt": 0.05,
              "energy_means": {
                "kinetic": 1.01128887821171,
                "potential": 0.9917978179333156,
                "total": 2.0030866961450258
              },
              "energy_variances": {
                "kinetic": 1.0275322720811007,
                "potential": 0.9533813245702318,
                "total": 2.020520169628205
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 2.0,
              "h_cdf": [
                0.09130859375,
                0.26318359375,
                0.595947265625,
                0.912841796875,
                0.980712890625
              ],
              "h_mean_relative_error": 0.0015433480725128845,
              "h_variance_relative_error": 0.010260084814102342,
              "initial_ensemble": "heated",
              "k_cdf": [
                0.384033203125,
                0.627197265625,
                0.86767578125,
                0.98095703125,
                0.99609375
              ],
              "k_mean_relative_error": 0.011288878211709985,
              "k_variance_relative_error": 0.02753227208110065,
              "kinetic_cdf_error": 0.00943613716236652,
              "method": "csvr",
              "momentum_cdf_error": 0.015380859375,
              "p_cdf": [
                [
                  0.020751953125,
                  0.1640625,
                  0.501953125,
                  0.84130859375,
                  0.97705078125
                ],
                [
                  0.02490234375,
                  0.1572265625,
                  0.515380859375,
                  0.841064453125,
                  0.977783203125
                ]
              ],
              "p_variance": [
                1.0098888765311334,
                1.0126888798922855
              ],
              "position_cdf_error": 0.007568359375,
              "q_cdf": [
                [
                  0.0224609375,
                  0.15966796875,
                  0.497314453125,
                  0.8388671875,
                  0.977783203125
                ],
                [
                  0.000244140625,
                  0.039794921875,
                  0.492431640625,
                  0.95556640625,
                  0.999755859375
                ]
              ],
              "q_variance": [
                0.9930242741751973,
                0.3427582566406361
              ],
              "replicas": 4096,
              "series": "distribution",
              "tau": 0.25,
              "temperature_mean": 1.01128887821171,
              "temperature_variance": 1.0275322720811007,
              "total_energy_cdf_error": 0.0044199913186708795,
              "u_mean_relative_error": 0.008202182066684438,
              "u_variance_relative_error": 0.04661867542976859
            },
            {
              "dt": 0.05,
              "h_acf": 0.9546309658589869,
              "h_acf_standard_error": 0.022486880217982945,
              "k_acf": 0.9767324070018009,
              "k_acf_standard_error": 0.030184358577303994,
              "lag": 0.0,
              "method": "csvr",
              "p_acf": 0.9865948273191425,
              "p_acf_standard_error": 0.010918912392108519,
              "q_acf": 0.9899588781512836,
              "q_acf_standard_error": 0.010850923158761322,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "h_acf": 0.4878370804112435,
              "h_acf_standard_error": 0.01609287051309176,
              "k_acf": 0.029845044855181014,
              "k_acf_standard_error": 0.010848084796683682,
              "lag": 0.5,
              "method": "csvr",
              "p_acf": 0.46869911353115734,
              "p_acf_standard_error": 0.008405970318373505,
              "q_acf": 0.7853144131392453,
              "q_acf_standard_error": 0.009788738048976713,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "h_acf": 0.2903070234551026,
              "h_acf_standard_error": 0.014040716430121912,
              "k_acf": 0.027763742291148117,
              "k_acf_standard_error": 0.011526554085158514,
              "lag": 1.0,
              "method": "csvr",
              "p_acf": -0.02346665704452083,
              "p_acf_standard_error": 0.008162470535154983,
              "q_acf": 0.38331537683950545,
              "q_acf_standard_error": 0.008436108678848454,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "h_acf": 0.04093595758253535,
              "h_acf_standard_error": 0.012596705784518407,
              "k_acf": 0.031002864769737258,
              "k_acf_standard_error": 0.012012015798055546,
              "lag": 2.0,
              "method": "csvr",
              "p_acf": -0.3256603104089042,
              "p_acf_standard_error": 0.008503990148357943,
              "q_acf": -0.15396462462239885,
              "q_acf_standard_error": 0.008671149525666269,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "h_acf": -0.005969487184536933,
              "h_acf_standard_error": 0.010538238319706598,
              "k_acf": 0.0019835974736266884,
              "k_acf_standard_error": 0.010841386594158921,
              "lag": 4.0,
              "method": "csvr",
              "p_acf": 0.010039282393417056,
              "p_acf_standard_error": 0.0082104782331982,
              "q_acf": -0.0023518244156988154,
              "q_acf_standard_error": 0.008292679219325734,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "energy_means": {
                "kinetic": 0.9999969274312542,
                "potential": 0.9990018836492145,
                "total": 1.9989988110804686
              },
              "energy_variances": {
                "kinetic": 1.0013462007183391,
                "potential": 0.9759863596199936,
                "total": 1.949856094931436
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 2.0,
              "h_cdf": [
                0.0863037109375,
                0.2584228515625,
                0.5916748046875,
                0.9117431640625,
                0.98388671875
              ],
              "h_mean_relative_error": 0.0005005944597656908,
              "h_variance_relative_error": 0.025071952534282176,
              "initial_ensemble": "canonical",
              "k_cdf": [
                0.3922119140625,
                0.62939453125,
                0.86279296875,
                0.981689453125,
                0.997802734375
              ],
              "k_mean_relative_error": 3.072568745765558e-06,
              "k_variance_relative_error": 0.00134620071833913,
              "kinetic_cdf_error": 0.002726027578557666,
              "method": "langevin",
              "momentum_cdf_error": 0.0089111328125,
              "p_cdf": [
                [
                  0.0250244140625,
                  0.166259765625,
                  0.5089111328125,
                  0.844970703125,
                  0.9742431640625
                ],
                [
                  0.0234375,
                  0.1514892578125,
                  0.4932861328125,
                  0.838623046875,
                  0.9805908203125
                ]
              ],
              "p_variance": [
                1.0337683153704518,
                0.9662255394920625
              ],
              "position_cdf_error": 0.005457011743956963,
              "q_cdf": [
                [
                  0.0208740234375,
                  0.1632080078125,
                  0.505126953125,
                  0.8468017578125,
                  0.9771728515625
                ],
                [
                  0.0,
                  0.0433349609375,
                  0.4974365234375,
                  0.9566650390625,
                  0.999755859375
                ]
              ],
              "q_variance": [
                0.989189386872317,
                0.3490707198706279
              ],
              "replicas": 8192,
              "series": "distribution",
              "tau": 0.25,
              "temperature_mean": 0.9999969274312542,
              "temperature_variance": 1.0013462007183391,
              "total_energy_cdf_error": 0.0058182660946152764,
              "u_mean_relative_error": 0.000998116350785505,
              "u_variance_relative_error": 0.02401364038000685
            },
            {
              "dt": 0.05,
              "energy_means": {
                "kinetic": 1.005245122233207,
                "potential": 0.9957185768968738,
                "total": 2.0009636991300805
              },
              "energy_variances": {
                "kinetic": 0.988850205621286,
                "potential": 1.0206784250059804,
                "total": 2.04893660291495
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 2.0,
              "h_cdf": [
                0.090087890625,
                0.267578125,
                0.5908203125,
                0.90478515625,
                0.984619140625
              ],
              "h_mean_relative_error": 0.000481849565040271,
              "h_variance_relative_error": 0.024468301457474688,
              "initial_ensemble": "heated",
              "k_cdf": [
                0.388427734375,
                0.628662109375,
                0.8642578125,
                0.97998046875,
                0.99853515625
              ],
              "k_mean_relative_error": 0.005245122233207056,
              "k_variance_relative_error": 0.011149794378713995,
              "kinetic_cdf_error": 0.00504160591236652,
              "method": "langevin",
              "momentum_cdf_error": 0.009313496068542926,
              "p_cdf": [
                [
                  0.023681640625,
                  0.16796875,
                  0.50634765625,
                  0.836181640625,
                  0.976318359375
                ],
                [
                  0.0224609375,
                  0.1533203125,
                  0.499755859375,
                  0.837890625,
                  0.98046875
                ]
              ],
              "p_variance": [
                1.0361281665290527,
                0.9743620779373577
              ],
              "position_cdf_error": 0.011962890625,
              "q_cdf": [
                [
                  0.022705078125,
                  0.159912109375,
                  0.5087890625,
                  0.837646484375,
                  0.97509765625
                ],
                [
                  0.0,
                  0.0439453125,
                  0.511962890625,
                  0.957275390625,
                  0.999755859375
                ]
              ],
              "q_variance": [
                1.0245609383316732,
                0.33455924410452464
              ],
              "replicas": 4096,
              "series": "distribution",
              "tau": 0.25,
              "temperature_mean": 1.005245122233207,
              "temperature_variance": 0.988850205621286,
              "total_energy_cdf_error": 0.0036366493063291205,
              "u_mean_relative_error": 0.004281423103126181,
              "u_variance_relative_error": 0.02067842500597993
            },
            {
              "dt": 0.05,
              "h_acf": 0.9749285486553443,
              "h_acf_absolute_error": 0.026290563466248695,
              "h_acf_discrete_reference": 1.001219112121593,
              "h_acf_standard_error": 0.024097822988031817,
              "h_acf_z": 1.0909933017312767,
              "k_acf": 1.00134620072778,
              "k_acf_absolute_error": 0.0013462007277810217,
              "k_acf_discrete_reference": 0.999999999999999,
              "k_acf_standard_error": 0.03250366862373314,
              "k_acf_z": 0.04141688568649968,
              "lag": 0.0,
              "method": "langevin",
              "p_acf": 0.9999969274312542,
              "p_acf_absolute_error": 3.072568745321469e-06,
              "p_acf_discrete_reference": 0.9999999999999996,
              "p_acf_standard_error": 0.011056652598557289,
              "p_acf_z": 0.000277893215684681,
              "q_acf": 0.9990018836492144,
              "q_acf_absolute_error": 0.0022155710067758294,
              "q_acf_continuum_reference": 1.0,
              "q_acf_discrete_reference": 1.0012174546559902,
              "q_acf_standard_error": 0.010915745738159314,
              "q_acf_z": 0.20297019186060977,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "h_acf": 0.5252206331863125,
              "h_acf_absolute_error": 0.013428591883117624,
              "h_acf_discrete_reference": 0.5386492250694301,
              "h_acf_standard_error": 0.018608991499877457,
              "h_acf_z": 0.7216184650955455,
              "k_acf": 0.06998982362453351,
              "k_acf_absolute_error": 0.0060338352570940695,
              "k_acf_discrete_reference": 0.06395598836743945,
              "k_acf_standard_error": 0.013644340437822158,
              "k_acf_z": 0.44222256726812953,
              "lag": 0.5,
              "method": "langevin",
              "p_acf": 0.23767223324908815,
              "p_acf_absolute_error": 0.008696264186250469,
              "p_acf_discrete_reference": 0.24636849743533862,
              "p_acf_standard_error": 0.008154535676892633,
              "p_acf_z": 1.0664327842593075,
              "q_acf": 0.8278979049303613,
              "q_acf_absolute_error": 0.0016474109191385589,
              "q_acf_continuum_reference": 0.8292644571825692,
              "q_acf_discrete_reference": 0.8295453158494999,
              "q_acf_standard_error": 0.01006937633502467,
              "q_acf_z": 0.16360605307880996,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "h_acf": 0.32907069655275123,
              "h_acf_absolute_error": 0.010268078422222993,
              "h_acf_discrete_reference": 0.3393387749749742,
              "h_acf_standard_error": 0.015250408457344104,
              "h_acf_z": 0.6732985841620667,
              "k_acf": 0.015797004615231904,
              "k_acf_absolute_error": 0.002351781556637407,
              "k_acf_discrete_reference": 0.01814878617186931,
              "k_acf_standard_error": 0.011872522496004111,
              "k_acf_z": 0.19808608974452876,
              "lag": 1.0,
              "method": "langevin",
              "p_acf": -0.09191721580324592,
              "p_acf_absolute_error": 0.003252964440547637,
              "p_acf_discrete_reference": -0.09517018024379356,
              "p_acf_standard_error": 0.007752236766544205,
              "p_acf_z": 0.4196162396105124,
              "q_acf": 0.5321692047570503,
              "q_acf_absolute_error": 0.002327141402527433,
              "q_acf_continuum_reference": 0.5349395985421814,
              "q_acf_discrete_reference": 0.5344963461595778,
              "q_acf_standard_error": 0.008860247300513841,
              "q_acf_z": 0.26264971209014365,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "h_acf": 0.08884901417868465,
              "h_acf_absolute_error": 0.003975584824742001,
              "h_acf_discrete_reference": 0.09282459900342666,
              "h_acf_standard_error": 0.011931452698350315,
              "h_acf_z": 0.3332020773372952,
              "k_acf": 0.03138193221519027,
              "k_acf_absolute_error": 0.009050154766574711,
              "k_acf_discrete_reference": 0.02233177744861556,
              "k_acf_standard_error": 0.011211812253459396,
              "k_acf_z": 0.8071982086377064,
              "lag": 2.0,
              "method": "langevin",
              "p_acf": -0.14392265066664411,
              "p_acf_absolute_error": 0.00489422381848692,
              "p_acf_discrete_reference": -0.14881687448513103,
              "p_acf_standard_error": 0.007846888504217341,
              "p_acf_z": 0.623715223665597,
              "q_acf": 0.15292952225705028,
              "q_acf_absolute_error": 0.005765071985006115,
              "q_acf_continuum_reference": 0.15927571161433696,
              "q_acf_discrete_reference": 0.1586945942420564,
              "q_acf_standard_error": 0.008131793740771717,
              "q_acf_z": 0.70895452698226,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.05,
              "h_acf": 0.007619244528538698,
              "h_acf_absolute_error": 0.0018629509834161805,
              "h_acf_discrete_reference": 0.0057562935451225174,
              "h_acf_standard_error": 0.010987609202915713,
              "h_acf_z": 0.1695501677400231,
              "k_acf": 0.018511076202815575,
              "k_acf_absolute_error": 0.016757553195835176,
              "k_acf_discrete_reference": 0.001753523006980399,
              "k_acf_standard_error": 0.011072252677734906,
              "k_acf_z": 1.5134727939810109,
              "lag": 4.0,
              "method": "langevin",
              "p_acf": -0.028894017915664944,
              "p_acf_absolute_error": 0.012658571409088593,
              "p_acf_discrete_reference": -0.01623544650657635,
              "p_acf_standard_error": 0.007847864524311677,
              "p_acf_z": 1.6129956588666845,
              "q_acf": 0.054213199676048,
              "q_acf_absolute_error": 0.006736853250367415,
              "q_acf_continuum_reference": 0.04756896074244641,
              "q_acf_discrete_reference": 0.047476346425680584,
              "q_acf_standard_error": 0.007865980818420168,
              "q_acf_z": 0.8564543196687414,
              "replicas": 8192,
              "series": "correlation",
              "tau": 0.25
            },
            {
              "dt": 0.1,
              "energy_means": {
                "kinetic": 0.9931737960419136,
                "potential": 0.9961440415501284,
                "total": 1.9893178375920424
              },
              "energy_variances": {
                "kinetic": 0.982452827684934,
                "potential": 0.9790599714110336,
                "total": 1.9469431255484682
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 0.5,
              "h_cdf": [
                0.086669921875,
                0.2633056640625,
                0.599609375,
                0.9056396484375,
                0.9830322265625
              ],
              "h_mean_relative_error": 0.005341081203978804,
              "h_variance_relative_error": 0.026528437225766137,
              "initial_ensemble": "canonical",
              "k_cdf": [
                0.3997802734375,
                0.6317138671875,
                0.865234375,
                0.982177734375,
                0.9974365234375
              ],
              "k_mean_relative_error": 0.006826203958086419,
              "k_variance_relative_error": 0.017547172315065973,
              "kinetic_cdf_error": 0.00631093315013348,
              "method": "csvr",
              "momentum_cdf_error": 0.0079345703125,
              "p_cdf": [
                [
                  0.0238037109375,
                  0.15869140625,
                  0.4969482421875,
                  0.84228515625,
                  0.975830078125
                ],
                [
                  0.0211181640625,
                  0.1529541015625,
                  0.4920654296875,
                  0.83935546875,
                  0.97705078125
                ]
              ],
              "p_variance": [
                1.0061395760115632,
                0.9802080160722645
              ],
              "position_cdf_error": 0.006215787241456959,
              "q_cdf": [
                [
                  0.021240234375,
                  0.15380859375,
                  0.4970703125,
                  0.8367919921875,
                  0.9786376953125
                ],
                [
                  0.00048828125,
                  0.05078125,
                  0.5020751953125,
                  0.9537353515625,
                  0.9998779296875
                ]
              ],
              "q_variance": [
                0.9791694325091936,
                0.3505600867097103
              ],
              "replicas": 8192,
              "series": "distribution",
              "tau": 1.0,
              "temperature_mean": 0.9931737960419136,
              "temperature_variance": 0.982452827684934,
              "total_energy_cdf_error": 0.00561522470983844,
              "u_mean_relative_error": 0.0038559584498716326,
              "u_variance_relative_error": 0.02094002858896681
            },
            {
              "dt": 0.1,
              "energy_means": {
                "kinetic": 0.9732032996382303,
                "potential": 1.0142960830059236,
                "total": 1.9874993826441538
              },
              "energy_variances": {
                "kinetic": 0.8849420362444158,
                "potential": 1.044688715403804,
                "total": 2.0202102260636927
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 0.5,
              "h_cdf": [
                0.09033203125,
                0.2705078125,
                0.591552734375,
                0.911865234375,
                0.98095703125
              ],
              "h_mean_relative_error": 0.006250308677923089,
              "h_variance_relative_error": 0.010105113031846134,
              "initial_ensemble": "heated",
              "k_cdf": [
                0.40185546875,
                0.633056640625,
                0.868408203125,
                0.98583984375,
                0.998779296875
              ],
              "k_mean_relative_error": 0.026796700361769732,
              "k_variance_relative_error": 0.11505796375558419,
              "kinetic_cdf_error": 0.00838612846263348,
              "method": "csvr",
              "momentum_cdf_error": 0.005859375,
              "p_cdf": [
                [
                  0.017822265625,
                  0.153076171875,
                  0.494140625,
                  0.842529296875,
                  0.976318359375
                ],
                [
                  0.01953125,
                  0.154296875,
                  0.502197265625,
                  0.843505859375,
                  0.978271484375
                ]
              ],
              "p_variance": [
                0.974139491995191,
                0.9722671072812699
              ],
              "position_cdf_error": 0.007848652318543037,
              "q_cdf": [
                [
                  0.022705078125,
                  0.1552734375,
                  0.505859375,
                  0.83349609375,
                  0.97705078125
                ],
                [
                  0.00146484375,
                  0.0419921875,
                  0.494873046875,
                  0.95556640625,
                  0.999267578125
                ]
              ],
              "q_variance": [
                1.0124330883406227,
                0.3516121376024998
              ],
              "replicas": 4096,
              "series": "distribution",
              "tau": 1.0,
              "temperature_mean": 0.9732032996382303,
              "temperature_variance": 0.8849420362444158,
              "total_energy_cdf_error": 0.0062666948428847236,
              "u_mean_relative_error": 0.014296083005923554,
              "u_variance_relative_error": 0.04468871540380357
            },
            {
              "dt": 0.1,
              "h_acf": 0.9735286170710888,
              "h_acf_standard_error": 0.02214050799266783,
              "k_acf": 0.9824994247454115,
              "k_acf_standard_error": 0.029363863955607698,
              "lag": 0.0,
              "method": "csvr",
              "p_acf": 0.9931737960419136,
              "p_acf_standard_error": 0.010951847568663868,
              "q_acf": 0.9961440415501284,
              "q_acf_standard_error": 0.010932920359078606,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "h_acf": 0.7838161013172231,
              "h_acf_standard_error": 0.01991708971461454,
              "k_acf": 0.3611047825904595,
              "k_acf_standard_error": 0.018101860589717078,
              "lag": 0.5,
              "method": "csvr",
              "p_acf": 0.6758103760437058,
              "p_acf_standard_error": 0.009223233349696236,
              "q_acf": 0.7670728409242333,
              "q_acf_standard_error": 0.009629580844494888,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "h_acf": 0.6108728610503558,
              "h_acf_standard_error": 0.017954094117639288,
              "k_acf": 0.01885741362917404,
              "k_acf_standard_error": 0.011263639600294072,
              "lag": 1.0,
              "method": "csvr",
              "p_acf": 0.122373707497623,
              "p_acf_standard_error": 0.007921733957331221,
              "q_acf": 0.24701053383894273,
              "q_acf_standard_error": 0.008036097131904292,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "h_acf": 0.370431112206491,
              "h_acf_standard_error": 0.015384508588902992,
              "k_acf": 0.22817281048494253,
              "k_acf_standard_error": 0.014709735971911898,
              "lag": 2.0,
              "method": "csvr",
              "p_acf": -0.5651811420489636,
              "p_acf_standard_error": 0.008690707154905428,
              "q_acf": -0.5141063146303471,
              "q_acf_standard_error": 0.008607226047467043,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "h_acf": 0.13426515825444474,
              "h_acf_standard_error": 0.012886081624287386,
              "k_acf": 0.04680949971920519,
              "k_acf_standard_error": 0.012473186813413951,
              "lag": 4.0,
              "method": "csvr",
              "p_acf": 0.07030409525787022,
              "p_acf_standard_error": 0.008098510868883343,
              "q_acf": 0.05872901748815202,
              "q_acf_standard_error": 0.00849954662836074,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "energy_means": {
                "kinetic": 0.9867472299412281,
                "potential": 1.0056899013680436,
                "total": 1.9924371313092717
              },
              "energy_variances": {
                "kinetic": 0.9480466692757183,
                "potential": 0.9936875527077719,
                "total": 1.9271272483461437
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 0.5,
              "h_cdf": [
                0.09130859375,
                0.2607421875,
                0.597412109375,
                0.9134521484375,
                0.98388671875
              ],
              "h_mean_relative_error": 0.003781434345364154,
              "h_variance_relative_error": 0.03643637582692837,
              "initial_ensemble": "canonical",
              "k_cdf": [
                0.3992919921875,
                0.6392822265625,
                0.8653564453125,
                0.98388671875,
                0.99853515625
              ],
              "k_mean_relative_error": 0.013252770058771901,
              "k_variance_relative_error": 0.051953330724281654,
              "kinetic_cdf_error": 0.007161667733942334,
              "method": "langevin",
              "momentum_cdf_error": 0.007568359375,
              "p_cdf": [
                [
                  0.024169921875,
                  0.157958984375,
                  0.507568359375,
                  0.8424072265625,
                  0.97802734375
                ],
                [
                  0.0244140625,
                  0.153076171875,
                  0.4945068359375,
                  0.8438720703125,
                  0.977783203125
                ]
              ],
              "p_variance": [
                0.994057370117648,
                0.9794370897648101
              ],
              "position_cdf_error": 0.0069580078125,
              "q_cdf": [
                [
                  0.020751953125,
                  0.1533203125,
                  0.4930419921875,
                  0.83642578125,
                  0.9757080078125
                ],
                [
                  0.000244140625,
                  0.0472412109375,
                  0.498046875,
                  0.9525146484375,
                  0.99951171875
                ]
              ],
              "q_variance": [
                0.9926301372808998,
                0.3525085347595794
              ],
              "replicas": 8192,
              "series": "distribution",
              "tau": 1.0,
              "temperature_mean": 0.9867472299412281,
              "temperature_variance": 0.9480466692757183,
              "total_energy_cdf_error": 0.0050303428811708795,
              "u_mean_relative_error": 0.005689901368043593,
              "u_variance_relative_error": 0.006312447292228571
            },
            {
              "dt": 0.1,
              "energy_means": {
                "kinetic": 0.9844814643898352,
                "potential": 0.9950803526881568,
                "total": 1.9795618170779918
              },
              "energy_variances": {
                "kinetic": 1.0022418330355933,
                "potential": 0.993283179544645,
                "total": 1.988846240678506
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 0.5,
              "h_cdf": [
                0.08935546875,
                0.27978515625,
                0.611328125,
                0.907958984375,
                0.982421875
              ],
              "h_mean_relative_error": 0.010219091461004082,
              "h_variance_relative_error": 0.005576879660747268,
              "initial_ensemble": "heated",
              "k_cdf": [
                0.3974609375,
                0.644287109375,
                0.86767578125,
                0.98095703125,
                0.997314453125
              ],
              "k_mean_relative_error": 0.015518535610164808,
              "k_variance_relative_error": 0.0022418330355933325,
              "kinetic_cdf_error": 0.012166550546442334,
              "method": "langevin",
              "momentum_cdf_error": 0.012451171875,
              "p_cdf": [
                [
                  0.02001953125,
                  0.1533203125,
                  0.487548828125,
                  0.8291015625,
                  0.974853515625
                ],
                [
                  0.02392578125,
                  0.1494140625,
                  0.489501953125,
                  0.84228515625,
                  0.97802734375
                ]
              ],
              "p_variance": [
                0.9860242873501361,
                0.9829386414295329
              ],
              "position_cdf_error": 0.010290058568543037,
              "q_cdf": [
                [
                  0.022705078125,
                  0.15185546875,
                  0.495361328125,
                  0.8310546875,
                  0.974365234375
                ],
                [
                  0.0,
                  0.044677734375,
                  0.509033203125,
                  0.955078125,
                  0.999267578125
                ]
              ],
              "q_variance": [
                1.0018029428661999,
                0.34199230536682207
              ],
              "replicas": 4096,
              "series": "distribution",
              "tau": 1.0,
              "temperature_mean": 0.9844814643898352,
              "temperature_variance": 1.0022418330355933,
              "total_energy_cdf_error": 0.01733397470983844,
              "u_mean_relative_error": 0.004919647311843245,
              "u_variance_relative_error": 0.006716820455355485
            },
            {
              "dt": 0.1,
              "h_acf": 0.9635922226644882,
              "h_acf_absolute_error": 0.04132647701943548,
              "h_acf_discrete_reference": 1.0049186996839237,
              "h_acf_standard_error": 0.022450531061163435,
              "h_acf_z": 1.840779485654352,
              "k_acf": 0.948222305189949,
              "k_acf_absolute_error": 0.05177769481005279,
              "k_acf_discrete_reference": 1.0000000000000018,
              "k_acf_standard_error": 0.02642878623227804,
              "k_acf_z": 1.9591400965215566,
              "lag": 0.0,
              "method": "langevin",
              "p_acf": 0.9867472299412281,
              "p_acf_absolute_error": 0.01325277005877279,
              "p_acf_discrete_reference": 1.0000000000000009,
              "p_acf_standard_error": 0.010758367994450024,
              "p_acf_z": 1.2318569197121316,
              "q_acf": 1.0056899013680436,
              "q_acf_absolute_error": 0.0007979782763367638,
              "q_acf_continuum_reference": 1.0,
              "q_acf_discrete_reference": 1.0048919230917068,
              "q_acf_standard_error": 0.011014288855506057,
              "q_acf_z": 0.07244936888847375,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "h_acf": 0.7737189277015275,
              "h_acf_absolute_error": 0.030167762096867445,
              "h_acf_discrete_reference": 0.803886689798395,
              "h_acf_standard_error": 0.020766323645581748,
              "h_acf_z": 1.4527252204935153,
              "k_acf": 0.32568367707713514,
              "k_acf_absolute_error": 0.022858896836639386,
              "k_acf_discrete_reference": 0.3485425739137745,
              "k_acf_standard_error": 0.016602196418980662,
              "k_acf_z": 1.3768597997374417,
              "lag": 0.5,
              "method": "langevin",
              "p_acf": 0.5704348971139452,
              "p_acf_absolute_error": 0.01270597475176527,
              "p_acf_discrete_reference": 0.5831408718657105,
              "p_acf_standard_error": 0.008797091312256235,
              "p_acf_z": 1.4443381682378496,
              "q_acf": 0.7903457946007788,
              "q_acf_absolute_error": 0.001118558583274143,
              "q_acf_continuum_reference": 0.7867197847178922,
              "q_acf_discrete_reference": 0.7892272360175047,
              "q_acf_standard_error": 0.009895134205936343,
              "q_acf_z": 0.11304127463001878,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "h_acf": 0.6275265849886751,
              "h_acf_absolute_error": 0.022457397800212053,
              "h_acf_discrete_reference": 0.6499839827888871,
              "h_acf_standard_error": 0.019532823206672167,
              "h_acf_z": 1.149726159019393,
              "k_acf": 0.03874731455030957,
              "k_acf_absolute_error": 0.019644129993205528,
              "k_acf_discrete_reference": 0.058391444543515095,
              "k_acf_standard_error": 0.01143637459679365,
              "k_acf_z": 1.717688575775844,
              "lag": 1.0,
              "method": "langevin",
              "p_acf": 0.03777318279562226,
              "p_acf_absolute_error": 0.0005915254520136928,
              "p_acf_discrete_reference": 0.037181657343608565,
              "p_acf_standard_error": 0.007887941834812352,
              "p_acf_z": 0.07499110216597644,
              "q_acf": 0.3125468428708576,
              "q_acf_absolute_error": 0.004362659575277261,
              "q_acf_continuum_reference": 0.318040422076593,
              "q_acf_discrete_reference": 0.31690950244613486,
              "q_acf_standard_error": 0.008343776921624144,
              "q_acf_z": 0.5228638800218612,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "h_acf": 0.36768349938989997,
              "h_acf_absolute_error": 0.0236797194946331,
              "h_acf_discrete_reference": 0.39136321888453307,
              "h_acf_standard_error": 0.01490943061111924,
              "h_acf_z": 1.5882376807182097,
              "k_acf": 0.21684366061712423,
              "k_acf_absolute_error": 0.012182635387292862,
              "k_acf_discrete_reference": 0.2290262960044171,
              "k_acf_standard_error": 0.015542713659306047,
              "k_acf_z": 0.7838164978352173,
              "lag": 2.0,
              "method": "langevin",
              "p_acf": -0.45821917335098017,
              "p_acf_absolute_error": 0.00890982731066442,
              "p_acf_discrete_reference": -0.4671290006616446,
              "p_acf_standard_error": 0.00867289575266086,
              "p_acf_z": 1.027318621687672,
              "q_acf": -0.34653326409937035,
              "q_acf_absolute_error": 0.002730809313337468,
              "q_acf_continuum_reference": -0.34108539105447055,
              "q_acf_discrete_reference": -0.3438024547860329,
              "q_acf_standard_error": 0.008567949067126672,
              "q_acf_z": 0.31872380332126155,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.1,
              "h_acf": 0.14304719077983608,
              "h_acf_absolute_error": 0.0023509317594094525,
              "h_acf_discrete_reference": 0.14069625902042662,
              "h_acf_standard_error": 0.012401229916286172,
              "h_acf_z": 0.18957246783418175,
              "k_acf": 0.06933179756303084,
              "k_acf_absolute_error": 7.376844636233781e-05,
              "k_acf_discrete_reference": 0.0692580291166685,
              "k_acf_standard_error": 0.012123675747904702,
              "k_acf_z": 0.006084660122577675,
              "lag": 4.0,
              "method": "langevin",
              "p_acf": 0.04230346722287974,
              "p_acf_absolute_error": 0.006402615055805971,
              "p_acf_discrete_reference": 0.04870608227868571,
              "p_acf_standard_error": 0.008012534501334203,
              "p_acf_z": 0.7990748813299765,
              "q_acf": 0.005878333234217688,
              "q_acf_absolute_error": 0.003971203665185911,
              "q_acf_continuum_reference": 0.009295454874724912,
              "q_acf_discrete_reference": 0.0098495368994036,
              "q_acf_standard_error": 0.008318689421756799,
              "q_acf_z": 0.4773833309366711,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "energy_means": {
                "kinetic": 1.0000337531242929,
                "potential": 0.9906112282683304,
                "total": 1.9906449813926232
              },
              "energy_variances": {
                "kinetic": 1.0126923773115242,
                "potential": 0.9402271124934575,
                "total": 1.9690694202930992
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 0.5,
              "h_cdf": [
                0.090087890625,
                0.264404296875,
                0.5968017578125,
                0.9112548828125,
                0.9833984375
              ],
              "h_mean_relative_error": 0.004677509303688376,
              "h_variance_relative_error": 0.015465289853450633,
              "initial_ensemble": "canonical",
              "k_cdf": [
                0.3970947265625,
                0.6358642578125,
                0.860107421875,
                0.9798583984375,
                0.9979248046875
              ],
              "k_mean_relative_error": 3.375312429287902e-05,
              "k_variance_relative_error": 0.012692377311524172,
              "kinetic_cdf_error": 0.004557294888387298,
              "method": "csvr",
              "momentum_cdf_error": 0.015625,
              "p_cdf": [
                [
                  0.023193359375,
                  0.1600341796875,
                  0.500732421875,
                  0.8428955078125,
                  0.9749755859375
                ],
                [
                  0.0225830078125,
                  0.1517333984375,
                  0.484375,
                  0.8399658203125,
                  0.974365234375
                ]
              ],
              "p_variance": [
                1.0093752319591853,
                0.9906922742893992
              ],
              "position_cdf_error": 0.010986328125,
              "q_cdf": [
                [
                  0.0216064453125,
                  0.1558837890625,
                  0.5037841796875,
                  0.8402099609375,
                  0.97705078125
                ],
                [
                  0.000244140625,
                  0.045166015625,
                  0.510986328125,
                  0.956298828125,
                  0.999755859375
                ]
              ],
              "q_variance": [
                0.9876101980984383,
                0.3438104700478292
              ],
              "replicas": 8192,
              "series": "distribution",
              "tau": 1.0,
              "temperature_mean": 1.0000337531242929,
              "temperature_variance": 1.0126923773115242,
              "total_energy_cdf_error": 0.0028330772561708795,
              "u_mean_relative_error": 0.009388771731669632,
              "u_variance_relative_error": 0.05977288750654294
            },
            {
              "dt": 0.05,
              "energy_means": {
                "kinetic": 1.0109309955952281,
                "potential": 1.0089731209842303,
                "total": 2.0199041165794585
              },
              "energy_variances": {
                "kinetic": 1.0458054662377783,
                "potential": 1.0299625342749623,
                "total": 2.017741864758089
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 0.5,
              "h_cdf": [
                0.0869140625,
                0.25830078125,
                0.590576171875,
                0.901123046875,
                0.983642578125
              ],
              "h_mean_relative_error": 0.009952058289729226,
              "h_variance_relative_error": 0.008870932379044348,
              "initial_ensemble": "heated",
              "k_cdf": [
                0.385986328125,
                0.632568359375,
                0.86572265625,
                0.9794921875,
                0.99658203125
              ],
              "k_mean_relative_error": 0.010930995595228143,
              "k_variance_relative_error": 0.04580546623777826,
              "kinetic_cdf_error": 0.00748301216236652,
              "method": "csvr",
              "momentum_cdf_error": 0.008581074193542926,
              "p_cdf": [
                [
                  0.023193359375,
                  0.154541015625,
                  0.501708984375,
                  0.832763671875,
                  0.973876953125
                ],
                [
                  0.02001953125,
                  0.162353515625,
                  0.507080078125,
                  0.840576171875,
                  0.978515625
                ]
              ],
              "p_variance": [
                1.0242156879882853,
                0.9976463032021691
              ],
              "position_cdf_error": 0.007604511693543037,
              "q_cdf": [
                [
                  0.02392578125,
                  0.1533203125,
                  0.496826171875,
                  0.833740234375,
                  0.976318359375
                ],
                [
                  0.0,
                  0.04736328125,
                  0.500732421875,
                  0.951904296875,
                  0.99951171875
                ]
              ],
              "q_variance": [
                1.0078316091035961,
                0.3495206342092963
              ],
              "replicas": 4096,
              "series": "distribution",
              "tau": 1.0,
              "temperature_mean": 1.0109309955952281,
              "temperature_variance": 1.0458054662377783,
              "total_energy_cdf_error": 0.0072987586813291205,
              "u_mean_relative_error": 0.00897312098423031,
              "u_variance_relative_error": 0.029962534274961858
            },
            {
              "dt": 0.05,
              "h_acf": 0.9845784683331216,
              "h_acf_standard_error": 0.02358733321628803,
              "k_acf": 1.0126923784507975,
              "k_acf_standard_error": 0.02986145253805968,
              "lag": 0.0,
              "method": "csvr",
              "p_acf": 1.0000337531242929,
              "p_acf_standard_error": 0.011119117190651484,
              "q_acf": 0.9906112282683304,
              "q_acf_standard_error": 0.010713908233193107,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "h_acf": 0.7924005662371147,
              "h_acf_standard_error": 0.020984491901779066,
              "k_acf": 0.34399134382798785,
              "k_acf_standard_error": 0.018111511176247076,
              "lag": 0.5,
              "method": "csvr",
              "p_acf": 0.6724376581361049,
              "p_acf_standard_error": 0.009133969448255924,
              "q_acf": 0.7739686950695579,
              "q_acf_standard_error": 0.009754814899334491,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "h_acf": 0.6478856231580037,
              "h_acf_standard_error": 0.018721418648530812,
              "k_acf": 0.056116546550912055,
              "k_acf_standard_error": 0.012572318791101515,
              "lag": 1.0,
              "method": "csvr",
              "p_acf": 0.10975643278974392,
              "p_acf_standard_error": 0.008183323860043402,
              "q_acf": 0.25995289577186337,
              "q_acf_standard_error": 0.008321854178388493,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "h_acf": 0.38966152661990794,
              "h_acf_standard_error": 0.016295458660665074,
              "k_acf": 0.23667168100624086,
              "k_acf_standard_error": 0.016002869383936923,
              "lag": 2.0,
              "method": "csvr",
              "p_acf": -0.5860397714661746,
              "p_acf_standard_error": 0.008933922409978368,
              "q_acf": -0.5111507826835213,
              "q_acf_standard_error": 0.008627629422438351,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "h_acf": 0.12339217328267162,
              "h_acf_standard_error": 0.012822459982102635,
              "k_acf": 0.03321727732518338,
              "k_acf_standard_error": 0.012032064573228921,
              "lag": 4.0,
              "method": "csvr",
              "p_acf": 0.07940108053487258,
              "p_acf_standard_error": 0.008083189524308526,
              "q_acf": 0.044591187600231716,
              "q_acf_standard_error": 0.008412628937165427,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "energy_means": {
                "kinetic": 0.9990826780681349,
                "potential": 1.0066273272881303,
                "total": 2.0057100053562653
              },
              "energy_variances": {
                "kinetic": 0.9714415356081816,
                "potential": 1.0287410582368737,
                "total": 2.0315800507414354
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 0.5,
              "h_cdf": [
                0.0904541015625,
                0.264892578125,
                0.598388671875,
                0.9073486328125,
                0.9814453125
              ],
              "h_mean_relative_error": 0.0028550026781326565,
              "h_variance_relative_error": 0.015790025370717494,
              "initial_ensemble": "canonical",
              "k_cdf": [
                0.3865966796875,
                0.626953125,
                0.8690185546875,
                0.984130859375,
                0.9964599609375
              ],
              "k_mean_relative_error": 0.0009173219318651116,
              "k_variance_relative_error": 0.028558464391818417,
              "kinetic_cdf_error": 0.00687266059986652,
              "method": "langevin",
              "momentum_cdf_error": 0.007604511693542926,
              "p_cdf": [
                [
                  0.021240234375,
                  0.166259765625,
                  0.5054931640625,
                  0.8377685546875,
                  0.976806640625
                ],
                [
                  0.019287109375,
                  0.15625,
                  0.507080078125,
                  0.835205078125,
                  0.977294921875
                ]
              ],
              "p_variance": [
                1.0161094424322923,
                0.9820559137039786
              ],
              "position_cdf_error": 0.005823222681456963,
              "q_cdf": [
                [
                  0.0233154296875,
                  0.1614990234375,
                  0.500732421875,
                  0.84716796875,
                  0.9769287109375
                ],
                [
                  0.0001220703125,
                  0.0445556640625,
                  0.4951171875,
                  0.95068359375,
                  0.9991455078125
                ]
              ],
              "q_variance": [
                0.992423760841831,
                0.3532286829530893
              ],
              "replicas": 8192,
              "series": "distribution",
              "tau": 1.0,
              "temperature_mean": 0.9990826780681349,
              "temperature_variance": 0.9714415356081816,
              "total_energy_cdf_error": 0.00439452158483844,
              "u_mean_relative_error": 0.006627327288130314,
              "u_variance_relative_error": 0.028741058236873215
            },
            {
              "dt": 0.05,
              "energy_means": {
                "kinetic": 1.0107387850796055,
                "potential": 0.9891622775979454,
                "total": 1.9999010626775506
              },
              "energy_variances": {
                "kinetic": 0.9824996897193874,
                "potential": 1.047374116641728,
                "total": 2.052539690894186
              },
              "exact_temperature_mean": 1.0,
              "exact_temperature_variance": 1.0,
              "gamma_langevin": 0.5,
              "h_cdf": [
                0.090576171875,
                0.264404296875,
                0.598388671875,
                0.903564453125,
                0.980224609375
              ],
              "h_mean_relative_error": 4.9468661224683075e-05,
              "h_variance_relative_error": 0.02626984544709287,
              "initial_ensemble": "heated",
              "k_cdf": [
                0.382080078125,
                0.62158203125,
                0.866455078125,
                0.983642578125,
                0.997802734375
              ],
              "k_mean_relative_error": 0.010738785079605462,
              "k_variance_relative_error": 0.017500310280612608,
              "kinetic_cdf_error": 0.01138926216236652,
              "method": "langevin",
              "momentum_cdf_error": 0.010706035181457074,
              "p_cdf": [
                [
                  0.0263671875,
                  0.166015625,
                  0.499267578125,
                  0.835693359375,
                  0.978271484375
                ],
                [
                  0.02001953125,
                  0.14794921875,
                  0.50048828125,
                  0.832275390625,
                  0.979248046875
                ]
              ],
              "p_variance": [
                1.029686692186644,
                0.9917908779725658
              ],
              "position_cdf_error": 0.009765625,
              "q_cdf": [
                [
                  0.0224609375,
                  0.1572265625,
                  0.506591796875,
                  0.846435546875,
                  0.976806640625
                ],
                [
                  0.000732421875,
                  0.04248046875,
                  0.490234375,
                  0.952880859375,
                  0.9990234375
                ]
              ],
              "q_variance": [
                0.9884434162423191,
                0.3425194252434515
              ],
              "replicas": 4096,
              "series": "distribution",
              "tau": 1.0,
              "temperature_mean": 1.0107387850796055,
              "temperature_variance": 0.9824996897193874,
              "total_energy_cdf_error": 0.0048573524313291205,
              "u_mean_relative_error": 0.010837722402054606,
              "u_variance_relative_error": 0.047374116641727616
            },
            {
              "dt": 0.05,
              "h_acf": 1.0158063274513016,
              "h_acf_absolute_error": 0.01458721532970797,
              "h_acf_discrete_reference": 1.0012191121215936,
              "h_acf_standard_error": 0.025244744057410652,
              "h_acf_z": 0.5778317774398611,
              "k_acf": 0.9714423770877083,
              "k_acf_absolute_error": 0.028557622912291913,
              "k_acf_discrete_reference": 1.0000000000000002,
              "k_acf_standard_error": 0.03219801576280126,
              "k_acf_z": 0.8869373542355011,
              "lag": 0.0,
              "method": "langevin",
              "p_acf": 0.9990826780681349,
              "p_acf_absolute_error": 0.0009173219318651116,
              "p_acf_discrete_reference": 1.0,
              "p_acf_standard_error": 0.01089030069379816,
              "p_acf_z": 0.08423292961851005,
              "q_acf": 1.0066273272881303,
              "q_acf_absolute_error": 0.005409872632139878,
              "q_acf_continuum_reference": 1.0,
              "q_acf_discrete_reference": 1.0012174546559904,
              "q_acf_standard_error": 0.011206876182433217,
              "q_acf_z": 0.48272797379700294,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "h_acf": 0.8119512857853836,
              "h_acf_absolute_error": 0.011282121055122718,
              "h_acf_discrete_reference": 0.8006691647302608,
              "h_acf_standard_error": 0.02175537881000332,
              "h_acf_z": 0.5185899612989086,
              "k_acf": 0.33795914517133535,
              "k_acf_absolute_error": 0.01037080656545486,
              "k_acf_discrete_reference": 0.3483299517367902,
              "k_acf_standard_error": 0.017755258834456358,
              "k_acf_z": 0.584097740401789,
              "lag": 0.5,
              "method": "langevin",
              "p_acf": 0.5699278105565607,
              "p_acf_absolute_error": 0.01303143339530588,
              "p_acf_discrete_reference": 0.5829592439518666,
              "p_acf_standard_error": 0.008996391288247016,
              "p_acf_z": 1.448517853189677,
              "q_acf": 0.796628784864325,
              "q_acf_absolute_error": 0.009284081006682432,
              "q_acf_continuum_reference": 0.7867197847178922,
              "q_acf_discrete_reference": 0.7873447038576425,
              "q_acf_standard_error": 0.010074457231953358,
              "q_acf_z": 0.9215465203659733,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "h_acf": 0.6658003063841618,
              "h_acf_absolute_error": 0.01789351190385402,
              "h_acf_discrete_reference": 0.6479067944803077,
              "h_acf_standard_error": 0.019174805102220336,
              "h_acf_z": 0.9331782935192416,
              "k_acf": 0.07488129347375547,
              "k_acf_absolute_error": 0.01660733101694939,
              "k_acf_discrete_reference": 0.05827396245680608,
              "k_acf_standard_error": 0.01256378758584997,
              "k_acf_z": 1.3218411170572064,
              "lag": 1.0,
              "method": "langevin",
              "p_acf": 0.04216485504261436,
              "p_acf_absolute_error": 0.0049032052447609,
              "p_acf_discrete_reference": 0.03726164979785346,
              "p_acf_standard_error": 0.00799652691346352,
              "p_acf_z": 0.6131668532879587,
              "q_acf": 0.32124758874369486,
              "q_acf_absolute_error": 0.0034871437244964887,
              "q_acf_continuum_reference": 0.318040422076593,
              "q_acf_discrete_reference": 0.31776044501919837,
              "q_acf_standard_error": 0.008511377571214647,
              "q_acf_z": 0.40970379886447017,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "h_acf": 0.39623909621309705,
              "h_acf_absolute_error": 0.006158117097328886,
              "h_acf_discrete_reference": 0.39008097911576817,
              "h_acf_standard_error": 0.015330066365639277,
              "h_acf_z": 0.4017019202951172,
              "k_acf": 0.22403605209714003,
              "k_acf_absolute_error": 0.005330907571362592,
              "k_acf_discrete_reference": 0.22936695966850262,
              "k_acf_standard_error": 0.015589496272093637,
              "k_acf_z": 0.341955088113098,
              "lag": 2.0,
              "method": "langevin",
              "p_acf": -0.4598889902138094,
              "p_acf_absolute_error": 0.007540748233733352,
              "p_acf_discrete_reference": -0.46742973844754276,
              "p_acf_standard_error": 0.008621579500106015,
              "p_acf_z": 0.8746365133721296,
              "q_acf": -0.34356109660271117,
              "q_acf_absolute_error": 0.0017984672705577132,
              "q_acf_continuum_reference": -0.34108539105447055,
              "q_acf_discrete_reference": -0.34176262933215346,
              "q_acf_standard_error": 0.008675216525011863,
              "q_acf_z": 0.20731093747026144,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.05,
              "h_acf": 0.12821753748710968,
              "h_acf_absolute_error": 0.011885262613866437,
              "h_acf_discrete_reference": 0.14010280010097612,
              "h_acf_standard_error": 0.012307161079891077,
              "h_acf_z": 0.9657192700017563,
              "k_acf": 0.054625930999072814,
              "k_acf_absolute_error": 0.015075077161451983,
              "k_acf_discrete_reference": 0.0697010081605248,
              "k_acf_standard_error": 0.011826990212591376,
              "k_acf_z": 1.27463343509007,
              "lag": 4.0,
              "method": "langevin",
              "p_acf": 0.03426146597232088,
              "p_acf_absolute_error": 0.01488972031106571,
              "p_acf_discrete_reference": 0.04915118628338659,
              "p_acf_standard_error": 0.008048852825771778,
              "p_acf_z": 1.8499183217004573,
              "q_acf": 0.007626882334223951,
              "q_acf_absolute_error": 0.0018082432423794969,
              "q_acf_continuum_reference": 0.009295454874724912,
              "q_acf_discrete_reference": 0.009435125576603448,
              "q_acf_standard_error": 0.008383246987493162,
              "q_acf_z": 0.21569724058914014,
              "replicas": 8192,
              "series": "correlation",
              "tau": 1.0
            },
            {
              "dt": 0.2,
              "lyapunov_difference": 6.661338147750939e-16,
              "maximum_position_variance_bias": 0.010297600659046502,
              "series": "deterministic-shadow-reference"
            },
            {
              "dt": 0.1,
              "lyapunov_difference": 1.1102230246251565e-15,
              "maximum_position_variance_bias": 0.0025181939512981533,
              "series": "deterministic-shadow-reference"
            },
            {
              "dt": 0.05,
              "lyapunov_difference": 2.4424906541753444e-15,
              "maximum_position_variance_bias": 0.0006261309490266931,
              "series": "deterministic-shadow-reference"
            }
          ]
        },
        "method_ids": [
          "stochastic-velocity-rescaling",
          "langevin-thermostat"
        ],
        "navigation_source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-execution-discovery.json": "59d15442970b7141e411d7d9095476afcb49f7407489f8d1fc727cd965f37f2f",
          "catalog/atlas-methods.json": "3b71f62708fcc5f48684f417452e9887d74b0e27b46c78b9d6df2b5deca57bf5",
          "catalog/atlas-problem-links.json": "aa740ae9edb3fa0f5038cfb8be9acc0c7c1b57f8b8f0b5ff11592b993ed02d7c",
          "catalog/atlas-reference-metadata.json": "67e404b2c1aef9aa5f1cccb16a3ce5c7a35335fc7a5195a63c03e77e2bf3064c",
          "catalog/atlas-reference-supplements.json": "4cf39043693c70e4134cea6de19b89b5c371c910ea5d85a90dcd3e1b2fbb4fef",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "catalog/atlas-test-problems.json": "a9f6439cd3e8219d2e6181a63207fdd2de69721260f512f76aa6c0117cf7ac8c",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-nonlinear.png": "9b11bf9725aa4256a36bbfd29ba37c346ea7757456d09aec20505727a1286ff5",
          "code/validated-examples/2026-11-22/biology/results/schnakenberg-pattern.png": "5b4e51780084bfed99e5c8ff2d3a35900014c52745f62577f09cba1ef59a1f59",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/amg-conditioning.png": "5f49ba07a6c8041814cb9232a60c60cabd0c606f4045916cad93caf7667716b8",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/krylov-eigen-conditioning.png": "bd2eb0349f22e5aeea427cc95010c0f7db2dc806553d8724bdf1883b512f2745",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/qr-svd-conditioning.png": "ebc0a58aaaa831fdce8faa446b1ae8b42823fd5d817a7dd9330058ccf2fd65df",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/quadrature-conditioning.png": "5da9a7a93338c2c9e9349bf22425df1e87a271f5f984a071c6cd1e618613e0f3",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/gauss-adaptive-quadrature.png": "f6b7f8fcb9d96ededd4e215b89d6efca3ac27e62f2ad336984f257c9ed035d84",
          "code/validated-examples/2026-11-22/foundations/results/krylov-eigenvalues.png": "bed0399fc9eb30e8264bace36e5d2faf0ac0bbf6ab822bf60b80cc35dddb6f9d",
          "code/validated-examples/2026-11-22/foundations/results/qr-svd-factorization.png": "ef3466a17be7d5b7bc2ce99de9d09988c1f2a4cef16bfa10d480fd51eaaa6dd4",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/results/sa-amg.png": "5c45adc8d863129f320884c1ed61a5c1eb5413cfde3c07a8859e99baef58705e",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-diagnostic-reference.png": "92a97dcbf430c557cd8622762c1e8bb291bd98224e37d629f2665ce71f1e0a67",
          "code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png": "6448fed83f9d66d852a572ab2f30d2795ef9e54d4cde342152209aaa4dc59037",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-constraint-control.png": "a16bf22ab58330a8a6612a9da16780d4e53999f4fa2606350dbad19b65c33824",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-ot-convergence.png": "d8b498925ef3fd099b3ec8e5b51fc35ec6033d94a5cc21e2d664e99bdd42dfe2",
          "code/validated-examples/2026-11-22/mhd-convergence/results/ct-glm-smooth-convergence.png": "ba2ace7b67cc93b4990069a43250de481d998b7e18742e0911748c605fce721b",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/brio-independent.png": "e0c1f27e6b01d82084e20bc37398423411849374aa103133ca4df8db8e9b5c62",
          "code/validated-examples/2026-11-22/mhd/results/ct-glm-independent.png": "498cd2842f093fe173c7cc19764d36cac1e12ce019f5b7f0eb9bfa74bbb191c1",
          "code/validated-examples/2026-11-22/mhd/results/glm-fourier-mode.png": "d1e2a41d58baa80ea3910c7bab4d7efa0e6fcaa46a694eb102e2cc172d60795f",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/results/shu-independent.png": "0e5cc09c13e29f99160d4a22b489f98c9f24f4416515f01d1531d8112680a4e1",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/fitzhugh-nagumo.png": "52686dd168fd30ee8a88cfa758075bc51d47a41de0d918814a1ea27224425637",
          "code/validated-examples/2026-11-22/models/results/gaussian-mcmc.png": "a84e814bcce77c66f1886d01931a061b2317984e35e6e5fbf71dfa33a85e1c44",
          "code/validated-examples/2026-11-22/models/results/langevin-harmonic.png": "0b199f45202724a444c1195b31cae227b9599d50bc92d6c793a93a90f2ff1c14",
          "code/validated-examples/2026-11-22/models/results/reaction-diffusion-fourier.png": "ec48f7b2c2f4989b4bf98a5c5895062ea8bc1cfe95cfb40e2d077561758fd801",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/results/turing-schnakenberg.png": "d960e2701881dcd027d21d7d17f2a43c9e14157f1ab8a401e4cb69d95be88893",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/dsmc-statistics.png": "4e384a77f7d4288841ef1b99fabe92b1021805bcd8958d8f0ca8da9b869b4303",
          "code/validated-examples/2026-11-22/particle-transport/results/ewald-convergence.png": "377a985727d54477ba021b571b137562f65979026dc848808d4ad50b81b84492",
          "code/validated-examples/2026-11-22/particle-transport/results/fmm-convergence.png": "9358e2e4e7c7d8cb9f5e0bcb4d6cb7c2cf52f0beb7cc14fe64313261aec5363d",
          "code/validated-examples/2026-11-22/particle-transport/results/pic-conservation.png": "3263e20e5502a7ba8cf358ab8f9034acda4ec192a1916bae8316f08217b7e412",
          "code/validated-examples/2026-11-22/particle-transport/results/radiation-convergence.png": "894bbfc64f1a76efb5ed9f5dc370d916cb8e5dc2d758fddd12f8aed34657f20f",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/results/spme-convergence.png": "4207da16dbd3e326736684e40899ced22cd23c00071f5623a1e61d838db52d9e",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/dsmc.png": "a3d1aa68c3e5119d35f9bc51eafe1893d12cb5b763dca4fc552c39eca9e9ffe9",
          "code/validated-examples/2026-11-22/particles/results/ewald.png": "4b92c0acc84d0926cf9a1b0b2f2f7a671831fc8863f66fb7c6fb4fb382501619",
          "code/validated-examples/2026-11-22/particles/results/fmm.png": "4a1ce7d65733be37983a4707a8e29beb6765063d9628027c3f1b202c65b7e967",
          "code/validated-examples/2026-11-22/particles/results/pic.png": "f7b329fb160b94a559bd7553bd6bf398b6b6e133421778418d40a4c69107cb20",
          "code/validated-examples/2026-11-22/particles/results/radiation-transport.png": "bbf48afe15f5b4ac0cd2a25b0fec0dd8b4a9c0948aad929feaf34f01d938d6ae",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/results/spme.png": "4d8b32bf087ffffd40b23a37c8b93d914eae4155b07be837da752bea4a4f0fea",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/reaction-diffusion-splitting.png": "ac165c53c4832328365e2a2c4bc507a6ab73e053ac712d5f402f2b22137bee1d",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-kinetic-kernel.png": "c4ea7f308b8cd14669bbe11b9d62edf964f2c21db828bcdf2a5aae2ffdc62a43",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-harmonic.png": "f49ebc2c68942b7a946e9954b6cd0bc09e412a377ded606a59615c2ef447a7c4",
          "code/validated-examples/2026-11-22/thermostats/results/csvr-langevin-quartic.png": "6e1ace5cfef29d49e7e500f46acfb64d481d57faf2869598effb70947719952a",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/euler-double-rarefaction-positivity.png": "f1d024c853686c5733c1139f5836392352cfa2cf1390f1f2a69e3215872b0877",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/kh-initial-growth.png": "a3684897868cbe355eac802f7d232dca8b5cc69b8ac55fd7a1ef90faad37fb73",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/rt-initial-growth.png": "349f1c7cb35695180088bb3b66c4b0c8a26407ee0a4c9bccf4de48b37f160bbf",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/noh-cartesian-2d.png": "cca6fdfc8f524ee05f729437b38ce064f276aaebe1485ed6e26045c279ac1ae4",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/results/sedov-blast.png": "40a5d1f86e9aecab42be47d61c7c3b1b2e6e04a0cad8938caaa6d7c3ab5f2146",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/cavity-ghia-re100.png": "264ec174a0aaeb374d6506ba91503f44e6518ebb9f91a7a309ff8a890f372906",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/wall-manufactured.png": "8e85ee6e755ba71c723b19b5222e85e450f88c4383bbce7526b23a6d6f04cdb8",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/guderley-implosion.png": "af3c5bc89657b250436a73571bfb793345c17dc283c08d8f9b278060138918f9",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/noh-shock.png": "11d0f030985cf900b04ce6f8b903be486684c43129f2e3f4226ed81b70041f4f",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/checkerboard-diffusion.png": "d64eec93ced27bb3f052e58368a528812aa073d093008d7424cedb8491e34bb0",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/rotated-anisotropic-diffusion.png": "4ed33ed27a1e4f31f1c7dd980ca117f62b8327acb8c227e848b5f8b08755724a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/double-mach-reflection.png": "564ab5c372e1c4ce5e468876142858830f6425eca79a7dc34a18568ecc89edff",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-couette.png": "d122d7866e7a6d2b6d61e11c1d6401d2d9cea4a16a183d65b1e98d3fcf36bcd9",
          "code/validated-examples/2026-11-23/dsmc-wall/results/dsmc-fourier.png": "1c8a01a81e2bb848e188aae3d6bb27183ea779f03ca53cd8a355a01dc72aa980",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/fmm3d-inverse-r.png": "0ee54214dba1b696efca45dcbf0749c4ddc7c1c031d473632cb8083c2e9f0eaa",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/forward-step-m3.png": "8f4ad22c5af00347914f9dfee7a84f9a07fdf9da5394674937013fad5f94bf16",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-kepler.png": "9f19e5bd2d2cc822fb0933f883f39255d3cbd4b7c60de2e57e65c51e1f25b026",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/gravity-plummer-short.png": "0c66cdfc63ca13037d6c9f1938c3acd7be577a824c13229d46b88fe020b89821",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/level-set-rotation.png": "54c6d02fd40c0bf702f413f8ce12aaefc43a5f911d681b42ad7634d6a26ebdde",
          "code/validated-examples/2026-11-23/level-set/results/level-set-translation.png": "4e99dec1449e65944b246b2280dd5439a5dbc59a99633b201f57e5cd0453507e",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/low-mach-vortex.png": "38635f161af26efd48e0c0a2bc463974e3e81e6b506770a4c6f6c19b24be1970",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/annular-viscous-mms.png": "97721e553477917db10427c66a808671bab2ceeff3453f611bd9c01fdd1745bb",
          "code/validated-examples/2026-11-23/mesh-boundary/results/lshape-fem.png": "4ba5c9954fea288c712fcf996e80b0d1a71ed89b627389487540bfedeaeee89a",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-neumann.png": "ab54df460dfcd7f3d4490154ed981f95e6c534405a8fbeaf79bc7030875c7412",
          "code/validated-examples/2026-11-23/mesh-boundary/results/poisson-robin.png": "74ff75f2f29fa9ebb1fdac5f682d9ec25abb45d1599edb0ae7e917d0f2b3b63b",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/ale-nonuniform-transport.png": "890de149235b3b4eb59127eb2fa19821f8edf2aada5ee42c35ca901db4719d8d",
          "code/validated-examples/2026-11-23/moving-waves/results/cgrid-rotating-wave.png": "6cbefd032d2e6324686e5ad43cb9d12687a6b65fe45f0f1b729c879e80ed9f6c",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/pic-independent-spatial.png": "de8677583f27524c02fa336f64f31346092274ef880931f5b84f96f0ec2862f6",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/results/srhd-collision.png": "7d8f6efe75187a64c54f399009f1b26ef8c6ffb9305ff5a33fd1573b9426f7e2",
          "code/validated-examples/2026-11-23/relativistic/results/srmhd-alfven.png": "30955aa6ac1cf89f451811a1050fb3f696fec928512e77b355fd2af340fe9f8a",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/fr-periodic-advection.png": "d4afeebdf38e32dcaf3a2c58288ef4ed2f1f79c7c32e89c80f40d71199a11c37",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/results/sem-poisson-2d.png": "fdad68cc85073ba5d51bc9b48b34c116896d2c99cf497bdda32faa2d27481ef7",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/dry-bed-dam-break.png": "462d58375af1a86ce16672c5ac827012a17f13902f40b622736382b1ace5fd6a",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/results/swashes-topography.png": "3b91bc40a354bebf41dfae5658f077c4a2eb8ffcbfd537a6211c9c96a52dce2c",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/neutral-slab-yb.png": "3eba6d26a3bf4cdde1ed6586f9a740199e73afbaf708e5d706fa3e48aa1e5f2e",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-landau-damping.png": "a6f87bd3c015fffe2ae1c1496e5648aa67bc3fb81d14c0dac3c41f19f84acc01",
          "code/validated-examples/2026-11-23/warm-pic/results/thermal-two-stream.png": "e732225e4276913e1764258dda3fa43b7be3e0fc7dbe47bace295c5a007f1736",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/results/weno-critical-epsilon.png": "b2fae938bbb2e2f8b179f079baf86c85ec6ead23cc99ecbf019e4a2c80ec6167",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/results/zalesak-rotation.png": "1d7ed7b6669b25cbe45951d26ffc82974790c5234237eff32e7456064822ed27",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-fold-continuation.png": "bbe9b09cfbefe52de3bd35c667fb86452e425d3fc1baf539329fb8198d344295",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/bratu-matrix-free-jfnk.png": "c7818b4919abe37736a8bb683df9624c2ab5f4eacfce91a77503461acec35998",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/cylinder-mie2d.png": "b98bc1a387377a1428efcc57e5e5b987788598f99d9368b924c862118b71121e",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/dispersive-grazing-pml.png": "55fef04a1f81b1527ecd40df74c6093dc48aa744bb7dadf286c217d69b414218",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/lorentz-oblique-sp.png": "dd090402eec36d647d7fc8b598bd79502853a28e7ca0fbdaed13fe707c91f489",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/rk45-dense-events.png": "6c0034b85c730a1ebc76032ddbc7b5369b2e0cc1dc8eaa80cdb0ac9a8b73898a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/robertson-stiff-kinetics.png": "0928ef92d1b9c4ec2b502f7f56193f52849bb3e656076ad78dae15b34cdf1670",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/strang-boundary-order-reduction.png": "08b59e9171944215a9a4329f4f2836ddb9bc16008f81bf4264df0ac4923bb14b",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/van-der-pol-stiff-transition.png": "9b15a3f5b80d23ad8b618411116389eb2057f7ad24a927abb6327e1a444b0f10",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-diffusion1996.png": "964157f16d93c4ac4c67a3301874b08ca2a7ee4f351a59746f5402a57c7bf0bb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/su-olson-transport1997.png": "2a240064c614ffa562b0e0c48a0cfa3f19a748d9286bed484eccc95e03a1fb75",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/fem-mass-eigen.png": "e11b96d613e8926ff6634cec704cc939a47f027573456eceb6db29c5735aac5b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/pivoted-direct-refinement.png": "8665d2dfac7df143f2866b6631b13473a4a31006ab9a2f1fbae92d47072b147d",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/restarted-shift-invert.png": "8f8a5b33041f5c106a34725d399120fe4e26887129fca43c3d147867f474d84b",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/symmetric-saddle-minres.png": "284a97ea6a236090515681f1691d867300e9a10da2bd0388f647ff6ad4239b46",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-distributed-vjp.png": "0ac69bd544a89a7f831f8b4f1a5a5beccd853d70523b5d99c96aab49f70acef3",
          "code/validated-examples/2026-11-24/adjoint/results/bratu-fold-sensitivity.png": "3737963ef529d6e392bbbcd7b3a9cb4e0e50c85ee51bc996cab879d7a2d06678",
          "code/validated-examples/2026-11-24/adjoint/results/diffusion-discrete-adjoint.png": "acea428c2a5451bf7f9af8238c0fe3a41efa89178960bd8b97efee04f72d1f20",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/high-index-pendulum.png": "2c9ab9c83084ab5d2edae4672b52a53a8a36c027b4977e33815b8ce335e7825d",
          "code/validated-examples/2026-11-24/dae-controls/results/index1-dae-consistent-initialization.png": "85ceac38e47526e37f66ad9295168ab2d4a5e518c9bbbfea90d0456c5cc38495",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/results/robertson-conservation-dae.png": "79352aac7310de162443e3692f9fc32898ce8c3f73bb0d6088ae40aead2e1236",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/dsmc-planar-shock.png": "7e0e1af4543efca816a5b900b2f4c9d4fc3fccacbf1eb3e367e6e4775c2cd92c",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/kepler-eccentricity.png": "43b8dbc48c05c258930ab6466734c3460613fe1372eb66d6c7c826c077b64b21",
          "code/validated-examples/2026-11-24/geometric-controls/results/multifrequency-resonance.png": "d43c92c73eeae7dbbd83d9d13abdef46d1ed9a408ce3fb5bf958ef7be9172e2a",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/results/shake-rattle-pendulum.png": "1f59c992e01e6258c987ec518a675379cb426e43e1f8b2ad4f60085bcbba9794",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/globalization-difficult-starts.png": "47b63b55ad7ff1fe1fc698e63b13c7b464a915a2f51a353f9ad3abfa63438feb",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bfgs-lbfgs-controls.png": "59f4889b7cf7902b90266e488c6fddb2efcc9b7e84826120d9989d2b403f69c6",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-gn-lm-bounds.png": "04478d0ed7086362be1708314eb1d8bf5648f7017bb9efcb729bdec42f67fbe1",
          "code/validated-examples/2026-11-24/inverse-optimization/results/bratu-noise-regularization.png": "507419bc07f14a0101bc449dddfcd1b89de53895ced77d238b4532681872fede",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/lbm-annular-couette-control.png": "c86a5efb70642d1e1ddc4333aef5900cd6fdf74610f9d4456ba4e49008afcc77",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/lbm-cavity-re100.png": "76ebf22ef9d76d6d302a4976a01d0a02d866314f10c37b9aa4af61a214a2abf1",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/lbm-cylinder-re20.png": "b43d756e18fa6d84f5219fc00386da735086c577fe7baab622df97d46530ff3e",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/lbm-taylor-green.png": "6dfa4f79ffabe83e6292ffab222102f557e5b2e6a8a6ea56ce36d308d6e38871",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/circular-alfven-refinement.png": "912e84a14005ad39654a6af4f60d6ad1332cea79aac1d3db62acdf42a2d9a77e",
          "code/validated-examples/2026-11-24/mhd-transport/results/magnetic-loop-independent.png": "0dbe625cefb48f305a884209bc7c1a1083d7473ff25ce29dd51990409505d2fb",
          "code/validated-examples/2026-11-24/mhd-transport/results/postshock-orszag-tang.png": "8bd8a6fc206ce3031c036a00cb9a1af12277e2fa0c934aa2c478de2429c33412",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/opposing-beams2d.png": "27bcf9ed63f5773c8719b6cd70441069b90a0066f30d1a7be6f79b92a53329ca",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/results/shadow-absorber2d.png": "31ed880840e9fb99de2f85001a1584449d0f2afd77402d48c06dbe948bffba6f",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/isotropic-scattering-slab.png": "3cec1688a221f639f9323e5db61e258798ce6c5761d8e1897ba19d4b8dd13077",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/hessian-vector-products.png": "b8a41fc333194a9cc5b39df62c894f9ffaaef5827b9375a1ee88e7839d3d6c61",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/kink-branch-derivatives.png": "7fe40a7026b4a60350785f57d21a937604a2a163a5e10da0a23a641de5f173f5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/reverse-vjp-duality.png": "e75030219736de92e19b2f2ded569a0d19de5fbf3916c1db2ce3d55e9ea0f433",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/jameson-steady-linear-modes.png": "29bbdcd63dc7154cb330aca395650a32045cb43159dd07b05b47ddc53774f1c7",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong.png": "c685eb0739e84174bb27422cd121b765cd3b9c7997b9a6d7a244bfb2bd3061f1",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments.png": "42bb47be2ff7b39fe649775364a1319e035c89c81fc9d9d08701e442ffbf09ea",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments.png": "bc9f1e1e4b9a8eec3a6a6acb8891876ea642627046bd2395f07d63453762569a",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc.png": "a2ce774443577b3da74150837a0c44d6bbb6e5898a996c840d4fdff9f52419a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance.png": "4e91eb3f42e994cdf26844cbd3fd7188f3397fe0d889a8477786a49440b5fac8",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/haar-mallat-boundary-threshold.png": "8515541cb6ae0fb774e093238e0b21983b29749053db2776e45f17dbc7108f51",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/results/runge-barycentric-clenshaw.png": "8cf8b9c5946bbec3a3c4cef110ff3bed1c5ddc9edf77c94b6a454129e2c536fb",
          "code/validated-examples/2026-11-25/approximation-controls/results/spline-shape-controls.png": "c0ebf146b8708eccd7174ee553417c6224f36c03a97ed6e8a09efe7a894e6a52",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/hodgkin-huxley-controls.png": "103d53258302f2855b7c7c9cca7840245a257909ca12163e8cd7a4d972a5871a",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/immigration-death-ssa.png": "e3131f516bf0382697622af312169367ff29b7ab0b5ab15fc838dea6f3996ab5",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/fisher-kpp-special-front.png": "1f78a6525f5f45a54a61f6a8d1e6a3f95e34d85a3d9211ef386d42fd8c8378a3",
          "code/validated-examples/2026-11-25/biology-space-controls/results/keller-segel-forced-flux.png": "cf69138e069f3f733193297d9d526814e6d491655054f660a679c3ec530956f1",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/results/schnakenberg-2d-boundary-modes.png": "f989caee1655dd22ab0a8aa99d3e8b9b4d0805d72bb7e425fffa99ec22e35a33",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/gk15-double-exponential.png": "54eff6035d84c6fa0bed04722537c85d31653911b6b1196391ea6d538f00cb7e",
          "code/validated-examples/2026-11-25/quadrature-controls/results/quadpack-domain-selection.png": "9b45e3cc69ef7af27848683d0e7955c215c90da800cd6313d092f0afba36bd5f",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/results/tensor-smolyak-dimensions.png": "3f503ee0571df93719f30817552dc5f8152a5042975319acd9a450599f2ecbdc",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/atomic-reference-cards.png": "c3174a47c54a214446573187e936170f1bb4f1500e2d6beeb8e1e0332718d577",
          "code/validated-examples/2026-11-25/quantum-small/results/h2-rhf-uhf-fci.png": "39903417b2c3c3c1e763fa687cb35c08f53f781951ec34e29ad25ecb32baee77",
          "code/validated-examples/2026-11-25/quantum-small/results/h3plus-mp2-fci.png": "36b5f3ecf0079052f304681465ca846fef3dba571cecd86311fa4042cff130d5",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-he-reference-cards.png": "15482a6b83ba4d281aa350cc39ad621273694fe0126489b1992f606caa1e51c6",
          "code/validated-examples/2026-11-25/quantum-small/results/periodic-projector-occupations.png": "0209e46d2c2a5690ad05796c1d2077f0f5f34b38aba51cbcfed8deb40d4764f5",
          "code/validated-examples/2026-11-25/quantum-small/results/quantum-box-ho.png": "a14a5ca14665349629e371d2c96992f3f015a7dcab40b745a0c5f9f6c5a34325",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/results/two-state-bo-cp-ou.png": "cdd2033e650a54ceb9fb961b3717f7405b12d7fc6983891d03658f1e10a5df2b",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/enzyme-qssa.png": "9f8ee2648321815e570a9415a71d42e1b7f8228ece70e9ff797860f23f7eea8c",
          "code/validated-examples/2026-11-25/small-models/results/fno-periodic-heat.png": "ea28a5f74ffda13ea9bc3261d83e8085994e36345dfab622690ac706ca2c3312",
          "code/validated-examples/2026-11-25/small-models/results/lotka-volterra.png": "2b0fbc061793a1f77310488f6351e2b8315fc2bc4da8c2f5946024d5f4e8d029",
          "code/validated-examples/2026-11-25/small-models/results/pinn-poisson.png": "bd65a9cb67aa5e92d5c81903ad94d2e6afae9eb3c9df85b7930c3e1b9231dad3",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/results/seir-linearization.png": "3ee8e7e8fdab4934bfc1ef679ccc39722c2412e95331bfb26800ae1c4fe80e04",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/deterministic-thermostat-contrasts.png": "aecc1b9245f2bf9003cf77c627149b9255606cb728c08b5f00fef00a8fedff2a",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/projected-canonical-dof.png": "1af28c5089da8b6a578920dbc16ea129fe71fa461d1114951d639038065181ab",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vef-fourier-scattering1d.png": "bf8f354b57aad3bdd6ef72d861b12f04b5369c173b26995502a32d96a7e0d103",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/vet-fourier-source2d.png": "eb3792a2826a804fc272a86872f6ea33a45e455a4eff95ba0161bc526ac5a81a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/gsph-sod.png": "a241f52ad25a0448e579a4a93409cb3b985b51bd66786e7f3803dd6b31ae0074",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/saltzman-ale-piston.png": "0556a8dc0d7e640f72a09084e59006581c97b2b25cf8e34eb722d8c54967c67b",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sph-pressure-acoustics.png": "9e9fc0015e4620abdb5f61ab0cd0ba30dd0883e78742b3b95dcacb77f5a7b37a",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/sphere-zonal-balance.png": "ba2f7b0ecc5739b3461700026043806349712d6a354962b3933158a2988c9525",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/williamson-sphere-transport.png": "4cae679d964da945d9df03a57c269b8318ada9df361d0c9a502ce53486e202c8",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "numerical-methods-atlas/assets/reference-solutions.json": "c33118198faa7b35b4f66d7aad6353206f6d90c848f12e0a059874b91f897edc",
          "numerical-methods-atlas/code-and-data/examples.json": "3fd85a15483d2a8abcd06fc9523da0f4cc7e45d4a835f06355ac424fd5af8cb7",
          "numerical-methods-atlas/code-and-data/verification/2026-11-22-forces.json": "f8fb4b768093f44190180933ec248b6d44a263671431803fddc76ecc7b83a30b",
          "numerical-methods-atlas/gallery/preview-manifest.json": "16c2cfdb46833d74cc2ede80e6f73ba5a54206616d12ddfe2ab1261a8ab3b6ba",
          "numerical-methods-atlas/locales/messages.json": "5afdb797b5d4cd4464220baa7112e0c0a68fbb1e344c35182c58bd9111b91253",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "problem_id": "langevin-harmonic",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-thermostats/#csvr-langevin-harmonic",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostats/#csvr-langevin-harmonic"
        },
        "references": [
          {
            "author": "G. Bussi, D. Donadio and M. Parrinello",
            "doi": "10.1063/1.2408420",
            "id": "bussi2007csvr",
            "journal": "The Journal of Chemical Physics 126, 014101",
            "review": {
              "en": "Checked theory II.1–II.3 and the exact kinetic-energy propagator in Appendix A of the author manuscript arXiv:0803.4060v1 (posted 2008 for the 2007 article). The SISSA publisher PDF was unavailable. Original molecular applications are not reproduced. Direct chi-square sampling avoids copying the gamma-generation typo later noted by the author.",
              "ja": "2007年原著の著者稿arXiv:0803.4060v1（2008年掲示）のII.1–II.3、Appendix Aの厳密運動エネルギー更新を確認。SISSAの出版社PDFは取得できず、原著の分子系を再現したものではありません。χ²は直接生成し、著者が後に指摘したΓ生成手順のtypoを写しません。"
            },
            "review_level": "author-manuscript-selected-theory-and-appendix",
            "title": "Canonical sampling through velocity rescaling",
            "type": "article",
            "url": "https://arxiv.org/html/0803.4060v1",
            "year": 2007
          },
          {
            "author": "G. Bussi and M. Parrinello",
            "doi": "10.1016/j.cpc.2008.01.006",
            "id": "bussi2008localglobal",
            "journal": "Computer Physics Communications 179(1–3), 26–29",
            "review": {
              "en": "Checked sections I–II, finite-step update Eq. (8), the sign of alpha in Eq. (9) using the same Gaussian, the Nf=1 Langevin limit and tau=1/(2 gamma). The original long Lennard-Jones transport calculations are not reproduced.",
              "ja": "著者稿のI・II節、式(8)の有限刻み更新、式(9)のα符号、同じGaussianの使用、Nf=1のLangevin同値、τ=1/(2γ)を確認。原著Lennard-Jonesの長時間輸送係数は再現していません。"
            },
            "review_level": "author-manuscript-selected-equations-and-algorithm",
            "title": "Stochastic thermostats: comparison of local and global schemes",
            "type": "article",
            "url": "https://arxiv.org/html/0803.4397v1",
            "year": 2008
          },
          {
            "author": "Giovanni Bussi",
            "id": "bussi-csvr-author-algorithms",
            "review": {
              "en": "Checked the author’s official note identifying a typo in the 2007 paper’s gamma-based generation of Gaussian-square sums. Year is access year. This is an original implementation, not a reproduction of the downloadable code.",
              "ja": "著者の公式アルゴリズム頁にある2007年論文のGaussian二乗和をΓ分布で生成する記述のtypo注記を確認。年は確認年。配布コードの転載ではなく独自実装です。"
            },
            "review_level": "author-official-algorithm-note",
            "title": "Research algorithms: stochastic velocity rescaling",
            "type": "misc",
            "url": "https://sites.google.com/site/giovannibussi/Research/algorithms",
            "year": 2026
          }
        ],
        "release": {
          "archive": {
            "archive_directory": "atlas-thermostats-2026-11-22",
            "bytes": 724947,
            "file": "atlas-thermostats-2026-11-22.zip",
            "sha256": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65"
          },
          "base": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/",
          "code_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/run.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/thermostats.py"
          ],
          "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip",
          "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/inputs.json",
          "manifest": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/source-manifest.json",
          "passed_tests": 42,
          "results": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/results/result.json",
          "test_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/test_thermostats.py"
          ],
          "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/thermostats/verification.json"
        },
        "scope": {
          "en": "These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems.",
          "ja": "共通22実行例の台帳とは別に管理する追加検証集です。配布ZIPを独立展開し、各グループの全固定入力と検査を実行した記録を示します。設定・手法・刻み幅の違いを独立した物理問題の数には加算しません。"
        },
        "source_sha256": {
          "catalog/atlas-depth-expansion.json": "72e3b371cecc4c61b9daae4b1c70ec0fb0c2d35935b1743b0559e6e00b51a08a",
          "catalog/atlas-equations.json": "ecf174410cb43ef1f584f0c3cb50dd790ecc5a41db7bc0040e63b14ba91716a8",
          "catalog/atlas-terminology.json": "b861b1b1d4323c71bae2594065fd58649cb47e088dae858c4105e6340c4122b9",
          "code/validated-examples/2026-11-22/biology/atlas-biology-2026-11-22.zip": "d7608d121ad2c5a2b5fb8db8c87bc648f372bb666c3079e6b4835b276d3b5979",
          "code/validated-examples/2026-11-22/biology/cases.json": "fe99de593520876bac63a799263a1bbc105ed82d2bf04a63df28b36b2a27e279",
          "code/validated-examples/2026-11-22/biology/results/result.json": "1eff310ad4bdfc4fcf161686b05e959270c3fe2b8d0546e8a8449ad9d73e824f",
          "code/validated-examples/2026-11-22/biology/source-manifest.json": "56947a4fb54ae757408ddddfc5de0884bfe35266032ee425a8d96a815f3362ba",
          "code/validated-examples/2026-11-22/biology/verification.json": "5cafaaef809f46e6ab01327107f7367113b8069931621fc92d446fbf142682bd",
          "code/validated-examples/2026-11-22/foundations-conditioning/atlas-foundations-conditioning-2026-11-22.zip": "71d8f0d3b0bed4a6a97f976aabfd02cc0baf08a30c1655f6b1ea42ea16df3c9d",
          "code/validated-examples/2026-11-22/foundations-conditioning/cases.json": "fe1b43a92ad60c91a1fdbd79342db0269e27cc0ef2f7d1ddcee58e183cf5b66c",
          "code/validated-examples/2026-11-22/foundations-conditioning/results/result.json": "0b8ef84da85f950afa9779feb79052401dcdda707d1ac6bb314c3afa3a1973e9",
          "code/validated-examples/2026-11-22/foundations-conditioning/source-manifest.json": "f5b5b5cb5540a1ea76f60f599bd3afd99ffbf312343588e6c7d5c5bcffb3dd9c",
          "code/validated-examples/2026-11-22/foundations-conditioning/verification.json": "3368c373d622c4246868a43ce869f160de34d0d124c0334d4355573e7c8b3b5f",
          "code/validated-examples/2026-11-22/foundations/atlas-foundations-2026-11-22.zip": "1d130f886c31647aa5ba565fb10703a64d8af249c5715b4b2301401a3cfe22e2",
          "code/validated-examples/2026-11-22/foundations/cases.json": "cabfaae3a51cfdefcfcf05a6eb84c7bf35b455cc4823e511933e8e822a04a03f",
          "code/validated-examples/2026-11-22/foundations/results/result.json": "93a27cb8e43d7195d2417fc9110f196b07c826ea1f4e2b240f879ab8ab8b4b77",
          "code/validated-examples/2026-11-22/foundations/source-manifest.json": "1b6302f6727a760526b1a38bad01848f051cb37f19300922616a5ed184980440",
          "code/validated-examples/2026-11-22/foundations/verification.json": "3df61261f1e0f33dcf8d8f1ced1a18a60fbcbec5e020814b46d7bf1c5411aadf",
          "code/validated-examples/2026-11-22/mcmc/atlas-mcmc-2026-11-22.zip": "7fb1cde233b79e2b2d56edac89c6e1bdbe8239c1b7f5e166054f8e3e2cdaac11",
          "code/validated-examples/2026-11-22/mcmc/cases.json": "fa950eafd45ac23aa2eba3374b23ab2d8df934368ab5b833bf812fbdd095fcaa",
          "code/validated-examples/2026-11-22/mcmc/results/result.json": "530a343f4e59e03aa9369e373507e73a063eb810eb5a24fd820568467567cbd5",
          "code/validated-examples/2026-11-22/mcmc/source-manifest.json": "c288e5c96aefe6f4bfdab4dbd78efc8b27924087aa09ac7e91d61adf63ebf195",
          "code/validated-examples/2026-11-22/mcmc/verification.json": "f39975a549b48345d5b6f833d6226cdae1054ecb9f004d9c845d1ffa8bbc8c9e",
          "code/validated-examples/2026-11-22/mhd-convergence/atlas-mhd-convergence-2026-11-22.zip": "5db2fc202014a576145e98c84e1802540df7d8e26353d469fbd55c8e393fd866",
          "code/validated-examples/2026-11-22/mhd-convergence/cases.json": "a1ebd3a1344c90cc49e11dd790a522434f7fdec27f77d8621a2197a7be738434",
          "code/validated-examples/2026-11-22/mhd-convergence/results/result.json": "7b1ddd177a96b1ede21b568b0f8e72e4b23d970d96ace3ab2441b0df0efbfe6b",
          "code/validated-examples/2026-11-22/mhd-convergence/source-manifest.json": "9d5fd8eb67ed3d4ac3965596bbd12152bdc1ae2e03a3a4f060573175d00caf67",
          "code/validated-examples/2026-11-22/mhd-convergence/verification.json": "ddf51e803eb94ca7dc419d0b9fc4aa6ec7204c319e448f7d4b120f5342a319d8",
          "code/validated-examples/2026-11-22/mhd/atlas-mhd-2026-11-22.zip": "2e7eeaaacaeb918671228cc56ab333d0c4ca5a9879241846f5772594552d0b16",
          "code/validated-examples/2026-11-22/mhd/cases.json": "4d7633246bc3652d7ff75d1e2195824e8c883b0336c7d60962ff220b20fbd31c",
          "code/validated-examples/2026-11-22/mhd/results/result.json": "ce1a011a3f2a18727aa7c10a81d712e23b536e9367e4be18d6847b74210a73f6",
          "code/validated-examples/2026-11-22/mhd/source-manifest.json": "49c66703b1b7891c41437abaf871fc69d9b3a2067731f9a1f7b0a2d4e5ff4061",
          "code/validated-examples/2026-11-22/mhd/verification.json": "272fdb476f16cd8f97e5cf3b8f9c7aab921ff56ed2448a0714a6473fa0c72597",
          "code/validated-examples/2026-11-22/models/atlas-models-2026-11-22.zip": "18619b7f1223dbe33b58534d4e1248205decf9e706fa31c9e9517542530d379c",
          "code/validated-examples/2026-11-22/models/cases.json": "09b670a3462f7f1395dcdf12b507786b69616c0ea165d2678efe780ddb0cf0e6",
          "code/validated-examples/2026-11-22/models/results/result.json": "d3af162e0e4a1cb0cc14bd41f250cfe16b69e0b6f111cc4ba1c71eb4ca55e266",
          "code/validated-examples/2026-11-22/models/source-manifest.json": "bdbb957f013cd76cd9568da822a815a533750eab7ee9129dcfe36fc2c25530d4",
          "code/validated-examples/2026-11-22/models/verification.json": "f792796e62b62c7be4eaa2d36fa460481563ac3e535e10c838a0a2e4502af3b2",
          "code/validated-examples/2026-11-22/particle-transport/atlas-particle-transport-2026-11-22.zip": "940c1b9c867d5fda395bf93d9dac6b38d992bb4d3de29065f1b42108d1d4c0c9",
          "code/validated-examples/2026-11-22/particle-transport/cases.json": "3d3dd9cbc6c62666bb76f893762cf27b33b2606a34e87ffe8c4275e258b96f66",
          "code/validated-examples/2026-11-22/particle-transport/results/result.json": "8e189a555c575dba4878c1813f828b29a3045c5015bb4ff2aa1b16c8eab9b138",
          "code/validated-examples/2026-11-22/particle-transport/source-manifest.json": "d5724e7fd43635a489acb3b9ae90ac83fcce734ee89b6f29bc80cbdd4cefac97",
          "code/validated-examples/2026-11-22/particle-transport/verification.json": "a16b3b90fd815909a8f3241dd7c04aeedabb2dd964da603eadd851fd6a0e171d",
          "code/validated-examples/2026-11-22/particles/atlas-particles-2026-11-22.zip": "8d2c39d6166a6b8715329574ed699515b0aa5b1f4c08fbec46b97400c50025b6",
          "code/validated-examples/2026-11-22/particles/cases.json": "f6e68b2ec8d0cd56357b1aeecea3f9c40cf22f89e7f9c1b8b9442ad020ddbf86",
          "code/validated-examples/2026-11-22/particles/results/result.json": "ed038f2af0d25bb29235e5f2853e0c8360974e8a499475f4b5cb3146d142ad60",
          "code/validated-examples/2026-11-22/particles/source-manifest.json": "63cefd473db691db611628f6501b2b58d6727c055ffde1b9a4962bfecfacd125",
          "code/validated-examples/2026-11-22/particles/verification.json": "48744c4ce661cb76ce7cba81d55bbbb2737885c472966237e78c9e3dfcbf43b7",
          "code/validated-examples/2026-11-22/splitting/atlas-splitting-2026-11-22.zip": "2ae466a4ea62e204716a388b86033de3a6493a9ab0ef4ad9aec4ebb038d8a404",
          "code/validated-examples/2026-11-22/splitting/cases.json": "f252ee6b994a6827e5579b28127143680170124de50f05057d2890e545dcc84f",
          "code/validated-examples/2026-11-22/splitting/results/result.json": "7b1b8338ec2a03eb04e82f3891d4e2fd08a2edb665313dc8bd0991b1a7a9a8f2",
          "code/validated-examples/2026-11-22/splitting/source-manifest.json": "e071ab71032cce9e1a8340cdd80bb58364b7105de764594507024259915f6368",
          "code/validated-examples/2026-11-22/splitting/verification.json": "899af4b800c58e990a6eae62dd5510ff1afed02060ab7fb67e1c5c8ebcd47b53",
          "code/validated-examples/2026-11-22/thermostats/atlas-thermostats-2026-11-22.zip": "38142da988bf0c790eab7e7f10f8d1e209d074c3627f73a207f5223a24e18d65",
          "code/validated-examples/2026-11-22/thermostats/cases.json": "123566ec7000dce11f2a6a7474d35e45c8fdf24db85a0556e2cbb3911d3acd77",
          "code/validated-examples/2026-11-22/thermostats/results/result.json": "7971007807acce9f75261b684b789f196e1d5dffc80797e102d1b0bebbc93f11",
          "code/validated-examples/2026-11-22/thermostats/source-manifest.json": "81a854bdfe3ae33b4eb4bffdccc9ab15a09f2bddbffb294cd2c2cbd07e641580",
          "code/validated-examples/2026-11-22/thermostats/verification.json": "c14f55ac05d93269dbf8eef4a2a4042f75764d5228d06f8e41039d0b60351905",
          "code/validated-examples/2026-11-23-r2/euler-positivity/atlas-euler-positivity-2026-11-23-r2.zip": "0f2c8a3bf94a612f89d8f6f695b94574dd05d70976aa97a497ef47ff4e0c1efe",
          "code/validated-examples/2026-11-23-r2/euler-positivity/cases.json": "52e618b3a97dab879badba192d5c2f74c5a08c25e473f055de81c645a6985d5a",
          "code/validated-examples/2026-11-23-r2/euler-positivity/results/result.json": "bee593154817e7a6339cee14fa7c029000002f42ade8ccd6d568119d375fdddc",
          "code/validated-examples/2026-11-23-r2/euler-positivity/source-manifest.json": "86eef08f81c19d211d9908ba195f6fbbdcd4af54dcfaf8df59ebbe9df73b34b9",
          "code/validated-examples/2026-11-23-r2/euler-positivity/verification.json": "4c205d9d21d1ea7efbf3d56e881c8c740f26a983576415a69e95490393af4f3d",
          "code/validated-examples/2026-11-23-r2/instability-growth/atlas-instability-growth-2026-11-23-r2.zip": "731bf5ce375327daba93014990053ffc52b38626f132f94303a6d061aca7a7e7",
          "code/validated-examples/2026-11-23-r2/instability-growth/cases.json": "a313678254c42e664fe47d65bc1a5e22ffde0c7824be09e63dd90a665b1a2665",
          "code/validated-examples/2026-11-23-r2/instability-growth/results/result.json": "a86f27c415bd6e10ae5e1135351f9282e05b6126f100f49dd9306ea9bc35e36f",
          "code/validated-examples/2026-11-23-r2/instability-growth/source-manifest.json": "e9e27e0d2911bdafb09f2280eef3eaad7d602510cdd7f1b0282db740a137c69f",
          "code/validated-examples/2026-11-23-r2/instability-growth/verification.json": "c604289f94d71ea4540a9128763590708c484dc840ea4464178719ee5eea3a3d",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/atlas-noh-cartesian-2026-11-23-r2.zip": "2145beb161f993c1608fc5ac167af5278d58e10f92e74ed37e5fb9c35243b918",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/cases.json": "49b94c1f65e269d4a878be3a4d8778375b88b767f5dd01998ae5fe6b8fc2b3ee",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/results/result.json": "e121c2f5171ee53491b492019311d002ceb44213f6f7cd43051a3ca68f74c694",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/source-manifest.json": "3f34837f6078bfdc96e5bea2a0ec36c3ae4c48a09c25fcd61560cbb4f4781f93",
          "code/validated-examples/2026-11-23-r2/noh-cartesian/verification.json": "7c530b06df5d2878958bd249b3035050592365e23aee79804e600368dfb09f46",
          "code/validated-examples/2026-11-23-r2/sedov/atlas-sedov-2026-11-23-r2.zip": "abb7344023b91b090820de1ebec8d6c6a949b8c06fda73037204a5d6f62b4b73",
          "code/validated-examples/2026-11-23-r2/sedov/cases.json": "aab3ca7447d35997bd38505e1ef79e1693096a29cc52c10e994bdcc9c80c8c03",
          "code/validated-examples/2026-11-23-r2/sedov/results/result.json": "e4767029260bee54e0de2c85b07cbca07c5b99c4eb999b9d609735b6e615ef23",
          "code/validated-examples/2026-11-23-r2/sedov/source-manifest.json": "4a92404602abd0d01096aae1576afb96533c64ea68989615df885a4310e3479f",
          "code/validated-examples/2026-11-23-r2/sedov/verification.json": "1bec773b9e6d657ea7b71996df2bcc2c593f64b8cbb51942ed7d106be3419a03",
          "code/validated-examples/2026-11-23-r2/wall-flow/atlas-wall-flow-2026-11-23-r2.zip": "de499fde477a49b1eae10bd6bf04b0800b58105ca5d504ec6eff2ec3272690fd",
          "code/validated-examples/2026-11-23-r2/wall-flow/cases.json": "ed51f9003bbf5ddfa88602dd579ad962c81f95fb5dd3e7ef32973b17f9844d70",
          "code/validated-examples/2026-11-23-r2/wall-flow/results/result.json": "ce92039a849015c3c3bd1de8e6ef77052f6fc5a9765ff961bc20086180996252",
          "code/validated-examples/2026-11-23-r2/wall-flow/source-manifest.json": "5defc88a20d06c6806f1aa18c5a5a9f027c7891d8a237bb5fe980169d1bbdfe4",
          "code/validated-examples/2026-11-23-r2/wall-flow/verification.json": "6daf2fa12cf2e7f604bb54413b82e36bbe72891132e1846abf598f9c9600b096",
          "code/validated-examples/2026-11-23-r3/guderley/atlas-guderley-2026-11-23-r3.zip": "f00ff906861495bd73b2ae75f7c3895fab505ba45ad7a34a2612700405d8466f",
          "code/validated-examples/2026-11-23-r3/guderley/cases.json": "72e621b096fdb1ff229dba33b9243667a7e7c4f9b2593d7331953333707f28f7",
          "code/validated-examples/2026-11-23-r3/guderley/results/result.json": "c85894f329b97d62ef9d093792316028e4b3b9ca38a0488047bdbab2542e84bb",
          "code/validated-examples/2026-11-23-r3/guderley/source-manifest.json": "e436ada98187ba8a1ca755712fc60d1ce5f735379f026d92d63b2cbd19c6d112",
          "code/validated-examples/2026-11-23-r3/guderley/verification.json": "3eb90bb576b4b9579433bb15a93b0acc42948a85f335a45de7c649ec1b61e625",
          "code/validated-examples/2026-11-23-r5/noh/atlas-noh-2026-11-23-r5.zip": "64de5483e9896a3773348b75e1ec2b4630f8a709d68194c1d94772396f531733",
          "code/validated-examples/2026-11-23-r5/noh/cases.json": "9501c9cb57617c09a8ceb0aa7e124ba1e2af303144eaa82045e8632fc7c39fc2",
          "code/validated-examples/2026-11-23-r5/noh/results/result.json": "4e92acb911d505b3f7e74e39f01acf77e59fbe15577f321ac759f1315e487724",
          "code/validated-examples/2026-11-23-r5/noh/source-manifest.json": "8597cbc7b841502f4e7eca154e86fe8893402c1167614952de682d7307c5595d",
          "code/validated-examples/2026-11-23-r5/noh/verification.json": "48545a33ab2c19e9071616a15a1fcbf90c716096aa1a12550d3cb872ed8d9e36",
          "code/validated-examples/2026-11-23/coefficient-diffusion/atlas-coefficient-diffusion-2026-11-23.zip": "c53624aa03cf7f945297e7bd09d72030e111e035c3ce7174fd2da9e86756b666",
          "code/validated-examples/2026-11-23/coefficient-diffusion/cases.json": "c861a45e8f07dbce47bb74c62a57427117cd1e5d20d3d914a588be0a1c26785a",
          "code/validated-examples/2026-11-23/coefficient-diffusion/results/result.json": "13f91d2a2e927aa59a5a043005d98d267cebc1b6a5c57a7ab966b2670f86635c",
          "code/validated-examples/2026-11-23/coefficient-diffusion/source-manifest.json": "2d927e3042eb221498be0f5f0bf5e7363cdb280247379f92dfaacce47b62b914",
          "code/validated-examples/2026-11-23/coefficient-diffusion/verification.json": "49dcdd24f0d90110fb0bbb1f28a8a9bce0c8d4fdd3645d0cd5a79722f3fe39c2",
          "code/validated-examples/2026-11-23/double-mach/atlas-double-mach-2026-11-23.zip": "0a68d19746c508e0ac0cf9b5bebe9375c797a87ade1a9fbfbef87d6e5fa63347",
          "code/validated-examples/2026-11-23/double-mach/cases.json": "38eb6a6fb4af35cdd3ca8834b9f3e5c80be22a50615f03aef712bc67b11b85e3",
          "code/validated-examples/2026-11-23/double-mach/results/result.json": "3b4a36b9b3e10e7a6984130ee24bb7d5707de0fe24facff3a49b8eabd71ea5fe",
          "code/validated-examples/2026-11-23/double-mach/source-manifest.json": "32ba5521149368b729b31796dcc0006c8fd743e840e1e36533a867a47170d8c8",
          "code/validated-examples/2026-11-23/double-mach/verification.json": "c588b4ce7f539d53b1d5eec4413ce3a1dc104eff975e4adddf0c544460dbb49e",
          "code/validated-examples/2026-11-23/dsmc-wall/atlas-dsmc-wall-2026-11-23.zip": "7b6d5a11874a0042ce772df4c241c72ce42f861c43ed0d44164074ba662da0cb",
          "code/validated-examples/2026-11-23/dsmc-wall/cases.json": "0b1fb2514bff09c0dd5e214348a875f15f37cbde756afbf88ea2fcac188e7bb5",
          "code/validated-examples/2026-11-23/dsmc-wall/results/result.json": "e25dc3114ca3149ec876c88d5cdaf7e1cd8b2639e71e09fd8338f0e488e52824",
          "code/validated-examples/2026-11-23/dsmc-wall/source-manifest.json": "86b7629e41658327280445b9e0a03e9e3c2894886a06f32c1dafcbeb6a7b811b",
          "code/validated-examples/2026-11-23/dsmc-wall/verification.json": "c468aabcd27c1d73d44923b83d0d5a2b267f61114c37beb4743bdfcf8b63a048",
          "code/validated-examples/2026-11-23/fmm3d/atlas-fmm3d-2026-11-23.zip": "61861fb2a1d24437175710a09c4afdc934aab49c1c2f2e3e14b5a3c2d466b59c",
          "code/validated-examples/2026-11-23/fmm3d/cases.json": "ca113f993ead48117c2678734dbb774a07d7911eab0f3392a4ac897b48f1b5f9",
          "code/validated-examples/2026-11-23/fmm3d/results/result.json": "ccb60af7e0a8a3f71ca7b36ddfb6b23eb4cefd91709a10ff00ec28d6aa330199",
          "code/validated-examples/2026-11-23/fmm3d/source-manifest.json": "bc624983d4b0480538aa873ff2a867491e4384d25ea39930b5bb948b98e59c89",
          "code/validated-examples/2026-11-23/fmm3d/verification.json": "b6cc2a0ad2f31c01ebd833447f7f6d9496db6df5f6c14deb93d4f057d177c175",
          "code/validated-examples/2026-11-23/forward-step/atlas-forward-step-2026-11-23.zip": "ae69647a4e63c75c0888a6daf15835d348e9d74de58b5e59926e359e9ffc52cd",
          "code/validated-examples/2026-11-23/forward-step/cases.json": "e7397c94e5d170170b09a6baa4fdf9276d83419118e456cc172ad6c5cf63b363",
          "code/validated-examples/2026-11-23/forward-step/results/result.json": "636e179813165fbe620caadd825ac699973ea2dde897d13aed8b2d22102e6704",
          "code/validated-examples/2026-11-23/forward-step/source-manifest.json": "77546e263d8e08266cedb57ef5e128a3bee68d7b9597fb56bed2eee5dcbec6dc",
          "code/validated-examples/2026-11-23/forward-step/verification.json": "f40317a2721c2048c6174bf41c03adf5e3eddae07e19ae95e6ed5210a9b01914",
          "code/validated-examples/2026-11-23/gravity-dynamics/atlas-gravity-dynamics-2026-11-23.zip": "47f1a4bdb8a6a5fdac82e66ffbe8b32c59242ffb7f9f05b418a37bd5913ffacd",
          "code/validated-examples/2026-11-23/gravity-dynamics/cases.json": "de18f8a723bdd60efac585abf95e17f125e6f4e68823d147445cb0f3e0f172a7",
          "code/validated-examples/2026-11-23/gravity-dynamics/results/result.json": "d5129ce2c86fa37b8baa3abd0c9822323768e8ff0915abf86b23ef041bae837b",
          "code/validated-examples/2026-11-23/gravity-dynamics/source-manifest.json": "ac07fb7bbb54a8f5ac7e20ceb9ea2ecdbc7ca2fd6d524072f609ef52ee79655b",
          "code/validated-examples/2026-11-23/gravity-dynamics/verification.json": "47839837648f140ffb9696b7974dba4d6858bd15569e0415274a330d6e286ca3",
          "code/validated-examples/2026-11-23/level-set/atlas-level-set-2026-11-23.zip": "46c2c2fd0aea98eb4cc4facef8d30cc81ebd6b1b9e0d965f7ef79167a06c048b",
          "code/validated-examples/2026-11-23/level-set/cases.json": "b077db49bb69055b9612a2153f7d9ea4d9c1025f0bf13b0c94157d2e9235e655",
          "code/validated-examples/2026-11-23/level-set/results/result.json": "7108491721386902c6adaa5ea5c1c709b31a204060346d0c93a06efd4a4a5a31",
          "code/validated-examples/2026-11-23/level-set/source-manifest.json": "7055bd243b522c8de50c2091a983c61b734a589105af49d27d63f0519f9075e4",
          "code/validated-examples/2026-11-23/level-set/verification.json": "d70c2ed415b9e61bac769c0060a7ee1e7a4cf4b0b8ce1a6beabd4bca09ef7042",
          "code/validated-examples/2026-11-23/low-mach/atlas-low-mach-2026-11-23.zip": "717b2ceed76d37cf4c1e570a7a022e1a17d66fce3048648a3edde4164a1513aa",
          "code/validated-examples/2026-11-23/low-mach/cases.json": "8a33dd861d6c635afeb526a2823fa33e88dc84fb49f1ae8a5ba19cbad32ae058",
          "code/validated-examples/2026-11-23/low-mach/results/result.json": "5e1fdfa86dc57b13857bd571de1070d00ac5237400e0fc9ee9875fae9824d9f5",
          "code/validated-examples/2026-11-23/low-mach/source-manifest.json": "ff359786cf6efff8e5e61f842ae63a866cb7655a4151b2d33ac12501eed98124",
          "code/validated-examples/2026-11-23/low-mach/verification.json": "f747210e1d46900c4f56b01e989696c3feaee35361fe42be11428fd280bacf84",
          "code/validated-examples/2026-11-23/mesh-boundary/atlas-mesh-boundary-2026-11-23.zip": "51032054029345b8f187ebb12e1a0d8d4473b70312f29585a160fc3b0fdca315",
          "code/validated-examples/2026-11-23/mesh-boundary/cases.json": "30c7d39639f74d4f263a045cccc8ced3e14a466e4e279c4c156fc21ce176f796",
          "code/validated-examples/2026-11-23/mesh-boundary/results/result.json": "fd91eff20f607bd816815f8458f6e5b1017139d5c2b6a7521bff3a38287a6402",
          "code/validated-examples/2026-11-23/mesh-boundary/source-manifest.json": "96e55d4c564baf804d3ae7feb86a36c7d7a3d4079f5e47180326fd2c09ee675a",
          "code/validated-examples/2026-11-23/mesh-boundary/verification.json": "1191781061a2ec3339d26d8e9e4db605e9c40e8d5d5dfa6433712b38f43f7d01",
          "code/validated-examples/2026-11-23/moving-waves/atlas-moving-waves-2026-11-23.zip": "d9f2f8bff3bf5d9fa7c1118c0968e9c0374fd5e9a6d3f7f99352abc0841e3b7d",
          "code/validated-examples/2026-11-23/moving-waves/cases.json": "0b7092f12334f3ce018f0f837deb59803b8b14e50999a10e34de452b1038f989",
          "code/validated-examples/2026-11-23/moving-waves/results/result.json": "e53ff99821e9977c975cda2a33d99b00d895901f1e428780ef27c10dd5242426",
          "code/validated-examples/2026-11-23/moving-waves/source-manifest.json": "8cf67dddc182fe3519eb33f89deddd711a9ecb639f3760e1edc0c88505eb8be1",
          "code/validated-examples/2026-11-23/moving-waves/verification.json": "29199bb55f03b1167eaa27115c8bb531006a298371f614d8c1397516c5862894",
          "code/validated-examples/2026-11-23/pic-spatial/atlas-pic-spatial-2026-11-23.zip": "51da779a41f2109fbd22d1628463b8be3770ee93b61e49529b1b48a19f431bc3",
          "code/validated-examples/2026-11-23/pic-spatial/cases.json": "162abe59e4c4e975cfc908543556206a50b372572356dcef5f908be739dd4d67",
          "code/validated-examples/2026-11-23/pic-spatial/results/result.json": "79fd92b4793f435e9899d9e50cb17fcdec9d5df116f3790ff7222edf2208ae3f",
          "code/validated-examples/2026-11-23/pic-spatial/source-manifest.json": "cb2990ccac19fc27ae3c21fbf0fe20d49592dfb1dbedfe25fa808094cbe38b55",
          "code/validated-examples/2026-11-23/pic-spatial/verification.json": "8d8a7e9105d39ea8f55a4700e686c074c77930b99a8146130cf2d1a4f58e0edb",
          "code/validated-examples/2026-11-23/relativistic/atlas-relativistic-2026-11-23.zip": "c80b18e40f259d72aae6375d59faa0bd3c6c1b00b50da06538004bb6462a7185",
          "code/validated-examples/2026-11-23/relativistic/cases.json": "8e0f3c1834cf74a57e20628fcf6580b19b8a7153c6f7c33c9b0b0986ca680a58",
          "code/validated-examples/2026-11-23/relativistic/results/result.json": "30f709ac0ea4dac4819fbfca0c94ff045ca2b566d1245914d1a6aecc5bf86548",
          "code/validated-examples/2026-11-23/relativistic/source-manifest.json": "89496dc623ddb7a3c381539d403b1ad657cee8ad772509788f185b7364dd6584",
          "code/validated-examples/2026-11-23/relativistic/verification.json": "d2d62b2d0aa0e5f9f7e3a7e7991f24586fcc7c3baa3a567cd51f0d6f00367737",
          "code/validated-examples/2026-11-23/sem-fr/atlas-sem-fr-2026-11-23.zip": "f7e852c18571791492fa4b804cba1fdd744909e690a90d2708a422a4b5e99d66",
          "code/validated-examples/2026-11-23/sem-fr/cases.json": "b1005680e6bd36a330dd178f9eac2c39444dc40c98f5dbf5bfd3ad01ca2c751d",
          "code/validated-examples/2026-11-23/sem-fr/results/result.json": "f934329701c57bd4eb41cec04c0bbf374812ec0372739c3c2d869e9829b54a96",
          "code/validated-examples/2026-11-23/sem-fr/source-manifest.json": "800461c1ae226cc1f4350d4fce65a0c24ef2bce851ad862ad55394b47fc321d1",
          "code/validated-examples/2026-11-23/sem-fr/verification.json": "63de17e91ba54215e7de815df931b8b2c6f04c65d5d43037b9c921c14ca75b54",
          "code/validated-examples/2026-11-23/shallow-water/atlas-shallow-water-2026-11-23.zip": "259244fc5c237542ba577df62308fd2a3191979dd43717d58df33d8abb902644",
          "code/validated-examples/2026-11-23/shallow-water/cases.json": "9296c20b7609cb4acdcd5a0ce437781dcd2e7635dbfea0a924f8468a3e5a5792",
          "code/validated-examples/2026-11-23/shallow-water/results/result.json": "49a56493e429dd3b4c9d6f8eba72c53ddd3469689699217157b9823a392c015f",
          "code/validated-examples/2026-11-23/shallow-water/source-manifest.json": "0fdab6190462f91176fa2eb4eb452d6fb66c2066b0e07d115b8ea789231614da",
          "code/validated-examples/2026-11-23/shallow-water/verification.json": "e342321ddc1f7692e08dcc7a63478912956f63637c855f2f85eaf0999c4d22cc",
          "code/validated-examples/2026-11-23/slab-ewald/atlas-slab-ewald-2026-11-23.zip": "168b250fd18b209534fe8a767afc689ea11b6b8ca95657a7c0ff0d8803f00414",
          "code/validated-examples/2026-11-23/slab-ewald/cases.json": "e1533bdaff925ba7f441dd1c719988f6a8cbbecfe32516a9cb573518a39b7875",
          "code/validated-examples/2026-11-23/slab-ewald/results/result.json": "a81227eaee02508eab1ee1b6bec2a9177131c798191ca2b4338cf7205bb4c8d8",
          "code/validated-examples/2026-11-23/slab-ewald/source-manifest.json": "94e960898e16b4e2f0c571deb81bad3e3602a7a6333a4beaa43a5272a9366311",
          "code/validated-examples/2026-11-23/slab-ewald/verification.json": "1ba388ae7557baa644f6b773811cf78ad23b20b5938db8a5d748fba741bc9684",
          "code/validated-examples/2026-11-23/warm-pic/atlas-warm-pic-2026-11-23.zip": "10661b33b9d36f35721fa1ed55b12b94926fe6fab47b8dd1e5dea52a61415fdb",
          "code/validated-examples/2026-11-23/warm-pic/cases.json": "34d7e1d14e91f84fb40883ccca8343dd216c7850826a7c6070c6139aee358730",
          "code/validated-examples/2026-11-23/warm-pic/results/result.json": "055d3a90ef7eb53cb59405884f2a6f9db3bcf9bbb0cec459f39d5e723615b03e",
          "code/validated-examples/2026-11-23/warm-pic/source-manifest.json": "c38a3af2f3854853fdfc29033ec482551cf187e76cacf6e85717d26319b98776",
          "code/validated-examples/2026-11-23/warm-pic/verification.json": "c8af7a2828d26a884774f3325c9fc64c489855db9a14eab6325b1f510f8953d1",
          "code/validated-examples/2026-11-23/weno-critical/atlas-weno-critical-2026-11-23.zip": "9c119480261013ef8ed0c58716c45af5b9fb9d3e891aef56b95b66fbd8415491",
          "code/validated-examples/2026-11-23/weno-critical/cases.json": "6b68c525e99fe15adbdce97a5d078289e5df0ff5f63cd9c790784a29b979440b",
          "code/validated-examples/2026-11-23/weno-critical/results/result.json": "c4150a350d0854b3b815bd820790711ecdbcc7594690c0ad8c15e23f6aa3d05d",
          "code/validated-examples/2026-11-23/weno-critical/source-manifest.json": "abd8b0a29bb81b7d98b897ec0a0eb409f77873857ec8199c3767f1ede11b43a5",
          "code/validated-examples/2026-11-23/weno-critical/verification.json": "ccbf3c6a2fe7055b324a0d98c152da909242f36e0c82ca3281038e4c9b0c165f",
          "code/validated-examples/2026-11-23/zalesak/atlas-zalesak-2026-11-23.zip": "28e7d2bc93d3a5ba1cb015c874c489e9fd1a2e8a586a46d519800c799b0fb6f8",
          "code/validated-examples/2026-11-23/zalesak/cases.json": "4ff0db4160a4da838ddb57089dae6849d18d3386fedd935365ab53795611831a",
          "code/validated-examples/2026-11-23/zalesak/results/result.json": "51851a31df72eec078e25171deeacd2699a9bfe9eedc55b4bc6831fd233b408d",
          "code/validated-examples/2026-11-23/zalesak/source-manifest.json": "d13a134c2e791740190529a8a4eef07eda5126a14101155d254f450d0438eb55",
          "code/validated-examples/2026-11-23/zalesak/verification.json": "aad9b39c23d83e967588361edfdb05724f1ea3fade93843ebb05b5fd829ba44e",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/atlas-bratu-continuation-jfnk-2026-11-24-r2.zip": "aeffa7e1b442f198ef2de55e453f82e5d6cbe30fc3d0bbd1112354a38a20a25d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/cases.json": "9a2f2e0e780151768247923a36b7274b1b014bbeb620de7bbca5a25d46d5bc56",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/results/result.json": "6a4dbb22ac61f557b30c49ebb2d6067b41c6ad2f9040fd0752f49dc8b9884b5d",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/source-manifest.json": "cfa8230836913a5f81d8e97c77b87716ce6d801095e9c95463e419ee8b94fe8c",
          "code/validated-examples/2026-11-24-r2/bratu-continuation-jfnk/verification.json": "4e08cc95cbb5ed520d43882c83da3ccbb644138d90ccf0bce1d408cb195beba7",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/atlas-maxwell-cylinder-2026-11-24-r2.zip": "bf2f69032cfe912d23e065582397202a695dde241350774a0c69997b70bd1a06",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/cases.json": "68902102c6f2dbf82608ef802b1dbc502aeb95f2c08590e762d4028d2950f2b8",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/results/result.json": "f0f035c4af8fd5d0b4fbf432f01abbbdca73dab2b6f62df90bba0735376ac1cf",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/source-manifest.json": "bd55f11428730f3ad2a4048b74efd4dc4eae9997e55c8bc151d5ed4c0adf2dd6",
          "code/validated-examples/2026-11-24-r2/maxwell-cylinder/verification.json": "85cfc10421948d42deda85916ac2a6d4a41b7ad7af91db890fd91b5c745bf51a",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/atlas-maxwell-grazing-2026-11-24-r2.zip": "a9d0c65eb27e26b05eafd3774b9f651b01baf28e617769bb2bbcb7efb0b90d3d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/cases.json": "6b8417bd334606a183298f805a4337b9bda947fff47de60c34bd7844b69e4c7c",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/results/result.json": "01ca786df2c0659e190cee13012170367e8fdd86b9a0e9dcf1c9a71a9a3e2c2d",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/source-manifest.json": "6ea7a32ee58596fde26b74b5992fd76b95cfa17895b0f40b7af7438d183fbc0b",
          "code/validated-examples/2026-11-24-r2/maxwell-grazing/verification.json": "4c8133a8a4042ed925fd21af37d62fe472978af2ac4fecd3518a9d2242db1de0",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/atlas-maxwell-lorentz-2026-11-24-r2.zip": "7af2a66b6defba64c5392f05292d2b49810140253455945d54112eb4594871a1",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/cases.json": "efbaea689701c155491c147a7ed1a7c4f55f6d253fc2a718ba5cd11ca5061c20",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/results/result.json": "6d8ed5f5a1ecfb389610850e093860ef029faa5b1ecd60e719e1a70423429051",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/source-manifest.json": "f2a3b94d686d7114f9675e6d4f3afba01ffc63abdf137f739aa2052bfbdd64b4",
          "code/validated-examples/2026-11-24-r2/maxwell-lorentz/verification.json": "7703e35d6a56ca69a6aaf17e7bd910bccad1c7cf21632e4625eda29c09d37d6d",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/atlas-ode-adaptivity-2026-11-24-r2.zip": "19e6bed36d5a49a865881df12170edf9f79b4c5365e35ae91186eaf33bb5bc3a",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/cases.json": "b88c01a4388790cc795041ffcecfcbdf465e8953443ea522d23247a715900845",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/results/result.json": "6d61f82c6c4854a92696faebb2f3fcc650b50abc141a945720d432077dd789cf",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/source-manifest.json": "f45223afdb2709aae27d4a6bc0b45b32c78e15b17012dc30cfe6f100acf064ef",
          "code/validated-examples/2026-11-24-r2/ode-adaptivity/verification.json": "56e03be5a74a8b4519e131c8988da000e9429412a97ce9f0bd04c83907e930f3",
          "code/validated-examples/2026-11-24-r2/radiation-matter/atlas-radiation-matter-2026-11-24-r2.zip": "fe1e3d790bd9792d8781243dc4d5ff40d3491a181a11c795569f3f4e542ed7e6",
          "code/validated-examples/2026-11-24-r2/radiation-matter/cases.json": "c5522498e8c797035b7c093d4371d88a7950e19f26ab6c6495faa81e7e1b8ebb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/results/result.json": "39c457ec19fa3e73ed021778b4fd4fa19d112cf895c344cf7ffed63847ce9e54",
          "code/validated-examples/2026-11-24-r2/radiation-matter/source-manifest.json": "9786f8365507f141a6d3bebc3035e5177bc4a8ccec3ac747b8bd5a7eaed50aeb",
          "code/validated-examples/2026-11-24-r2/radiation-matter/verification.json": "cbbc27e98b13939b705bfdcd85593747dd7ef02e7b5eaf2d9ef2a838007107d0",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/atlas-linear-algebra-spectral-2026-11-24-r3.zip": "3d14112335ce8a55cce306ec689d430f172d02a49f4675ae5948a2fab7ca1452",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/cases.json": "604f637dccb85e22735600f1cae8e98cec3332d1eab1c4b12ff8d8e293eb33b3",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/results/result.json": "caffe188cea7298dea1a3592fb4815992fa6a4f2900db99ba8443d1199e21dea",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/source-manifest.json": "038537fee8708cb5bbc02d18e902ca546db191f7345ecace52147f6675554a95",
          "code/validated-examples/2026-11-24-r3/linear-algebra-spectral/verification.json": "4ed120693891dd4f94a207b080fd40fe53d3b1191274ec621de131e83fac16a7",
          "code/validated-examples/2026-11-24/adjoint/atlas-adjoint-2026-11-24.zip": "6b78fd9d4320e9790bd6ebe2a0ef61a25c55c7fdc0a14dd37d0ca1a37b80a5ee",
          "code/validated-examples/2026-11-24/adjoint/cases.json": "2ee30f6ebfc8e1e49d9fb581e19dcd821f2b6f2b02a2f27400272d0301071645",
          "code/validated-examples/2026-11-24/adjoint/results/result.json": "adbb489d0cf730f76cd1bfb1b7b9fe85948c42b4ed90dac7595aa71f1fbbc036",
          "code/validated-examples/2026-11-24/adjoint/source-manifest.json": "3536c89cf5356d8f0bb9eda75674cafd4741862cf7f7d479a0a3c377aa0b3a34",
          "code/validated-examples/2026-11-24/adjoint/verification.json": "4a2d6bb02db35895f7621ead01f1603269523980a83aa3120a04412032dbf604",
          "code/validated-examples/2026-11-24/dae-controls/atlas-dae-controls-2026-11-24.zip": "3f4d3ed14053a3a2a6f495c4445fb5c64093e59c07559b6632d2cdd9ea454fad",
          "code/validated-examples/2026-11-24/dae-controls/cases.json": "b5a4e533751629a22667809a1d609ff709a8ebc0b121a7aa3bbb30e70c82f2ca",
          "code/validated-examples/2026-11-24/dae-controls/results/result.json": "a6bbc6b2201ee1f9992a450ffc268e7351f60c1947085b12e4387c05f4e42499",
          "code/validated-examples/2026-11-24/dae-controls/source-manifest.json": "d2fb466758236e7de6b078693209262ad99f3eadc343e9e719fc990a6e3cec4c",
          "code/validated-examples/2026-11-24/dae-controls/verification.json": "cbc490c02eb2c86689652cfb344a208bccaa8faedbd8d893564d4732eccaa46c",
          "code/validated-examples/2026-11-24/dsmc-shock/atlas-dsmc-shock-2026-11-24.zip": "92794cc568e7857346a24489eddaae113eb60754de7ba717254955ace9d8d961",
          "code/validated-examples/2026-11-24/dsmc-shock/cases.json": "d5123d6e0f48145bcf0b25a68cffb2f9250bb019e21ea42760db848aed536b22",
          "code/validated-examples/2026-11-24/dsmc-shock/results/result.json": "a4cd1e0092935bccd85bc0cf14086d01c723f05e4ce9474c3563283b3a55562e",
          "code/validated-examples/2026-11-24/dsmc-shock/source-manifest.json": "cc8ff5afec49e7f1ccffd2cce91bcf85e4e116c7389342304667bc7c9bb5eccf",
          "code/validated-examples/2026-11-24/dsmc-shock/verification.json": "7e7919032dafc67b5e857acd4464516cb4b742eed89ff8adae7f3c8cf75a96f5",
          "code/validated-examples/2026-11-24/geometric-controls/atlas-geometric-controls-2026-11-24.zip": "4e3ef28ab6c91ae62918b7effc6f37097ec0f5a4ed878d4d33fa06e1945329a2",
          "code/validated-examples/2026-11-24/geometric-controls/cases.json": "f97c3c5cef1540cba0c16b8f8d32d70696d4d22105eaf784ff2e17cd3ccecd8b",
          "code/validated-examples/2026-11-24/geometric-controls/results/result.json": "1e0ba587a26f6b15380621e3b04f44f2dee205d5ffe49086fd23c8972c85510b",
          "code/validated-examples/2026-11-24/geometric-controls/source-manifest.json": "ef06a73e7a39a839112d5d1c3bb962860dc37e95eec1fb80e6ade23b64ab844a",
          "code/validated-examples/2026-11-24/geometric-controls/verification.json": "507d5825483d27a7cefe5a3ef683c4e5a818234d4c8098a97772e92de056d50d",
          "code/validated-examples/2026-11-24/globalization-controls/atlas-globalization-controls-2026-11-24.zip": "a8d55166dedf528bbb143080998b5bdd0a95ad37d29d589206499e23dbc9fe4d",
          "code/validated-examples/2026-11-24/globalization-controls/cases.json": "257b16d3e1af5cf9a9b53c747314e9c58d6b0fb2c98f445d4809f8f4eb0e7e66",
          "code/validated-examples/2026-11-24/globalization-controls/results/result.json": "64a4ee192598660d6aefcb3bac2693a59bf568a5e2ab4fa7cbe9fe529ffa0218",
          "code/validated-examples/2026-11-24/globalization-controls/source-manifest.json": "3e1ad64fc8d9e844ec4495255e6231f057a4d6750088dd969617ccfbee9f3078",
          "code/validated-examples/2026-11-24/globalization-controls/verification.json": "bb03e72bf192c56a1d2c720660880340c0bff4fc01217f907bb7d949880e09c9",
          "code/validated-examples/2026-11-24/inverse-optimization/atlas-inverse-optimization-2026-11-24.zip": "ffefd2d5876a3db10596d6e1f089f73be7a82288d63f348bcd960b9497412b44",
          "code/validated-examples/2026-11-24/inverse-optimization/cases.json": "9dfc1a14b447d70b2bd903a397cdf77d28ecb0e462cc876bdb3b44db9197150d",
          "code/validated-examples/2026-11-24/inverse-optimization/results/result.json": "48ded080378cf6e3f6aebf005f41b70c7f6f7065f741d15f3f700e821c919218",
          "code/validated-examples/2026-11-24/inverse-optimization/source-manifest.json": "8d39bdf4a727cd5d32467939fc8eda396921f77e83b58b70272af8ac77d5c618",
          "code/validated-examples/2026-11-24/inverse-optimization/verification.json": "76f3f6b1550ce190e3d3afdd4b9a4e2f75373c58d97ccd655b2ac0bad4a3a74f",
          "code/validated-examples/2026-11-24/lbm-annulus/atlas-lbm-annulus-2026-11-24.zip": "c38c290902c1e344b4905b3141d0212000525f45d97b0104ed35c3b8d4f6eb1b",
          "code/validated-examples/2026-11-24/lbm-annulus/cases.json": "8b29983bdc91a9b27ec825b857e45718240604a673831a6e5facba65a9d27959",
          "code/validated-examples/2026-11-24/lbm-annulus/results/result.json": "2efe456b62a078d6e80569f071d46680182cba2709816acc4b68f9fea67a488e",
          "code/validated-examples/2026-11-24/lbm-annulus/source-manifest.json": "0f5ae6b66e83fbfcf5b142c533caeddcdc78b0c7e4679da6567547231aa48c3c",
          "code/validated-examples/2026-11-24/lbm-annulus/verification.json": "db353908280ce48e35d925b11a6325dfccb2e40259588f688cde76cfbcacfaa6",
          "code/validated-examples/2026-11-24/lbm-cavity/atlas-lbm-cavity-2026-11-24.zip": "94781f84128fa97fb59fe1a00a469352db69fcca082ce170fa3b881919f5cdda",
          "code/validated-examples/2026-11-24/lbm-cavity/cases.json": "a72f6113a8c12758aa53865e02bfbaada371c4ccefb9715cefba4e834202346d",
          "code/validated-examples/2026-11-24/lbm-cavity/results/result.json": "0fcabbfdce818c2bf84a977cd53b7fcd7fdbe195fd0e1532d3097f7a86712d5e",
          "code/validated-examples/2026-11-24/lbm-cavity/source-manifest.json": "840d5366e967b00ce902ac881d9785ebdcbd110cfcf0b2f5a2cd15c654e9c690",
          "code/validated-examples/2026-11-24/lbm-cavity/verification.json": "52d15320dd9a967edcc92c7e66e9bb99b99db89e6f765c7ac33b28213dc64f59",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/atlas-lbm-curved-boundary-2026-11-24.zip": "69757fbf7ccab53450d7bdf6ce3023cd6f5ca3b42698d2e8c7a383421a1c640d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/cases.json": "a6423cddd48d0540aa5121e0ea3d8b84e8db9792d8650582e9f6e22fd168e78b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/results/result.json": "954e50130a966eb647e09bb3e6ebd2ce8e73f3cac34fbe5094d0eb5fee77088d",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/source-manifest.json": "cac10700634effbdb134202fbaee4b257121293a3c501a15430f8cbd3848db6b",
          "code/validated-examples/2026-11-24/lbm-curved-boundary/verification.json": "2c16481aa5f2081be0aea7ecd234e0c435d14f9e8bd587db9d879b6ff9b93807",
          "code/validated-examples/2026-11-24/lbm-taylor-green/atlas-lbm-taylor-green-2026-11-24.zip": "90d6999a33f47bbf03f359dc63c5a8d6ab729c0f905a8aad292bd58d1a070a22",
          "code/validated-examples/2026-11-24/lbm-taylor-green/cases.json": "af286deb690d8f0dd3d11e881f7a2f23c212b8610c0cf91560a15b8ac249d016",
          "code/validated-examples/2026-11-24/lbm-taylor-green/results/result.json": "e69681e105bfa75f52761a678fc3f6fabf2548bd7cff9fb345a406c031eb8e8d",
          "code/validated-examples/2026-11-24/lbm-taylor-green/source-manifest.json": "b3970548ea98ed3f4d1f1e5813b12eadb6ebbfebb0c877a54cdaee2cf5902096",
          "code/validated-examples/2026-11-24/lbm-taylor-green/verification.json": "19eae401bd03c04f643579e45210cad612852b42c134573bbefe22582f1075c1",
          "code/validated-examples/2026-11-24/mhd-transport/atlas-mhd-transport-2026-11-24.zip": "54e5f9376beacf41338b3b810657bb4671dabef937d748bc96834e1e3b35f233",
          "code/validated-examples/2026-11-24/mhd-transport/cases.json": "351ec0540ab5aea5c75aebfd90c9800d7e7fc8eb742dbbd534d80f61437a3914",
          "code/validated-examples/2026-11-24/mhd-transport/results/result.json": "e2aa4b6fdced4ae24243459acffcdc20110481094b837c457fb434432df4da61",
          "code/validated-examples/2026-11-24/mhd-transport/source-manifest.json": "68138759230a5f1b1d874d7503c4932cd3e55dbdf8b0a3d192da53683d89bdd1",
          "code/validated-examples/2026-11-24/mhd-transport/verification.json": "ee680eda66d874deeabe27abfdb59958894a18be83445ed9f48c82f3080fa21e",
          "code/validated-examples/2026-11-24/radiation-geometry/atlas-radiation-geometry-2026-11-24.zip": "20a166a35e5e87275be4c1bcf12a31742b267ddc9f9a424a293852da53c672e0",
          "code/validated-examples/2026-11-24/radiation-geometry/cases.json": "297e1e3fd8ebf0bdd504faf9005f7ef58de0564ecbec7cb6405d2c3cca48f3a4",
          "code/validated-examples/2026-11-24/radiation-geometry/results/result.json": "4453e68f6a856f65097bbfe36a154b74f4437e99a217300e4c010176a3ee7aec",
          "code/validated-examples/2026-11-24/radiation-geometry/source-manifest.json": "83fec8d3ed8a7b56fe191624cb2222c8720db4553ee2c28f5302ee5da8754d13",
          "code/validated-examples/2026-11-24/radiation-geometry/verification.json": "d98432e748b5b009d442b3a2fc4becff23c20f43fc9c012cce7d6fe74931e4d9",
          "code/validated-examples/2026-11-24/radiation-scattering/atlas-radiation-scattering-2026-11-24.zip": "52323265fbea51e79d109b45acc8c4c69d210ac70a8f49ecac6d4fa1f16c33d9",
          "code/validated-examples/2026-11-24/radiation-scattering/cases.json": "b211e20e6d5d40c1f7d16070b4e111915d7385b03dea26da72ebc1ed744641ed",
          "code/validated-examples/2026-11-24/radiation-scattering/results/result.json": "7bfe8722dc42743a829debfb52222687f767cee18d1d2aeb9033adb4228e87b5",
          "code/validated-examples/2026-11-24/radiation-scattering/source-manifest.json": "030a887ec8ff157149733ec9707960cdd5459f7d125352f632cc4f6c05cf6def",
          "code/validated-examples/2026-11-24/radiation-scattering/verification.json": "7c1bfd3319d1743eb6de888b52c7e7498954761ffb8e8c3f2b6d5c6d3754011f",
          "code/validated-examples/2026-11-24/reverse-higher-ad/atlas-reverse-higher-ad-2026-11-24.zip": "9ba9d564393bf64d33ec79add1648082e72356335051da99f228e9b0ee5e850a",
          "code/validated-examples/2026-11-24/reverse-higher-ad/cases.json": "444d6805b5f8c87636e6bd1de91ae02ffa9ce3c8aaec7b501d5754e49e3395ca",
          "code/validated-examples/2026-11-24/reverse-higher-ad/results/result.json": "c7e23a2174d768b1bd95e1170e0e633efbec172c4e3cf3eab8e5f61d020d8374",
          "code/validated-examples/2026-11-24/reverse-higher-ad/source-manifest.json": "a6933b5568bf03c5306f25f74bc36435cee98f890bd8b30364390cbb3f0fefb5",
          "code/validated-examples/2026-11-24/reverse-higher-ad/verification.json": "1cb830974a5e0b4571ae3cec9219bddd4ca856a3f5c47130787daaf9ab81f641",
          "code/validated-examples/2026-11-24/steady-rk/atlas-steady-rk-2026-11-24.zip": "a6524122fbc92701504894dff03837587170c0f4d39ce50657d4d5a23d36d3d9",
          "code/validated-examples/2026-11-24/steady-rk/cases.json": "faced210cbcf6c1ef091d18f0af09b5c973a5e04ebb78e44e869071bce2c6e13",
          "code/validated-examples/2026-11-24/steady-rk/results/result.json": "304601760794cdec210ae729223b0d0a57d987a5cc7ddfd5da8323c86fac6e48",
          "code/validated-examples/2026-11-24/steady-rk/source-manifest.json": "05dd64c334156ee7ea2d10c47efa4d5822cfc3ba61ae3ad5867aeea3c6cad13c",
          "code/validated-examples/2026-11-24/steady-rk/verification.json": "037f6c02ee4b1a1ee5147e7340dfd3ed0599c9ae7b53a260479a214160ace43d",
          "code/validated-examples/2026-11-24/stochastic-accuracy/atlas-stochastic-accuracy-2026-11-24.zip": "6a6ecc012df95853e20b2aa6db2fcceb8fce216872805a2b285c1f123a1e9801",
          "code/validated-examples/2026-11-24/stochastic-accuracy/cases.json": "32bbca261339410393cdbaed888ab3b226374b7dc2b9308f0aaedf0c90cc52bb",
          "code/validated-examples/2026-11-24/stochastic-accuracy/results/result.json": "9322e0a28a62774d84e4f38504d05063d8e668e11599f4959aab186d06a38016",
          "code/validated-examples/2026-11-24/stochastic-accuracy/source-manifest.json": "996edb048ee701274828fcbac37f400c6da4748e926c51825f256e64a61b86b4",
          "code/validated-examples/2026-11-24/stochastic-accuracy/verification.json": "1bf7faf0bc801f9206bbfa6e0072f7f3af2aae809d7154aa77aabae11c3d31a1",
          "code/validated-examples/2026-11-24/stochastic-estimation/atlas-stochastic-estimation-2026-11-24.zip": "313b9cb048b46d4dedd13dc214b7eb25de4fb72af01e267fa69da7e460f81ec3",
          "code/validated-examples/2026-11-24/stochastic-estimation/cases.json": "ec2095c7748dec022e754e3f9898b510f2fd3955d82b52c116374a410c7f3f5a",
          "code/validated-examples/2026-11-24/stochastic-estimation/results/result.json": "267e0b0be6f4a5fbcb8b116837f670d8bfacf09f0a7cda25f8e97956dd180435",
          "code/validated-examples/2026-11-24/stochastic-estimation/source-manifest.json": "17ec6615e238e14afb92b67337262922ff12e299e9f5358457f16db7e6c81def",
          "code/validated-examples/2026-11-24/stochastic-estimation/verification.json": "04589e7e1285b60e3d327c5772d392405e04f5fc9623a0850b38c9eaa9478f90",
          "code/validated-examples/2026-11-25/approximation-controls/atlas-approximation-controls-2026-11-25.zip": "7dbadeb591e3329965c2ab5aa7f6025e5d8c18a438b7264460370ad64bdaf053",
          "code/validated-examples/2026-11-25/approximation-controls/cases.json": "5b422ab05c5f902f238be33541a72991228dae016b0a46fdeaed38df16873a4f",
          "code/validated-examples/2026-11-25/approximation-controls/results/result.json": "8db40827ec3c82334006c5dee9fab5bb0605045e396e580af75ea68c9e090259",
          "code/validated-examples/2026-11-25/approximation-controls/source-manifest.json": "42ed019623f85764b60e8599f22fd4dcc130ac3eadb71e36553a029ddc31f084",
          "code/validated-examples/2026-11-25/approximation-controls/verification.json": "4a492b3d14bd72ead4daa18b68d791fb9b58cc49c426b87c30ebf2b0d439f7ab",
          "code/validated-examples/2026-11-25/biology-ode-controls/atlas-biology-ode-controls-2026-11-25.zip": "b67232232a461e8ef0e24d522a3e40c9af64b8d90cd55c9657c955a92772b042",
          "code/validated-examples/2026-11-25/biology-ode-controls/cases.json": "ba2a1ca599d893f8460f853b712f407784d1b963ed2fac778193e275652225c0",
          "code/validated-examples/2026-11-25/biology-ode-controls/results/result.json": "104875b041a43542ec5d1500003da8f5986983816e27ce3b88971d11d7b63149",
          "code/validated-examples/2026-11-25/biology-ode-controls/source-manifest.json": "6b39422e0a480658f7435dbfff210ade94c3016ec5cc7cbfc55e54fff3215016",
          "code/validated-examples/2026-11-25/biology-ode-controls/verification.json": "b6106b16b00c01c4a8fa95e0fc44d8cddf2f41ae19973598df7aa5c4e8a3cef9",
          "code/validated-examples/2026-11-25/biology-space-controls/atlas-biology-space-controls-2026-11-25.zip": "8abffcd65c0fc14eb1a346dba17e70097e2dc8806b348e114fc449b4fe0e0419",
          "code/validated-examples/2026-11-25/biology-space-controls/cases.json": "9128ac9e123ac817a890e279433ec11d275c52b0e00b33575ca69d6b3d967a46",
          "code/validated-examples/2026-11-25/biology-space-controls/results/result.json": "090c187f89db9d05a2eb437eaf5e73b2dcf1e7600ef0163efd94bae4119cb6eb",
          "code/validated-examples/2026-11-25/biology-space-controls/source-manifest.json": "b9ebb71638b3f18fde2d5b32b8042016e0f33ac1daa42173937f957c3f65d0ab",
          "code/validated-examples/2026-11-25/biology-space-controls/verification.json": "2e7efea396ecd14287ef8fe8b7326d88c61955a6201431eda4dbaa09c26daed2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/ale_piston.py": "a0afb8cfc9372a8865ec1d73fef62cb5516eedc5bb5396f4f281ff5f671d2cae",
          "code/validated-examples/2026-11-25/continuum-particle-controls/gsph.py": "aa9d35837e97a772a46e9aa358f56f1ca9bc7b69e98e34d8626fc3e742bbf5e2",
          "code/validated-examples/2026-11-25/continuum-particle-controls/inputs.json": "5f49881f37b07c47f674979a4886e6da0421be06ddb6bb213ab7dfea6bf6e0f5",
          "code/validated-examples/2026-11-25/continuum-particle-controls/sphere.py": "b352773dd6418e04e3f44892cb3e89873f9d650153a0da0f7a04ada90d39b56b",
          "code/validated-examples/2026-11-25/quadrature-controls/atlas-quadrature-controls-2026-11-25.zip": "843f8394607db82a40af99a34785cce4f22e0f26f3b85d2375f121bcc9ebd6f4",
          "code/validated-examples/2026-11-25/quadrature-controls/cases.json": "f900a3245e2b6ae3b446e553a17f93b507444654bce72ffeb1003b95bc97446b",
          "code/validated-examples/2026-11-25/quadrature-controls/results/result.json": "08484664c27e9342f071c78695b31198775561ea8f39f663b6859665190ccede",
          "code/validated-examples/2026-11-25/quadrature-controls/source-manifest.json": "7742ff5dd15bd7b848464e4ada267e7d861825f961ea0e15a982be46e2b8708e",
          "code/validated-examples/2026-11-25/quadrature-controls/verification.json": "cfc7e98903ca8dcc5b11245f15d94b6711aa5ab7992ec29b2c9b291552b85e08",
          "code/validated-examples/2026-11-25/quantum-small/atlas-quantum-small-2026-11-25.zip": "b332d168c00bd46862a4b5a98e42054e1749e0b734318e96af0049ab9d255cfc",
          "code/validated-examples/2026-11-25/quantum-small/cases.json": "4db1de209977cdc525037ebb1221db185dae82c042f241e2b7277569b10674a4",
          "code/validated-examples/2026-11-25/quantum-small/results/result.json": "750fa3e7f3fe79a96aaacd46039bf00f18b7623d7c4b09035b3c850bfd5d2c20",
          "code/validated-examples/2026-11-25/quantum-small/source-manifest.json": "b13b8873c5f74ec3b1b25207ed145cf7ece1ceec2e0e254a9b7f18e93f73350c",
          "code/validated-examples/2026-11-25/quantum-small/verification.json": "f78f47618f7524ef69e2b96ed460f1d1e4636cf42775f1ae643e062dabf99dbe",
          "code/validated-examples/2026-11-25/small-models/atlas-small-models-2026-11-25.zip": "d341b8a90e0b6ade7c70760a2c32a9f3825a6b4e162b221c7cc95b10f3cd40c1",
          "code/validated-examples/2026-11-25/small-models/cases.json": "7da1b291ce84a8133573794574cb539f6d3c5512571cafa8f05a67ad1d6acabc",
          "code/validated-examples/2026-11-25/small-models/results/result.json": "2e0e830c2fa65aea6b67833b260cb617d794f41e4832eb8600db5fe8ab60c627",
          "code/validated-examples/2026-11-25/small-models/source-manifest.json": "20f3e16af0c6684b77e5a132e6d2ccd26f82de14203fdd9474d9bb4866e5914c",
          "code/validated-examples/2026-11-25/small-models/verification.json": "a134ed7650c468598c7222c994e2ae49a87c4584264269747c4bc2141a115145",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json": "8763d8bb27b77b5f014914065a50a49a2e2b2b552128ce4c595b6a391de17c32",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json": "6e64499f6bda68ad17ccc7402e49a7296b82d500174ce0eb238e0acd076cc45e",
          "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e",
          "code/validated-examples/2026-11-26/variable-eddington-controls/atlas-variable-eddington-controls-2026-11-26.zip": "00f72007e16701d4f41b587dc5b8bc3a158f2b6fac3f8b933aeacc3f7973f6bb",
          "code/validated-examples/2026-11-26/variable-eddington-controls/cases.json": "7492e8b233a3707cf64f7aed8b0e604bbde61665a97def6253073d9259fe02cf",
          "code/validated-examples/2026-11-26/variable-eddington-controls/results/result.json": "09320fe40bfd9afea94bebd59b881d7a356bc8f4c9e07833e94fd1483974ba4a",
          "code/validated-examples/2026-11-26/variable-eddington-controls/source-manifest.json": "8e35c943abc9fe9e5106e4fe0e2170508dabdacceb18ae97595690295ed3ca54",
          "code/validated-examples/2026-11-26/variable-eddington-controls/verification.json": "03a659dbc41042cf40f75128550eb233b3ffc91146db65ff479121ba626512f3",
          "code/validated-examples/2026-12-18/continuum-particle-controls/atlas-continuum-particle-controls-2026-12-18.zip": "ee30e4ddf4909e5440bdd19e682bd0d5313c18f3d5f838f296f7079e494180fd",
          "code/validated-examples/2026-12-18/continuum-particle-controls/cases.json": "8b4b8db859d0bb29a4c156beb7d02c5270776c460bed9e1796a409f3b1beb712",
          "code/validated-examples/2026-12-18/continuum-particle-controls/results/result.json": "cab002c93e01d997562f3c145e1aaddd6a2a8ce59a087d44e8bddc4679081bbf",
          "code/validated-examples/2026-12-18/continuum-particle-controls/source-manifest.json": "34fe86bffd6e438f32c8a8b6dcda360285c221b6afb685db0ffd206b46c0379f",
          "code/validated-examples/2026-12-18/continuum-particle-controls/verification.json": "edc6ecd8961703ac431cc158468da11cc034bc6f7dc61b56dd8f2f03f67b2638",
          "scripts/atlas_terminology.py": "3abe65776c82d3f0c3fd01396ad9efb799ebba3515b50fe7844db0f01778779c"
        },
        "summary": {
          "en": "Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations.",
          "ja": "異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。"
        },
        "title": {
          "en": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
          "ja": "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/csvr-langevin-harmonic/",
        "validation": {
          "en": "Check canonical Gaussian/Gamma distributions and K/U/H means/variances. For finite steps, compare the Verlet-shadow position variance T/[omega²(1−h² omega²/4)] and momentum variance T against a separately constructed Lyapunov solution. Deterministic biases at h=0.2/0.1/0.05 establish second order. Check Langevin q,p,K,H correlations against independent discrete propagation; report CSVR correlations with independent-replica standard errors and tau/h dependence.",
          "ja": "正準Gaussian・Gamma分布とK/U/Hの平均・分散を照合。有限刻みではVerletのshadow二次形式を使い、位置分散T/[ω²(1−h²ω²/4)]、運動量分散Tを別導出したLyapunov解と比較します。h=0.2/0.1/0.05の決定論的偏りで2次性を確認。Langevinのq,p,K,H相関は独立の離散伝播と照合し、CSVRの相関は独立複製の標準誤差とτ・h依存を表示します。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000078",
      "NMA-S-000079",
      "nma-method-langevin-thermostat",
      "nma-method-stochastic-velocity-rescaling"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/cases/20",
        "record_sha256": "c6c2cbd99e2aa2ada20dac7a3730725d96e4fb109e192f44e77961c71846c5b9",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-thermostats/#csvr-langevin-harmonic",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostats/#csvr-langevin-harmonic"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. m=kB=T=1, omega=(1,1.7), Nf=2. tau=0.25/1, h=0.1/0.05. Evolve 8192 canonically initialized replicas and a separate 4096-replica ensemble with q,p scaled by 1.4 to t=20. Correlation lags are 0/0.5/1/2/4.",
  "developed_by": [
    "Hiroshi Koyama (NaN metadata)"
  ],
  "extension": {
    "accessibility": {
      "access": {
        "current_location": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      },
      "access_policy": {
        "access_level": "Open"
      }
    },
    "citation": {
      "scope": "Metadata entry; underlying sources retain their own authorship and citations.",
      "title": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000026"
    },
    "coverage": "Resource metadata for case csvr-langevin-harmonic. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000026.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000026-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. m=kB=T=1, omega=(1,1.7), Nf=2. tau=0.25/1, h=0.1/0.05. Evolve 8192 canonically initialized replicas and a separate 4096-replica ensemble with q,p scaled by 1.4 to t=20. Correlation lags are 0/0.5/1/2/4.",
        "keywords": [
          "case",
          "csvr-langevin-harmonic",
          "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関",
          "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
          "stochastic-velocity-rescaling",
          "langevin-thermostat",
          "NMA-C-000026"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
        "primary_id": {
          "type": "url",
          "value": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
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
  "id": "NMA-C-000026",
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
    "case",
    "csvr-langevin-harmonic",
    "CSVRとLangevin：調和2自由度の分布・揺らぎ・相関",
    "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
    "stochastic-velocity-rescaling",
    "langevin-thermostat",
    "NMA-C-000026"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000026",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000078",
      "target_label": "Langevin thermostat: canonical distributions, timestep bias and correlation",
      "type": "references"
    },
    {
      "target": "NMA-S-000079",
      "target_label": "CSVR and Langevin: distributions, fluctuations and correlations",
      "type": "references"
    },
    {
      "target": "nma-method-langevin-thermostat",
      "target_label": "Langevin thermostat",
      "type": "references"
    },
    {
      "target": "nma-method-stochastic-velocity-rescaling",
      "target_label": "Stochastic velocity rescaling (CSVR)",
      "type": "references"
    }
  ],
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

# CSVR versus Langevin: distributions, fluctuations and correlations of two harmonic modes

Metadata record describing an atlas case resource. Compare global CSVR with local Langevin on two nondegenerate modes using the same OBABO splitting. Record position, momentum, temperature and total-energy distributions, fluctuations and correlations. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. m=kB=T=1, omega=(1,1.7), Nf=2. tau=0.25/1, h=0.1/0.05. Evolve 8192 canonically initialized replicas and a separate 4096-replica ensemble with q,p scaled by 1.4 to t=20. Correlation lags are 0/0.5/1/2/4.

## Identity and scope

- Card ID: NMA-C-000026
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/20
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

CSVRとLangevin：調和2自由度の分布・揺らぎ・相関

異なる周波数を持つ2自由度でglobal CSVRとlocal Langevinを同じOBABO分割で比較。位置・運動量・温度・全エネルギーの分布、揺らぎ、相関を記録します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000078 — Langevin thermostat: canonical distributions, timestep bias and correlation
- NMA-S-000079 — CSVR and Langevin: distributions, fluctuations and correlations
- nma-method-langevin-thermostat — Langevin thermostat
- nma-method-stochastic-velocity-rescaling — Stochastic velocity rescaling (CSVR)
