---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Importance sampling and correlated-Gaussian diagnostics\". Linked methods: Monte Carlo integration; Markov-chain Monte Carlo / MCMC; Monte Carlo integration; Markov-chain Monte Carlo / MCMC. Scope of linked resources: Ordinary mean ofY=1(X>a)exp(-aX+a²/2),without random weight normalization or proposal tuning. Retain direct zero-hit counts with Clopper-Pearson intervals. Linked equations: Gaussian probability measures: tails and correlated targets; Gaussian probability measures: tails and correlated targets; Gaussian probability measures: tails and correlated targets; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: A probability-density/integration model. Separate ordinary importance weights/known-variance intervals and observable-specific2D Gaussian diagnostics; no physical-time or universal MCMC-convergence claim. Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Linked references: Ordinary importance sampling of a normal rare tail — references and comparison conditions; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian — references and comparison conditions; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail — references and checks; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian — references and checks; Joint target and MCSE for a correlated bivariate Gaussian. Scope of linked resources: Qualify moments1..4 by independent positive quadrature. Gate known-variance5SE,batch variance,analytic variance reduction and omitted-weight negative control. Report known-variance normal95IScoverage separately for64trials per threshold/prefix. Scope of linked resources: Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics. Linked figures: Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-stochastic-estimation",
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
      "en": "Importance sampling and correlated-Gaussian diagnostics",
      "ja": "重要度サンプリングと相関Gaussian診断"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-stochastic-estimation. See the original record for evidence and limitations."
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
        "id": "validation-stochastic-estimation",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "normal-tail-importance",
                "method_ids": [
                  "monte-carlo"
                ],
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail",
                  "ja": "正規稀少尾の通常importance sampling"
                },
                "note": {
                  "en": "Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics.",
                  "ja": "通常の尤度比平均を解析モーメント・独立seed分散・有限被覆診断で確認。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "correlated-gaussian-mcmc",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE"
                },
                "note": {
                  "en": "Test actual2D MH paths against known joint moments and same-data ArviZ diagnostics.",
                  "ja": "実2D MH軌道を既知のjointモーメントと同一データArviZ診断で検査。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "context_problem_id": "normal-tail-importance",
                "id": "gaussian-probability-model",
                "name": {
                  "en": "Gaussian probability measures: tails and correlated targets",
                  "ja": "Gaussian確率測度：尾確率と相関標的"
                },
                "note": {
                  "en": "A probability-density/integration model. Separate ordinary importance weights/known-variance intervals and observable-specific2D Gaussian diagnostics; no physical-time or universal MCMC-convergence claim. Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes.",
                  "ja": "確率密度と積分のモデル。通常の重要度重みと既知分散の区間、2D相関Gaussianの量別診断を区別し、物理時間発展や一般のMCMC収束保証とは扱いません。 標準正規尾a=3/6、proposal=N(a,1)、64独立seed、N=2048/8192の固定prefix。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#gaussian-probability-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#gaussian-probability-model-ja"
                }
              },
              {
                "context_problem_id": "correlated-gaussian-mcmc",
                "id": "gaussian-probability-model",
                "name": {
                  "en": "Gaussian probability measures: tails and correlated targets",
                  "ja": "Gaussian確率測度：尾確率と相関標的"
                },
                "note": {
                  "en": "A probability-density/integration model. Separate ordinary importance weights/known-variance intervals and observable-specific2D Gaussian diagnostics; no physical-time or universal MCMC-convergence claim. Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation.",
                  "ja": "確率密度と積分のモデル。通常の重要度重みと既知分散の区間、2D相関Gaussianの量別診断を区別し、物理時間発展や一般のMCMC収束保証とは扱いません。 平均(1,-1)、相関.95・対角分散1。4独立chainset×4chain、burn1024/draw8192、prefix2048/8192。固定.9Lzと.25z、適応なし。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#gaussian-probability-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#gaussian-probability-model-ja"
                }
              },
              {
                "id": "gaussian-probability-model",
                "name": {
                  "en": "Gaussian probability measures: tails and correlated targets",
                  "ja": "Gaussian確率測度：尾確率と相関標的"
                },
                "note": {
                  "en": "A probability-density/integration model. Separate ordinary importance weights/known-variance intervals and observable-specific2D Gaussian diagnostics; no physical-time or universal MCMC-convergence claim.",
                  "ja": "確率密度と積分のモデル。通常の重要度重みと既知分散の区間、2D相関Gaussianの量別診断を区別し、物理時間発展や一般のMCMC収束保証とは扱いません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#gaussian-probability-model-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#gaussian-probability-model-ja"
                }
              },
              {
                "id": "formulation-normal-tail-importance",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Ordinary mean ofY=1(X>a)exp(-aX+a²/2),without random weight normalization or proposal tuning. Retain direct zero-hit counts with Clopper-Pearson intervals.",
                  "ja": "Y=1(X>a)exp(-aX+a²/2)の通常平均。ランダムな重み総和で割らず、proposal調整なし。直接MCの無hitは0のまま保存しCP区間を付けます。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=en#normal-tail-importance-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=ja#normal-tail-importance-ja-algorithm"
                }
              },
              {
                "id": "formulation-correlated-gaussian-mcmc",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Symmetric random-walk MH retains rejected states. Compute original-scale meanESS/MCSE separately for8observables;rank bulkESS is not substituted.",
                  "ja": "対称random-walk MH、拒否状態も保持。8観測量それぞれのoriginal-scale meanESS/MCSEを計算し、rankbulkESSを流用しません。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=en#correlated-gaussian-mcmc-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=ja#correlated-gaussian-mcmc-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "normal-tail-importance",
                "image": {
                  "caption": {
                    "en": "Distribution and error diagnostics from actual saved data;sample/time axes are distinguished from spatial dimensions.",
                    "ja": "保存した実データ由来の分布・誤差診断。空間次元と標本/時間軸を区別します。"
                  },
                  "height": 440,
                  "sha256": "bb43d99a5fddd23605e1a9c5c757f6ef0119a6b6dac33b8224ac153bf718fba4",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance-preview.png",
                  "width": 1100
                },
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail",
                  "ja": "正規稀少尾の通常importance sampling"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/normal-tail-importance/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/normal-tail-importance/?lang=ja"
                }
              },
              {
                "id": "correlated-gaussian-mcmc",
                "image": {
                  "caption": {
                    "en": "Distribution and error diagnostics from actual saved data;sample/time axes are distinguished from spatial dimensions.",
                    "ja": "保存した実データ由来の分布・誤差診断。空間次元と標本/時間軸を区別します。"
                  },
                  "height": 440,
                  "sha256": "323b66d08f2a80a174e615b964a416ca79065d6849e60a09b6494dbc7bb9aff6",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc-preview.png",
                  "width": 1100
                },
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/correlated-gaussian-mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/correlated-gaussian-mcmc/?lang=ja"
                }
              },
              {
                "id": "normal-tail-importance",
                "image": {
                  "caption": {
                    "en": "Ordinary importance sampling of a normal rare tail: saved validation figure for this execution.",
                    "ja": "正規稀少尾の通常importance sampling：この実行例の保存済み検証図。"
                  },
                  "height": 600,
                  "kind": "case-validation",
                  "sha256": "4e91eb3f42e994cdf26844cbd3fd7188f3397fe0d889a8477786a49440b5fac8",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance.png",
                  "width": 1500
                },
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail",
                  "ja": "正規稀少尾の通常importance sampling"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "normal-tail-importance",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/normal-tail-importance.png"
                }
              },
              {
                "id": "correlated-gaussian-mcmc",
                "image": {
                  "caption": {
                    "en": "Joint target and MCSE for a correlated bivariate Gaussian: saved validation figure for this execution.",
                    "ja": "相関2変量Gaussianのjoint標的とMCSE：この実行例の保存済み検証図。"
                  },
                  "height": 600,
                  "kind": "case-validation",
                  "sha256": "a2ce774443577b3da74150837a0c44d6bbb6e5898a996c840d4fdff9f52419a1",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc.png",
                  "width": 1500
                },
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "correlated-gaussian-mcmc",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-24/stochastic-estimation/results/correlated-gaussian-mcmc.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "normal-tail-importance",
                "id": "monte-carlo",
                "name": {
                  "en": "Monte Carlo integration",
                  "ja": "Monte Carlo積分"
                },
                "note": {
                  "en": "Ordinary mean ofY=1(X>a)exp(-aX+a²/2),without random weight normalization or proposal tuning. Retain direct zero-hit counts with Clopper-Pearson intervals.",
                  "ja": "Y=1(X>a)exp(-aX+a²/2)の通常平均。ランダムな重み総和で割らず、proposal調整なし。直接MCの無hitは0のまま保存しCP区間を付けます。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=ja"
                }
              },
              {
                "context_problem_id": "correlated-gaussian-mcmc",
                "id": "mcmc",
                "name": {
                  "en": "Markov-chain Monte Carlo / MCMC",
                  "ja": "Markov連鎖Monte Carlo"
                },
                "note": {
                  "en": "Symmetric random-walk MH retains rejected states. Compute original-scale meanESS/MCSE separately for8observables;rank bulkESS is not substituted.",
                  "ja": "対称random-walk MH、拒否状態も保持。8観測量それぞれのoriginal-scale meanESS/MCSEを計算し、rankbulkESSを流用しません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=ja"
                }
              },
              {
                "id": "monte-carlo",
                "name": {
                  "en": "Monte Carlo integration",
                  "ja": "Monte Carlo積分"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/monte-carlo/?lang=ja"
                }
              },
              {
                "id": "mcmc",
                "name": {
                  "en": "Markov-chain Monte Carlo / MCMC",
                  "ja": "Markov連鎖Monte Carlo"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=ja"
                }
              }
            ],
            "references": [
              {
                "id": "problem-normal-tail-importance",
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail — references and comparison conditions",
                  "ja": "正規稀少尾の通常importance sampling：参照・比較条件"
                },
                "note": {
                  "en": "Qualify moments1..4 by independent positive quadrature. Gate known-variance5SE,batch variance,analytic variance reduction and omitted-weight negative control. Report known-variance normal95IScoverage separately for64trials per threshold/prefix.",
                  "ja": "1〜4次モーメントを独立正の積分で資格。既知分散による5SE校正、seed間分散、解析分散低減、重み欠落負例。既知分散normal95%のIS区間の被覆は閾値/prefixごと64反復で別記。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/normal-tail-importance/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/normal-tail-importance/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "normal-tail-importance",
                "id": "normal-tail-importance",
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail",
                  "ja": "正規稀少尾の通常importance sampling"
                },
                "note": {
                  "en": "Analytic reference Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
                  "ja": "解析解 標準正規尾a=3/6、proposal=N(a,1)、64独立seed、N=2048/8192の固定prefix。 重み付きISへBernoulliの厳密区間を転用しません。64反復は一般95%被覆の証明でなく、nestedprefixを独立反復へ水増ししません。global weightESSと事象ESSは別です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-normal-tail-importance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-normal-tail-importance-ja"
                }
              },
              {
                "id": "problem-correlated-gaussian-mcmc",
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian — references and comparison conditions",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE：参照・比較条件"
                },
                "note": {
                  "en": "Gate all full-prefix observables in4preconditioned chainsets by Rhat/ESS/MCSE/knownmoments. Match exact dataSHAand640values from128scalar arrays in a separateArviZ0.20process. Target law is separately checked by analytic Gaussian moments. All640comparisons use the immutable same-data fixture;8freshchainsets independently receive the unchanged physical/mixing gates. No portable generated-byte-identity claim.",
                  "ja": "4つのpreconditioned最終prefix全観測量にRhat/ESS/MCSE/既知moment条件。同じ128scalararrayを別ArviZ0.20過程へ渡した640値資格と全データSHAで照合。標的は解析Gaussianモーメントで別検査。 640比較は不変な同一データfixture上で行い、別に生成する8組のfresh軌道で物理・混合判定を行います。環境を跨ぐ生成配列のbit一致は要求しません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/correlated-gaussian-mcmc/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/correlated-gaussian-mcmc/?lang=ja#references-ja"
                }
              },
              {
                "context_problem_id": "correlated-gaussian-mcmc",
                "id": "correlated-gaussian-mcmc",
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE"
                },
                "note": {
                  "en": "Finite-grid numerical reference Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation. Diagnostic-engine independence is not an independent sampler. Rhat/ESS/MCSE do not prove global convergence/coverage. Isotropic is descriptive with no required failure;banana/funnel/HMC/NUTSremain unimplemented.",
                  "ja": "有限格子の数値参照 平均(1,-1)、相関.95・対角分散1。4独立chainset×4chain、burn1024/draw8192、prefix2048/8192。固定.9Lzと.25z、適応なし。 診断engineの独立性とsamplerの独立参照を混同しません。Rhat等は大域収束・被覆の証明ではありません。isotropicは固定比較で失敗を要求せず、banana/funnel/HMC/NUTSは未実装です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-correlated-gaussian-mcmc-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-correlated-gaussian-mcmc-ja"
                }
              },
              {
                "id": "normal-tail-importance",
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail",
                  "ja": "正規稀少尾の通常importance sampling"
                },
                "note": {
                  "en": "Analytic reference Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes.",
                  "ja": "解析解 標準正規尾a=3/6、proposal=N(a,1)、64独立seed、N=2048/8192の固定prefix。"
                },
                "reference_kind": "analytic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-normal-tail-importance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-normal-tail-importance-ja"
                }
              },
              {
                "id": "correlated-gaussian-mcmc",
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE"
                },
                "note": {
                  "en": "Finite-grid numerical reference Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation.",
                  "ja": "有限格子の数値参照 平均(1,-1)、相関.95・対角分散1。4独立chainset×4chain、burn1024/draw8192、prefix2048/8192。固定.9Lzと.25z、適応なし。"
                },
                "reference_kind": "numerical-reference",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-correlated-gaussian-mcmc-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-correlated-gaussian-mcmc-ja"
                }
              },
              {
                "id": "validation-normal-tail-importance",
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail — references and checks",
                  "ja": "正規稀少尾の通常importance sampling：参照・検証"
                },
                "note": {
                  "en": "Qualify moments1..4 by independent positive quadrature. Gate known-variance5SE,batch variance,analytic variance reduction and omitted-weight negative control. Report known-variance normal95IScoverage separately for64trials per threshold/prefix.",
                  "ja": "1〜4次モーメントを独立正の積分で資格。既知分散による5SE校正、seed間分散、解析分散低減、重み欠落負例。既知分散normal95%のIS区間の被覆は閾値/prefixごと64反復で別記。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=en#normal-tail-importance-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/normal-tail-importance/?lang=ja#normal-tail-importance-ja-validation"
                }
              },
              {
                "context_execution_id": "normal-tail-importance",
                "id": "normal-tail-importance",
                "name": {
                  "en": "Ordinary importance sampling of a normal rare tail",
                  "ja": "正規稀少尾の通常importance sampling"
                },
                "note": {
                  "en": "Analytic reference Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Bernoulli exact intervals are not applied to weighted IS.64trials do not prove general95%coverage;nested prefixes are not extra independent replicates. Global weightESS and eventESS are distinct.",
                  "ja": "解析解 標準正規尾a=3/6、proposal=N(a,1)、64独立seed、N=2048/8192の固定prefix。 重み付きISへBernoulliの厳密区間を転用しません。64反復は一般95%被覆の証明でなく、nestedprefixを独立反復へ水増ししません。global weightESSと事象ESSは別です。"
                },
                "reference_kind": "analytic",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-normal-tail-importance-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-normal-tail-importance-ja"
                }
              },
              {
                "id": "validation-correlated-gaussian-mcmc",
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian — references and checks",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE：参照・検証"
                },
                "note": {
                  "en": "Gate all full-prefix observables in4preconditioned chainsets by Rhat/ESS/MCSE/knownmoments. Match exact dataSHAand640values from128scalar arrays in a separateArviZ0.20process. Target law is separately checked by analytic Gaussian moments. All640comparisons use the immutable same-data fixture;8freshchainsets independently receive the unchanged physical/mixing gates. No portable generated-byte-identity claim.",
                  "ja": "4つのpreconditioned最終prefix全観測量にRhat/ESS/MCSE/既知moment条件。同じ128scalararrayを別ArviZ0.20過程へ渡した640値資格と全データSHAで照合。標的は解析Gaussianモーメントで別検査。 640比較は不変な同一データfixture上で行い、別に生成する8組のfresh軌道で物理・混合判定を行います。環境を跨ぐ生成配列のbit一致は要求しません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=en#correlated-gaussian-mcmc-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/correlated-gaussian-mcmc/?lang=ja#correlated-gaussian-mcmc-ja-validation"
                }
              },
              {
                "context_execution_id": "correlated-gaussian-mcmc",
                "id": "correlated-gaussian-mcmc",
                "name": {
                  "en": "Joint target and MCSE for a correlated bivariate Gaussian",
                  "ja": "相関2変量Gaussianのjoint標的とMCSE"
                },
                "note": {
                  "en": "Finite-grid numerical reference Mean(1,-1),unit marginal variances,rho.95;4independent chainsets×4chains;burn1024/draw8192;prefix2048/8192. Fixed.9Lzand.25z,no adaptation. Diagnostic-engine independence is not an independent sampler. Rhat/ESS/MCSE do not prove global convergence/coverage. Isotropic is descriptive with no required failure;banana/funnel/HMC/NUTSremain unimplemented.",
                  "ja": "有限格子の数値参照 平均(1,-1)、相関.95・対角分散1。4独立chainset×4chain、burn1024/draw8192、prefix2048/8192。固定.9Lzと.25z、適応なし。 診断engineの独立性とsamplerの独立参照を混同しません。Rhat等は大域収束・被覆の証明ではありません。isotropicは固定比較で失敗を要求せず、banana/funnel/HMC/NUTSは未実装です。"
                },
                "reference_kind": "numerical-reference",
                "relation": "same-problem",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-correlated-gaussian-mcmc-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-correlated-gaussian-mcmc-ja"
                }
              }
            ]
          },
          "id": "validation-stochastic-estimation",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter. Study importance-weighted tails and 2D correlated-Gaussian MCMC, separating analytic targets, same-data diagnostic comparisons and fresh-sample checks.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。 重要度重み付き尾確率と2D相関GaussianのMCMCを扱い、解析値・同一データの診断照合・新規標本の検査を区別します。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-stochastic-estimation/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-stochastic-estimation/"
        },
        "title": {
          "en": "Importance sampling and correlated-Gaussian diagnostics",
          "ja": "重要度サンプリングと相関Gaussian診断"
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
        "pointer": "/chapters/validation-stochastic-estimation",
        "record_sha256": "51cb710b8b3e627e341e3114976e9871bcaba59ea4888121a1188e07d00eecd2",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-stochastic-estimation/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-stochastic-estimation/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Importance sampling and correlated-Gaussian diagnostics\". Linked methods: Monte Carlo integration; Markov-chain Monte Carlo / MCMC; Monte Carlo integration; Markov-chain Monte Carlo / MCMC. Scope of linked resources: Ordinary mean ofY=1(X>a)exp(-aX+a²/2),without random weight normalization or proposal tuning. Retain direct zero-hit counts with Clopper-Pearson intervals. Linked equations: Gaussian probability measures: tails and correlated targets; Gaussian probability measures: tails and correlated targets; Gaussian probability measures: tails and correlated targets; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: A probability-density/integration model. Separate ordinary importance weights/known-variance intervals and observable-specific2D Gaussian diagnostics; no physical-time or universal MCMC-convergence claim. Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Linked references: Ordinary importance sampling of a normal rare tail — references and comparison conditions; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian — references and comparison conditions; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail — references and checks; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian — references and checks; Joint target and MCSE for a correlated bivariate Gaussian. Scope of linked resources: Qualify moments1..4 by independent positive quadrature. Gate known-variance5SE,batch variance,analytic variance reduction and omitted-weight negative control. Report known-variance normal95IScoverage separately for64trials per threshold/prefix. Scope of linked resources: Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics. Linked figures: Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Importance sampling and correlated-Gaussian diagnostics",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-stochastic-estimation"
    },
    "coverage": "Resource metadata for chapter validation-stochastic-estimation. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_stochastic_estimation.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-stochastic-estimation-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Importance sampling and correlated-Gaussian diagnostics\". Linked methods: Monte Carlo integration; Markov-chain Monte Carlo / MCMC; Monte Carlo integration; Markov-chain Monte Carlo / MCMC. Scope of linked resources: Ordinary mean ofY=1(X>a)exp(-aX+a²/2),without random weight normalization or proposal tuning. Retain direct zero-hit counts with Clopper-Pearson intervals. Linked equations: Gaussian probability measures: tails and correlated targets; Gaussian probability measures: tails and correlated targets; Gaussian probability measures: tails and correlated targets; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: A probability-density/integration model. Separate ordinary importance weights/known-variance intervals and observable-specific2D Gaussian diagnostics; no physical-time or universal MCMC-convergence claim. Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Linked references: Ordinary importance sampling of a normal rare tail — references and comparison conditions; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian — references and comparison conditions; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail — references and checks; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian — references and checks; Joint target and MCSE for a correlated bivariate Gaussian. Scope of linked resources: Qualify moments1..4 by independent positive quadrature. Gate known-variance5SE,batch variance,analytic variance reduction and omitted-weight negative control. Report known-variance normal95IScoverage separately for64trials per threshold/prefix. Scope of linked resources: Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics. Linked figures: Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-stochastic-estimation",
          "重要度サンプリングと相関Gaussian診断",
          "Importance sampling and correlated-Gaussian diagnostics",
          "nma-chapter-validation-stochastic-estimation"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Importance sampling and correlated-Gaussian diagnostics",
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
  "id": "nma-chapter-validation-stochastic-estimation",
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
    "validation-stochastic-estimation",
    "重要度サンプリングと相関Gaussian診断",
    "Importance sampling and correlated-Gaussian diagnostics",
    "nma-chapter-validation-stochastic-estimation"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Importance sampling and correlated-Gaussian diagnostics",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-stochastic-estimation",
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

# Importance sampling and correlated-Gaussian diagnostics

NaN metadata entry for the chapter "Importance sampling and correlated-Gaussian diagnostics". Linked methods: Monte Carlo integration; Markov-chain Monte Carlo / MCMC; Monte Carlo integration; Markov-chain Monte Carlo / MCMC. Scope of linked resources: Ordinary mean ofY=1(X>a)exp(-aX+a²/2),without random weight normalization or proposal tuning. Retain direct zero-hit counts with Clopper-Pearson intervals. Linked equations: Gaussian probability measures: tails and correlated targets; Gaussian probability measures: tails and correlated targets; Gaussian probability measures: tails and correlated targets; This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: A probability-density/integration model. Separate ordinary importance weights/known-variance intervals and observable-specific2D Gaussian diagnostics; no physical-time or universal MCMC-convergence claim. Standard normal tailsa3/6;proposalN(a,1);64independent seeds;fixedN2048/8192prefixes. Linked references: Ordinary importance sampling of a normal rare tail — references and comparison conditions; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian — references and comparison conditions; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail — references and checks; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian — references and checks; Joint target and MCSE for a correlated bivariate Gaussian. Scope of linked resources: Qualify moments1..4 by independent positive quadrature. Gate known-variance5SE,batch variance,analytic variance reduction and omitted-weight negative control. Report known-variance normal95IScoverage separately for64trials per threshold/prefix. Scope of linked resources: Check ordinary likelihood-ratio averages with analytic moments,independent batch variance and finite coverage diagnostics. Linked figures: Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian; Ordinary importance sampling of a normal rare tail; Joint target and MCSE for a correlated bivariate Gaussian. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-stochastic-estimation
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-stochastic-estimation
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

重要度サンプリングと相関Gaussian診断



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
