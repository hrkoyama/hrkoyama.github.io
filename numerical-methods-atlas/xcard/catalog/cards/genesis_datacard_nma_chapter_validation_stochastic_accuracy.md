---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Weak/strong SDE errors and sampling uncertainty\". Linked methods: Stochastic differential equations. Linked equations: Scalar Ito diffusion: GBM and OU; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Scalar SDEs with deterministic initial states. Separate weak moment bias,strong errors on shared Brownian paths and finite-sample MCSE. OU is a related bath-component check,not the full harmonic Langevin system. Linked references: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; GBM weak bias and Monte Carlo error — references and checks; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; OU weak moments with joint Brownian coupling — references and checks; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths — references and checks; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths — references and comparison conditions; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions; OU weak moments with joint Brownian coupling. Scope of linked resources: Analytic reference dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Linked code: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths — code and validation status. Scope of linked resources: Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE. Linked figures: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths; Langevin thermostat: canonical distributions, timestep bias and correlation. Scope of linked resources: The saved validation figure for this execution itself."
    },
    "discovery_description_sources": [
      "/atlas/name",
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
    "legacy_id": "validation-stochastic-accuracy",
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
      "en": "Weak/strong SDE errors and sampling uncertainty",
      "ja": "SDEの弱誤差・強誤差と標本誤差"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-stochastic-accuracy. See the original record for evidence and limitations."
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
        "id": "validation-stochastic-accuracy",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "gbm-weak-moments",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "GBM weak bias and Monte Carlo error",
                  "ja": "GBMのweak誤差とMonte Carlo標準誤差"
                },
                "note": {
                  "en": "Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE.",
                  "ja": "連続真値、離散EM期待値、同一経路差とMCSEを分離する固定入力です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-weak-moments/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-weak-moments/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "ou-weak-moments",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "note": {
                  "en": "Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE.",
                  "ja": "連続真値、離散EM期待値、同一経路差とMCSEを分離する固定入力です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "gbm-milstein-strong",
                "method_ids": [
                  "sde"
                ],
                "name": {
                  "en": "Milstein and EM on identical Brownian paths",
                  "ja": "同じBrownian経路のMilstein・EM strong比較"
                },
                "note": {
                  "en": "Compare compensated Milstein and EM endpoint L2RMS against exact endpoints and finite-moment identities.",
                  "ja": "補償項を持つMilsteinとEMの終端L2 RMSを、厳密端点と有限モーメントから検査。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=ja"
                }
              },
              {
                "availability": "source",
                "context_chapter_id": "validation-stochastic-accuracy",
                "id": "problem-gbm-sde",
                "name": {
                  "en": "Itô SDE: strong convergence with coupled Brownian paths — code and validation status",
                  "ja": "Itô SDE：共有Brown運動による強収束：コード・検証状況"
                },
                "note": {
                  "en": "Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty. Inspect the corresponding public checks and distribution conditions.",
                  "ja": "解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。 対応する公開検査と配布版の条件を確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=en#code-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=ja#code-ja"
                }
              }
            ],
            "equations": [
              {
                "id": "scalar-ito-diffusion",
                "name": {
                  "en": "Scalar Ito diffusion: GBM and OU",
                  "ja": "スカラーItô拡散：GBMとOU"
                },
                "note": {
                  "en": "Scalar SDEs with deterministic initial states. Separate weak moment bias,strong errors on shared Brownian paths and finite-sample MCSE. OU is a related bath-component check,not the full harmonic Langevin system.",
                  "ja": "決定論的初期値のスカラーSDE。平均・二次モーメントの弱誤差、共有Brown運動での強誤差、有限標本のMCSEを分けます。OUは調和Langevin系の浴成分に関連する追加検査です。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#scalar-ito-diffusion-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#scalar-ito-diffusion-ja"
                }
              },
              {
                "id": "formulation-gbm-weak-moments",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Aggregate fixed fine Gaussian blocks;reuse one exact terminal array. OUexact kicks use the correct jointly sampled integral with independent bridge noise. Different floating reduction orders need not be bit identical.",
                  "ja": "fine Gaussian増分を固定block和で集約し、厳密端点1配列を全刻みで共有。OUの厳密積分はdWとの共分散を保つ独立bridge正規変数から構成。異なる加算順の和のbit一致は主張しません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-weak-moments/?lang=en#gbm-weak-moments-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-weak-moments/?lang=ja#gbm-weak-moments-ja-algorithm"
                }
              },
              {
                "id": "formulation-ou-weak-moments",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Aggregate fixed fine Gaussian blocks;reuse one exact terminal array. OUexact kicks use the correct jointly sampled integral with independent bridge noise. Different floating reduction orders need not be bit identical.",
                  "ja": "fine Gaussian増分を固定block和で集約し、厳密端点1配列を全刻みで共有。OUの厳密積分はdWとの共分散を保つ独立bridge正規変数から構成。異なる加算順の和のbit一致は主張しません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=en#ou-weak-moments-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=ja#ou-weak-moments-ja-algorithm"
                }
              },
              {
                "id": "formulation-gbm-milstein-strong",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Milstein adds.5sigma²X(dW²-h). All methods/levels share the fine driver and one exact terminal array. No state repair.",
                  "ja": "Milsteinは.5σ²X(dW²-h)を追加。全法・刻みでfine driverと厳密端点1配列を共有。負状態を修復しません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=en#gbm-milstein-strong-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=ja#gbm-milstein-strong-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "gbm-weak-moments",
                "image": {
                  "caption": {
                    "en": "GBM weak bias and Monte Carlo error: saved validation figure for this execution.",
                    "ja": "GBMのweak誤差とMonte Carlo標準誤差：この実行例の保存済み検証図。"
                  },
                  "height": 600,
                  "kind": "case-validation",
                  "sha256": "42bb47be2ff7b39fe649775364a1319e035c89c81fc9d9d08701e442ffbf09ea",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments.png",
                  "width": 1500
                },
                "name": {
                  "en": "GBM weak bias and Monte Carlo error",
                  "ja": "GBMのweak誤差とMonte Carlo標準誤差"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "gbm-sde",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-weak-moments.png"
                }
              },
              {
                "id": "ou-weak-moments",
                "image": {
                  "caption": {
                    "en": "OU weak moments with joint Brownian coupling: saved validation figure for this execution.",
                    "ja": "OUのweakモーメントと同時Brownian結合：この実行例の保存済み検証図。"
                  },
                  "height": 600,
                  "kind": "case-validation",
                  "sha256": "bc9f1e1e4b9a8eec3a6a6acb8891876ea642627046bd2395f07d63453762569a",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments.png",
                  "width": 1500
                },
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "langevin-harmonic",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/ou-weak-moments.png"
                }
              },
              {
                "id": "gbm-milstein-strong",
                "image": {
                  "caption": {
                    "en": "Milstein and EM on identical Brownian paths: saved validation figure for this execution.",
                    "ja": "同じBrownian経路のMilstein・EM strong比較：この実行例の保存済み検証図。"
                  },
                  "height": 600,
                  "kind": "case-validation",
                  "sha256": "c685eb0739e84174bb27422cd121b765cd3b9c7997b9a6d7a244bfb2bd3061f1",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong.png",
                  "width": 1500
                },
                "name": {
                  "en": "Milstein and EM on identical Brownian paths",
                  "ja": "同じBrownian経路のMilstein・EM strong比較"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "gbm-sde",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-accuracy/results/gbm-milstein-strong.png"
                }
              },
              {
                "context_chapter_id": "validation-stochastic-accuracy",
                "id": "gbm-sde",
                "image": {
                  "caption": {
                    "en": "The same public fixed-input calculation. Shows solutions, analytic/independent references or errors; numerical criteria and CSV are linked in the execution entry.",
                    "ja": "公開した固定入力と同じ計算結果。解・解析参照または独立参照・誤差を図示。数値条件とCSVを実行ページに保存。"
                  },
                  "height": 570,
                  "sha256": "461bf8078b5c177d33dd8242126da6ede72e71f9a190478c636b61aff3308c05",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/model-benchmarks/2026-11-22/results/gbm-sde/preview.png",
                  "width": 960
                },
                "name": {
                  "en": "Itô SDE: strong convergence with coupled Brownian paths",
                  "ja": "Itô SDE：共有Brown運動による強収束"
                },
                "note": {
                  "en": "Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=ja"
                }
              },
              {
                "context_chapter_id": "validation-stochastic-accuracy",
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
                },
                "note": {
                  "en": "Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty. Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。 テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=ja"
                }
              }
            ],
            "methods": [
              {
                "id": "sde",
                "name": {
                  "en": "Stochastic differential equations",
                  "ja": "確率微分方程式"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sde/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/sde/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "gbm-weak-moments",
                "name": {
                  "en": "GBM weak bias and Monte Carlo error",
                  "ja": "GBMのweak誤差とMonte Carlo標準誤差"
                },
                "note": {
                  "en": "Analytic reference dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析解 dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gbm-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gbm-weak-moments-ja"
                }
              },
              {
                "id": "ou-weak-moments",
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "note": {
                  "en": "Analytic reference dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析解 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ou-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ou-weak-moments-ja"
                }
              },
              {
                "id": "gbm-milstein-strong",
                "name": {
                  "en": "Milstein and EM on identical Brownian paths",
                  "ja": "同じBrownian経路のMilstein・EM strong比較"
                },
                "note": {
                  "en": "Analytic reference ExistingGBMparametersmu.15,sigma.4,X0=T1;4seeds×8192paths;16/32/64/128steps.",
                  "ja": "解析解 既存GBMと同じμ=.15,σ=.4,X0=T=1。4seed×8192経路、16/32/64/128刻み。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gbm-milstein-strong-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gbm-milstein-strong-ja"
                }
              },
              {
                "id": "validation-gbm-weak-moments",
                "name": {
                  "en": "GBM weak bias and Monte Carlo error — references and checks",
                  "ja": "GBMのweak誤差とMonte Carlo標準誤差：参照・検証"
                },
                "note": {
                  "en": "Before paths qualify Decimal80/120,independent GH/OUcovariance integrals and paired-variance allocation. Gate5MCSE calibration,MCSE precision,fixed three-level weak rate and final-two-level3SE resolution. Coverage is descriptive over32batches against discrete truth.",
                  "ja": "軌道前にDecimal80/120・独立GH/OU共分散積分とpaired分散による標本解像を資格。各モーメントの5MCSE校正、MCSE精度、固定3段weak率、最後2段の3SE解像を判定。区間の被覆は離散真値に対する有限32反復の記述値。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-weak-moments/?lang=en#gbm-weak-moments-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-weak-moments/?lang=ja#gbm-weak-moments-ja-validation"
                }
              },
              {
                "context_execution_id": "gbm-weak-moments",
                "id": "gbm-weak-moments",
                "name": {
                  "en": "GBM weak bias and Monte Carlo error",
                  "ja": "GBMのweak誤差とMonte Carlo標準誤差"
                },
                "note": {
                  "en": "Analytic reference dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析解 dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。 dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gbm-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gbm-weak-moments-ja"
                }
              },
              {
                "context_execution_id": "gbm-weak-moments",
                "id": "gbm-milstein-strong",
                "name": {
                  "en": "Milstein and EM on identical Brownian paths",
                  "ja": "同じBrownian経路のMilstein・EM strong比較"
                },
                "note": {
                  "en": "Analytic reference ExistingGBMparametersmu.15,sigma.4,X0=T1;4seeds×8192paths;16/32/64/128steps. ExistingGBMparametersmu.15,sigma.4,X0=T1;4seeds×8192paths;16/32/64/128steps.",
                  "ja": "解析解 既存GBMと同じμ=.15,σ=.4,X0=T=1。4seed×8192経路、16/32/64/128刻み。 既存GBMと同じμ=.15,σ=.4,X0=T=1。4seed×8192経路、16/32/64/128刻み。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gbm-milstein-strong-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gbm-milstein-strong-ja"
                }
              },
              {
                "id": "validation-ou-weak-moments",
                "name": {
                  "en": "OU weak moments with joint Brownian coupling — references and checks",
                  "ja": "OUのweakモーメントと同時Brownian結合：参照・検証"
                },
                "note": {
                  "en": "Before paths qualify Decimal80/120,independent GH/OUcovariance integrals and paired-variance allocation. Gate5MCSE calibration,MCSE precision,fixed three-level weak rate and final-two-level3SE resolution. Coverage is descriptive over32batches against discrete truth.",
                  "ja": "軌道前にDecimal80/120・独立GH/OU共分散積分とpaired分散による標本解像を資格。各モーメントの5MCSE校正、MCSE精度、固定3段weak率、最後2段の3SE解像を判定。区間の被覆は離散真値に対する有限32反復の記述値。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=en#ou-weak-moments-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/ou-weak-moments/?lang=ja#ou-weak-moments-ja-validation"
                }
              },
              {
                "context_execution_id": "ou-weak-moments",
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
                "id": "validation-gbm-milstein-strong",
                "name": {
                  "en": "Milstein and EM on identical Brownian paths — references and checks",
                  "ja": "同じBrownian経路のMilstein・EM strong比較：参照・検証"
                },
                "note": {
                  "en": "Qualify cancellation-prone analytic MSE by Decimal80/120and independent one-step GH. Gate squared-error5SE calibration,fixed-three-level RMS rates and finest advantage.64paired path-block jackknife describes slope uncertainty.",
                  "ja": "相殺を含む解析MSEをDecimal80/120と独立1step GHで資格。二乗誤差の5SE校正、固定3段RMS率、最細段の優位性を判定。相関を保つ64pathblock jackknifeで率の不確実性を記述。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=en#gbm-milstein-strong-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/gbm-milstein-strong/?lang=ja#gbm-milstein-strong-ja-validation"
                }
              },
              {
                "context_execution_id": "gbm-milstein-strong",
                "id": "gbm-weak-moments",
                "name": {
                  "en": "GBM weak bias and Monte Carlo error",
                  "ja": "GBMのweak誤差とMonte Carlo標準誤差"
                },
                "note": {
                  "en": "Analytic reference dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析解 dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。 dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gbm-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gbm-weak-moments-ja"
                }
              },
              {
                "context_execution_id": "gbm-milstein-strong",
                "id": "gbm-milstein-strong",
                "name": {
                  "en": "Milstein and EM on identical Brownian paths",
                  "ja": "同じBrownian経路のMilstein・EM strong比較"
                },
                "note": {
                  "en": "Analytic reference ExistingGBMparametersmu.15,sigma.4,X0=T1;4seeds×8192paths;16/32/64/128steps. ExistingGBMparametersmu.15,sigma.4,X0=T1;4seeds×8192paths;16/32/64/128steps.",
                  "ja": "解析解 既存GBMと同じμ=.15,σ=.4,X0=T=1。4seed×8192経路、16/32/64/128刻み。 既存GBMと同じμ=.15,σ=.4,X0=T=1。4seed×8192経路、16/32/64/128刻み。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gbm-milstein-strong-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gbm-milstein-strong-ja"
                }
              },
              {
                "context_chapter_id": "validation-stochastic-accuracy",
                "id": "problem-gbm-sde",
                "name": {
                  "en": "Itô SDE: strong convergence with coupled Brownian paths — references and comparison conditions",
                  "ja": "Itô SDE：共有Brown運動による強収束：参照・比較条件"
                },
                "note": {
                  "en": "Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty. Couple geometric Brownian motion to its analytic Itô solution using the same Brownian increments to check strong convergence and moments, separately from deterministic ODE exactness.",
                  "ja": "解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。 幾何Brown運動の解析的なItô解を同じBrown増分で結び、強収束とモーメントを確認します。決定論ODEの厳密解とは区別します。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/gbm-sde/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-stochastic-accuracy",
                "context_problem_id": "gbm-sde",
                "id": "gbm-weak-moments",
                "name": {
                  "en": "GBM weak bias and Monte Carlo error",
                  "ja": "GBMのweak誤差とMonte Carlo標準誤差"
                },
                "note": {
                  "en": "Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty. Analytic reference dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。 解析解 dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。 dX=.5Xdt+.4XdW,X0=1。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gbm-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gbm-weak-moments-ja"
                }
              },
              {
                "context_chapter_id": "validation-stochastic-accuracy",
                "context_problem_id": "gbm-sde",
                "id": "gbm-milstein-strong",
                "name": {
                  "en": "Milstein and EM on identical Brownian paths",
                  "ja": "同じBrownian経路のMilstein・EM strong比較"
                },
                "note": {
                  "en": "Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty. Analytic reference ExistingGBMparametersmu.15,sigma.4,X0=T1;4seeds×8192paths;16/32/64/128steps. ExistingGBMparametersmu.15,sigma.4,X0=T1;4seeds×8192paths;16/32/64/128steps.",
                  "ja": "解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。 解析解 既存GBMと同じμ=.15,σ=.4,X0=T=1。4seed×8192経路、16/32/64/128刻み。 既存GBMと同じμ=.15,σ=.4,X0=T=1。4seed×8192経路、16/32/64/128刻み。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-gbm-milstein-strong-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-gbm-milstein-strong-ja"
                }
              },
              {
                "context_chapter_id": "validation-stochastic-accuracy",
                "id": "problem-langevin-harmonic",
                "name": {
                  "en": "Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions",
                  "ja": "Langevin温度制御：正準分布・刻み偏り・時間相関：参照・比較条件"
                },
                "note": {
                  "en": "Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty. Use analytic canonical-distribution, moment and correlation standards for the harmonic potential to check timestep bias, separately from frictionless, noiseless harmonic trajectories.",
                  "ja": "解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。 調和ポテンシャルの正準分布・モーメントと相関の解析基準を使い、刻み幅バイアスを確認します。摩擦・雑音を持たない調和軌道とは区別します。"
                },
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/langevin-harmonic/?lang=ja#references-ja"
                }
              },
              {
                "context_chapter_id": "validation-stochastic-accuracy",
                "context_problem_id": "langevin-harmonic",
                "id": "ou-weak-moments",
                "name": {
                  "en": "OU weak moments with joint Brownian coupling",
                  "ja": "OUのweakモーメントと同時Brownian結合"
                },
                "note": {
                  "en": "Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty. Analytic reference dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. dX=1.5(.2-X)dt+.8dW,X0=.7;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping.",
                  "ja": "解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。 解析解 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。 dX=1.5(.2-X)dt+.8dW,X0=.7。無次元T=1、8/16/32/64刻み、独立32seed×1024経路。状態軸に境界・clipなし。"
                },
                "reference_kind": "analytic",
                "relation": "related-model",
                "role": "related",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-ou-weak-moments-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-ou-weak-moments-ja"
                }
              }
            ]
          },
          "id": "validation-stochastic-accuracy",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Use analytic moments and shared Brownian paths to separate weak/strong SDE errors from finite-sample uncertainty.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 解析モーメントと共有Brown運動を使い、SDEの弱誤差・強誤差と有限標本の不確かさを分けます。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-stochastic-accuracy/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-stochastic-accuracy/"
        },
        "title": {
          "en": "Weak/strong SDE errors and sampling uncertainty",
          "ja": "SDEの弱誤差・強誤差と標本誤差"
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
        "pointer": "/chapters/validation-stochastic-accuracy",
        "record_sha256": "bc1324b248f3d9cd95ba445164d9b161a3d96430f3cbadbc563c85d20ef49d85",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-stochastic-accuracy/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-stochastic-accuracy/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Weak/strong SDE errors and sampling uncertainty\". Linked methods: Stochastic differential equations. Linked equations: Scalar Ito diffusion: GBM and OU; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Scalar SDEs with deterministic initial states. Separate weak moment bias,strong errors on shared Brownian paths and finite-sample MCSE. OU is a related bath-component check,not the full harmonic Langevin system. Linked references: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; GBM weak bias and Monte Carlo error — references and checks; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; OU weak moments with joint Brownian coupling — references and checks; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths — references and checks; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths — references and comparison conditions; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions; OU weak moments with joint Brownian coupling. Scope of linked resources: Analytic reference dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Linked code: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths — code and validation status. Scope of linked resources: Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE. Linked figures: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths; Langevin thermostat: canonical distributions, timestep bias and correlation. Scope of linked resources: The saved validation figure for this execution itself.",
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
      "title": "Weak/strong SDE errors and sampling uncertainty",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-stochastic-accuracy"
    },
    "coverage": "Resource metadata for chapter validation-stochastic-accuracy. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_stochastic_accuracy.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-stochastic-accuracy-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Weak/strong SDE errors and sampling uncertainty\". Linked methods: Stochastic differential equations. Linked equations: Scalar Ito diffusion: GBM and OU; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Scalar SDEs with deterministic initial states. Separate weak moment bias,strong errors on shared Brownian paths and finite-sample MCSE. OU is a related bath-component check,not the full harmonic Langevin system. Linked references: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; GBM weak bias and Monte Carlo error — references and checks; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; OU weak moments with joint Brownian coupling — references and checks; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths — references and checks; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths — references and comparison conditions; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions; OU weak moments with joint Brownian coupling. Scope of linked resources: Analytic reference dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Linked code: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths — code and validation status. Scope of linked resources: Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE. Linked figures: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths; Langevin thermostat: canonical distributions, timestep bias and correlation. Scope of linked resources: The saved validation figure for this execution itself.",
        "keywords": [
          "chapter",
          "validation-stochastic-accuracy",
          "SDEの弱誤差・強誤差と標本誤差",
          "Weak/strong SDE errors and sampling uncertainty",
          "nma-chapter-validation-stochastic-accuracy"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Weak/strong SDE errors and sampling uncertainty",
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
  "id": "nma-chapter-validation-stochastic-accuracy",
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
    "validation-stochastic-accuracy",
    "SDEの弱誤差・強誤差と標本誤差",
    "Weak/strong SDE errors and sampling uncertainty",
    "nma-chapter-validation-stochastic-accuracy"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Weak/strong SDE errors and sampling uncertainty",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-stochastic-accuracy",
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

# Weak/strong SDE errors and sampling uncertainty

NaN metadata entry for the chapter "Weak/strong SDE errors and sampling uncertainty". Linked methods: Stochastic differential equations. Linked equations: Scalar Ito diffusion: GBM and OU; This execution’s formulation and conditions; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Scalar SDEs with deterministic initial states. Separate weak moment bias,strong errors on shared Brownian paths and finite-sample MCSE. OU is a related bath-component check,not the full harmonic Langevin system. Linked references: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; GBM weak bias and Monte Carlo error — references and checks; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; OU weak moments with joint Brownian coupling — references and checks; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths — references and checks; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths — references and comparison conditions; GBM weak bias and Monte Carlo error; Milstein and EM on identical Brownian paths; Langevin thermostat: canonical distributions, timestep bias and correlation — references and comparison conditions; OU weak moments with joint Brownian coupling. Scope of linked resources: Analytic reference dX=.5Xdt+.4XdW,X0=1;dimensionlessT1;8/16/32/64steps;32independent seeds×1024paths. Unbounded state,no clipping. Linked code: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths — code and validation status. Scope of linked resources: Separate continuous truth,exact discrete EM expectation,paired-path weak difference and MCSE. Linked figures: GBM weak bias and Monte Carlo error; OU weak moments with joint Brownian coupling; Milstein and EM on identical Brownian paths; Itô SDE: strong convergence with coupled Brownian paths; Langevin thermostat: canonical distributions, timestep bias and correlation. Scope of linked resources: The saved validation figure for this execution itself.

## Identity and scope

- Card ID: nma-chapter-validation-stochastic-accuracy
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-stochastic-accuracy
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

SDEの弱誤差・強誤差と標本誤差



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
