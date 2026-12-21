---
{
  "atlas": {
    "description": {
      "en": "NaN metadata entry for the chapter \"Multimodal MCMC: independent checks of poor mixing and convergence diagnostics\". Linked methods: Markov-chain Monte Carlo / MCMC; Markov-chain Monte Carlo / MCMC. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Local scale.8; mixed uses y=−x+.8Z with probability.1, otherwise y=x+.8Z. The state-independent mixture is symmetric q(y|x)=q(x|y), so MH uses the log-target ratio. Chains use independent PCG64 streams, with no adaptation or removal of rejected states. Linked references: Multimodal MCMC: trapping, false reassurance and a global proposal — references and comparison conditions; Multimodal MCMC: trapping, false reassurance and a global proposal — references and checks; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies — references and checks. Scope of linked resources: Compare with the known bimodal Gaussian mixture’s analytic density, moments, declared CDF points and positive occupancy, and check diagnostics against independent ArviZ references. Distinguish trapping from diagnostic limitations; reassuring local diagnostics do not guarantee global mixing. Linked code: Multimodal MCMC: trapping, false reassurance and a global proposal; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies. Scope of linked resources: Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration. Linked figures: Multimodal MCMC: trapping, false reassurance and a global proposal; Multimodal MCMC: trapping, false reassurance and a global proposal; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance."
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
    "legacy_id": "validation-mcmc",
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
      "en": "Multimodal MCMC: independent checks of poor mixing and convergence diagnostics",
      "ja": "多峰性MCMC：混合不良と収束診断の独立検証"
    },
    "original_metadata_description": {
      "en": "Source-preserving metadata for chapter validation-mcmc. See the original record for evidence and limitations."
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
        "id": "validation-mcmc",
        "resource_navigation": {
          "groups": {
            "code": [
              {
                "availability": "run",
                "id": "mcmc-multimodal-mixing",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Multimodal MCMC: trapping, false reassurance and a global proposal",
                  "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案"
                },
                "note": {
                  "en": "Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration.",
                  "ja": "同じ2峰密度を、分散初期値の局所MH・同じ峰からの局所MH・対称reflectionを混ぜるMHで比較。期待した混合不良の検出と、実際の峰間移動を分けて検証します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-multimodal-mixing/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-multimodal-mixing/?lang=ja"
                }
              },
              {
                "availability": "run",
                "id": "mcmc-diagnostic-reference",
                "method_ids": [
                  "mcmc"
                ],
                "name": {
                  "en": "Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies",
                  "ja": "MCMC診断の独立照合：rank Rhat・bulk/tail ESS・退化条件"
                },
                "note": {
                  "en": "Actually process62 byte-identical datasets with separately installed ArviZ0.20.0, bound by recipe/input/chain/official-source hashes. Separate finite-value agreement from explicit degeneracy-policy differences.",
                  "ja": "同一鎖の62datasetを別環境ArviZ0.20.0で実計算し、固定recipe・入力・鎖・公式ソースSHAで結びます。通常の有限値照合と、不定値のpolicy差を分けて検査します。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-diagnostic-reference/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-diagnostic-reference/?lang=ja"
                }
              }
            ],
            "equations": [
              {
                "id": "formulation-mcmc-multimodal-mixing",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Local scale.8; mixed uses y=−x+.8Z with probability.1, otherwise y=x+.8Z. The state-independent mixture is symmetric q(y|x)=q(x|y), so MH uses the log-target ratio. Chains use independent PCG64 streams, with no adaptation or removal of rejected states.",
                  "ja": "局所幅.8、mixedのみ確率.1でy=−x+.8Z、それ以外y=x+.8Z。混合率は状態非依存でq(y|x)=q(x|y)のため対数標的比でMH判定。各鎖は独立PCG64 stream、提案の適応・棄却の間引きなし。"
                },
                "role": "example-definition",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-multimodal-mixing/?lang=en#mcmc-multimodal-mixing-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-multimodal-mixing/?lang=ja#mcmc-multimodal-mixing-ja-algorithm"
                }
              },
              {
                "id": "formulation-mcmc-diagnostic-reference",
                "name": {
                  "en": "This execution’s formulation and conditions",
                  "ja": "この実行例の式と条件"
                },
                "note": {
                  "en": "Original equation-based implementation: split with the odd center dropped, average-tie Blom ranks using corrected S+1/4, re-rank folded deviations, and take the larger Rhat. Bulk ESS uses rank-split draws; tail ESS first determines Type7 quantiles on original full draws, then splits <= indicators. Use initial-positive/monotone pairs, declared endpoint handling and tau>=1/log10(total), without clipping antithetic ESS to N.",
                  "ja": "原著式から独自実装。odd長は中央1標本を落としてsplit、平均順位のBlom式は訂正済みS+1/4、fold後再rank、最大Rhatを採用。bulk ESSはrank split、tail ESSは元の全鎖のType7分位点を先に求めた≤indicatorをsplit。Geyer initial-positive/monotoneと宣言した端点処理・tau≥1/log10(total)を用い、反相関ESSをNへclipしません。"
                },
                "role": "diagnostic",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-diagnostic-reference/?lang=en#mcmc-diagnostic-reference-en-algorithm",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-diagnostic-reference/?lang=ja#mcmc-diagnostic-reference-ja-algorithm"
                }
              }
            ],
            "figures": [
              {
                "id": "mcmc-bimodal-mixture",
                "image": {
                  "caption": {
                    "en": "Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration.",
                    "ja": "同じ2峰密度を、分散初期値の局所MH・同じ峰からの局所MH・対称reflectionを混ぜるMHで比較。期待した混合不良の検出と、実際の峰間移動を分けて検証します。"
                  },
                  "height": 1260,
                  "sha256": "6448fed83f9d66d852a572ab2f30d2795ef9e54d4cde342152209aaa4dc59037",
                  "source_kind": "existing-figure",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png",
                  "width": 2240
                },
                "name": {
                  "en": "Multimodal MCMC: trapping, false reassurance and a global proposal",
                  "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案"
                },
                "note": {
                  "en": "Representative test-problem figure; the problem page records conditions and provenance.",
                  "ja": "テスト問題の代表図。条件と出典は問題別ページで確認できます。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mcmc-bimodal-mixture/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mcmc-bimodal-mixture/?lang=ja"
                }
              },
              {
                "id": "mcmc-multimodal-mixing",
                "image": {
                  "caption": {
                    "en": "Multimodal MCMC: trapping, false reassurance and a global proposal: saved validation figure for this execution.",
                    "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案：この実行例の保存済み検証図。"
                  },
                  "height": 1260,
                  "kind": "case-validation",
                  "sha256": "6448fed83f9d66d852a572ab2f30d2795ef9e54d4cde342152209aaa4dc59037",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png",
                  "width": 2240
                },
                "name": {
                  "en": "Multimodal MCMC: trapping, false reassurance and a global proposal",
                  "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": "mcmc-bimodal-mixture",
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mcmc/results/mcmc-multimodal-mixing.png"
                }
              },
              {
                "id": "mcmc-diagnostic-reference",
                "image": {
                  "caption": {
                    "en": "Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies: saved validation figure for this execution.",
                    "ja": "MCMC診断の独立照合：rank Rhat・bulk/tail ESS・退化条件：この実行例の保存済み検証図。"
                  },
                  "height": 602,
                  "kind": "case-validation",
                  "sha256": "92a97dcbf430c557cd8622762c1e8bb291bd98224e37d629f2665ce71f1e0a67",
                  "url": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mcmc/results/mcmc-diagnostic-reference.png",
                  "width": 1820
                },
                "name": {
                  "en": "Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies",
                  "ja": "MCMC診断の独立照合：rank Rhat・bulk/tail ESS・退化条件"
                },
                "note": {
                  "en": "The saved validation figure for this execution itself.",
                  "ja": "この実行例自身の保存済み検証図です。"
                },
                "problem_id": null,
                "url": {
                  "en": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mcmc/results/mcmc-diagnostic-reference.png",
                  "ja": "https://hrkoyama.github.io/code/validated-examples/2026-11-22/mcmc/results/mcmc-diagnostic-reference.png"
                }
              }
            ],
            "methods": [
              {
                "context_problem_id": "mcmc-bimodal-mixture",
                "id": "mcmc",
                "name": {
                  "en": "Markov-chain Monte Carlo / MCMC",
                  "ja": "Markov連鎖Monte Carlo"
                },
                "note": {
                  "en": "Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed.",
                  "ja": "この問題に明示的に結び付けられた補助実行例と、存在する場合は共通実行例の手法です。別問題の配布物を借用していません。"
                },
                "role": "execution",
                "status": "educational-example",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/methods/mcmc/?lang=ja"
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
                "id": "problem-mcmc-bimodal-mixture",
                "name": {
                  "en": "Multimodal MCMC: trapping, false reassurance and a global proposal — references and comparison conditions",
                  "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案：参照・比較条件"
                },
                "note": {
                  "en": "Compare with the known bimodal Gaussian mixture’s analytic density, moments, declared CDF points and positive occupancy, and check diagnostics against independent ArviZ references. Distinguish trapping from diagnostic limitations; reassuring local diagnostics do not guarantee global mixing.",
                  "ja": "既知の2峰Gaussian混合の解析的な密度・モーメント・指定点CDF・正側占有と照合し、診断量は独立ArviZ参照で確認します。峰への閉じ込めと多鎖診断の限界を区別し、局所診断の良さを全体混合の保証にしません。"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mcmc-bimodal-mixture/?lang=en#references-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/mcmc-bimodal-mixture/?lang=ja#references-ja"
                }
              },
              {
                "id": "validation-mcmc-multimodal-mixing",
                "name": {
                  "en": "Multimodal MCMC: trapping, false reassurance and a global proposal — references and checks",
                  "ja": "多峰性MCMC：峰への閉じ込め・偽の安心・大域提案：参照・検証"
                },
                "note": {
                  "en": "Compare with analytic moments, seven declared CDF points and positive occupancy. Record per-chain occupancies/transitions, rank/folded split Rhat, bulk/tail/mean and mode-indicator ESS, and within-only ACF/ESS. Dispersed trapped chains can have a good pooled distribution yet fail between-chain diagnostics; same-mode chains can have reassuring Rhat yet fail the known target. A control scenario passes when its intended failure is detected. CDF error is a declared-point maximum, not whole-line KS distance or an IID-test p-value.",
                  "ja": "解析平均・分散・CDFの指定7点・正側占有と照合。各鎖の占有率と峰間遷移、rank/folded split Rhat、bulk/tail/mean・modeindicator ESS、鎖内だけのACF/ESSを記録。分散trapped鎖はpooled分布が良くてもRhat/多鎖ESSで失敗、same-mode鎖はRhatが良くても既知標的に失敗する対照です。scenario passはこの期待失敗を検出できた意味です。CDF差は指定点最大でKS全域距離・IID検定p値ではありません。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-multimodal-mixing/?lang=en#mcmc-multimodal-mixing-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-multimodal-mixing/?lang=ja#mcmc-multimodal-mixing-ja-validation"
                }
              },
              {
                "id": "validation-mcmc-diagnostic-reference",
                "name": {
                  "en": "Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies — references and checks",
                  "ja": "MCMC診断の独立照合：rank Rhat・bulk/tail ESS・退化条件：参照・検証"
                },
                "note": {
                  "en": "62 datasets: nine actual chains times three prefixes times x/indicator plus eight small fixtures. Regenerate and hash identical bytes; compare ordinary finite Rhat/ESS/ACF and test constants, zero within-chain variance, odd lengths, ties, shift and scale. Direct lag sums and infinite-series stationary-AR(1) tau=(1+rho)/(1−rho) provide separate checks of finite estimates. Routine runs compare stored references; live ArviZ regeneration is a separate optional procedure.",
                  "ja": "実鎖9組×3prefix×x/indicator＋8小fixtureの62組。同じbytesを再生成して照合し、通常の有限値Rhat/ESS/ACFと、定数・鎖内ゼロ分散・odd・ties・shift・scaleを検査。別の直接lag和、定常AR(1)の無限列tau=(1+rho)/(1−rho)で有限推定の誤差も測定します。routineは保存参照との照合で、ArviZのその場再実行は任意の別手順です。"
                },
                "role": "execution",
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-diagnostic-reference/?lang=en#mcmc-diagnostic-reference-en-validation",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/mcmc-diagnostic-reference/?lang=ja#mcmc-diagnostic-reference-ja-validation"
                }
              }
            ]
          },
          "id": "validation-mcmc",
          "kind": "chapter",
          "note": {
            "en": "Resources explicitly registered to the methods, problems and executions of this chapter.",
            "ja": "この章に登録された手法・問題・実行例の関連資料です。"
          }
        },
        "routes": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mcmc/",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mcmc/"
        },
        "title": {
          "en": "Multimodal MCMC: independent checks of poor mixing and convergence diagnostics",
          "ja": "多峰性MCMC：混合不良と収束診断の独立検証"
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
        "pointer": "/chapters/validation-mcmc",
        "record_sha256": "b4803b98cec69d32bf665325778a0d3c39f39123a3e414549bf43ea9d6ae1738",
        "sha256": "1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-mcmc/",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-mcmc/"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "NaN metadata entry for the chapter \"Multimodal MCMC: independent checks of poor mixing and convergence diagnostics\". Linked methods: Markov-chain Monte Carlo / MCMC; Markov-chain Monte Carlo / MCMC. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Local scale.8; mixed uses y=−x+.8Z with probability.1, otherwise y=x+.8Z. The state-independent mixture is symmetric q(y|x)=q(x|y), so MH uses the log-target ratio. Chains use independent PCG64 streams, with no adaptation or removal of rejected states. Linked references: Multimodal MCMC: trapping, false reassurance and a global proposal — references and comparison conditions; Multimodal MCMC: trapping, false reassurance and a global proposal — references and checks; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies — references and checks. Scope of linked resources: Compare with the known bimodal Gaussian mixture’s analytic density, moments, declared CDF points and positive occupancy, and check diagnostics against independent ArviZ references. Distinguish trapping from diagnostic limitations; reassuring local diagnostics do not guarantee global mixing. Linked code: Multimodal MCMC: trapping, false reassurance and a global proposal; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies. Scope of linked resources: Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration. Linked figures: Multimodal MCMC: trapping, false reassurance and a global proposal; Multimodal MCMC: trapping, false reassurance and a global proposal; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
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
      "title": "Multimodal MCMC: independent checks of poor mixing and convergence diagnostics",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mcmc"
    },
    "coverage": "Resource metadata for chapter validation-mcmc. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_chapter_validation_mcmc.md",
        "id": {
          "type": "local",
          "value": "nma-chapter-validation-mcmc-metadata"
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
        "dataset_summary": "NaN metadata entry for the chapter \"Multimodal MCMC: independent checks of poor mixing and convergence diagnostics\". Linked methods: Markov-chain Monte Carlo / MCMC; Markov-chain Monte Carlo / MCMC. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Local scale.8; mixed uses y=−x+.8Z with probability.1, otherwise y=x+.8Z. The state-independent mixture is symmetric q(y|x)=q(x|y), so MH uses the log-target ratio. Chains use independent PCG64 streams, with no adaptation or removal of rejected states. Linked references: Multimodal MCMC: trapping, false reassurance and a global proposal — references and comparison conditions; Multimodal MCMC: trapping, false reassurance and a global proposal — references and checks; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies — references and checks. Scope of linked resources: Compare with the known bimodal Gaussian mixture’s analytic density, moments, declared CDF points and positive occupancy, and check diagnostics against independent ArviZ references. Distinguish trapping from diagnostic limitations; reassuring local diagnostics do not guarantee global mixing. Linked code: Multimodal MCMC: trapping, false reassurance and a global proposal; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies. Scope of linked resources: Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration. Linked figures: Multimodal MCMC: trapping, false reassurance and a global proposal; Multimodal MCMC: trapping, false reassurance and a global proposal; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.",
        "keywords": [
          "chapter",
          "validation-mcmc",
          "多峰性MCMC：混合不良と収束診断の独立検証",
          "Multimodal MCMC: independent checks of poor mixing and convergence diagnostics",
          "nma-chapter-validation-mcmc"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Multimodal MCMC: independent checks of poor mixing and convergence diagnostics",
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
  "id": "nma-chapter-validation-mcmc",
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
    "validation-mcmc",
    "多峰性MCMC：混合不良と収束診断の独立検証",
    "Multimodal MCMC: independent checks of poor mixing and convergence diagnostics",
    "nma-chapter-validation-mcmc"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Multimodal MCMC: independent checks of poor mixing and convergence diagnostics",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#nma-chapter-validation-mcmc",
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

# Multimodal MCMC: independent checks of poor mixing and convergence diagnostics

NaN metadata entry for the chapter "Multimodal MCMC: independent checks of poor mixing and convergence diagnostics". Linked methods: Markov-chain Monte Carlo / MCMC; Markov-chain Monte Carlo / MCMC. Scope of linked resources: Methods from explicitly bound supplementary examples and, where present, the common execution example. No release for a different problem is borrowed. Linked equations: This execution’s formulation and conditions; This execution’s formulation and conditions. Scope of linked resources: Local scale.8; mixed uses y=−x+.8Z with probability.1, otherwise y=x+.8Z. The state-independent mixture is symmetric q(y|x)=q(x|y), so MH uses the log-target ratio. Chains use independent PCG64 streams, with no adaptation or removal of rejected states. Linked references: Multimodal MCMC: trapping, false reassurance and a global proposal — references and comparison conditions; Multimodal MCMC: trapping, false reassurance and a global proposal — references and checks; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies — references and checks. Scope of linked resources: Compare with the known bimodal Gaussian mixture’s analytic density, moments, declared CDF points and positive occupancy, and check diagnostics against independent ArviZ references. Distinguish trapping from diagnostic limitations; reassuring local diagnostics do not guarantee global mixing. Linked code: Multimodal MCMC: trapping, false reassurance and a global proposal; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies. Scope of linked resources: Compare dispersed local MH, same-mode local MH and symmetry-informed reflection/local MH on the same bimodal target. Separate detecting expected mixing failures from successful finite-budget mode exploration. Linked figures: Multimodal MCMC: trapping, false reassurance and a global proposal; Multimodal MCMC: trapping, false reassurance and a global proposal; Independent MCMC diagnostic checks: rank Rhat, bulk/tail ESS and degeneracies. Scope of linked resources: Representative test-problem figure; the problem page records conditions and provenance.

## Identity and scope

- Card ID: nma-chapter-validation-mcmc
- Record type: chapter
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/reading-resources.json

- JSON pointer: /chapters/validation-mcmc
- Source SHA256: 1690256678945edf889b60ec7bdc9a90f8af7f0b0bfdc21ff9d719defe03dcdc

## 日本語

多峰性MCMC：混合不良と収束診断の独立検証



原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。
