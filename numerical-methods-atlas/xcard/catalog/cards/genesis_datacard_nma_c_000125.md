---
{
  "atlas": {
    "description": {
      "en": "Metadata record describing an atlas case resource. Separate effectiveDOF,momentum covariance,transient distributions and time correlations. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas.",
      "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。"
    },
    "discovery_description_sources": [
      "/atlas/name",
      "/atlas/records/0/scope",
      "/atlas/records/0/assumptions"
    ],
    "identity": {
      "current_revision": "00",
      "id": "NMA-C-000125",
      "kind": "case",
      "legacy_ids": [
        "projected-canonical-dof"
      ],
      "revisions": [
        {
          "bindings": [
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json",
              "pointer": "/1",
              "role": "case-definition",
              "sha256": "59a5173e6400ea589d22f21a9056220752c196724b5bbf90bb83c7951f5b315f"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json",
              "role": "input",
              "sha256": "31c649cecb7a69704ac44dbabeb86ef2fa4f79f941b9902fbe602f402571247d"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/acceptance.json",
              "role": "acceptance",
              "sha256": "e741651e9ac010e4f500ce2d761a7d12c538827441fbec29a271dc526958cef2"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json",
              "pointer": "/1/formulas",
              "role": "reference",
              "sha256": "fa498870877235070f534f89be5a8a61f85daa2f10434dc684685d7a2856b64e"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/cases.json",
              "pointer": "/1/validation",
              "role": "reference",
              "sha256": "5ddf1489caf0115221e673d074cc36a5c310985710121282ef50a46445726455"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/PROTOCOL.md",
              "role": "reference",
              "sha256": "940878d7b3467743aa5f5b5ca9107c8c32b755012e530b805d329c85a99448da"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/source-reading.json",
              "role": "reference",
              "sha256": "085d2f542d16d96e8f0c5455d64cb670ddbe60b3ebb51f384b5f46bd7bf8b79b"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/acceptance.json",
              "role": "reference",
              "sha256": "e741651e9ac010e4f500ce2d761a7d12c538827441fbec29a271dc526958cef2"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json",
              "pointer": "/cases/1",
              "role": "saved-result",
              "sha256": "101f88e2fc38b845a8b22be4ae049efe4731d2fcf533d2a1ff1692dee0c6988e"
            },
            {
              "path": "code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json",
              "role": "saved-verification",
              "sha256": "c3273335cc6619c07d956252d65b00abf58ff3497d0a35776b3fc376ae70134e"
            }
          ],
          "label": {
            "en": "Constraints,centre-of-mass removal and canonical statistics",
            "ja": "拘束・重心除去と正準統計"
          },
          "problem_refs": [
            "NMA-P-000124@00"
          ],
          "revision": "00",
          "source_refs": [
            "NMA-S-000078@00"
          ]
        }
      ]
    },
    "legacy_id": "projected-canonical-dof",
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
      "en": "Constraints,centre-of-mass removal and canonical statistics",
      "ja": "拘束・重心除去と正準統計"
    },
    "original_metadata_description": {
      "en": "Separate effectiveDOF,momentum covariance,transient distributions and time correlations.",
      "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。"
    },
    "records": [
      {
        "additional_figures": [
          {
            "caption": {
              "en": "Separate actual accuracy,reference and statistical measurements,including unmet targets.",
              "ja": "精度・参照・統計の実測値と未達目標を分けて表示します。"
            },
            "file": "projected-canonical-dof-diagnostics.png"
          }
        ],
        "algorithm": {
          "en": "Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately.",
          "ja": "質量重み付き接空間でLangevin/CSVRをOBABO分割します。初期正準共分散からの有限時刻写像・雑音共分散を直接組み、連続参照と離散定常Lyapunov解を別に求めます。"
        },
        "assumptions": {
          "en": "Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas.",
          "ja": "質量1/2/3の1D3粒子と1つの共通調和ポテンシャル。拘束なし・COM・COM＋相対・冗長行を含む同じ拘束でf=3/2/1/1、各1,024レプリカを用います。"
        },
        "code_files": [
          "run.py",
          "common.py",
          "constrained.py"
        ],
        "domains": [
          "temperature",
          "time"
        ],
        "edition": "2026-11-25",
        "editorial_note": {
          "en": "These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
          "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
        },
        "entry": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja"
        },
        "execution_navigation": {
          "equations": [
            {
              "id": "projected-canonical-model",
              "name": {
                "en": "Canonical momentum under fixed linear constraints",
                "ja": "固定線形拘束の正準運動量"
              },
              "note": {
                "en": "Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas.",
                "ja": "質量1/2/3の1D3粒子と1つの共通調和ポテンシャル。拘束なし・COM・COM＋相対・冗長行を含む同じ拘束でf=3/2/1/1、各1,024レプリカを用います。"
              },
              "url": {
                "en": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=en#projected-canonical-model-en",
                "ja": "https://hrkoyama.github.io/numerical-methods-atlas/equations/?lang=ja#projected-canonical-model-ja"
              }
            }
          ],
          "figure": {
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
          "formulation": {
            "latex": [
              "Cq=0,\\quad CM^{-1}p=0,\\quad f=3-\\mathrm{rank}(C)",
              "\\mathrm{Cov}(p)=T(M-C^T(CM^{-1}C^T)^+C)"
            ],
            "note": {
              "en": "Apply tangent-space Langevin/CSVR in OBABO form. Build finite-time maps and noise covariance from canonical initial data; compute continuous references and stationary discrete Lyapunov solutions separately.",
              "ja": "質量重み付き接空間でLangevin/CSVRをOBABO分割します。初期正準共分散からの有限時刻写像・雑音共分散を直接組み、連続参照と離散定常Lyapunov解を別に求めます。"
            },
            "role": "example-definition",
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en#projected-canonical-dof-en-algorithm",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja#projected-canonical-dof-ja-algorithm"
            }
          },
          "id": "projected-canonical-dof",
          "kind": "supplement",
          "methods": [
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
            },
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
            }
          ],
          "name": {
            "en": "Constraints,centre-of-mass removal and canonical statistics",
            "ja": "拘束・重心除去と正準統計"
          },
          "problem": {
            "code": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=en#code-en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=ja#code-ja"
            },
            "executions": [
              {
                "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip",
                "guide": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja"
                },
                "id": "projected-canonical-dof",
                "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json",
                "kind": "supplement",
                "method_ids": [
                  "langevin-thermostat",
                  "stochastic-velocity-rescaling"
                ],
                "name": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "scope": {
                  "en": "Separate effectiveDOF,momentum covariance,transient distributions and time correlations.",
                  "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。"
                },
                "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json"
              }
            ],
            "hub": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=en",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/problems/projected-canonical-dof/?lang=ja"
            },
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
            }
          },
          "references": {
            "cases": [
              {
                "id": "projected-canonical-dof",
                "kind": "semi-analytic",
                "note": {
                  "en": "These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
                  "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
                },
                "relation": "same-problem",
                "title": {
                  "en": "Constraints,centre-of-mass removal and canonical statistics",
                  "ja": "拘束・重心除去と正準統計"
                },
                "url": {
                  "en": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=en#solution-projected-canonical-dof-en",
                  "ja": "https://hrkoyama.github.io/numerical-methods-atlas/solutions/?lang=ja#solution-projected-canonical-dof-ja"
                }
              }
            ],
            "note": {
              "en": "Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators.",
              "ja": "Fractionによる独立なrank/共分散、符号付きf1浴、正しい投影OU恒等式と誤ったambient自由度の負例を照合。220分布族、符号付き2時刻積、正しい/誤った温度分母を保存します。"
            },
            "url": {
              "en": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=en#projected-canonical-dof-en-validation",
              "ja": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/?lang=ja#projected-canonical-dof-ja-validation"
            }
          }
        },
        "formulas": [
          "Cq=0,\\quad CM^{-1}p=0,\\quad f=3-\\mathrm{rank}(C)",
          "\\mathrm{Cov}(p)=T(M-C^T(CM^{-1}C^T)^+C)"
        ],
        "group": "thermostat-constraint-controls",
        "id": "projected-canonical-dof",
        "limits": {
          "en": "These fixed linear constraints do not cover nonlinear molecular constraints,Fixman corrections or transport coefficients. Redundant systems with independent seeds need not have identical paths; CSVR dynamical correlations are empirical.",
          "ja": "固定線形拘束の小例です。非線形分子拘束、Fixman補正、輸送係数へ一般化しません。独立seedの冗長拘束系には軌跡の一致を要求せず、CSVRの動的相関は経験的な結果です。"
        },
        "measured": {
          "checks": {
            "constraints/CDF-family-count": true,
            "constraints/CSVR-chi-square-count": true,
            "constraints/CSVR-normal-count": true,
            "constraints/Langevin-normal-count": true,
            "constraints/actual-tangent/0/CSVR/0.05": true,
            "constraints/actual-tangent/0/CSVR/0.1": true,
            "constraints/actual-tangent/0/Langevin/0.05": true,
            "constraints/actual-tangent/0/Langevin/0.1": true,
            "constraints/actual-tangent/1/CSVR/0.05": true,
            "constraints/actual-tangent/1/CSVR/0.1": true,
            "constraints/actual-tangent/1/Langevin/0.05": true,
            "constraints/actual-tangent/1/Langevin/0.1": true,
            "constraints/actual-tangent/2/CSVR/0.05": true,
            "constraints/actual-tangent/2/CSVR/0.1": true,
            "constraints/actual-tangent/2/Langevin/0.05": true,
            "constraints/actual-tangent/2/Langevin/0.1": true,
            "constraints/actual-tangent/3/CSVR/0.05": true,
            "constraints/actual-tangent/3/CSVR/0.1": true,
            "constraints/actual-tangent/3/Langevin/0.05": true,
            "constraints/actual-tangent/3/Langevin/0.1": true,
            "constraints/continuous-reference-count": true,
            "constraints/discrete-covariance-count": true,
            "constraints/f0-rejects": true,
            "constraints/full-rank-zero-dimensional-fixture": true,
            "constraints/h0-owned-copy": true,
            "constraints/initial-normal-count": true,
            "constraints/projected-OU-positive/0": true,
            "constraints/projected-OU-positive/1": true,
            "constraints/projected-OU-positive/2": true,
            "constraints/projected-OU-positive/3": true,
            "constraints/projector/0": true,
            "constraints/projector/1": true,
            "constraints/projector/2": true,
            "constraints/projector/3": true,
            "constraints/rank/0": true,
            "constraints/rank/1": true,
            "constraints/rank/2": true,
            "constraints/rank/3": true,
            "constraints/rational-covariance/0": true,
            "constraints/rational-covariance/1": true,
            "constraints/rational-covariance/2": true,
            "constraints/rational-covariance/3": true,
            "constraints/redundant-common-latent": true,
            "constraints/six-signed-f1": true,
            "constraints/wrong-ambient-CSVR-detected": true,
            "constraints/zeroK-rejects": true
          },
          "id": "projected-canonical-dof",
          "metrics": {
            "constraints/canonicalCDF/0/CSVR/0.05/0.0/actual": 0.018695766970879935,
            "constraints/canonicalCDF/0/CSVR/0.05/0.5/actual": 0.020978519401200657,
            "constraints/canonicalCDF/0/CSVR/0.05/1.0/actual": 0.0283203125,
            "constraints/canonicalCDF/0/CSVR/0.05/2.0/actual": 0.030018817449110724,
            "constraints/canonicalCDF/0/CSVR/0.05/4.0/actual": 0.0263671875,
            "constraints/canonicalCDF/0/CSVR/0.1/0.0/actual": 0.018695766970879935,
            "constraints/canonicalCDF/0/CSVR/0.1/0.5/actual": 0.0205078125,
            "constraints/canonicalCDF/0/CSVR/0.1/1.0/actual": 0.0263671875,
            "constraints/canonicalCDF/0/CSVR/0.1/2.0/actual": 0.019006816431457074,
            "constraints/canonicalCDF/0/CSVR/0.1/4.0/actual": 0.027795878931457046,
            "constraints/canonicalCDF/0/Langevin/0.05/0.0/actual": 0.018695766970879935,
            "constraints/canonicalCDF/0/Langevin/0.05/0.5/actual": 0.029821308568542954,
            "constraints/canonicalCDF/0/Langevin/0.05/1.0/actual": 0.027484829470879935,
            "constraints/canonicalCDF/0/Langevin/0.05/2.0/actual": 0.0146484375,
            "constraints/canonicalCDF/0/Langevin/0.05/4.0/actual": 0.020253192449110724,
            "constraints/canonicalCDF/0/Langevin/0.1/0.0/actual": 0.018695766970879935,
            "constraints/canonicalCDF/0/Langevin/0.1/0.5/actual": 0.0283203125,
            "constraints/canonicalCDF/0/Langevin/0.1/1.0/actual": 0.017578125,
            "constraints/canonicalCDF/0/Langevin/0.1/2.0/actual": 0.021955081901200657,
            "constraints/canonicalCDF/0/Langevin/0.1/4.0/actual": 0.01953125,
            "constraints/canonicalCDF/1/CSVR/0.05/0.0/actual": 0.019983378931457046,
            "constraints/canonicalCDF/1/CSVR/0.05/0.5/actual": 0.019616597212633424,
            "constraints/canonicalCDF/1/CSVR/0.05/1.0/actual": 0.022913066431457046,
            "constraints/canonicalCDF/1/CSVR/0.05/2.0/actual": 0.017663472212633424,
            "constraints/canonicalCDF/1/CSVR/0.05/4.0/actual": 0.025305277787366576,
            "constraints/canonicalCDF/1/CSVR/0.1/0.0/actual": 0.019983378931457046,
            "constraints/canonicalCDF/1/CSVR/0.1/0.5/actual": 0.019983378931457046,
            "constraints/canonicalCDF/1/CSVR/0.1/1.0/actual": 0.0166015625,
            "constraints/canonicalCDF/1/CSVR/0.1/2.0/actual": 0.023722121328557666,
            "constraints/canonicalCDF/1/CSVR/0.1/4.0/actual": 0.034704121068542954,
            "constraints/canonicalCDF/1/Langevin/0.05/0.0/actual": 0.019983378931457046,
            "constraints/canonicalCDF/1/Langevin/0.05/0.5/actual": 0.02782422057140488,
            "constraints/canonicalCDF/1/Langevin/0.05/1.0/actual": 0.013387253671442334,
            "constraints/canonicalCDF/1/Langevin/0.05/2.0/actual": 0.0263671875,
            "constraints/canonicalCDF/1/Langevin/0.05/4.0/actual": 0.023030595736612702,
            "constraints/canonicalCDF/1/Langevin/0.1/0.0/actual": 0.019983378931457046,
            "constraints/canonicalCDF/1/Langevin/0.1/0.5/actual": 0.026082566171442334,
            "constraints/canonicalCDF/1/Langevin/0.1/1.0/actual": 0.012170878931457074,
            "constraints/canonicalCDF/1/Langevin/0.1/2.0/actual": 0.023522847212633424,
            "constraints/canonicalCDF/1/Langevin/0.1/4.0/actual": 0.0185546875,
            "constraints/canonicalCDF/2/CSVR/0.05/0.0/actual": 0.02539855968695348,
            "constraints/canonicalCDF/2/CSVR/0.05/0.5/actual": 0.0322265625,
            "constraints/canonicalCDF/2/CSVR/0.05/1.0/actual": 0.02442199718695348,
            "constraints/canonicalCDF/2/CSVR/0.05/2.0/actual": 0.012623007862913926,
            "constraints/canonicalCDF/2/CSVR/0.05/4.0/actual": 0.02344543468695348,
            "constraints/canonicalCDF/2/CSVR/0.1/0.0/actual": 0.02539855968695348,
            "constraints/canonicalCDF/2/CSVR/0.1/0.5/actual": 0.0234375,
            "constraints/canonicalCDF/2/CSVR/0.1/1.0/actual": 0.019603894550285217,
            "constraints/canonicalCDF/2/CSVR/0.1/2.0/actual": 0.02440612781304652,
            "constraints/canonicalCDF/2/CSVR/0.1/4.0/actual": 0.010054819448179209,
            "constraints/canonicalCDF/2/Langevin/0.05/0.0/actual": 0.02539855968695348,
            "constraints/canonicalCDF/2/Langevin/0.05/0.5/actual": 0.0185546875,
            "constraints/canonicalCDF/2/Langevin/0.05/1.0/actual": 0.023510144550285217,
            "constraints/canonicalCDF/2/Langevin/0.05/2.0/actual": 0.014070048603641583,
            "constraints/canonicalCDF/2/Langevin/0.05/4.0/actual": 0.0146484375,
            "constraints/canonicalCDF/2/Langevin/0.1/0.0/actual": 0.02539855968695348,
            "constraints/canonicalCDF/2/Langevin/0.1/0.5/actual": 0.021936503931457046,
            "constraints/canonicalCDF/2/Langevin/0.1/1.0/actual": 0.013147441431457046,
            "constraints/canonicalCDF/2/Langevin/0.1/2.0/actual": 0.020435507862913926,
            "constraints/canonicalCDF/2/Langevin/0.1/4.0/actual": 0.0263671875,
            "constraints/canonicalCDF/3/CSVR/0.05/0.0/actual": 0.022008808568542954,
            "constraints/canonicalCDF/3/CSVR/0.05/0.5/actual": 0.02051574718695348,
            "constraints/canonicalCDF/3/CSVR/0.05/1.0/actual": 0.025842753931457074,
            "constraints/canonicalCDF/3/CSVR/0.05/2.0/actual": 0.016149433568542954,
            "constraints/canonicalCDF/3/CSVR/0.05/4.0/actual": 0.023364855449714783,
            "constraints/canonicalCDF/3/CSVR/0.1/0.0/actual": 0.022008808568542954,
            "constraints/canonicalCDF/3/CSVR/0.1/0.5/actual": 0.0341796875,
            "constraints/canonicalCDF/3/CSVR/0.1/1.0/actual": 0.01171875,
            "constraints/canonicalCDF/3/CSVR/0.1/2.0/actual": 0.021936503931457046,
            "constraints/canonicalCDF/3/CSVR/0.1/4.0/actual": 0.027271445362913926,
            "constraints/canonicalCDF/3/Langevin/0.05/0.0/actual": 0.022008808568542954,
            "constraints/canonicalCDF/3/Langevin/0.05/0.5/actual": 0.011194316431457074,
            "constraints/canonicalCDF/3/Langevin/0.05/1.0/actual": 0.020055683568542954,
            "constraints/canonicalCDF/3/Langevin/0.05/2.0/actual": 0.01171875,
            "constraints/canonicalCDF/3/Langevin/0.05/4.0/actual": 0.0224609375,
            "constraints/canonicalCDF/3/Langevin/0.1/0.0/actual": 0.022008808568542954,
            "constraints/canonicalCDF/3/Langevin/0.1/0.5/actual": 0.030797871068542954,
            "constraints/canonicalCDF/3/Langevin/0.1/1.0/actual": 0.01758605968695348,
            "constraints/canonicalCDF/3/Langevin/0.1/2.0/actual": 0.010814492137086074,
            "constraints/canonicalCDF/3/Langevin/0.1/4.0/actual": 0.018627332050285217,
            "constraints/discreteCDF/0/0.05/0.0/actual": 0.01869576697088876,
            "constraints/discreteCDF/0/0.05/0.5/actual": 0.02989781212894929,
            "constraints/discreteCDF/0/0.05/1.0/actual": 0.027305049183806218,
            "constraints/discreteCDF/0/0.05/2.0/actual": 0.0146484375,
            "constraints/discreteCDF/0/0.05/4.0/actual": 0.020249483398038115,
            "constraints/discreteCDF/0/0.1/0.0/actual": 0.01869576697088876,
            "constraints/discreteCDF/0/0.1/0.5/actual": 0.0283203125,
            "constraints/discreteCDF/0/0.1/1.0/actual": 0.017578125,
            "constraints/discreteCDF/0/0.1/2.0/actual": 0.021894131288046875,
            "constraints/discreteCDF/0/0.1/4.0/actual": 0.01953125,
            "constraints/discreteCDF/1/0.05/0.0/actual": 0.019983378931457046,
            "constraints/discreteCDF/1/0.05/0.5/actual": 0.027766763237865477,
            "constraints/discreteCDF/1/0.05/1.0/actual": 0.013231484438227747,
            "constraints/discreteCDF/1/0.05/2.0/actual": 0.0263671875,
            "constraints/discreteCDF/1/0.05/4.0/actual": 0.023029285404728705,
            "constraints/discreteCDF/1/0.1/0.0/actual": 0.019983378931457046,
            "constraints/discreteCDF/1/0.1/0.5/actual": 0.0256479835502319,
            "constraints/discreteCDF/1/0.1/1.0/actual": 0.011991662569849182,
            "constraints/discreteCDF/1/0.1/2.0/actual": 0.023451596879722536,
            "constraints/discreteCDF/1/0.1/4.0/actual": 0.0185546875,
            "constraints/discreteCDF/2/0.05/0.0/actual": 0.02539855968695348,
            "constraints/discreteCDF/2/0.05/0.5/actual": 0.0185546875,
            "constraints/discreteCDF/2/0.05/1.0/actual": 0.023409241981393603,
            "constraints/discreteCDF/2/0.05/2.0/actual": 0.014075036386548945,
            "constraints/discreteCDF/2/0.05/4.0/actual": 0.0146484375,
            "constraints/discreteCDF/2/0.1/0.0/actual": 0.02539855968695348,
            "constraints/discreteCDF/2/0.1/0.5/actual": 0.021781729955460932,
            "constraints/discreteCDF/2/0.1/1.0/actual": 0.01291215635571688,
            "constraints/discreteCDF/2/0.1/2.0/actual": 0.0203913062368255,
            "constraints/discreteCDF/2/0.1/4.0/actual": 0.0263671875,
            "constraints/discreteCDF/3/0.05/0.0/actual": 0.022008808568542954,
            "constraints/discreteCDF/3/0.05/0.5/actual": 0.011155653097271623,
            "constraints/discreteCDF/3/0.05/1.0/actual": 0.02011450793625133,
            "constraints/discreteCDF/3/0.05/2.0/actual": 0.01171875,
            "constraints/discreteCDF/3/0.05/4.0/actual": 0.0224609375,
            "constraints/discreteCDF/3/0.1/0.0/actual": 0.022008808568542954,
            "constraints/discreteCDF/3/0.1/0.5/actual": 0.030952645044539068,
            "constraints/discreteCDF/3/0.1/1.0/actual": 0.017158704828836413,
            "constraints/discreteCDF/3/0.1/2.0/actual": 0.010858693763174498,
            "constraints/discreteCDF/3/0.1/4.0/actual": 0.01861171862351685,
            "fixed_records": 21
          },
          "passed": true,
          "records": [
            {
              "DOF_negative": "Ambient3 radial rescaling on tangentf1 uses wrong conditionalenergy law; isotropicprojectedOU is valid",
              "data": null,
              "id": "constraints-components",
              "rational_fixtures": [
                {
                  "Fraction_covariance": [
                    [
                      "1",
                      "0",
                      "0"
                    ],
                    [
                      "0",
                      "2",
                      "0"
                    ],
                    [
                      "0",
                      "0",
                      "3"
                    ]
                  ],
                  "config": "none",
                  "f": 3
                },
                {
                  "Fraction_covariance": [
                    [
                      "5/6",
                      "-1/3",
                      "-1/2"
                    ],
                    [
                      "-1/3",
                      "4/3",
                      "-1"
                    ],
                    [
                      "-1/2",
                      "-1",
                      "3/2"
                    ]
                  ],
                  "config": "COM",
                  "f": 2
                },
                {
                  "Fraction_covariance": [
                    [
                      "1/6",
                      "1/3",
                      "-1/2"
                    ],
                    [
                      "1/3",
                      "2/3",
                      "-1"
                    ],
                    [
                      "-1/2",
                      "-1",
                      "3/2"
                    ]
                  ],
                  "config": "COM-relative",
                  "f": 1
                },
                {
                  "Fraction_covariance": [
                    [
                      "1/6",
                      "1/3",
                      "-1/2"
                    ],
                    [
                      "1/3",
                      "2/3",
                      "-1"
                    ],
                    [
                      "-1/2",
                      "-1",
                      "3/2"
                    ]
                  ],
                  "config": "COM-relative-redundant",
                  "f": 1
                }
              ],
              "redundant_seed_scope": "Productionseeds94003/94004 intentionally independent, no trajectory-equality claim",
              "signed_f1_actions": [
                {
                  "R": -4.0,
                  "actual": 1.4779797779706685,
                  "s": -1.0,
                  "same_draw_OU": 1.4779797779706683
                },
                {
                  "R": 0.0,
                  "actual": -0.8187307530779818,
                  "s": -1.0,
                  "same_draw_OU": -0.8187307530779818
                },
                {
                  "R": 4.0,
                  "actual": -3.1154412841266317,
                  "s": -1.0,
                  "same_draw_OU": -3.1154412841266317
                },
                {
                  "R": -4.0,
                  "actual": -1.4779797779706685,
                  "s": 1.0,
                  "same_draw_OU": -1.4779797779706683
                },
                {
                  "R": 0.0,
                  "actual": 0.8187307530779818,
                  "s": 1.0,
                  "same_draw_OU": 0.8187307530779818
                },
                {
                  "R": 4.0,
                  "actual": 3.1154412841266317,
                  "s": 1.0,
                  "same_draw_OU": 3.1154412841266317
                }
              ],
              "signflips": 2
            },
            {
              "Cholesky": "K=L L^T positive diagonal;r=L^-T z",
              "config": "none",
              "data": "constraints-initial-0.npz",
              "f": 3,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 97544644006350742067072836647826933811,
                  "state": 296872540932125522221165368414430669970
                },
                "uinteger": 0
              },
              "id": "constraints-initial-0",
              "seed": 94001
            },
            {
              "config": "none",
              "constraint_residual": 0.0,
              "data": "constraints-0-Langevin-0.1.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 1.571266996917953,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 3.851907399256418,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.778865043980625e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.571266996917953
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.013671875,
                    0.009476430551820784,
                    0.017578125,
                    0.01869576697088876
                  ],
                  "canonical_CDF_errors": [
                    0.013671875,
                    0.009476430551820784,
                    0.017578125,
                    0.018695766970879935
                  ],
                  "mean_K": 1.5101789305703033,
                  "product_empirical_SE_approximate": [
                    0.043849346635498436,
                    0.04371870936175972,
                    0.044674871868357564
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08110858834532383,
                      0.19874804309879868,
                      0.42759329552911124,
                      0.7385358700508993,
                      0.9539882943107431
                    ],
                    "K_CDF_refinement": 3.9190872769268026e-14,
                    "canonical_start_covariance": [
                      [
                        1.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34602076124567477,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5917159763313609,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "continuous_companion_error": 0.0,
                    "continuous_crosscov": [
                      [
                        1.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34602076124567477,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5917159763313609,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        1.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34602076124567477,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5917159763313609,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "time": 0
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9836396073824293,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9855633223653387,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9836396073824293
                    },
                    {
                      "centered_product": 0.9677138439133516,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9678099224040653,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.9677138439133516
                    },
                    {
                      "centered_product": 1.0665968843587796,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.066984616371203,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.1547582728383512e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0665968843587796
                    }
                  ],
                  "temperature_actual_f": 1.0067859537135355,
                  "temperature_wrong_ambient3": 1.0067859537135355,
                  "time": 0.0,
                  "variance_K": 1.5728029372863968
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.31441792512250477,
                    "correlation": 0.19314341739029844,
                    "null_reason": null,
                    "raw_product": 2.6899997348243088,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 8.40316782110579e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.686571601974817
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.008221559616798269,
                    0.01953125,
                    0.0283203125,
                    0.027175612699822937
                  ],
                  "canonical_CDF_errors": [
                    0.008264628931457074,
                    0.01953125,
                    0.0283203125,
                    0.026621807550889276
                  ],
                  "mean_K": 1.5730465851517943,
                  "product_empirical_SE_approximate": [
                    0.03470643194852596,
                    0.03600400323833892,
                    0.03480897823425152
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08124962273102573,
                      0.1990586509345899,
                      0.42812594589807573,
                      0.7390896751998229,
                      0.9541999558329712
                    ],
                    "K_CDF_refinement": 1.9984014443252818e-15,
                    "canonical_start_covariance": [
                      [
                        1.0004996073305696,
                        0.0,
                        0.0,
                        0.0008451146593166127,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34728012482702175,
                        0.0,
                        0.0,
                        0.0017846157327902103,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5925195125873509,
                        0.0,
                        0.0,
                        0.0012795490304393746
                      ],
                      [
                        0.0008451146593166543,
                        0.0,
                        0.0,
                        0.9996440755382038,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.001784615732790167,
                        0.0,
                        0.0,
                        0.997469990087826,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0012795490304393746,
                        0.0,
                        0.0,
                        0.9990409035922763
                      ]
                    ],
                    "continuous_companion_error": 4.440892098500626e-16,
                    "continuous_crosscov": [
                      [
                        0.8955945265449203,
                        0.0,
                        0.0,
                        0.3773452034749067,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.24553749236214964,
                        0.0,
                        0.0,
                        0.34795786177529137,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.4887566213233564,
                        0.0,
                        0.0,
                        0.36645333369619054
                      ],
                      [
                        -0.3773452034749067,
                        0.0,
                        0.0,
                        0.5182493230700134,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.34795786177529137,
                        0.0,
                        0.0,
                        0.36164549115132194,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.36645333369619054,
                        0.0,
                        0.0,
                        0.4595453563402823
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.8947942082416609,
                        0.0,
                        0.0,
                        0.3777917431885948,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.24464772130225626,
                        0.0,
                        0.0,
                        0.3493557117699839,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.4879212132630499,
                        0.0,
                        0.0,
                        0.36727706896108053
                      ],
                      [
                        -0.3768472638306232,
                        0.0,
                        0.0,
                        0.5187347780293767,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.3468316167524457,
                        0.0,
                        0.0,
                        0.3625809134274725,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.36572532334471997,
                        0.0,
                        0.0,
                        0.46026151472697197
                      ]
                    ],
                    "time": 0.5
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.499832042775046,
                      "correlation": 0.5047886509926225,
                      "null_reason": null,
                      "raw_product": 0.5016015064612857,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9967655413488223
                    },
                    {
                      "centered_product": 0.3646134923085692,
                      "correlation": 0.3547550487464721,
                      "null_reason": null,
                      "raw_product": 0.3651141222219073,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.209725603718089e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 1.0915945206947717
                    },
                    {
                      "centered_product": 0.499607447338547,
                      "correlation": 0.4716611801375505,
                      "null_reason": null,
                      "raw_product": 0.500380617033274,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.127520102681862e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0519551634922926
                    }
                  ],
                  "temperature_actual_f": 1.0486977234345296,
                  "temperature_wrong_ambient3": 1.0486977234345296,
                  "time": 0.5,
                  "variance_K": 1.6882202545671676
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.056628917591329285,
                    "correlation": 0.03605522875195533,
                    "null_reason": null,
                    "raw_product": 2.379502595501061,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.948394302404652e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.5699651857378212
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.015991058385557477,
                    0.017578125,
                    0.0087890625,
                    0.011320136231292188
                  ],
                  "canonical_CDF_errors": [
                    0.016077128931457074,
                    0.017578125,
                    0.0087890625,
                    0.010601108029120065
                  ],
                  "mean_K": 1.538144673381533,
                  "product_empirical_SE_approximate": [
                    0.03197274323277013,
                    0.031108065806055282,
                    0.032122623900834923
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08129899823577341,
                      0.19916737377109534,
                      0.4283123237312922,
                      0.7392833157622187,
                      0.9542738577840313
                    ],
                    "K_CDF_refinement": 1.7208456881689926e-15,
                    "canonical_start_covariance": [
                      [
                        1.0014201964159104,
                        0.0,
                        0.0,
                        0.000878845221429312,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34848250735553526,
                        0.0,
                        0.0,
                        0.0004042140302284343,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5937115245212152,
                        0.0,
                        0.0,
                        0.000903049490082599
                      ],
                      [
                        0.000878845221429312,
                        0.0,
                        0.0,
                        0.9992888400767502,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.00040421403022837706,
                        0.0,
                        0.0,
                        0.9971054875072022,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0009030494900826129,
                        0.0,
                        0.0,
                        0.9984166897734952
                      ]
                    ],
                    "continuous_companion_error": 9.43689570931383e-16,
                    "continuous_crosscov": [
                      [
                        0.6597001533917013,
                        0.0,
                        0.0,
                        0.5335071951146926,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.05315955427814107,
                        0.0,
                        0.0,
                        0.3727494572146105,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.269424283182693,
                        0.0,
                        0.0,
                        0.47109190140805196
                      ],
                      [
                        -0.5335071951146926,
                        0.0,
                        0.0,
                        0.12619295827700835,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.3727494572146105,
                        0.0,
                        0.0,
                        -0.2191183453507818,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.47109190140805196,
                        0.0,
                        0.0,
                        -0.01576486282930013
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.6582868903843975,
                        0.0,
                        0.0,
                        0.5340195797709426,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.05180614045105191,
                        0.0,
                        0.0,
                        0.3736753508410988,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.2680108916921341,
                        0.0,
                        0.0,
                        0.471895341608616
                      ],
                      [
                        -0.5326845308215151,
                        0.0,
                        0.0,
                        0.12671598521876326,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.3709755464312717,
                        0.0,
                        0.0,
                        -0.21870946352591727,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.46990158379031954,
                        0.0,
                        0.0,
                        -0.015164404978121153
                      ]
                    ],
                    "time": 1
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.1361994379948181,
                      "correlation": 0.13597615310137318,
                      "null_reason": null,
                      "raw_product": 0.13790323620329817,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.062868635075195e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 1.019974049604019
                    },
                    {
                      "centered_product": -0.2060170787196669,
                      "correlation": -0.20713855416016513,
                      "null_reason": null,
                      "raw_product": -0.20573819600828552,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.065959492754374e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 1.0222040899525728
                    },
                    {
                      "centered_product": -0.009537034556293062,
                      "correlation": -0.0090946827109995,
                      "null_reason": null,
                      "raw_product": -0.010097508732299398,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.083688733122153e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0309825085178468
                    }
                  ],
                  "temperature_actual_f": 1.0254297822543552,
                  "temperature_wrong_ambient3": 1.0254297822543552,
                  "time": 1.0,
                  "variance_K": 1.571499853563567
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.1376104648332238,
                    "correlation": 0.0932869660026336,
                    "null_reason": null,
                    "raw_product": 2.36785896353376,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.201169409669361e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.384876347092149
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.021484375,
                    0.0166015625,
                    0.013110724644092575,
                    0.021894131288046875
                  ],
                  "canonical_CDF_errors": [
                    0.021484375,
                    0.0166015625,
                    0.013147441431457074,
                    0.021955081901200657
                  ],
                  "mean_K": 1.4768107629857516,
                  "product_empirical_SE_approximate": [
                    0.03252128126875634,
                    0.032453564057121444,
                    0.03195585376543846
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08113625923268025,
                      0.19880899371195312,
                      0.4276978501114005,
                      0.7386446447938694,
                      0.954029919198456
                    ],
                    "K_CDF_refinement": 8.326672684688674e-16,
                    "canonical_start_covariance": [
                      [
                        1.0024507153938074,
                        0.0,
                        0.0,
                        0.00015602635874715012,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.3481787484079051,
                        0.0,
                        0.0,
                        7.044465208164499e-05,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.594154372580219,
                        0.0,
                        0.0,
                        -0.00014802492725264974
                      ],
                      [
                        0.00015602635874715012,
                        0.0,
                        0.0,
                        0.999561762265618,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        7.044465208164326e-05,
                        0.0,
                        0.0,
                        0.9999862233329374,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.0001480249272526775,
                        0.0,
                        0.0,
                        0.9996965648067161
                      ]
                    ],
                    "continuous_companion_error": 1.4988010832439613e-15,
                    "continuous_crosscov": [
                      [
                        0.15057436514588757,
                        0.0,
                        0.0,
                        0.41927962966633114,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.13077519642385044,
                        0.0,
                        0.0,
                        -0.024410330736748614,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.0992514185894753,
                        0.0,
                        0.0,
                        0.20707418116086923
                      ],
                      [
                        -0.41927962966633114,
                        0.0,
                        0.0,
                        -0.26870526452044385,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.024410330736748614,
                        0.0,
                        0.0,
                        -0.3535299869281792,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.20707418116086923,
                        0.0,
                        0.0,
                        -0.37480907857708223
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.14887766075217237,
                        0.0,
                        0.0,
                        0.4192069057485813,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.13086801528159916,
                        0.0,
                        0.0,
                        -0.02577975693697009,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.10035194207427675,
                        0.0,
                        0.0,
                        0.2065835122124713
                      ],
                      [
                        -0.41815888848420985,
                        0.0,
                        0.0,
                        -0.26840702838982544,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.025593498193100514,
                        0.0,
                        0.0,
                        -0.3527907370414479,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.20571069687337348,
                        0.0,
                        0.0,
                        -0.3745180234263843
                      ]
                    ],
                    "time": 2
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.2394581070549493,
                      "correlation": -0.24674062152298337,
                      "null_reason": null,
                      "raw_product": -0.23785823684237692,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9575065941779534
                    },
                    {
                      "centered_product": -0.29571928500643424,
                      "correlation": -0.29664764904254304,
                      "null_reason": null,
                      "raw_product": -0.29558485342070484,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.074199183776972e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 1.0269055929581707
                    },
                    {
                      "centered_product": -0.3957735167371802,
                      "correlation": -0.3896405674202165,
                      "null_reason": null,
                      "raw_product": -0.39615868570800006,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 0.9673080787212456
                    }
                  ],
                  "temperature_actual_f": 0.9845405086571678,
                  "temperature_wrong_ambient3": 0.9845405086571678,
                  "time": 2.0,
                  "variance_K": 1.3862300874118871
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.029864372891608468,
                    "correlation": -0.01954998923445079,
                    "null_reason": null,
                    "raw_product": 2.1831903456951247,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.335976251005308e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.4851275872105703
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.0087890625,
                    0.01953125,
                    0.0166015625,
                    0.01654387323597259
                  ],
                  "canonical_CDF_errors": [
                    0.0087890625,
                    0.01953125,
                    0.0166015625,
                    0.01654766165467586
                  ],
                  "mean_K": 1.4654255027587997,
                  "product_empirical_SE_approximate": [
                    0.03097780711625135,
                    0.03014762991447857,
                    0.031209017396307496
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08111237676402741,
                      0.19875638810200916,
                      0.4276076114268335,
                      0.7385507656422875,
                      0.9539939958364617
                    ],
                    "K_CDF_refinement": 2.3314683517128287e-15,
                    "canonical_start_covariance": [
                      [
                        1.0024474963382974,
                        0.0,
                        0.0,
                        1.9182484733457766e-05,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.3484887951314176,
                        0.0,
                        0.0,
                        1.9216225701407935e-05,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5942219293077136,
                        0.0,
                        0.0,
                        2.0448005537406638e-05
                      ],
                      [
                        1.918248473344389e-05,
                        0.0,
                        0.0,
                        0.9999937387792839,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        1.9216225701364567e-05,
                        0.0,
                        0.0,
                        0.9999926383004869,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        2.0448005537434394e-05,
                        0.0,
                        0.0,
                        0.9999101653574441
                      ]
                    ],
                    "continuous_companion_error": 1.1102230246251565e-15,
                    "continuous_crosscov": [
                      [
                        -0.1531227684140487,
                        0.0,
                        0.0,
                        -0.049529879741914584,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.048829355032445905,
                        0.0,
                        0.0,
                        0.01785543205922799,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.02623178998792521,
                        0.0,
                        0.0,
                        -0.11234684957257396
                      ],
                      [
                        0.049529879741914584,
                        0.0,
                        0.0,
                        -0.10359288867213409,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.017855432059227988,
                        0.0,
                        0.0,
                        0.12326140398454073,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.11234684957257396,
                        0.0,
                        0.0,
                        0.0680151244929802
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.1531305358816928,
                        0.0,
                        0.0,
                        -0.05010753635346513,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.048835609992037794,
                        0.0,
                        0.0,
                        0.01884498430616686,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.025477272509823047,
                        0.0,
                        0.0,
                        -0.11240473440656376
                      ],
                      [
                        0.049982267512581474,
                        0.0,
                        0.0,
                        -0.10325276086367512,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.01870882929455478,
                        0.0,
                        0.0,
                        0.12255449901237767,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.111929824403696,
                        0.0,
                        0.0,
                        0.06844476921218334
                      ]
                    ],
                    "time": 4
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.10466197079843328,
                      "correlation": -0.10639648577330223,
                      "null_reason": null,
                      "raw_product": -0.10586847683814843,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.983755654214969
                    },
                    {
                      "centered_product": 0.0645649128553288,
                      "correlation": 0.06783178777491736,
                      "null_reason": null,
                      "raw_product": 0.06439721673057754,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.936223757174146
                    },
                    {
                      "centered_product": 0.032715359663521994,
                      "correlation": 0.03153562838978705,
                      "null_reason": null,
                      "raw_product": 0.03215791951493994,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0393197035234226e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.009020776970062
                    }
                  ],
                  "temperature_actual_f": 0.9769503351725332,
                  "temperature_wrong_ambient3": 0.9769503351725332,
                  "time": 4.0,
                  "variance_K": 1.486579324832477
                }
              ],
              "f": 3,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 52824357594101729823356094214018580333,
                  "state": 56085324360002446419727819357521759469
                },
                "uinteger": 0
              },
              "h": 0.1,
              "id": "constraints-0-Langevin-0.1",
              "kind": "Langevin",
              "matrix_reference": {
                "Dh": [
                  [
                    0.995,
                    0.0,
                    0.0,
                    0.09512294245007141,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.98555,
                    0.0,
                    0.0,
                    0.09512294245007141,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.99155,
                    0.0,
                    0.0,
                    0.09512294245007141
                  ],
                  [
                    -0.09488513509394622,
                    0.0,
                    0.0,
                    0.9003132309457798,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    -0.27291911286161324,
                    0.0,
                    0.0,
                    0.89176251734534,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    -0.16007857115079158,
                    0.0,
                    0.0,
                    0.8971915418535558
                  ]
                ],
                "Lyapunov_residual": 1.5977093177538635e-17,
                "Qh": [
                  [
                    0.0009516258196404044,
                    0.0,
                    0.0,
                    0.009006884083527792,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0009516258196404044,
                    0.0,
                    0.0,
                    0.008921341315096299,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0009516258196404044,
                    0.0,
                    0.0,
                    0.008975654183941691
                  ],
                  [
                    0.009006884083527792,
                    0.0,
                    0.0,
                    0.1804103329390623,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.008921341315096297,
                    0.0,
                    0.0,
                    0.1787987435916425,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.008975654183941691,
                    0.0,
                    0.0,
                    0.17982019251537298
                  ]
                ],
                "canonical_initial_covariance": [
                  [
                    1.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.34602076124567477,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.5917159763313609,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    1.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    1.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    1.0
                  ]
                ],
                "half_bath_B": [
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.09516258196404043,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.09516258196404043,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.09516258196404043
                  ]
                ],
                "noise_identity": "Qh=(OhVh)B(OhVh)^T+B; initialSn=S0, stationarySh separately retained",
                "spectral_radius": 0.9512294245007141,
                "stationary_covariance": [
                  [
                    1.0025062656641608,
                    0.0,
                    0.0,
                    -2.8606835313019705e-16,
                    -0.0,
                    -0.0
                  ],
                  [
                    0.0,
                    0.34853895519697337,
                    0.0,
                    0.0,
                    -2.0045871658577092e-16,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.5942265836472718,
                    0.0,
                    0.0,
                    -5.157662416117979e-16
                  ],
                  [
                    -1.6398485997234655e-16,
                    0.0,
                    0.0,
                    1.0000000000000002,
                    -0.0,
                    0.0
                  ],
                  [
                    -0.0,
                    -2.296769260665269e-16,
                    -0.0,
                    0.0,
                    1.0000000000000009,
                    0.0
                  ],
                  [
                    -0.0,
                    0.0,
                    -4.025114790891389e-16,
                    0.0,
                    0.0,
                    1.0000000000000013
                  ]
                ]
              },
              "steps": 40
            },
            {
              "config": "none",
              "constraint_residual": 0.0,
              "data": "constraints-0-Langevin-0.05.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 1.571266996917953,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 3.851907399256418,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.778865043980625e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.571266996917953
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.013671875,
                    0.009476430551820784,
                    0.017578125,
                    0.01869576697088876
                  ],
                  "canonical_CDF_errors": [
                    0.013671875,
                    0.009476430551820784,
                    0.017578125,
                    0.018695766970879935
                  ],
                  "mean_K": 1.5101789305703033,
                  "product_empirical_SE_approximate": [
                    0.043849346635498436,
                    0.04371870936175972,
                    0.044674871868357564
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08110858834532383,
                      0.19874804309879868,
                      0.42759329552911124,
                      0.7385358700508993,
                      0.9539882943107431
                    ],
                    "K_CDF_refinement": 3.9190872769268026e-14,
                    "canonical_start_covariance": [
                      [
                        1.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34602076124567477,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5917159763313609,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "continuous_companion_error": 0.0,
                    "continuous_crosscov": [
                      [
                        1.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34602076124567477,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5917159763313609,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        1.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34602076124567477,
                        0.0,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5917159763313609,
                        0.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "time": 0
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9836396073824293,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9855633223653387,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9836396073824293
                    },
                    {
                      "centered_product": 0.9677138439133516,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9678099224040653,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.9677138439133516
                    },
                    {
                      "centered_product": 1.0665968843587796,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.066984616371203,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.1547582728383512e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0665968843587796
                    }
                  ],
                  "temperature_actual_f": 1.0067859537135355,
                  "temperature_wrong_ambient3": 1.0067859537135355,
                  "time": 0.0,
                  "variance_K": 1.5728029372863968
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.290725620001829,
                    "correlation": 0.18532112243009508,
                    "null_reason": null,
                    "raw_product": 2.592642567393715,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.855110906389026e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.5662705360793483
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.017578125,
                    0.02989781212894929,
                    0.0107421875,
                    0.014640349267935004
                  ],
                  "canonical_CDF_errors": [
                    0.017578125,
                    0.029821308568542954,
                    0.0107421875,
                    0.014507358029120065
                  ],
                  "mean_K": 1.5242676882815407,
                  "product_empirical_SE_approximate": [
                    0.03535460673044702,
                    0.03355721891900042,
                    0.03372984305283237
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08114378624575737,
                      0.19882557263395723,
                      0.427726286767935,
                      0.7386742234224772,
                      0.9540412336126687
                    ],
                    "K_CDF_refinement": 1.609823385706477e-15,
                    "canonical_start_covariance": [
                      [
                        1.000123995295451,
                        0.0,
                        0.0,
                        0.00021123286700804478,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.3463321815736932,
                        0.0,
                        0.0,
                        0.0004460273239506986,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.591915129320134,
                        0.0,
                        0.0,
                        0.00031975889497989993
                      ],
                      [
                        0.00021123286700802353,
                        0.0,
                        0.0,
                        0.9999110097367571,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0004460273239506843,
                        0.0,
                        0.0,
                        0.9993678625364663,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.00031975889497986524,
                        0.0,
                        0.0,
                        0.9997602722969758
                      ]
                    ],
                    "continuous_companion_error": 4.440892098500626e-16,
                    "continuous_crosscov": [
                      [
                        0.8955945265449203,
                        0.0,
                        0.0,
                        0.3773452034749067,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.24553749236214964,
                        0.0,
                        0.0,
                        0.34795786177529137,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.4887566213233564,
                        0.0,
                        0.0,
                        0.36645333369619054
                      ],
                      [
                        -0.3773452034749067,
                        0.0,
                        0.0,
                        0.5182493230700134,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.34795786177529137,
                        0.0,
                        0.0,
                        0.36164549115132194,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.36645333369619054,
                        0.0,
                        0.0,
                        0.4595453563402823
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.8953946183526579,
                        0.0,
                        0.0,
                        0.3774565764482281,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.24531565938993982,
                        0.0,
                        0.0,
                        0.3483056265807161,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.4885480971242194,
                        0.0,
                        0.0,
                        0.36665860500952474
                      ],
                      [
                        -0.377220666087948,
                        0.0,
                        0.0,
                        0.5183705921524184,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.34767649954270474,
                        0.0,
                        0.0,
                        0.3618787312345347,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.3662713218579834,
                        0.0,
                        0.0,
                        0.459724131321743
                      ]
                    ],
                    "time": 0.5
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.5284620885916902,
                      "correlation": 0.5418884056177348,
                      "null_reason": null,
                      "raw_product": 0.5298316726544607,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9668786004112676
                    },
                    {
                      "centered_product": 0.3696168352739437,
                      "correlation": 0.36179057331640196,
                      "null_reason": null,
                      "raw_product": 0.37037004269706075,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.1900477823114174e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 1.0785543647289928
                    },
                    {
                      "centered_product": 0.47090141093812277,
                      "correlation": 0.4568932674069165,
                      "null_reason": null,
                      "raw_product": 0.4705663794842354,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 0.9959330751823896
                    }
                  ],
                  "temperature_actual_f": 1.0161784588543605,
                  "temperature_wrong_ambient3": 1.0161784588543605,
                  "time": 0.5,
                  "variance_K": 1.56780159232185
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.06890145584725203,
                    "correlation": 0.04356454080675467,
                    "null_reason": null,
                    "raw_product": 2.2807090233292797,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.546898040644218e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.5919907013965844
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.013125920130201085,
                    0.0126953125,
                    0.010169825450180497,
                    0.027305049183806218
                  ],
                  "canonical_CDF_errors": [
                    0.013147441431457074,
                    0.0126953125,
                    0.010217753931457046,
                    0.027484829470879935
                  ],
                  "mean_K": 1.4645996727333244,
                  "product_empirical_SE_approximate": [
                    0.031493719026677254,
                    0.030489176333035585,
                    0.03343069876139396
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08115617126659125,
                      0.19885285157844734,
                      0.4277730758161938,
                      0.7387228901924061,
                      0.9540598486613922
                    ],
                    "K_CDF_refinement": 4.218847493575595e-15,
                    "canonical_start_covariance": [
                      [
                        1.000353509318257,
                        0.0,
                        0.0,
                        0.00021990667174602314,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34663230108668663,
                        0.0,
                        0.0,
                        0.000102843035467458,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5922122630580738,
                        0.0,
                        0.0,
                        0.00022636596468842644
                      ],
                      [
                        0.00021990667174602964,
                        0.0,
                        0.0,
                        0.9998221323069008,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.00010284303546744368,
                        0.0,
                        0.0,
                        0.9992751277055965,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.00022636596468839868,
                        0.0,
                        0.0,
                        0.9996039273776427
                      ]
                    ],
                    "continuous_companion_error": 9.43689570931383e-16,
                    "continuous_crosscov": [
                      [
                        0.6597001533917013,
                        0.0,
                        0.0,
                        0.5335071951146926,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.05315955427814107,
                        0.0,
                        0.0,
                        0.3727494572146105,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.269424283182693,
                        0.0,
                        0.0,
                        0.47109190140805196
                      ],
                      [
                        -0.5335071951146926,
                        0.0,
                        0.0,
                        0.12619295827700835,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.3727494572146105,
                        0.0,
                        0.0,
                        -0.2191183453507818,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.47109190140805196,
                        0.0,
                        0.0,
                        -0.01576486282930013
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.6593471013878247,
                        0.0,
                        0.0,
                        0.5336349762588547,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0528218622035398,
                        0.0,
                        0.0,
                        0.37297994090057657,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.26907138908680306,
                        0.0,
                        0.0,
                        0.47129212345369065
                      ],
                      [
                        -0.5333014543986929,
                        0.0,
                        0.0,
                        0.12632364962137196,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.3723062458823249,
                        0.0,
                        0.0,
                        -0.2190160820296516,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.47079432114829267,
                        0.0,
                        0.0,
                        -0.015614862037847258
                      ]
                    ],
                    "time": 1
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.16324768164007314,
                      "correlation": 0.16670820952632046,
                      "null_reason": null,
                      "raw_product": 0.16322140841205474,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.97486406668487
                    },
                    {
                      "centered_product": -0.18848816833637677,
                      "correlation": -0.19336870940984507,
                      "null_reason": null,
                      "raw_product": -0.18830602710645616,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.9818583479702976
                    },
                    {
                      "centered_product": -0.09606909517793777,
                      "correlation": -0.09435098095320031,
                      "null_reason": null,
                      "raw_product": -0.09627878681908988,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 0.9720178723539161
                    }
                  ],
                  "temperature_actual_f": 0.9763997818222162,
                  "temperature_wrong_ambient3": 0.9763997818222162,
                  "time": 1.0,
                  "variance_K": 1.593546899540667
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.225599336224736,
                    "correlation": 0.14455232594959488,
                    "null_reason": null,
                    "raw_product": 2.4965466382679433,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.697165324216472e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.5501562585053876
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.005576108268290247,
                    0.006384194775027607,
                    0.0146484375,
                    0.007873334951868954
                  ],
                  "canonical_CDF_errors": [
                    0.005570180551820791,
                    0.006383808568542926,
                    0.0146484375,
                    0.00786640084532414
                  ],
                  "mean_K": 1.5037604194263312,
                  "product_empirical_SE_approximate": [
                    0.03414040293026705,
                    0.03228553045982762,
                    0.03331602612441878
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08111552245186895,
                      0.19876331727424412,
                      0.4276194983054664,
                      0.7385631335369915,
                      0.953998729601386
                    ],
                    "K_CDF_refinement": 1.1102230246251565e-15,
                    "canonical_start_covariance": [
                      [
                        1.000611291363393,
                        0.0,
                        0.0,
                        3.93451376001679e-05,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34655742347238233,
                        0.0,
                        0.0,
                        1.6899686067666127e-05,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5923239364567431,
                        0.0,
                        0.0,
                        -3.67673252294606e-05
                      ],
                      [
                        3.9345137600160524e-05,
                        0.0,
                        0.0,
                        0.9998902060920486,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        1.6899686067644876e-05,
                        0.0,
                        0.0,
                        0.999996807829798,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -3.676732522947448e-05,
                        0.0,
                        0.0,
                        0.9999236282182185
                      ]
                    ],
                    "continuous_companion_error": 1.4988010832439613e-15,
                    "continuous_crosscov": [
                      [
                        0.15057436514588757,
                        0.0,
                        0.0,
                        0.41927962966633114,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.13077519642385044,
                        0.0,
                        0.0,
                        -0.024410330736748614,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.0992514185894753,
                        0.0,
                        0.0,
                        0.20707418116086923
                      ],
                      [
                        -0.41927962966633114,
                        0.0,
                        0.0,
                        -0.26870526452044385,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.024410330736748614,
                        0.0,
                        0.0,
                        -0.3535299869281792,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.20707418116086923,
                        0.0,
                        0.0,
                        -0.37480907857708223
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.1501502911516669,
                        0.0,
                        0.0,
                        0.419261392562069,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.13079923061008733,
                        0.0,
                        0.0,
                        -0.02475128465761409,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.09952664832549551,
                        0.0,
                        0.0,
                        0.20695181099921423
                      ],
                      [
                        -0.4189993541917179,
                        0.0,
                        0.0,
                        -0.2686306445031959,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.02470657764970132,
                        0.0,
                        0.0,
                        -0.3533453367962244,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.2067332181488463,
                        0.0,
                        0.0,
                        -0.37473617358095984
                      ]
                    ],
                    "time": 2
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.30248283084367045,
                      "correlation": -0.3014268559908168,
                      "null_reason": null,
                      "raw_product": -0.30268220732577794,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0675247971018104e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 1.0237680277646615
                    },
                    {
                      "centered_product": -0.36346567997796797,
                      "correlation": -0.3653295531806325,
                      "null_reason": null,
                      "raw_product": -0.36347978834551686,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0656252389551136e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 1.0228460040820377
                    },
                    {
                      "centered_product": -0.3698896757622216,
                      "correlation": -0.36542365498386203,
                      "null_reason": null,
                      "raw_product": -0.3702107691826695,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 0.9606181638021423
                    }
                  ],
                  "temperature_actual_f": 1.0025069462842209,
                  "temperature_wrong_ambient3": 1.0025069462842209,
                  "time": 2.0,
                  "variance_K": 1.5516715627659012
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.001948669892447498,
                    "correlation": -0.0012744056912257305,
                    "null_reason": null,
                    "raw_product": 2.183789534432591,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.235433776293763e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.488028184844111
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.008337120036446932,
                    0.019983172357369156,
                    0.008100478964327529,
                    0.020249483398038115
                  ],
                  "canonical_CDF_errors": [
                    0.008336933568542926,
                    0.019983378931457046,
                    0.008101694448179209,
                    0.020253192449110724
                  ],
                  "mean_K": 1.447337239369124,
                  "product_empirical_SE_approximate": [
                    0.03059355415806363,
                    0.029905396830350563,
                    0.03263024952973364
                  ],
                  "reference": {
                    "K_CDF": [
                      0.08110953164167817,
                      0.19875012097092648,
                      0.4275968601647804,
                      0.7385395791019619,
                      0.9539897140649374
                    ],
                    "K_CDF_refinement": 1.5543122344752192e-15,
                    "canonical_start_covariance": [
                      [
                        1.0006107271361124,
                        0.0,
                        0.0,
                        4.753984235422899e-06,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.34663442216351925,
                        0.0,
                        0.0,
                        4.614292184600306e-06,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.5923404251686915,
                        0.0,
                        0.0,
                        5.22359639970691e-06
                      ],
                      [
                        4.753984235415527e-06,
                        0.0,
                        0.0,
                        0.9999984587576806,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        4.614292184585995e-06,
                        0.0,
                        0.0,
                        0.9999982925710376,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        5.223596399686094e-06,
                        0.0,
                        0.0,
                        0.9999774871469911
                      ]
                    ],
                    "continuous_companion_error": 1.1102230246251565e-15,
                    "continuous_crosscov": [
                      [
                        -0.1531227684140487,
                        0.0,
                        0.0,
                        -0.049529879741914584,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.048829355032445905,
                        0.0,
                        0.0,
                        0.01785543205922799,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.02623178998792521,
                        0.0,
                        0.0,
                        -0.11234684957257396
                      ],
                      [
                        0.049529879741914584,
                        0.0,
                        0.0,
                        -0.10359288867213409,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.017855432059227988,
                        0.0,
                        0.0,
                        0.12326140398454073,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.11234684957257396,
                        0.0,
                        0.0,
                        0.0680151244929802
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.15312514278809683,
                        0.0,
                        0.0,
                        -0.04967423793740808,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.04883186838814815,
                        0.0,
                        0.0,
                        0.01810197859408446,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        -0.02604342809112674,
                        0.0,
                        0.0,
                        -0.11236163176155256
                      ],
                      [
                        0.04964319153869723,
                        0.0,
                        0.0,
                        -0.10350782955482474,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        -0.01806928189524888,
                        0.0,
                        0.0,
                        0.12308563557566318,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.11224294978800439,
                        0.0,
                        0.0,
                        0.06812255431667628
                      ]
                    ],
                    "time": 4
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.04014711102527653,
                      "correlation": -0.040719194764300005,
                      "null_reason": null,
                      "raw_product": -0.040282653498362374,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9882668506031818
                    },
                    {
                      "centered_product": 0.12326782666569924,
                      "correlation": 0.1310406086976724,
                      "null_reason": null,
                      "raw_product": 0.1233089783931237,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.914409481194364
                    },
                    {
                      "centered_product": 0.07958374391310072,
                      "correlation": 0.07738946530822799,
                      "null_reason": null,
                      "raw_product": 0.07914821838008354,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 0.9914817606580785
                    }
                  ],
                  "temperature_actual_f": 0.9648914929127493,
                  "temperature_wrong_ambient3": 0.9648914929127493,
                  "time": 4.0,
                  "variance_K": 1.4894827578498238
                }
              ],
              "f": 3,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 167247979774860850707380473389464206283,
                  "state": 190291463131997631725103377806554698273
                },
                "uinteger": 0
              },
              "h": 0.05,
              "id": "constraints-0-Langevin-0.05",
              "kind": "Langevin",
              "matrix_reference": {
                "Dh": [
                  [
                    0.99875,
                    0.0,
                    0.0,
                    0.04876549560141663,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.9963875,
                    0.0,
                    0.0,
                    0.04876549560141663,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.9978875,
                    0.0,
                    0.0,
                    0.04876549560141663
                  ],
                  [
                    -0.04873501716666575,
                    0.0,
                    0.0,
                    0.950040387720088,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    -0.1406777233532112,
                    0.0,
                    0.0,
                    0.9477931082047051,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    -0.08232663810890213,
                    0.0,
                    0.0,
                    0.9492199523414562
                  ]
                ],
                "Lyapunov_residual": 5.549379857379259e-17,
                "Qh": [
                  [
                    0.000121926438748215,
                    0.0,
                    0.0,
                    0.002375348383382753,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.000121926438748215,
                    0.0,
                    0.0,
                    0.0023697295993469663,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.000121926438748215,
                    0.0,
                    0.0,
                    0.0023732970812744498
                  ],
                  [
                    0.0023753483833827524,
                    0.0,
                    0.0,
                    0.09504667443538864,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.002369729599346966,
                    0.0,
                    0.0,
                    0.09482800514026568,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0023732970812744498,
                    0.0,
                    0.0,
                    0.09496678276830445
                  ]
                ],
                "canonical_initial_covariance": [
                  [
                    1.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.34602076124567477,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.5917159763313609,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    1.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    1.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    1.0
                  ]
                ],
                "half_bath_B": [
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.04877057549928599,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.04877057549928599,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.0,
                    0.04877057549928599
                  ]
                ],
                "noise_identity": "Qh=(OhVh)B(OhVh)^T+B; initialSn=S0, stationarySh separately retained",
                "spectral_radius": 0.9753099120283328,
                "stationary_covariance": [
                  [
                    1.0006253908692935,
                    0.0,
                    0.0,
                    -1.04877609587864e-15,
                    -0.0,
                    -0.0
                  ],
                  [
                    0.0,
                    0.3466468921947007,
                    0.0,
                    0.0,
                    9.829313390749503e-17,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.5923416371856381,
                    0.0,
                    0.0,
                    -3.364274625851141e-16
                  ],
                  [
                    -1.0549251135774989e-15,
                    0.0,
                    0.0,
                    0.999999999999999,
                    -0.0,
                    0.0
                  ],
                  [
                    -0.0,
                    2.1874860141549894e-16,
                    -0.0,
                    0.0,
                    0.9999999999999979,
                    0.0
                  ],
                  [
                    -0.0,
                    0.0,
                    -3.791513155905078e-16,
                    0.0,
                    0.0,
                    0.9999999999999998
                  ]
                ]
              },
              "steps": 80
            },
            {
              "config": "none",
              "constraint_residual": 0.0,
              "data": "constraints-0-CSVR-0.1.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 1.571266996917953,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 3.851907399256418,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.778865043980625e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.571266996917953
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.013671875,
                    0.009476430551820784,
                    0.017578125,
                    0.018695766970879935
                  ],
                  "mean_K": 1.5101789305703033,
                  "product_empirical_SE_approximate": [
                    0.043849346635498436,
                    0.04371870936175972,
                    0.044674871868357564
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9836396073824293,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9855633223653387,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9836396073824293
                    },
                    {
                      "centered_product": 0.9677138439133516,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9678099224040653,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.9677138439133516
                    },
                    {
                      "centered_product": 1.0665968843587796,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.066984616371203,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.1547582728383512e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0665968843587796
                    }
                  ],
                  "temperature_actual_f": 1.0067859537135355,
                  "temperature_wrong_ambient3": 1.0067859537135355,
                  "time": 0.0,
                  "variance_K": 1.5728029372863968
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.21428056005904259,
                    "correlation": 0.14140138152226453,
                    "null_reason": null,
                    "raw_product": 2.472645980899079,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.467727883960478e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.4615317412564728
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.017578125,
                    0.0205078125,
                    0.007360371068542926,
                    0.013417254949110724
                  ],
                  "mean_K": 1.4954290350132142,
                  "product_empirical_SE_approximate": [
                    0.03511074589356891,
                    0.03339766975451729,
                    0.03364421042514844
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.7598551143946257,
                      "correlation": 0.7719554406791084,
                      "null_reason": null,
                      "raw_product": 0.7617774731319769,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.985011065284479
                    },
                    {
                      "centered_product": 0.5266815307227924,
                      "correlation": 0.5405003924160704,
                      "null_reason": null,
                      "raw_product": 0.5272523842039032,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.9811992261121646
                    },
                    {
                      "centered_product": 0.7053432090138421,
                      "correlation": 0.6764780521409453,
                      "null_reason": null,
                      "raw_product": 0.7054900775544664,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0585307007759713e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0192793984784139
                    }
                  ],
                  "temperature_actual_f": 0.9969526900088095,
                  "temperature_wrong_ambient3": 0.9969526900088095,
                  "time": 0.5,
                  "variance_K": 1.4629604135353158
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.03419656881203239,
                    "correlation": -0.022820465695381403,
                    "null_reason": null,
                    "raw_product": 2.229816954612262,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.424873382505778e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.429111356907737
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.013671875,
                    0.0263671875,
                    0.0068359375,
                    0.010020245050889276
                  ],
                  "mean_K": 1.4991690571191543,
                  "product_empirical_SE_approximate": [
                    0.029794695028630247,
                    0.031131286399759782,
                    0.029987111653629554
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.38852041433922313,
                      "correlation": 0.3994653669239325,
                      "null_reason": null,
                      "raw_product": 0.39007017879771466,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9616862652231855
                    },
                    {
                      "centered_product": -0.14198876171654937,
                      "correlation": -0.14093613889611448,
                      "null_reason": null,
                      "raw_product": -0.14138701647097246,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.1257606577096053e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 1.0488569269356174
                    },
                    {
                      "centered_product": 0.14762017278092193,
                      "correlation": 0.14419617062585777,
                      "null_reason": null,
                      "raw_product": 0.1473695078339739,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 0.9826155976437424
                    }
                  ],
                  "temperature_actual_f": 0.9994460380794362,
                  "temperature_wrong_ambient3": 0.9994460380794362,
                  "time": 1.0,
                  "variance_K": 1.4305083377062782
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.22617035321458037,
                    "correlation": 0.15177382676306936,
                    "null_reason": null,
                    "raw_product": 2.4331218148737834,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.166989785355948e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.413277989096148
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.019006816431457074,
                    0.015100566431457074,
                    0.012243183568542954,
                    0.016742641970879935
                  ],
                  "mean_K": 1.4613840896494108,
                  "product_empirical_SE_approximate": [
                    0.031108500203770564,
                    0.034322904484910266,
                    0.03682914863023465
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.3347875312570264,
                      "correlation": -0.348932580094245,
                      "null_reason": null,
                      "raw_product": -0.33308112426943914,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9358785606711869
                    },
                    {
                      "centered_product": -0.6642638003979887,
                      "correlation": -0.698330941242045,
                      "null_reason": null,
                      "raw_product": -0.6643235338270431,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.9350000795264937
                    },
                    {
                      "centered_product": -0.7501300122442137,
                      "correlation": -0.7089547581505646,
                      "null_reason": null,
                      "raw_product": -0.7506546844602912,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.1211422240196752e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0496287779350135
                    }
                  ],
                  "temperature_actual_f": 0.9742560597662738,
                  "temperature_wrong_ambient3": 0.9742560597662738,
                  "time": 2.0,
                  "variance_K": 1.4146594925067992
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.044468692744858915,
                    "correlation": 0.030866271328209835,
                    "null_reason": null,
                    "raw_product": 2.2218101652265956,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 6.86560629096049e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.3209622222261106
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.027795878931457046,
                    0.0244140625,
                    0.0087890625,
                    0.017323504949110724
                  ],
                  "mean_K": 1.4417771486584612,
                  "product_empirical_SE_approximate": [
                    0.03133153842982099,
                    0.03221347339494002,
                    0.03367857837513487
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.40933767332108095,
                      "correlation": -0.42412942023626693,
                      "null_reason": null,
                      "raw_product": -0.4122890534239022,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9469578049536382
                    },
                    {
                      "centered_product": 0.47652560420476797,
                      "correlation": 0.49855051254038074,
                      "null_reason": null,
                      "raw_product": 0.47692029339699954,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.944076512857732
                    },
                    {
                      "centered_product": 0.3520579928316353,
                      "correlation": 0.3433893895111221,
                      "null_reason": null,
                      "raw_product": 0.3526406938641845,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 0.985494859436687
                    }
                  ],
                  "temperature_actual_f": 0.9611847657723075,
                  "temperature_wrong_ambient3": 0.9611847657723075,
                  "time": 4.0,
                  "variance_K": 1.3222534853954422
                }
              ],
              "f": 3,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 337396812951774258688838857229294620381,
                  "state": 135950687695889591102396259983722760405
                },
                "uinteger": 0
              },
              "h": 0.1,
              "id": "constraints-0-CSVR-0.1",
              "kind": "CSVR",
              "matrix_reference": null,
              "steps": 40
            },
            {
              "config": "none",
              "constraint_residual": 0.0,
              "data": "constraints-0-CSVR-0.05.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 1.571266996917953,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 3.851907399256418,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.778865043980625e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.571266996917953
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.013671875,
                    0.009476430551820784,
                    0.017578125,
                    0.018695766970879935
                  ],
                  "mean_K": 1.5101789305703033,
                  "product_empirical_SE_approximate": [
                    0.043849346635498436,
                    0.04371870936175972,
                    0.044674871868357564
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9836396073824293,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9855633223653387,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9836396073824293
                    },
                    {
                      "centered_product": 0.9677138439133516,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9678099224040653,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.9677138439133516
                    },
                    {
                      "centered_product": 1.0665968843587796,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.066984616371203,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.1547582728383512e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0665968843587796
                    }
                  ],
                  "temperature_actual_f": 1.0067859537135355,
                  "temperature_wrong_ambient3": 1.0067859537135355,
                  "time": 0.0,
                  "variance_K": 1.5728029372863968
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.2868896107153046,
                    "correlation": 0.18248939958622246,
                    "null_reason": null,
                    "raw_product": 2.5376291224107135,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.662209635788104e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.5729117950651594
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.01953125,
                    0.009765625,
                    0.005859375,
                    0.020978519401200657
                  ],
                  "mean_K": 1.4903793624278951,
                  "product_empirical_SE_approximate": [
                    0.03623719325978912,
                    0.03343127578851958,
                    0.03410959915621236
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.7666080256817105,
                      "correlation": 0.7740128877072247,
                      "null_reason": null,
                      "raw_product": 0.7690527283281888,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0202521428675205e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9972736207117023
                    },
                    {
                      "centered_product": 0.5443388894388834,
                      "correlation": 0.5536925502104036,
                      "null_reason": null,
                      "raw_product": 0.5445992809848756,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.9987445244627429
                    },
                    {
                      "centered_product": 0.7072389329915738,
                      "correlation": 0.6914362756410926,
                      "null_reason": null,
                      "raw_product": 0.707330044345927,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 0.9809066715743676
                    }
                  ],
                  "temperature_actual_f": 0.9935862416185968,
                  "temperature_wrong_ambient3": 0.9935862416185968,
                  "time": 0.5,
                  "variance_K": 1.5744493432519289
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.04116957572678233,
                    "correlation": 0.025539814538765696,
                    "null_reason": null,
                    "raw_product": 2.3848904910283,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 8.203722258740851e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.6537403221895604
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.0185546875,
                    0.0283203125,
                    0.004430683568542926,
                    0.017832745050889276
                  ],
                  "mean_K": 1.5519491550689533,
                  "product_empirical_SE_approximate": [
                    0.03161447559141157,
                    0.03119508994797994,
                    0.031147285735996018
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.4050954157582435,
                      "correlation": 0.40131344137055425,
                      "null_reason": null,
                      "raw_product": 0.406899786940607,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.095369456320339e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 1.0358842675743374
                    },
                    {
                      "centered_product": -0.1347455906078644,
                      "correlation": -0.13422200911647597,
                      "null_reason": null,
                      "raw_product": -0.13410167188679312,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.1118886690710923e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 1.0414410689812454
                    },
                    {
                      "centered_product": 0.163144148424528,
                      "correlation": 0.1563695165846315,
                      "null_reason": null,
                      "raw_product": 0.16318854277228356,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.061014593070925e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0205599114835626
                    }
                  ],
                  "temperature_actual_f": 1.0346327700459688,
                  "temperature_wrong_ambient3": 1.0346327700459688,
                  "time": 1.0,
                  "variance_K": 1.6553568816442912
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.19110732475170014,
                    "correlation": 0.12673742154766593,
                    "null_reason": null,
                    "raw_product": 2.3684958833630136,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.120496843188983e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.4470880025124333
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.006311503931457074,
                    0.022913066431457046,
                    0.01953125,
                    0.030018817449110724
                  ],
                  "mean_K": 1.4418083278310903,
                  "product_empirical_SE_approximate": [
                    0.0321096020574472,
                    0.03206578640576307,
                    0.03571824953820919
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.36581724560792345,
                      "correlation": -0.37085191173801063,
                      "null_reason": null,
                      "raw_product": -0.36572466032312334,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 0.9892163794571593
                    },
                    {
                      "centered_product": -0.6815634835767284,
                      "correlation": -0.7434052618240166,
                      "null_reason": null,
                      "raw_product": -0.6815683020046909,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.8685891749939005
                    },
                    {
                      "centered_product": -0.7457069220421142,
                      "correlation": -0.7131225510934689,
                      "null_reason": null,
                      "raw_product": -0.7461926646669578,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.0715995343659754e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0251978752949789
                    }
                  ],
                  "temperature_actual_f": 0.9612055518873935,
                  "temperature_wrong_ambient3": 0.9612055518873935,
                  "time": 2.0,
                  "variance_K": 1.4485025557895717
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.07110090587616724,
                    "correlation": -0.04787231360229962,
                    "null_reason": null,
                    "raw_product": 2.188301407107124,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 7.778865043980625e-28,
                    "variance_resolution_floor_y": 7.355458664058102e-28,
                    "variance_x": 1.571266996917953,
                    "variance_y": 1.403884715169654
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.0263671875,
                    0.017053691431457074,
                    0.021032246068542926,
                    0.013201168098799343
                  ],
                  "mean_K": 1.4961156371914495,
                  "product_empirical_SE_approximate": [
                    0.028996512258376392,
                    0.030666725840450895,
                    0.03386830853710391
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.4181780640017496,
                      "correlation": -0.416813372365125,
                      "null_reason": null,
                      "raw_product": -0.41956669285329606,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0685632548546395e-28,
                      "variance_x": 0.9836396073824293,
                      "variance_y": 1.023300532526398
                    },
                    {
                      "centered_product": 0.5366374533231981,
                      "correlation": 0.578993492546663,
                      "null_reason": null,
                      "raw_product": 0.5366050503220818,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9677138439133516,
                      "variance_y": 0.8877029040204303
                    },
                    {
                      "centered_product": 0.35981856217626396,
                      "correlation": 0.33524650766199693,
                      "null_reason": null,
                      "raw_product": 0.36008155304656,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1547582728383512e-28,
                      "variance_resolution_floor_y": 2.181475873628555e-28,
                      "variance_x": 1.0665968843587796,
                      "variance_y": 1.0800361500318156
                    }
                  ],
                  "temperature_actual_f": 0.9974104247942996,
                  "temperature_wrong_ambient3": 0.9974104247942996,
                  "time": 4.0,
                  "variance_K": 1.4052570364943555
                }
              ],
              "f": 3,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 260567277286849155217764445817297956409,
                  "state": 80051129174447167016533680906610779875
                },
                "uinteger": 0
              },
              "h": 0.05,
              "id": "constraints-0-CSVR-0.05",
              "kind": "CSVR",
              "matrix_reference": null,
              "steps": 80
            },
            {
              "Cholesky": "K=L L^T positive diagonal;r=L^-T z",
              "config": "COM",
              "data": "constraints-initial-1.npz",
              "f": 2,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 183070402980457128648143570219981465659,
                  "state": 309932335399493218880883539528290357133
                },
                "uinteger": 0
              },
              "id": "constraints-initial-1",
              "seed": 94002
            },
            {
              "config": "COM",
              "constraint_residual": 2.6645352591003757e-15,
              "data": "constraints-1-Langevin-0.1.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 1.0362449286174866,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 2.0345874751732422,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.108816684586233e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.0362449286174866
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.019983378931457046,
                    0.006311503931457074,
                    0.012780659712632758
                  ],
                  "canonical_CDF_errors": [
                    0.019983378931457046,
                    0.006311503931457074,
                    0.012780659712633424
                  ],
                  "mean_K": 0.9991709295990131,
                  "product_empirical_SE_approximate": [
                    0.04716843000566228,
                    0.044024821052692106
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22119921692859554,
                      0.39346934028736724,
                      0.6321205588285593,
                      0.8646647167633862,
                      0.981684361111264
                    ],
                    "K_CDF_refinement": 1.3322676295501878e-15,
                    "canonical_start_covariance": [
                      [
                        0.6997714670398781,
                        0.22321824011904975,
                        0.0,
                        0.0
                      ],
                      [
                        0.22321824011904978,
                        0.5775329069746842,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "continuous_companion_error": 0.0,
                    "continuous_crosscov": [
                      [
                        0.6997714670398781,
                        0.22321824011904975,
                        0.0,
                        0.0
                      ],
                      [
                        0.22321824011904978,
                        0.5775329069746842,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.6997714670398781,
                        0.22321824011904975,
                        0.0,
                        0.0
                      ],
                      [
                        0.22321824011904978,
                        0.5775329069746842,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "time": 0
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9847031422108882,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.985606953887286,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9847031422108882
                    },
                    {
                      "centered_product": 1.0122444245415279,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.01273490531074,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0452018538300057e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0122444245415279
                    }
                  ],
                  "temperature_actual_f": 0.9991709295990131,
                  "temperature_wrong_ambient3": 0.6661139530660087,
                  "time": 0.0,
                  "variance_K": 1.0372578757617852
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.22103723862128558,
                    "correlation": 0.22879032034080596,
                    "null_reason": null,
                    "raw_product": 1.1843178365533626,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.6960130815970085e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9007270012658953
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.01041005719142643,
                    0.01688787236850353,
                    0.0256479835502319
                  ],
                  "canonical_CDF_errors": [
                    0.010290058568542954,
                    0.017053691431457074,
                    0.026082566171442334
                  ],
                  "mean_K": 0.9640798880314309,
                  "product_empirical_SE_approximate": [
                    0.035113734633174416,
                    0.033895294939485815
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22142934055158559,
                      0.3938277184834615,
                      0.6325551414497681,
                      0.8649842411334661,
                      0.9817707260680808
                    ],
                    "K_CDF_refinement": 2.220446049250313e-16,
                    "canonical_start_covariance": [
                      [
                        0.7005369717541063,
                        0.2229595230144589,
                        0.0012016294695671118,
                        -0.0003313001182970077
                      ],
                      [
                        0.222959523014459,
                        0.5784400901033316,
                        -0.00033130011829700075,
                        0.0013830557248248106
                      ],
                      [
                        0.001201629469567059,
                        -0.00033130011829696367,
                        0.9990086474910849,
                        0.0006907725075403865
                      ],
                      [
                        -0.00033130011829702677,
                        0.0013830557248247855,
                        0.0006907725075404013,
                        0.9986303673083842
                      ]
                    ],
                    "continuous_companion_error": 7.771561172376096e-16,
                    "continuous_crosscov": [
                      [
                        0.5966801962706701,
                        0.22190778175846662,
                        0.367471318328673,
                        0.009830805756439067
                      ],
                      [
                        0.22190778175846687,
                        0.47515926816484366,
                        0.009830805756439066,
                        0.36208778184300444
                      ],
                      [
                        -0.3674713183286729,
                        -0.00983080575643899,
                        0.46531549908468534,
                        0.05252853956601034
                      ],
                      [
                        -0.009830805756439135,
                        -0.36208778184300444,
                        0.05252853956601033,
                        0.4365498702747286
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.5958488975475914,
                        0.22193811615880646,
                        0.3682492405797129,
                        0.009507388780550872
                      ],
                      [
                        0.22193811615880651,
                        0.4743113577463403,
                        0.009507388780550872,
                        0.36304281339036365
                      ],
                      [
                        -0.36676359906167993,
                        -0.010040438602359963,
                        0.46598251410387637,
                        0.05236507936357909
                      ],
                      [
                        -0.01004043860235997,
                        -0.361265263636578,
                        0.052365079363579085,
                        0.4373063992142972
                      ]
                    ],
                    "time": 0.5
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.45695544808152155,
                      "correlation": 0.46309751335164256,
                      "null_reason": null,
                      "raw_product": 0.4571984054302953,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9887750458572853
                    },
                    {
                      "centered_product": 0.39432091891433707,
                      "correlation": 0.4046251602563819,
                      "null_reason": null,
                      "raw_product": 0.395052515072281,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.9382281784026649
                    }
                  ],
                  "temperature_actual_f": 0.9640798880314309,
                  "temperature_wrong_ambient3": 0.6427199253542872,
                  "time": 0.5,
                  "variance_K": 0.9016074773179636
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.024930421373521177,
                    "correlation": 0.025080523702223342,
                    "null_reason": null,
                    "raw_product": 1.014659352883852,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.9070875527419597e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9535064134061979
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.011991662569849182,
                    0.010520515837058597,
                    0.0049518569919632105
                  ],
                  "canonical_CDF_errors": [
                    0.012170878931457074,
                    0.010290058568542926,
                    0.005574753671442334
                  ],
                  "mean_K": 0.9905501673347609,
                  "product_empirical_SE_approximate": [
                    0.030836226823389244,
                    0.03132896866914088
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22152911807267733,
                      0.3939830737728989,
                      0.6327434555080368,
                      0.8651225870178938,
                      0.98180805999324
                    ],
                    "K_CDF_refinement": 1.1102230246251565e-16,
                    "canonical_start_covariance": [
                      [
                        0.7016297771762254,
                        0.22283866521561047,
                        0.0008101021694420941,
                        0.0001368239047998365
                      ],
                      [
                        0.22283866521561055,
                        0.5795990795581532,
                        0.0001368239047998157,
                        0.0007351747930039211
                      ],
                      [
                        0.0008101021694420993,
                        0.0001368239047998919,
                        0.9985197901682885,
                        0.0007720944977699673
                      ],
                      [
                        0.00013682390479974094,
                        0.0007351747930038309,
                        0.0007720944977700397,
                        0.9980969765147479
                      ]
                    ],
                    "continuous_companion_error": 1.1657341758564144e-15,
                    "continuous_crosscov": [
                      [
                        0.37561361112221064,
                        0.20726034241491514,
                        0.47814481004914705,
                        0.05436089112537266
                      ],
                      [
                        0.20726034241491542,
                        0.2621138997997576,
                        0.05436089112537265,
                        0.44837575062334906
                      ],
                      [
                        -0.4781448100491469,
                        -0.054360891125372415,
                        0.0035313603586597467,
                        0.11834171013709222
                      ],
                      [
                        -0.05436089112537285,
                        -0.44837575062334906,
                        0.11834171013709215,
                        -0.06127481424022351
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.3742099045235817,
                        0.2072446603639547,
                        0.47886107707012243,
                        0.05419660069042217
                      ],
                      [
                        0.20724466036395475,
                        0.2607187809909399,
                        0.05419660069042218,
                        0.4491819862158436
                      ],
                      [
                        -0.476995077827149,
                        -0.05468321117089867,
                        0.004070934562781613,
                        0.11836315241829155
                      ],
                      [
                        -0.05468321117089867,
                        -0.44704950980499014,
                        0.11836315241829157,
                        -0.06074698223771146
                      ]
                    ],
                    "time": 1
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.02088172414255842,
                      "correlation": -0.021263363312888018,
                      "null_reason": null,
                      "raw_product": -0.02153608517206179,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9794075897660819
                    },
                    {
                      "centered_product": -0.08921058168179799,
                      "correlation": -0.0886262829557955,
                      "null_reason": null,
                      "raw_product": -0.08886309492767044,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.021945641042463e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0009728055259828
                    }
                  ],
                  "temperature_actual_f": 0.9905501673347609,
                  "temperature_wrong_ambient3": 0.6603667782231739,
                  "time": 1.0,
                  "variance_K": 0.954438482236507
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.07203065723074557,
                    "correlation": 0.07136668355810304,
                    "null_reason": null,
                    "raw_product": 1.0477172422737602,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.910948038201473e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9830628989283363
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.013112323994695418,
                    0.0048828125,
                    0.023451596879722536
                  ],
                  "canonical_CDF_errors": [
                    0.013147441431457074,
                    0.0048828125,
                    0.023522847212633424
                  ],
                  "mean_K": 0.9764961691135039,
                  "product_empirical_SE_approximate": [
                    0.031230187346333982,
                    0.03242203389794852
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22124496242597258,
                      0.39354059062027746,
                      0.6322069827545658,
                      0.864728293493391,
                      0.9817015638106206
                    ],
                    "K_CDF_refinement": 3.3306690738754696e-16,
                    "canonical_start_covariance": [
                      [
                        0.7021666194004111,
                        0.22335155728814138,
                        1.0999444883044718e-05,
                        7.4388213512504e-05
                      ],
                      [
                        0.22335155728814135,
                        0.5798550523140479,
                        7.438821351246931e-05,
                        -2.9736957754621096e-05
                      ],
                      [
                        1.0999444883008289e-05,
                        7.438821351246871e-05,
                        0.9997097802558996,
                        -0.0002020883772064449
                      ],
                      [
                        7.438821351251154e-05,
                        -2.9736957754667934e-05,
                        -0.00020208837720640718,
                        0.99982044770056
                      ]
                    ],
                    "continuous_companion_error": 1.3877787807814457e-15,
                    "continuous_crosscov": [
                      [
                        -0.0148590398288808,
                        0.09473363701015752,
                        0.24782089075739816,
                        0.15687352534163873
                      ],
                      [
                        0.09473363701015758,
                        -0.06673698390587268,
                        0.1568735253416387,
                        0.16191396021316862
                      ],
                      [
                        -0.24782089075739805,
                        -0.15687352534163843,
                        -0.3317233169948732,
                        0.03958660284561795
                      ],
                      [
                        -0.156873525341639,
                        -0.16191396021316867,
                        0.039586602845617665,
                        -0.3534016947436661
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.016013991064713833,
                        0.09418775171172018,
                        0.2473354825367842,
                        0.15732718193781706
                      ],
                      [
                        0.09418775171172022,
                        -0.0675929979544652,
                        0.1573271819378171,
                        0.16118012099940826
                      ],
                      [
                        -0.24657538075699886,
                        -0.1569399323619945,
                        -0.3313588038276292,
                        0.03949170277647987
                      ],
                      [
                        -0.15693993236199458,
                        -0.16063208446352584,
                        0.039491702776479794,
                        -0.3529852124909397
                      ]
                    ],
                    "time": 2
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.2992310607041365,
                      "correlation": -0.30477796352672026,
                      "null_reason": null,
                      "raw_product": -0.29997909837409914,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9789057840926367
                    },
                    {
                      "centered_product": -0.3249273097739112,
                      "correlation": -0.32738166240319955,
                      "null_reason": null,
                      "raw_product": -0.3253239116072305,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.9731467509638899
                    }
                  ],
                  "temperature_actual_f": 0.9764961691135039,
                  "temperature_wrong_ambient3": 0.6509974460756692,
                  "time": 2.0,
                  "variance_K": 0.9840238597288528
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.033150179148868995,
                    "correlation": -0.03407283112329401,
                    "null_reason": null,
                    "raw_product": 0.9440118588189852,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.776228870450984e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9134670783794931
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.0185546875,
                    0.009765625,
                    0.004382989980541374
                  ],
                  "canonical_CDF_errors": [
                    0.0185546875,
                    0.009765625,
                    0.0043867205714048785
                  ],
                  "mean_K": 0.9779728463076971,
                  "product_empirical_SE_approximate": [
                    0.029412247910109535,
                    0.0298418013710196
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22120294751945863,
                      0.39347515104698105,
                      0.6321276076009652,
                      0.8646699029083265,
                      0.9816857648199219
                    ],
                    "K_CDF_refinement": 3.3306690738754696e-16,
                    "canonical_start_covariance": [
                      [
                        0.7022339347876843,
                        0.22320239351736043,
                        1.6178668311507202e-05,
                        2.81658278816657e-05
                      ],
                      [
                        0.22320239351736046,
                        0.5800040526234157,
                        2.8165827881755905e-05,
                        7.545244712654081e-07
                      ],
                      [
                        1.6178668311444752e-05,
                        2.81658278817726e-05,
                        0.999979305410081,
                        -5.60328197363397e-06
                      ],
                      [
                        2.816582788166743e-05,
                        7.545244712029581e-07,
                        -5.603281973608383e-06,
                        0.9999823738740188
                      ]
                    ],
                    "continuous_companion_error": 8.743006318923108e-16,
                    "continuous_crosscov": [
                      [
                        -0.06616640488504115,
                        -0.08533608893151477,
                        -0.06597125906704968,
                        -0.02698141454669231
                      ],
                      [
                        -0.08533608893151487,
                        -0.01943473713683083,
                        -0.02698141454669231,
                        -0.05119572252957651
                      ],
                      [
                        0.06597125906704962,
                        0.026981414546692162,
                        0.011881755131286956,
                        -0.09987252601547353
                      ],
                      [
                        0.026981414546692478,
                        0.05119572252957655,
                        -0.0998725260154735,
                        0.06657385271118989
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.06583838066349607,
                        -0.08539174856948395,
                        -0.06602290981445419,
                        -0.027599702215054235
                      ],
                      [
                        -0.08539174856948398,
                        -0.01907623263735017,
                        -0.027599702215054218,
                        -0.05090878717287692
                      ],
                      [
                        0.06579733598794903,
                        0.027567414768325124,
                        0.012079328261686605,
                        -0.09962392188120825
                      ],
                      [
                        0.027567414768325197,
                        0.05070089456719957,
                        -0.09962392188120826,
                        0.06663528548234827
                      ]
                    ],
                    "time": 4
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.028733747227944674,
                      "correlation": 0.029838771704704874,
                      "null_reason": null,
                      "raw_product": 0.028355978191475707,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9417103133443006
                    },
                    {
                      "centered_product": 0.06021499536054231,
                      "correlation": 0.059436312406446624,
                      "null_reason": null,
                      "raw_product": 0.06045650528403063,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0479131657553742e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0139585638432607
                    }
                  ],
                  "temperature_actual_f": 0.9779728463076971,
                  "temperature_wrong_ambient3": 0.6519818975384647,
                  "time": 4.0,
                  "variance_K": 0.9143600080748787
                }
              ],
              "f": 2,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 237712354035842793337856831390074569723,
                  "state": 249736649844496160056474194186212308571
                },
                "uinteger": 0
              },
              "h": 0.1,
              "id": "constraints-1-Langevin-0.1",
              "kind": "Langevin",
              "matrix_reference": {
                "Dh": [
                  [
                    0.99185,
                    0.0031500000000000013,
                    0.09512294245007141,
                    0.0
                  ],
                  [
                    0.0031500000000000013,
                    0.990125,
                    0.0,
                    0.09512294245007141
                  ],
                  [
                    -0.15432418008948134,
                    0.0593873575666813,
                    0.8974629930789665,
                    0.002850237866813274
                  ],
                  [
                    0.0593873575666813,
                    -0.18684582828075919,
                    0.002850237866813274,
                    0.8959021485328544
                  ]
                ],
                "Lyapunov_residual": 5.55111512312578e-17,
                "Qh": [
                  [
                    0.0009516258196404044,
                    0.0,
                    0.008978369827383962,
                    2.8514256143831723e-05
                  ],
                  [
                    0.0,
                    0.0009516258196404044,
                    2.8514256143831723e-05,
                    0.008962754877590911
                  ],
                  [
                    0.00897836982738396,
                    2.851425614383172e-05,
                    0.17987228209653933,
                    0.0005375829604322771
                  ],
                  [
                    2.851425614383172e-05,
                    0.008962754877590911,
                    0.0005375829604322771,
                    0.17957789142773117
                  ]
                ],
                "canonical_initial_covariance": [
                  [
                    0.6997714670398781,
                    0.22321824011904975,
                    0.0,
                    0.0
                  ],
                  [
                    0.22321824011904978,
                    0.5775329069746842,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    1.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    1.0
                  ]
                ],
                "half_bath_B": [
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.09516258196404043,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.09516258196404043
                  ]
                ],
                "noise_identity": "Qh=(OhVh)B(OhVh)^T+B; initialSn=S0, stationarySh separately retained",
                "spectral_radius": 0.9512294245007139,
                "stationary_covariance": [
                  [
                    0.702281702507259,
                    0.22321426688032261,
                    -1.7838661224961157e-16,
                    -3.219320892942209e-16
                  ],
                  [
                    0.22321426688032248,
                    0.5800453182632733,
                    1.6739818938414186e-16,
                    -5.033493846217708e-16
                  ],
                  [
                    -4.611235138030637e-16,
                    6.793842472401767e-17,
                    1.0000000000000002,
                    -1.022529604813999e-16
                  ],
                  [
                    -2.8956683839099573e-16,
                    -4.0591616056695823e-16,
                    -9.832959901216849e-17,
                    1.0000000000000007
                  ]
                ]
              },
              "steps": 40
            },
            {
              "config": "COM",
              "constraint_residual": 2.220446049250313e-15,
              "data": "constraints-1-Langevin-0.05.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 1.0362449286174866,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 2.0345874751732422,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.108816684586233e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.0362449286174866
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.019983378931457046,
                    0.006311503931457074,
                    0.012780659712632758
                  ],
                  "canonical_CDF_errors": [
                    0.019983378931457046,
                    0.006311503931457074,
                    0.012780659712633424
                  ],
                  "mean_K": 0.9991709295990131,
                  "product_empirical_SE_approximate": [
                    0.04716843000566228,
                    0.044024821052692106
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22119921692859554,
                      0.39346934028736724,
                      0.6321205588285593,
                      0.8646647167633862,
                      0.981684361111264
                    ],
                    "K_CDF_refinement": 1.3322676295501878e-15,
                    "canonical_start_covariance": [
                      [
                        0.6997714670398781,
                        0.22321824011904975,
                        0.0,
                        0.0
                      ],
                      [
                        0.22321824011904978,
                        0.5775329069746842,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "continuous_companion_error": 0.0,
                    "continuous_crosscov": [
                      [
                        0.6997714670398781,
                        0.22321824011904975,
                        0.0,
                        0.0
                      ],
                      [
                        0.22321824011904978,
                        0.5775329069746842,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.6997714670398781,
                        0.22321824011904975,
                        0.0,
                        0.0
                      ],
                      [
                        0.22321824011904978,
                        0.5775329069746842,
                        0.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        1.0,
                        0.0
                      ],
                      [
                        0.0,
                        0.0,
                        0.0,
                        1.0
                      ]
                    ],
                    "time": 0
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9847031422108882,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.985606953887286,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9847031422108882
                    },
                    {
                      "centered_product": 1.0122444245415279,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.01273490531074,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0452018538300057e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0122444245415279
                    }
                  ],
                  "temperature_actual_f": 0.9991709295990131,
                  "temperature_wrong_ambient3": 0.6661139530660087,
                  "time": 0.0,
                  "variance_K": 1.0372578757617852
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.1933576317969988,
                    "correlation": 0.1988197560564847,
                    "null_reason": null,
                    "raw_product": 1.1504427315702945,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.6961809894912298e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9127275198659243
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.013117462299792049,
                    0.015625,
                    0.027766763237865477
                  ],
                  "canonical_CDF_errors": [
                    0.013147441431457046,
                    0.015625,
                    0.02782422057140488
                  ],
                  "mean_K": 0.9578792491064495,
                  "product_empirical_SE_approximate": [
                    0.03487013970141609,
                    0.033524111583330234
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22125667426213452,
                      0.3935588320112071,
                      0.6322291082946843,
                      0.8647445690463347,
                      0.9817059672246345
                    ],
                    "K_CDF_refinement": 3.3306690738754696e-16,
                    "canonical_start_covariance": [
                      [
                        0.6999611418648721,
                        0.22315438413855282,
                        0.0003003068659319448,
                        -8.277732597764222e-05
                      ],
                      [
                        0.22315438413855276,
                        0.5777575505509028,
                        -8.277732597760405e-05,
                        0.0003456373063482469
                      ],
                      [
                        0.0003003068659319739,
                        -8.277732597760416e-05,
                        0.9997522393016814,
                        0.0001725864516139837
                      ],
                      [
                        -8.277732597764067e-05,
                        0.000345637306348246,
                        0.00017258645161398716,
                        0.9996577276734169
                      ]
                    ],
                    "continuous_companion_error": 7.771561172376096e-16,
                    "continuous_crosscov": [
                      [
                        0.5966801962706701,
                        0.22190778175846662,
                        0.367471318328673,
                        0.009830805756439067
                      ],
                      [
                        0.22190778175846687,
                        0.47515926816484366,
                        0.009830805756439066,
                        0.36208778184300444
                      ],
                      [
                        -0.3674713183286729,
                        -0.00983080575643899,
                        0.46531549908468534,
                        0.05252853956601034
                      ],
                      [
                        -0.009830805756439135,
                        -0.36208778184300444,
                        0.05252853956601033,
                        0.4365498702747286
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.5964726874459721,
                        0.22191521975753423,
                        0.3676651163269337,
                        0.009750407745075348
                      ],
                      [
                        0.22191521975753425,
                        0.47494768615017957,
                        0.009750407745075348,
                        0.3623256073236782
                      ],
                      [
                        -0.3672943967127254,
                        -0.009883140225068808,
                        0.4654819925803747,
                        0.052487849872427765
                      ],
                      [
                        -0.009883140225068775,
                        -0.3618822008751877,
                        0.052487849872427765,
                        0.43673864622166436
                      ]
                    ],
                    "time": 0.5
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.4574241435521475,
                      "correlation": 0.45828225550797846,
                      "null_reason": null,
                      "raw_product": 0.4576533066275723,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0432998342032757e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 1.011734966100402
                    },
                    {
                      "centered_product": 0.3727583453917821,
                      "correlation": 0.3897481609847847,
                      "null_reason": null,
                      "raw_product": 0.37236625303475723,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.9036519871496438
                    }
                  ],
                  "temperature_actual_f": 0.9578792491064495,
                  "temperature_wrong_ambient3": 0.6385861660709663,
                  "time": 0.5,
                  "variance_K": 0.9136197266302116
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.011817456377568095,
                    "correlation": -0.011293012522252333,
                    "null_reason": null,
                    "raw_product": 0.9820028470360606,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.1319716691208195e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.0567347232521351
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.004313559006934864,
                    0.01016011957115237,
                    0.013231484438227747
                  ],
                  "canonical_CDF_errors": [
                    0.004358378931457074,
                    0.010217753931457074,
                    0.013387253671442334
                  ],
                  "mean_K": 0.9946449340879724,
                  "product_empirical_SE_approximate": [
                    0.029751248972186794,
                    0.0307599913034299
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22128167235860524,
                      0.3935977654326925,
                      0.6322763280617723,
                      0.8647792983751059,
                      0.9817153603802422
                    ],
                    "K_CDF_refinement": 5.551115123125783e-16,
                    "canonical_start_covariance": [
                      [
                        0.7002336223527789,
                        0.22312418699288084,
                        0.00020317689879175175,
                        3.369410262487925e-05
                      ],
                      [
                        0.22312418699288072,
                        0.5780465675709634,
                        3.369410262499721e-05,
                        0.00018472536640187732
                      ],
                      [
                        0.00020317689879176216,
                        3.369410262492546e-05,
                        0.9996296111919154,
                        0.00019333222392883982
                      ],
                      [
                        3.369410262495327e-05,
                        0.00018472536640189033,
                        0.00019333222392878258,
                        0.9995237387835736
                      ]
                    ],
                    "continuous_companion_error": 1.1657341758564144e-15,
                    "continuous_crosscov": [
                      [
                        0.37561361112221064,
                        0.20726034241491514,
                        0.47814481004914705,
                        0.05436089112537266
                      ],
                      [
                        0.20726034241491542,
                        0.2621138997997576,
                        0.05436089112537265,
                        0.44837575062334906
                      ],
                      [
                        -0.4781448100491469,
                        -0.054360891125372415,
                        0.0035313603586597467,
                        0.11834171013709222
                      ],
                      [
                        -0.05436089112537285,
                        -0.44837575062334906,
                        0.11834171013709215,
                        -0.06127481424022351
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.3752631025893961,
                        0.20725627828604823,
                        0.4783232962627049,
                        0.054320075956834524
                      ],
                      [
                        0.20725627828604826,
                        0.261765616861322,
                        0.054320075956834524,
                        0.448576588000629
                      ],
                      [
                        -0.4778573929345457,
                        -0.05444136441097883,
                        0.003666182459918738,
                        0.11834705833121371
                      ],
                      [
                        -0.05444136441097881,
                        -0.4480442648047239,
                        0.11834705833121371,
                        -0.06114292091193646
                      ]
                    ],
                    "time": 1
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.01620309835803873,
                      "correlation": 0.01619324528556866,
                      "null_reason": null,
                      "raw_product": 0.015953586849672404,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0534911880312297e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 1.016770703195153
                    },
                    {
                      "centered_product": -0.10832295469239392,
                      "correlation": -0.10918026083112516,
                      "null_reason": null,
                      "raw_product": -0.10833109371622276,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.9724501483237917
                    }
                  ],
                  "temperature_actual_f": 0.9946449340879724,
                  "temperature_wrong_ambient3": 0.6630966227253149,
                  "time": 1.0,
                  "variance_K": 1.0577676995211989
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.15039632619052073,
                    "correlation": 0.14055225293402132,
                    "null_reason": null,
                    "raw_product": 1.1549947332845116,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.272879939644897e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.1049341957415444
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.0263671875,
                    0.007282600363243241,
                    0.020575261496795116
                  ],
                  "canonical_CDF_errors": [
                    0.0263671875,
                    0.007288066431457074,
                    0.020593159712633424
                  ],
                  "mean_K": 1.005431980989635,
                  "product_empirical_SE_approximate": [
                    0.03425203485148224,
                    0.03414176191504986
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22121070792880235,
                      0.3934872385032049,
                      0.6321422700152843,
                      0.8646806903047277,
                      0.981688684323045
                    ],
                    "K_CDF_refinement": 6.661338147750939e-16,
                    "canonical_start_covariance": [
                      [
                        0.7003685202625939,
                        0.223251934831432,
                        2.8412161653299482e-06,
                        1.895229521223342e-05
                      ],
                      [
                        0.22325193483143205,
                        0.578111508331096,
                        1.8952295212320156e-05,
                        -7.537421689204123e-06
                      ],
                      [
                        2.8412161653581375e-06,
                        1.895229521236641e-05,
                        0.9999271491690439,
                        -5.053196865242144e-05
                      ],
                      [
                        1.8952295212197045e-05,
                        -7.537421689192414e-06,
                        -5.053196865243987e-05,
                        0.9999548214375922
                      ]
                    ],
                    "continuous_companion_error": 1.3877787807814457e-15,
                    "continuous_crosscov": [
                      [
                        -0.0148590398288808,
                        0.09473363701015752,
                        0.24782089075739816,
                        0.15687352534163873
                      ],
                      [
                        0.09473363701015758,
                        -0.06673698390587268,
                        0.1568735253416387,
                        0.16191396021316862
                      ],
                      [
                        -0.24782089075739805,
                        -0.15687352534163843,
                        -0.3317233169948732,
                        0.03958660284561795
                      ],
                      [
                        -0.156873525341639,
                        -0.16191396021316867,
                        0.039586602845617665,
                        -0.3534016947436661
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.015147924843377264,
                        0.09459746323216148,
                        0.24769989739980042,
                        0.15698645544498835
                      ],
                      [
                        0.09459746323216149,
                        -0.06695129756575147,
                        0.1569864554449883,
                        0.16173112417992588
                      ],
                      [
                        -0.24750936654615596,
                        -0.15689020712364962,
                        -0.33163211820728294,
                        0.039562890518088825
                      ],
                      [
                        -0.15689020712364965,
                        -0.16159330074034786,
                        0.03956289051808879,
                        -0.3532975106338555
                      ]
                    ],
                    "time": 2
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.2919693788545702,
                      "correlation": -0.2933892991484454,
                      "null_reason": null,
                      "raw_product": -0.2912766106403213,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0321248458569473e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 1.0057284804024151
                    },
                    {
                      "centered_product": -0.34799065614868385,
                      "correlation": -0.34508814205166016,
                      "null_reason": null,
                      "raw_product": -0.3480689978819791,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.028782585370644e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0045919642898675
                    }
                  ],
                  "temperature_actual_f": 1.005431980989635,
                  "temperature_wrong_ambient3": 0.6702879873264234,
                  "time": 2.0,
                  "variance_K": 1.1060142878194932
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.0015529331251588376,
                    "correlation": 0.001610847196580516,
                    "null_reason": null,
                    "raw_product": 0.9584003092349214,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.663257058766761e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.8968801214398847
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.015099937323369866,
                    0.012170336642405744,
                    0.023029285404728705
                  ],
                  "canonical_CDF_errors": [
                    0.015100566431457046,
                    0.012170878931457074,
                    0.023030595736612702
                  ],
                  "mean_K": 0.9576413281897265,
                  "product_empirical_SE_approximate": [
                    0.02924230375666655,
                    0.030843764971254455
                  ],
                  "reference": {
                    "K_CDF": [
                      0.22120015948766586,
                      0.3934708084179279,
                      0.6321223397587132,
                      0.8646660270952713,
                      0.9816847157777542
                    ],
                    "K_CDF_refinement": 6.661338147750939e-16,
                    "canonical_start_covariance": [
                      [
                        0.7003852045186388,
                        0.2232149493783166,
                        4.003789088815376e-06,
                        7.059521488235896e-06
                      ],
                      [
                        0.22321494937831662,
                        0.5781484465257515,
                        7.059521488412838e-06,
                        1.3786065460779165e-07
                      ],
                      [
                        4.003789088821014e-06,
                        7.059521488412255e-06,
                        0.9999948001440851,
                        -1.31039274871693e-06
                      ],
                      [
                        7.059521488231085e-06,
                        1.3786065463988403e-07,
                        -1.310392748745553e-06,
                        0.999995517740115
                      ]
                    ],
                    "continuous_companion_error": 8.743006318923108e-16,
                    "continuous_crosscov": [
                      [
                        -0.06616640488504115,
                        -0.08533608893151477,
                        -0.06597125906704968,
                        -0.02698141454669231
                      ],
                      [
                        -0.08533608893151487,
                        -0.01943473713683083,
                        -0.02698141454669231,
                        -0.05119572252957651
                      ],
                      [
                        0.06597125906704962,
                        0.026981414546692162,
                        0.011881755131286956,
                        -0.09987252601547353
                      ],
                      [
                        0.026981414546692478,
                        0.05119572252957655,
                        -0.0998725260154735,
                        0.06657385271118989
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.06608449628666142,
                        -0.08535047260311007,
                        -0.0659844837245965,
                        -0.02713554331764578
                      ],
                      [
                        -0.0853504726031101,
                        -0.019344951765910667,
                        -0.027135543317645776,
                        -0.05112454333636189
                      ],
                      [
                        0.06592794665198344,
                        0.027128029271829612,
                        0.011931340191664653,
                        -0.09981061036257849
                      ],
                      [
                        0.027128029271829654,
                        0.05107212109836251,
                        -0.09981061036257854,
                        0.06658953158069572
                      ]
                    ],
                    "time": 4
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.02338176118883193,
                      "correlation": -0.024137996350436383,
                      "null_reason": null,
                      "raw_product": -0.023394654364775017,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9528985863442611
                    },
                    {
                      "centered_product": 0.08470636717918963,
                      "correlation": 0.08582720457228683,
                      "null_reason": null,
                      "raw_product": 0.084469650139116,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.9622696411472733
                    }
                  ],
                  "temperature_actual_f": 0.9576413281897265,
                  "temperature_wrong_ambient3": 0.6384275521264843,
                  "time": 4.0,
                  "variance_K": 0.8977568371011163
                }
              ],
              "f": 2,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 100894312267429608755644403700068401877,
                  "state": 307436011725322806083553772947811211801
                },
                "uinteger": 0
              },
              "h": 0.05,
              "id": "constraints-1-Langevin-0.05",
              "kind": "Langevin",
              "matrix_reference": {
                "Dh": [
                  [
                    0.9979625,
                    0.0007875000000000003,
                    0.04876549560141663,
                    0.0
                  ],
                  [
                    0.0007875000000000003,
                    0.99753125,
                    0.0,
                    0.04876549560141663
                  ],
                  [
                    -0.07939468278626687,
                    0.030653041131808008,
                    0.9492912945482936,
                    0.0007490931717943125
                  ],
                  [
                    0.030653041131808008,
                    -0.09618087197749506,
                    0.0007490931717943125,
                    0.9488810768589777
                  ]
                ],
                "Lyapunov_residual": 5.551115123125791e-17,
                "Qh": [
                  [
                    0.000121926438748215,
                    0.0,
                    0.002373475455370824,
                    1.8729280119288296e-06
                  ],
                  [
                    0.0,
                    0.000121926438748215,
                    1.8729280119288296e-06,
                    0.0023724498043166723
                  ],
                  [
                    0.002373475455370824,
                    1.8729280119288294e-06,
                    0.09497375590005488,
                    7.290278017342197e-05
                  ],
                  [
                    1.8729280119288294e-06,
                    0.0023724498043166723,
                    7.290278017342197e-05,
                    0.09493383294900753
                  ]
                ],
                "canonical_initial_covariance": [
                  [
                    0.6997714670398781,
                    0.22321824011904975,
                    0.0,
                    0.0
                  ],
                  [
                    0.22321824011904978,
                    0.5775329069746842,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    1.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    1.0
                  ]
                ],
                "half_bath_B": [
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.04877057549928599,
                    0.0
                  ],
                  [
                    0.0,
                    0.0,
                    0.0,
                    0.04877057549928599
                  ]
                ],
                "noise_identity": "Qh=(OhVh)B(OhVh)^T+B; initialSn=S0, stationarySh separately retained",
                "spectral_radius": 0.9753099120283333,
                "stationary_covariance": [
                  [
                    0.7003971045051605,
                    0.22321799346983925,
                    6.977551306522317e-16,
                    -4.3200854768897953e-16
                  ],
                  [
                    0.22321799346983917,
                    0.5781586795097736,
                    5.958690779078364e-16,
                    -3.2835490331136425e-16
                  ],
                  [
                    4.0254253778717092e-16,
                    4.914037172714492e-16,
                    0.9999999999999957,
                    -1.0302980369598767e-16
                  ],
                  [
                    -3.9957192857401835e-16,
                    4.831978427911143e-18,
                    -1.5198919095070073e-16,
                    0.999999999999997
                  ]
                ]
              },
              "steps": 80
            },
            {
              "config": "COM",
              "constraint_residual": 1.7763568394002505e-15,
              "data": "constraints-1-CSVR-0.1.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 1.0362449286174866,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 2.0345874751732422,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.108816684586233e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.0362449286174866
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.019983378931457046,
                    0.006311503931457074,
                    0.012780659712633424
                  ],
                  "mean_K": 0.9991709295990131,
                  "product_empirical_SE_approximate": [
                    0.04716843000566228,
                    0.044024821052692106
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9847031422108882,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.985606953887286,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9847031422108882
                    },
                    {
                      "centered_product": 1.0122444245415279,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.01273490531074,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0452018538300057e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0122444245415279
                    }
                  ],
                  "temperature_actual_f": 0.9991709295990131,
                  "temperature_wrong_ambient3": 0.6661139530660087,
                  "time": 0.0,
                  "variance_K": 1.0372578757617852
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.2612945270628261,
                    "correlation": 0.2496340002620511,
                    "null_reason": null,
                    "raw_product": 1.2609821113038495,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.156736432637074e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.0572817510308965
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.019983378931457046,
                    0.0185546875,
                    0.016686909712633424
                  ],
                  "mean_K": 1.0005170833405028,
                  "product_empirical_SE_approximate": [
                    0.03732266367923223,
                    0.034529692920311515
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.6092342649783918,
                      "correlation": 0.6072268940991732,
                      "null_reason": null,
                      "raw_product": 0.6104101524362693,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0675269547722767e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 1.0222598932267384
                    },
                    {
                      "centered_product": 0.5741846694172665,
                      "correlation": 0.5775017733570275,
                      "null_reason": null,
                      "raw_product": 0.5747523091413405,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.9765874700569512
                    }
                  ],
                  "temperature_actual_f": 1.0005170833405028,
                  "temperature_wrong_ambient3": 0.6670113888936685,
                  "time": 0.5,
                  "variance_K": 1.0583152620289717
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.023722065839919954,
                    "correlation": 0.024402705918784018,
                    "null_reason": null,
                    "raw_product": 0.990781989568499,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.7334164441053197e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9119407517205181
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.015172871068542926,
                    0.0166015625,
                    0.016316941171442334
                  ],
                  "mean_K": 0.9678623497549907,
                  "product_empirical_SE_approximate": [
                    0.03112682017481379,
                    0.03047077959620502
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.1525481300892672,
                      "correlation": 0.15102812617772035,
                      "null_reason": null,
                      "raw_product": 0.15348936558823317,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0943239787320108e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 1.0360787944861058
                    },
                    {
                      "centered_product": 0.039190619317122095,
                      "correlation": 0.04109330803285062,
                      "null_reason": null,
                      "raw_product": 0.039440470197135265,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.8985384220807104
                    }
                  ],
                  "temperature_actual_f": 0.9678623497549907,
                  "temperature_wrong_ambient3": 0.6452415665033272,
                  "time": 1.0,
                  "variance_K": 0.9128321894054844
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.13270362367352734,
                    "correlation": 0.13531373563870297,
                    "null_reason": null,
                    "raw_product": 1.144277325559189,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.9443202695425565e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9281525844444442
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.0126953125,
                    0.021032246068542926,
                    0.023722121328557666
                  ],
                  "mean_K": 1.0124130635902568,
                  "product_empirical_SE_approximate": [
                    0.03360906717448029,
                    0.033868578213640255
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.48503842484129706,
                      "correlation": -0.49311528247905784,
                      "null_reason": null,
                      "raw_product": -0.48651926918553495,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9825395510167542
                    },
                    {
                      "centered_product": -0.5882965163445285,
                      "correlation": -0.573819545117686,
                      "null_reason": null,
                      "raw_product": -0.5891484879834633,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0999811449067587e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0383804103079886
                    }
                  ],
                  "temperature_actual_f": 1.0124130635902568,
                  "temperature_wrong_ambient3": 0.6749420423935045,
                  "time": 2.0,
                  "variance_K": 0.9290598694732266
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.014704533582761995,
                    "correlation": 0.014171059562573482,
                    "null_reason": null,
                    "raw_product": 1.0496347439514084,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.264960909488249e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.039047596566683
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.013147441431457046,
                    0.034704121068542954,
                    0.019815871328557666
                  ],
                  "mean_K": 1.035788952330693,
                  "product_empirical_SE_approximate": [
                    0.02991197728212643,
                    0.030798652017167413
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.0773071677105723,
                      "correlation": 0.07731305984063867,
                      "null_reason": null,
                      "raw_product": 0.07829856312734627,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0527390993704353e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 1.0153797020800077
                    },
                    {
                      "centered_product": 0.21063720967906288,
                      "correlation": 0.2043754274363925,
                      "null_reason": null,
                      "raw_product": 0.21231564717217052,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.130779162663555e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0493670809391973
                    }
                  ],
                  "temperature_actual_f": 1.035788952330693,
                  "temperature_wrong_ambient3": 0.690525968220462,
                  "time": 4.0,
                  "variance_K": 1.040063283366846
                }
              ],
              "f": 2,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 61076647253674907144655984810692085357,
                  "state": 225269737351616856071176195506349209056
                },
                "uinteger": 0
              },
              "h": 0.1,
              "id": "constraints-1-CSVR-0.1",
              "kind": "CSVR",
              "matrix_reference": null,
              "steps": 40
            },
            {
              "config": "COM",
              "constraint_residual": 1.7763568394002505e-15,
              "data": "constraints-1-CSVR-0.05.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 1.0362449286174866,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 2.0345874751732422,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.108816684586233e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.0362449286174866
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.019983378931457046,
                    0.006311503931457074,
                    0.012780659712633424
                  ],
                  "mean_K": 0.9991709295990131,
                  "product_empirical_SE_approximate": [
                    0.04716843000566228,
                    0.044024821052692106
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9847031422108882,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.985606953887286,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9847031422108882
                    },
                    {
                      "centered_product": 1.0122444245415279,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.01273490531074,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0452018538300057e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0122444245415279
                    }
                  ],
                  "temperature_actual_f": 0.9991709295990131,
                  "temperature_wrong_ambient3": 0.6661139530660087,
                  "time": 0.0,
                  "variance_K": 1.0372578757617852
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.28211242119051017,
                    "correlation": 0.27833128998207973,
                    "null_reason": null,
                    "raw_product": 1.2453626857674922,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.8790491113734596e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9914205883867995
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.011194316431457046,
                    0.013147441431457046,
                    0.019616597212633424
                  ],
                  "mean_K": 0.9640495295069818,
                  "product_empirical_SE_approximate": [
                    0.03506815226006482,
                    0.03652398005070185
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.6188050533738207,
                      "correlation": 0.6369903106888706,
                      "null_reason": null,
                      "raw_product": 0.6200589638066256,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.958377759872685
                    },
                    {
                      "centered_product": 0.5816355856020639,
                      "correlation": 0.5875955344867587,
                      "null_reason": null,
                      "raw_product": 0.5817265175376166,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.9679648181819153
                    }
                  ],
                  "temperature_actual_f": 0.9640495295069818,
                  "temperature_wrong_ambient3": 0.6426996863379878,
                  "time": 0.5,
                  "variance_K": 0.9923897189717328
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.043608071422537906,
                    "correlation": 0.044497030783368134,
                    "null_reason": null,
                    "raw_product": 1.0109287037662016,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 3.7645448084429723e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9268496242155901
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.01953125,
                    0.022913066431457046,
                    0.020593159712633424
                  ],
                  "mean_K": 0.9681232746952201,
                  "product_empirical_SE_approximate": [
                    0.03275326937308661,
                    0.029462690970903378
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.1479466505993401,
                      "correlation": 0.14942548954742121,
                      "null_reason": null,
                      "raw_product": 0.14933038503013157,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 0.9955328073063957
                    },
                    {
                      "centered_product": 0.017529196943449614,
                      "correlation": 0.017988543466448216,
                      "null_reason": null,
                      "raw_product": 0.017033671801169555,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.9380946251833349
                    }
                  ],
                  "temperature_actual_f": 0.9681232746952201,
                  "temperature_wrong_ambient3": 0.64541551646348,
                  "time": 1.0,
                  "variance_K": 0.9277556355784597
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.09598264112607355,
                    "correlation": 0.09488836080563176,
                    "null_reason": null,
                    "raw_product": 1.0955287688948008,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.0150574873742265e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 0.9874090094668233
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.0166015625,
                    0.0126953125,
                    0.017663472212633424
                  ],
                  "mean_K": 1.0003755094935207,
                  "product_empirical_SE_approximate": [
                    0.033202530273433783,
                    0.033683515540419956
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.48718910347888716,
                      "correlation": -0.4902328039428917,
                      "null_reason": null,
                      "raw_product": -0.48716973814439435,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0254692296892127e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 1.0029633681817716
                    },
                    {
                      "centered_product": -0.5585334752879867,
                      "correlation": -0.5560524313282003,
                      "null_reason": null,
                      "raw_product": -0.5592504463250523,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 0.996739187717306
                    }
                  ],
                  "temperature_actual_f": 1.0003755094935207,
                  "temperature_wrong_ambient3": 0.6669170063290139,
                  "time": 2.0,
                  "variance_K": 0.9883742186647381
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.047814573893597834,
                    "correlation": -0.04388089150533125,
                    "null_reason": null,
                    "raw_product": 1.0213569212621079,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 4.108816684586233e-28,
                    "variance_resolution_floor_y": 4.626277069647571e-28,
                    "variance_x": 1.0362449286174866,
                    "variance_y": 1.1457959344048447
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.014359243051820784,
                    0.0224609375,
                    0.025305277787366576
                  ],
                  "mean_K": 1.070058649109002,
                  "product_empirical_SE_approximate": [
                    0.03003532142270194,
                    0.030846798315126656
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.06218840070180183,
                      "correlation": 0.05996948216101412,
                      "null_reason": null,
                      "raw_product": 0.060951286753865366,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.2088495310753738e-28,
                      "variance_x": 0.9847031422108882,
                      "variance_y": 1.0920759806696245
                    },
                    {
                      "centered_product": 0.2078632592455301,
                      "correlation": 0.20206665917823805,
                      "null_reason": null,
                      "raw_product": 0.20854665639369774,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0452018538300057e-28,
                      "variance_resolution_floor_y": 2.1130829339522123e-28,
                      "variance_x": 1.0122444245415279,
                      "variance_y": 1.0453957965208345
                    }
                  ],
                  "temperature_actual_f": 1.070058649109002,
                  "temperature_wrong_ambient3": 0.7133724327393347,
                  "time": 4.0,
                  "variance_K": 1.1469159695313402
                }
              ],
              "f": 2,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 231024719960919789625881602886002593373,
                  "state": 313909489927409816812183012314492325718
                },
                "uinteger": 0
              },
              "h": 0.05,
              "id": "constraints-1-CSVR-0.05",
              "kind": "CSVR",
              "matrix_reference": null,
              "steps": 80
            },
            {
              "Cholesky": "K=L L^T positive diagonal;r=L^-T z",
              "config": "COM-relative",
              "data": "constraints-initial-2.npz",
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 276079614605432448130203009465652117943,
                  "state": 114919686133007013729518911537378390749
                },
                "uinteger": 0
              },
              "id": "constraints-initial-2",
              "seed": 94003
            },
            {
              "config": "COM-relative",
              "constraint_residual": 1.7763568394002505e-15,
              "data": "constraints-2-Langevin-0.1.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.5748481219079524,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 0.8158490800843684,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5748481219079524
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.010217753931457046,
                    0.02539855968695348
                  ],
                  "canonical_CDF_errors": [
                    0.010217753931457046,
                    0.02539855968695348
                  ],
                  "mean_K": 0.4909184842480633,
                  "product_empirical_SE_approximate": [
                    0.04740986702503174
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5204998778130465,
                      0.6826894921370861,
                      0.8427007929497148,
                      0.9544997361036416,
                      0.9953222650189527
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "continuous_companion_error": 0.0,
                    "continuous_crosscov": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "time": 0
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9815237014991504,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9818369684961266,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9815237014991504
                    }
                  ],
                  "temperature_actual_f": 0.9818369684961266,
                  "temperature_wrong_ambient3": 0.32727898949870887,
                  "time": 0.0,
                  "variance_K": 0.5754100457807853
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.0668515358458167,
                    "correlation": 0.1283218187667269,
                    "null_reason": null,
                    "raw_product": 0.3039740828712784,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.4721376658777212
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.021781729955460932,
                    0.011525960432717253
                  ],
                  "canonical_CDF_errors": [
                    0.021936503931457046,
                    0.011791394550285217
                  ],
                  "mean_K": 0.4830181682579356,
                  "product_empirical_SE_approximate": [
                    0.031755554102858394
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5207809747007178,
                      0.6829990400890782,
                      0.8429662270672827,
                      0.9546377425614556,
                      0.9953486447230043
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5072490245667418,
                        0.0014268642426251334
                      ],
                      [
                        0.0014268642426251196,
                        0.9987215392268488
                      ]
                    ],
                    "continuous_companion_error": 9.43689570931383e-16,
                    "continuous_crosscov": [
                      [
                        0.40396228300800696,
                        0.3620095733202637
                      ],
                      [
                        -0.3620095733202636,
                        0.4358159356205517
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.40311320665539946,
                        0.3629789328041808
                      ],
                      [
                        -0.36118672432346005,
                        0.4366043008671611
                      ]
                    ],
                    "time": 0.5
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.4280472610543209,
                      "correlation": 0.4407077868318602,
                      "null_reason": null,
                      "raw_product": 0.42928727575927217,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9611279469206139
                    }
                  ],
                  "temperature_actual_f": 0.9660363365158712,
                  "temperature_wrong_ambient3": 0.3220121121719571,
                  "time": 0.5,
                  "variance_K": 0.47259918852276295
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.01112734936398093,
                    "correlation": -0.022597933930963692,
                    "null_reason": null,
                    "raw_product": 0.22298287770010367,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.42178668089578797
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.01291215635571688,
                    0.011110885802353865
                  ],
                  "canonical_CDF_errors": [
                    0.013147441431457046,
                    0.011320576396358417
                  ],
                  "mean_K": 0.476882078340704,
                  "product_empirical_SE_approximate": [
                    0.02945758357856988
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5209272326711636,
                      0.6831600622885663,
                      0.8431042347245904,
                      0.9547094266976461,
                      0.995362320369046
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5084883555357549,
                        0.0008283379675201371
                      ],
                      [
                        0.0008283379675200538,
                        0.9980571491502647
                      ]
                    ],
                    "continuous_companion_error": 5.551115123125783e-16,
                    "continuous_crosscov": [
                      [
                        0.1912404828582369,
                        0.44659001297585366
                      ],
                      [
                        -0.44659001297585355,
                        -0.06889005933083384
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.18983483658753025,
                        0.4474633262497975
                      ],
                      [
                        -0.44525397607643913,
                        -0.06830544864678302
                      ]
                    ],
                    "time": 1
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.06547663696912301,
                      "correlation": -0.06769954648293006,
                      "null_reason": null,
                      "raw_product": -0.06499267816724433,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9530165001322772
                    }
                  ],
                  "temperature_actual_f": 0.953764156681408,
                  "temperature_wrong_ambient3": 0.31792138556046934,
                  "time": 1.0,
                  "variance_K": 0.42219898459167826
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.04151049543484345,
                    "correlation": 0.08190020827971994,
                    "null_reason": null,
                    "raw_product": 0.27181669041262246,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.446881837743428
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.01703159061841275,
                    0.0203913062368255
                  ],
                  "canonical_CDF_errors": [
                    0.017053691431457074,
                    0.020435507862913926
                  ],
                  "mean_K": 0.4691332723609656,
                  "product_empirical_SE_approximate": [
                    0.030375725667812686
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5205400112900138,
                      0.6827336937631745,
                      0.8427387057766816,
                      0.9545194588330553,
                      0.9953260391216849
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5086808029061938,
                        -0.00017133554064869584
                      ],
                      [
                        -0.00017133554064875135,
                        0.9998173432372308
                      ]
                    ],
                    "continuous_companion_error": 9.992007221626409e-16,
                    "continuous_crosscov": [
                      [
                        -0.12721111817916617,
                        0.13791141470884347
                      ],
                      [
                        -0.1379114147088434,
                        -0.3891533731126961
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.12806122642623796,
                        0.13720046839717326
                      ],
                      [
                        -0.13652304108446225,
                        -0.3888231453783565
                      ]
                    ],
                    "time": 2
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.37871169066805077,
                      "correlation": -0.39463917129367,
                      "null_reason": null,
                      "raw_product": -0.37862950687685804,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9382449842779649
                    }
                  ],
                  "temperature_actual_f": 0.9382665447219312,
                  "temperature_wrong_ambient3": 0.3127555149073104,
                  "time": 2.0,
                  "variance_K": 0.4473186723844284
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.03151910150031164,
                    "correlation": 0.0563821022841697,
                    "null_reason": null,
                    "raw_product": 0.2965139449683395,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5436407594854082
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.0263671875,
                    0.018563280091653644
                  ],
                  "canonical_CDF_errors": [
                    0.0263671875,
                    0.01854675281304652
                  ],
                  "mean_K": 0.5397939820374024,
                  "product_empirical_SE_approximate": [
                    0.03385755559715941
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5205164050916536,
                      0.6827076949557058,
                      0.8427164063764832,
                      0.9545078588410001,
                      0.9953238195370213
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5088396907411,
                        -1.1727070358022798e-05
                      ],
                      [
                        -1.1727070357967287e-05,
                        0.9999247754702271
                      ]
                    ],
                    "continuous_companion_error": 8.049116928532385e-16,
                    "continuous_crosscov": [
                      [
                        0.012941212155083127,
                        -0.08831782614238613
                      ],
                      [
                        0.08831782614238608,
                        0.11387672014867492
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.013658338300944827,
                        -0.08804758666173544
                      ],
                      [
                        0.08761285170259313,
                        0.11418966364392392
                      ]
                    ],
                    "time": 4
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.11682915488574164,
                      "correlation": 0.11376142113756632,
                      "null_reason": null,
                      "raw_product": 0.11556827084143101,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.180210530830744e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 1.0745129686602133
                    }
                  ],
                  "temperature_actual_f": 1.0795879640748047,
                  "temperature_wrong_ambient3": 0.35986265469160156,
                  "time": 4.0,
                  "variance_K": 0.5441721776276227
                }
              ],
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 31287275437789564225720492668986600321,
                  "state": 781353872732101004866876549740900466
                },
                "uinteger": 0
              },
              "h": 0.1,
              "id": "constraints-2-Langevin-0.1",
              "kind": "Langevin",
              "matrix_reference": {
                "Dh": [
                  [
                    0.990125,
                    0.09512294245007141
                  ],
                  [
                    -0.18694021402040525,
                    0.8959021485328544
                  ]
                ],
                "Lyapunov_residual": 5.5511151231257815e-17,
                "Qh": [
                  [
                    0.0009516258196404044,
                    0.008962754877590911
                  ],
                  [
                    0.008962754877590911,
                    0.17957703703434813
                  ]
                ],
                "canonical_initial_covariance": [
                  [
                    0.5063291139240506,
                    0.0
                  ],
                  [
                    0.0,
                    1.0
                  ]
                ],
                "half_bath_B": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.09516258196404043
                  ]
                ],
                "noise_identity": "Qh=(OhVh)B(OhVh)^T+B; initialSn=S0, stationarySh separately retained",
                "spectral_radius": 0.9512294245007142,
                "stationary_covariance": [
                  [
                    0.508841518923737,
                    -2.3229278505477437e-16
                  ],
                  [
                    -3.769507513587006e-16,
                    1.0000000000000004
                  ]
                ]
              },
              "steps": 40
            },
            {
              "config": "COM-relative",
              "constraint_residual": 1.7763568394002505e-15,
              "data": "constraints-2-Langevin-0.05.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.5748481219079524,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 0.8158490800843684,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5748481219079524
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.010217753931457046,
                    0.02539855968695348
                  ],
                  "canonical_CDF_errors": [
                    0.010217753931457046,
                    0.02539855968695348
                  ],
                  "mean_K": 0.4909184842480633,
                  "product_empirical_SE_approximate": [
                    0.04740986702503174
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5204998778130465,
                      0.6826894921370861,
                      0.8427007929497148,
                      0.9544997361036416,
                      0.9953222650189527
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "continuous_companion_error": 0.0,
                    "continuous_crosscov": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "time": 0
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9815237014991504,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9818369684961266,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9815237014991504
                    }
                  ],
                  "temperature_actual_f": 0.9818369684961266,
                  "temperature_wrong_ambient3": 0.32727898949870887,
                  "time": 0.0,
                  "variance_K": 0.5754100457807853
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.08467145090987063,
                    "correlation": 0.1673878470381106,
                    "null_reason": null,
                    "raw_product": 0.3143140563388155,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.4451158301791587
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.0185546875,
                    0.017428493694543246
                  ],
                  "canonical_CDF_errors": [
                    0.0185546875,
                    0.017505820362913926
                  ],
                  "mean_K": 0.46778154173739656,
                  "product_empirical_SE_approximate": [
                    0.0321203416567998
                  ],
                  "reference": {
                    "K_CDF": [
                      0.520570088831375,
                      0.6827668188054568,
                      0.842767115673788,
                      0.9545342356571189,
                      0.9953288658820296
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5065569839436461,
                        0.0003565634573830432
                      ],
                      [
                        0.00035656345738303624,
                        0.9996804807075594
                      ]
                    ],
                    "continuous_companion_error": 9.43689570931383e-16,
                    "continuous_crosscov": [
                      [
                        0.40396228300800696,
                        0.3620095733202637
                      ],
                      [
                        -0.3620095733202636,
                        0.4358159356205517
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.40375040777627086,
                        0.3622510399855024
                      ],
                      [
                        -0.3618038863580203,
                        0.4360126801249606
                      ]
                    ],
                    "time": 0.5
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.4486425102220125,
                      "correlation": 0.468459544408109,
                      "null_reason": null,
                      "raw_product": 0.449233125668927,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9344495713286015
                    }
                  ],
                  "temperature_actual_f": 0.9355630834747931,
                  "temperature_wrong_ambient3": 0.31185436115826437,
                  "time": 0.5,
                  "variance_K": 0.44555093851755473
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.03980482621918756,
                    "correlation": -0.07693009601335288,
                    "null_reason": null,
                    "raw_product": 0.19454459181710176,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.46572097572751775
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.02187767956374867,
                    0.023409241981393603
                  ],
                  "canonical_CDF_errors": [
                    0.021936503931457046,
                    0.023510144550285217
                  ],
                  "mean_K": 0.47736930988703924,
                  "product_empirical_SE_approximate": [
                    0.027522336363979823
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5206067026615061,
                      0.6828071408725027,
                      0.8428016955186064,
                      0.9545522189222843,
                      0.9953323049801706
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5068659426767336,
                        0.0002079299244394559
                      ],
                      [
                        0.00020792992443946284,
                        0.9995139075540231
                      ]
                    ],
                    "continuous_companion_error": 5.551115123125783e-16,
                    "continuous_crosscov": [
                      [
                        0.1912404828582369,
                        0.44659001297585366
                      ],
                      [
                        -0.44659001297585355,
                        -0.06889005933083384
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.19088958966053293,
                        0.44680758191739456
                      ],
                      [
                        -0.44625605380846534,
                        -0.06874401512562779
                      ]
                    ],
                    "time": 1
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.058291519993892454,
                      "correlation": -0.06032600206047794,
                      "null_reason": null,
                      "raw_product": -0.05724815596090278,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.951263601607964
                    }
                  ],
                  "temperature_actual_f": 0.9547386197740785,
                  "temperature_wrong_ambient3": 0.3182462065913595,
                  "time": 1.0,
                  "variance_K": 0.46617622594817026
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.0923944514759904,
                    "correlation": 0.158999336285018,
                    "null_reason": null,
                    "raw_product": 0.3473496483244388,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5874190726382532
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.012408611943274472,
                    0.014075036386548945
                  ],
                  "canonical_CDF_errors": [
                    0.012406118051820791,
                    0.014070048603641583
                  ],
                  "mean_K": 0.5193432413508766,
                  "product_empirical_SE_approximate": [
                    0.03482755370513259
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5205100261632619,
                      0.6827006693703819,
                      0.8427103802660523,
                      0.954504723886549,
                      0.9953232196015565
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5069152537825873,
                        -4.2786513491081205e-05
                      ],
                      [
                        -4.278651349103957e-05,
                        0.9999538085643542
                      ]
                    ],
                    "continuous_companion_error": 9.992007221626409e-16,
                    "continuous_crosscov": [
                      [
                        -0.12721111817916617,
                        0.13791141470884347
                      ],
                      [
                        -0.1379114147088434,
                        -0.3891533731126961
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.127423888322645,
                        0.13773421187004273
                      ],
                      [
                        -0.1375641962022656,
                        -0.38907067231277187
                      ]
                    ],
                    "time": 2
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.38584431462475216,
                      "correlation": -0.382247364807989,
                      "null_reason": null,
                      "raw_product": -0.38541153431226094,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.097610647001431e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 1.0380885939975877
                    }
                  ],
                  "temperature_actual_f": 1.0386864827017532,
                  "temperature_wrong_ambient3": 0.3462288275672511,
                  "time": 2.0,
                  "variance_K": 0.5879932848304704
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.026055257252116645,
                    "correlation": 0.04636771925474814,
                    "null_reason": null,
                    "raw_product": 0.269980013774978,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5492956320922813
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.0146484375,
                    0.006435716205069442
                  ],
                  "canonical_CDF_errors": [
                    0.0146484375,
                    0.006437763896358417
                  ],
                  "mean_K": 0.49687425580741645,
                  "product_empirical_SE_approximate": [
                    0.03225202199964626
                  ],
                  "reference": {
                    "K_CDF": [
                      0.520504044031507,
                      0.6826940807601828,
                      0.842704728886229,
                      0.9545017837949306,
                      0.9953226569252853
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5069544661678508,
                        -2.8228166574378356e-06
                      ],
                      [
                        -2.822816657417019e-06,
                        0.9999810366332614
                      ]
                    ],
                    "continuous_companion_error": 8.049116928532385e-16,
                    "continuous_crosscov": [
                      [
                        0.012941212155083127,
                        -0.08831782614238613
                      ],
                      [
                        0.08831782614238608,
                        0.11387672014867492
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.013120477302187296,
                        -0.08825083435503056
                      ],
                      [
                        0.08814189973137355,
                        0.11395507816663868
                      ]
                    ],
                    "time": 4
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.12544617296150629,
                      "correlation": 0.12703309534360863,
                      "null_reason": null,
                      "raw_product": 0.12570876979644377,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9935283891685338
                    }
                  ],
                  "temperature_actual_f": 0.9937485116148329,
                  "temperature_wrong_ambient3": 0.33124950387161095,
                  "time": 4.0,
                  "variance_K": 0.5498325779692044
                }
              ],
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 339975971887045241249022633200748605257,
                  "state": 299846133006088042362174949767651887669
                },
                "uinteger": 0
              },
              "h": 0.05,
              "id": "constraints-2-Langevin-0.05",
              "kind": "Langevin",
              "matrix_reference": {
                "Dh": [
                  [
                    0.99753125,
                    0.04876549560141663
                  ],
                  [
                    -0.09619296886824767,
                    0.9488810768589777
                  ]
                ],
                "Lyapunov_residual": 5.55111512312579e-17,
                "Qh": [
                  [
                    0.000121926438748215,
                    0.0023724498043166723
                  ],
                  [
                    0.0023724498043166723,
                    0.09493380417871478
                  ]
                ],
                "canonical_initial_covariance": [
                  [
                    0.5063291139240506,
                    0.0
                  ],
                  [
                    0.0,
                    1.0
                  ]
                ],
                "half_bath_B": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.04877057549928599
                  ]
                ],
                "noise_identity": "Qh=(OhVh)B(OhVh)^T+B; initialSn=S0, stationarySh separately retained",
                "spectral_radius": 0.9753099120283327,
                "stationary_covariance": [
                  [
                    0.5069548863619023,
                    -1.566868952458469e-16
                  ],
                  [
                    1.834713821698108e-17,
                    0.9999999999999972
                  ]
                ]
              },
              "steps": 80
            },
            {
              "config": "COM-relative",
              "constraint_residual": 1.5543122344752192e-15,
              "data": "constraints-2-CSVR-0.1.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.5748481219079524,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 0.8158490800843684,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5748481219079524
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.010217753931457046,
                    0.02539855968695348
                  ],
                  "mean_K": 0.4909184842480633,
                  "product_empirical_SE_approximate": [
                    0.04740986702503174
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9815237014991504,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9818369684961266,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9815237014991504
                    }
                  ],
                  "temperature_actual_f": 0.9818369684961266,
                  "temperature_wrong_ambient3": 0.32727898949870887,
                  "time": 0.0,
                  "variance_K": 0.5754100457807853
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.10166136623104356,
                    "correlation": 0.20426236553482222,
                    "null_reason": null,
                    "raw_product": 0.344894063008789,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.4309055152879768
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.0234375,
                    0.01659362781304652
                  ],
                  "mean_K": 0.49546453144925556,
                  "product_empirical_SE_approximate": [
                    0.03384601787909618
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.4543548909655648,
                      "correlation": 0.46208329653213964,
                      "null_reason": null,
                      "raw_product": 0.45571439351725485,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9850291525795438
                    }
                  ],
                  "temperature_actual_f": 0.9909290628985111,
                  "temperature_wrong_ambient3": 0.330309687632837,
                  "time": 0.5,
                  "variance_K": 0.4313267328004773
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.009986772543579232,
                    "correlation": -0.01912471564665825,
                    "null_reason": null,
                    "raw_product": 0.22510938906108696,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.47435908987912245
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.015100566431457046,
                    0.019603894550285217
                  ],
                  "mean_K": 0.4788904250870926,
                  "product_empirical_SE_approximate": [
                    0.029662761212739683
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.018482149659343944,
                      "correlation": -0.019072270106183592,
                      "null_reason": null,
                      "raw_product": -0.017914441569910955,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9567520393581128
                    }
                  ],
                  "temperature_actual_f": 0.9577808501741852,
                  "temperature_wrong_ambient3": 0.31926028339139506,
                  "time": 1.0,
                  "variance_K": 0.4748227840041265
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.08199128569005029,
                    "correlation": 0.1406562369153756,
                    "null_reason": null,
                    "raw_product": 0.34887610299050964,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5911045303214819
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.011266621068542954,
                    0.02440612781304652
                  ],
                  "mean_K": 0.543643855067395,
                  "product_empirical_SE_approximate": [
                    0.03498948593543329
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.37810983745020477,
                      "correlation": -0.36602447041006875,
                      "null_reason": null,
                      "raw_product": -0.3782620930486682,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.1957600441666864e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 1.0872137101045052
                    }
                  ],
                  "temperature_actual_f": 1.08728771013479,
                  "temperature_wrong_ambient3": 0.36242923671159666,
                  "time": 2.0,
                  "variance_K": 0.59168234511163
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.008381836830162557,
                    "correlation": -0.01616164636295114,
                    "null_reason": null,
                    "raw_product": 0.23331567251244273,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.46790112372662523
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.010054819448179209,
                    0.006843872186953481
                  ],
                  "mean_K": 0.49233735762223707,
                  "product_empirical_SE_approximate": [
                    0.03002077590018803
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.10576612919517986,
                      "correlation": 0.10762377627081174,
                      "null_reason": null,
                      "raw_product": 0.10624040535750151,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9839566763820411
                    }
                  ],
                  "temperature_actual_f": 0.9846747152444741,
                  "temperature_wrong_ambient3": 0.3282249050814914,
                  "time": 4.0,
                  "variance_K": 0.4683585050792417
                }
              ],
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 184861832393994277123221015105459050963,
                  "state": 228107815393686910231034920417937137075
                },
                "uinteger": 0
              },
              "h": 0.1,
              "id": "constraints-2-CSVR-0.1",
              "kind": "CSVR",
              "matrix_reference": null,
              "steps": 40
            },
            {
              "config": "COM-relative",
              "constraint_residual": 1.7763568394002505e-15,
              "data": "constraints-2-CSVR-0.05.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.5748481219079524,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 0.8158490800843684,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5748481219079524
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.010217753931457046,
                    0.02539855968695348
                  ],
                  "mean_K": 0.4909184842480633,
                  "product_empirical_SE_approximate": [
                    0.04740986702503174
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.9815237014991504,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 0.9818369684961266,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9815237014991504
                    }
                  ],
                  "temperature_actual_f": 0.9818369684961266,
                  "temperature_wrong_ambient3": 0.32727898949870887,
                  "time": 0.0,
                  "variance_K": 0.5754100457807853
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.08871591527285314,
                    "correlation": 0.16770546263083455,
                    "null_reason": null,
                    "raw_product": 0.32752808109880716,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.48680557153240134
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.0322265625,
                    0.010814832050285217
                  ],
                  "mean_K": 0.48645991847656966,
                  "product_empirical_SE_approximate": [
                    0.03315630193859807
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.42956609910815535,
                      "correlation": 0.4404842253580603,
                      "null_reason": null,
                      "raw_product": 0.4306821773792669,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9689435779814933
                    }
                  ],
                  "temperature_actual_f": 0.9729198369531393,
                  "temperature_wrong_ambient3": 0.3243066123177131,
                  "time": 0.5,
                  "variance_K": 0.4872814323061378
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.002195875247256728,
                    "correlation": -0.003979155691765864,
                    "null_reason": null,
                    "raw_product": 0.23727090180315266,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.5297614419476497
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.011194316431457046,
                    0.02442199718695348
                  ],
                  "mean_K": 0.4877933602707976,
                  "product_empirical_SE_approximate": [
                    0.030360336349725056
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.0787465235333149,
                      "correlation": -0.08049706256728348,
                      "null_reason": null,
                      "raw_product": -0.0783156013128945,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9749939547480566
                    }
                  ],
                  "temperature_actual_f": 0.9755867205415952,
                  "temperature_wrong_ambient3": 0.3251955735138651,
                  "time": 1.0,
                  "variance_K": 0.5302792928195438
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.08333438865905574,
                    "correlation": 0.16532201792445347,
                    "null_reason": null,
                    "raw_product": 0.3138140234286092,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.4420119343173453
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.011194316431457074,
                    0.012623007862913926
                  ],
                  "mean_K": 0.46948656888032575,
                  "product_empirical_SE_approximate": [
                    0.03295839906441072
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.37930693066660326,
                      "correlation": -0.39512980862016456,
                      "null_reason": null,
                      "raw_product": -0.37949457867147685,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9388607359625913
                    }
                  ],
                  "temperature_actual_f": 0.9389731377606515,
                  "temperature_wrong_ambient3": 0.31299104592021715,
                  "time": 2.0,
                  "variance_K": 0.4424440085444395
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.025237423114088962,
                    "correlation": -0.048245328135967436,
                    "null_reason": null,
                    "raw_product": 0.20595237440868852,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5748481219079524,
                    "variance_y": 0.4760212843960093
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.016077128931457046,
                    0.02344543468695348
                  ],
                  "mean_K": 0.47093316903088184,
                  "product_empirical_SE_approximate": [
                    0.028186568697214788
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.1047835431932859,
                      "correlation": 0.10900336199862493,
                      "null_reason": null,
                      "raw_product": 0.10513677590986337,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.0194839173657902e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 0.9815237014991504,
                      "variance_y": 0.9414680409118402
                    }
                  ],
                  "temperature_actual_f": 0.9418663380617637,
                  "temperature_wrong_ambient3": 0.3139554460205879,
                  "time": 4.0,
                  "variance_K": 0.47648660334458803
                }
              ],
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 217876641083653150130420838749443203445,
                  "state": 209478217517695532846029588171155940481
                },
                "uinteger": 0
              },
              "h": 0.05,
              "id": "constraints-2-CSVR-0.05",
              "kind": "CSVR",
              "matrix_reference": null,
              "steps": 80
            },
            {
              "Cholesky": "K=L L^T positive diagonal;r=L^-T z",
              "config": "COM-relative-redundant",
              "data": "constraints-initial-3.npz",
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 318845386619822134975201530479769622899,
                  "state": 198161507120303235618526586681427502062
                },
                "uinteger": 0
              },
              "id": "constraints-initial-3",
              "seed": 94004
            },
            {
              "config": "COM-relative-redundant",
              "constraint_residual": 1.3322676295501878e-15,
              "data": "constraints-3-Langevin-0.1.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.5974666276182793,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 0.8849392166998692,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5974666276182793
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.022008808568542954,
                    0.017650429637086074
                  ],
                  "canonical_CDF_errors": [
                    0.022008808568542954,
                    0.017650429637086074
                  ],
                  "mean_K": 0.536164703315679,
                  "product_empirical_SE_approximate": [
                    0.048333584559361084
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5204998778130465,
                      0.6826894921370861,
                      0.8427007929497148,
                      0.9544997361036416,
                      0.9953222650189527
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "continuous_companion_error": 0.0,
                    "continuous_crosscov": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "time": 0
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 1.0711040251408743,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.072329406631358,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.1655519908104283e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.0711040251408743
                    }
                  ],
                  "temperature_actual_f": 1.072329406631358,
                  "temperature_wrong_ambient3": 0.357443135543786,
                  "time": 0.0,
                  "variance_K": 0.5980506614673685
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.13291134821771627,
                    "correlation": 0.23730210904121174,
                    "null_reason": null,
                    "raw_product": 0.4143565082579604,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5250579982775321
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.030952645044539068,
                    0.02186622758907819
                  ],
                  "canonical_CDF_errors": [
                    0.030797871068542954,
                    0.021556679637086074
                  ],
                  "mean_K": 0.524922954270895,
                  "product_empirical_SE_approximate": [
                    0.03756429002228558
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5207809747007178,
                      0.6829990400890782,
                      0.8429662270672827,
                      0.9546377425614556,
                      0.9953486447230043
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5072490245667418,
                        0.0014268642426251334
                      ],
                      [
                        0.0014268642426251196,
                        0.9987215392268488
                      ]
                    ],
                    "continuous_companion_error": 9.43689570931383e-16,
                    "continuous_crosscov": [
                      [
                        0.40396228300800696,
                        0.3620095733202637
                      ],
                      [
                        -0.3620095733202636,
                        0.4358159356205517
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.40311320665539946,
                        0.3629789328041808
                      ],
                      [
                        -0.36118672432346005,
                        0.4366043008671611
                      ]
                    ],
                    "time": 0.5
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.46049528591974764,
                      "correlation": 0.4349287035080019,
                      "null_reason": null,
                      "raw_product": 0.46248827314998464,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.1201469280124206e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.046604470564527
                    }
                  ],
                  "temperature_actual_f": 1.04984590854179,
                  "temperature_wrong_ambient3": 0.34994863618059663,
                  "time": 0.5,
                  "variance_K": 0.5255712514527789
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.022505276915760646,
                    "correlation": 0.04186048807439952,
                    "null_reason": null,
                    "raw_product": 0.2848923247941556,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.4837784231153163
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.015841843855716853,
                    0.017158704828836413
                  ],
                  "canonical_CDF_errors": [
                    0.016077128931457074,
                    0.01758605968695348
                  ],
                  "mean_K": 0.4893776972929692,
                  "product_empirical_SE_approximate": [
                    0.03334530378963516
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5209272326711636,
                      0.6831600622885663,
                      0.8431042347245904,
                      0.9547094266976461,
                      0.995362320369046
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5084883555357549,
                        0.0008283379675201371
                      ],
                      [
                        0.0008283379675200538,
                        0.9980571491502647
                      ]
                    ],
                    "continuous_companion_error": 5.551115123125783e-16,
                    "continuous_crosscov": [
                      [
                        0.1912404828582369,
                        0.44659001297585366
                      ],
                      [
                        -0.44659001297585355,
                        -0.06889005933083384
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.18983483658753025,
                        0.4474633262497975
                      ],
                      [
                        -0.44525397607643913,
                        -0.06830544864678302
                      ]
                    ],
                    "time": 1
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.04729198967314356,
                      "correlation": -0.04623908814312954,
                      "null_reason": null,
                      "raw_product": -0.04567385250485187,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.9766186168430544
                    }
                  ],
                  "temperature_actual_f": 0.9787553945859384,
                  "temperature_wrong_ambient3": 0.3262517981953128,
                  "time": 1.0,
                  "variance_K": 0.484251324799691
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.06272328014294638,
                    "correlation": 0.10842423997477967,
                    "null_reason": null,
                    "raw_product": 0.34426363398716747,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5601329211720957
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.01031215938158725,
                    0.010858693763174498
                  ],
                  "canonical_CDF_errors": [
                    0.010290058568542926,
                    0.010814492137086074
                  ],
                  "mean_K": 0.5251005000947591,
                  "product_empirical_SE_approximate": [
                    0.03456398946519946
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5205400112900138,
                      0.6827336937631745,
                      0.8427387057766816,
                      0.9545194588330553,
                      0.9953260391216849
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5086808029061938,
                        -0.00017133554064869584
                      ],
                      [
                        -0.00017133554064875135,
                        0.9998173432372308
                      ]
                    ],
                    "continuous_companion_error": 9.992007221626409e-16,
                    "continuous_crosscov": [
                      [
                        -0.12721111817916617,
                        0.13791141470884347
                      ],
                      [
                        -0.1379114147088434,
                        -0.3891533731126961
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.12806122642623796,
                        0.13720046839717326
                      ],
                      [
                        -0.13652304108446225,
                        -0.3888231453783565
                      ]
                    ],
                    "time": 2
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.3937638087569476,
                      "correlation": -0.37126948790786224,
                      "null_reason": null,
                      "raw_product": -0.39358324753473833,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.120864029884199e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.050174394307824
                    }
                  ],
                  "temperature_actual_f": 1.0502010001895181,
                  "temperature_wrong_ambient3": 0.3500670000631727,
                  "time": 2.0,
                  "variance_K": 0.5606804606844829
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.0017114994593189982,
                    "correlation": 0.0036586043289619273,
                    "null_reason": null,
                    "raw_product": 0.245969573711861,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.36627644687614264
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.013138340022147088,
                    0.01861171862351685
                  ],
                  "canonical_CDF_errors": [
                    0.013147441431457074,
                    0.018627332050285217
                  ],
                  "mean_K": 0.4555653752327101,
                  "product_empirical_SE_approximate": [
                    0.030829653335123212
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5205164050916536,
                      0.6827076949557058,
                      0.8427164063764832,
                      0.9545078588410001,
                      0.9953238195370213
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5088396907411,
                        -1.1727070358022798e-05
                      ],
                      [
                        -1.1727070357967287e-05,
                        0.9999247754702271
                      ]
                    ],
                    "continuous_companion_error": 8.049116928532385e-16,
                    "continuous_crosscov": [
                      [
                        0.012941212155083127,
                        -0.08831782614238613
                      ],
                      [
                        0.08831782614238608,
                        0.11387672014867492
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.013658338300944827,
                        -0.08804758666173544
                      ],
                      [
                        0.08761285170259313,
                        0.11418966364392392
                      ]
                    ],
                    "time": 4
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.10680836628529364,
                      "correlation": 0.10813953828907706,
                      "null_reason": null,
                      "raw_product": 0.1074710054572917,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.9107724206916508
                    }
                  ],
                  "temperature_actual_f": 0.9111307504654202,
                  "temperature_wrong_ambient3": 0.3037102501551401,
                  "time": 4.0,
                  "variance_K": 0.36663448836869017
                }
              ],
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 188247741182705804157460790191178063537,
                  "state": 196251007696368143311557409155594775586
                },
                "uinteger": 0
              },
              "h": 0.1,
              "id": "constraints-3-Langevin-0.1",
              "kind": "Langevin",
              "matrix_reference": {
                "Dh": [
                  [
                    0.990125,
                    0.09512294245007141
                  ],
                  [
                    -0.18694021402040525,
                    0.8959021485328544
                  ]
                ],
                "Lyapunov_residual": 5.5511151231257815e-17,
                "Qh": [
                  [
                    0.0009516258196404044,
                    0.008962754877590911
                  ],
                  [
                    0.008962754877590911,
                    0.17957703703434813
                  ]
                ],
                "canonical_initial_covariance": [
                  [
                    0.5063291139240506,
                    0.0
                  ],
                  [
                    0.0,
                    1.0
                  ]
                ],
                "half_bath_B": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.09516258196404043
                  ]
                ],
                "noise_identity": "Qh=(OhVh)B(OhVh)^T+B; initialSn=S0, stationarySh separately retained",
                "spectral_radius": 0.9512294245007142,
                "stationary_covariance": [
                  [
                    0.508841518923737,
                    -2.3229278505477437e-16
                  ],
                  [
                    -3.769507513587006e-16,
                    1.0000000000000004
                  ]
                ]
              },
              "steps": 40
            },
            {
              "config": "COM-relative-redundant",
              "constraint_residual": 1.3322676295501878e-15,
              "data": "constraints-3-Langevin-0.05.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.5974666276182793,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 0.8849392166998692,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5974666276182793
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.022008808568542954,
                    0.017650429637086074
                  ],
                  "canonical_CDF_errors": [
                    0.022008808568542954,
                    0.017650429637086074
                  ],
                  "mean_K": 0.536164703315679,
                  "product_empirical_SE_approximate": [
                    0.048333584559361084
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5204998778130465,
                      0.6826894921370861,
                      0.8427007929497148,
                      0.9544997361036416,
                      0.9953222650189527
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "continuous_companion_error": 0.0,
                    "continuous_crosscov": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.5063291139240506,
                        0.0
                      ],
                      [
                        0.0,
                        1.0
                      ]
                    ],
                    "time": 0
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 1.0711040251408743,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.072329406631358,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.1655519908104283e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.0711040251408743
                    }
                  ],
                  "temperature_actual_f": 1.072329406631358,
                  "temperature_wrong_ambient3": 0.357443135543786,
                  "time": 0.0,
                  "variance_K": 0.5980506614673685
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.09869029760999004,
                    "correlation": 0.19198363037756933,
                    "null_reason": null,
                    "raw_product": 0.36208886873324564,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.44228974047699793
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.011155653097271623,
                    0.005921651331375011
                  ],
                  "canonical_CDF_errors": [
                    0.011194316431457074,
                    0.005851440313046519
                  ],
                  "mean_K": 0.4912642878100347,
                  "product_empirical_SE_approximate": [
                    0.03536041452334983
                  ],
                  "reference": {
                    "K_CDF": [
                      0.520570088831375,
                      0.6827668188054568,
                      0.842767115673788,
                      0.9545342356571189,
                      0.9953288658820296
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5065569839436461,
                        0.0003565634573830432
                      ],
                      [
                        0.00035656345738303624,
                        0.9996804807075594
                      ]
                    ],
                    "continuous_companion_error": 9.43689570931383e-16,
                    "continuous_crosscov": [
                      [
                        0.40396228300800696,
                        0.3620095733202637
                      ],
                      [
                        -0.3620095733202636,
                        0.4358159356205517
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.40375040777627086,
                        0.3622510399855024
                      ],
                      [
                        -0.3618038863580203,
                        0.4360126801249606
                      ]
                    ],
                    "time": 0.5
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.41036463033604487,
                      "correlation": 0.4001931687328237,
                      "null_reason": null,
                      "raw_product": 0.411385834246636,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.981677528468545
                    }
                  ],
                  "temperature_actual_f": 0.9825285756200695,
                  "temperature_wrong_ambient3": 0.3275095252066898,
                  "time": 0.5,
                  "variance_K": 0.4427220862643655
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": -0.009268941694109085,
                    "correlation": -0.016583447851289613,
                    "null_reason": null,
                    "raw_product": 0.26503635135441794,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5228739308205163
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.02011450793625133,
                    0.010216281422284257
                  ],
                  "canonical_CDF_errors": [
                    0.020055683568542954,
                    0.010163798603641583
                  ],
                  "mean_K": 0.5116063988401408,
                  "product_empirical_SE_approximate": [
                    0.032079937331865246
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5206067026615061,
                      0.6828071408725027,
                      0.8428016955186064,
                      0.9545522189222843,
                      0.9953323049801706
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5068659426767336,
                        0.0002079299244394559
                      ],
                      [
                        0.00020792992443946284,
                        0.9995139075540231
                      ]
                    ],
                    "continuous_companion_error": 5.551115123125783e-16,
                    "continuous_crosscov": [
                      [
                        0.1912404828582369,
                        0.44659001297585366
                      ],
                      [
                        -0.44659001297585355,
                        -0.06889005933083384
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.19088958966053293,
                        0.44680758191739456
                      ],
                      [
                        -0.44625605380846534,
                        -0.06874401512562779
                      ]
                    ],
                    "time": 1
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.08814392868653353,
                      "correlation": -0.08438935517826968,
                      "null_reason": null,
                      "raw_product": -0.08575086867952347,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.066361788958184e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.0185393663924531
                    }
                  ],
                  "temperature_actual_f": 1.0232127976802816,
                  "temperature_wrong_ambient3": 0.34107093256009385,
                  "time": 1.0,
                  "variance_K": 0.523385049032462
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.06324305795953483,
                    "correlation": 0.11919889889048242,
                    "null_reason": null,
                    "raw_product": 0.32939534507468415,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.471159099052613
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.01171875,
                    0.005285973886548945
                  ],
                  "canonical_CDF_errors": [
                    0.01171875,
                    0.005280986103641583
                  ],
                  "mean_K": 0.49640023945859446,
                  "product_empirical_SE_approximate": [
                    0.033620700974799834
                  ],
                  "reference": {
                    "K_CDF": [
                      0.5205100261632619,
                      0.6827006693703819,
                      0.8427103802660523,
                      0.954504723886549,
                      0.9953232196015565
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5069152537825873,
                        -4.2786513491081205e-05
                      ],
                      [
                        -4.278651349103957e-05,
                        0.9999538085643542
                      ]
                    ],
                    "continuous_companion_error": 9.992007221626409e-16,
                    "continuous_crosscov": [
                      [
                        -0.12721111817916617,
                        0.13791141470884347
                      ],
                      [
                        -0.1379114147088434,
                        -0.3891533731126961
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        -0.127423888322645,
                        0.13773421187004273
                      ],
                      [
                        -0.1375641962022656,
                        -0.38907067231277187
                      ]
                    ],
                    "time": 2
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.40266725897302136,
                      "correlation": -0.39068590833896216,
                      "null_reason": null,
                      "raw_product": -0.40153674922599647,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.9917574957335487
                    }
                  ],
                  "temperature_actual_f": 0.9928004789171889,
                  "temperature_wrong_ambient3": 0.3309334929723963,
                  "time": 2.0,
                  "variance_K": 0.47161966513184334
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.008103125330457144,
                    "correlation": 0.015112709446550654,
                    "null_reason": null,
                    "raw_product": 0.27693475703726855,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.48117914332884987
                  },
                  "actual_discrete_Gaussian_CDF_errors": [
                    0.0224609375,
                    0.009688731739817213
                  ],
                  "canonical_CDF_errors": [
                    0.0224609375,
                    0.009693320362913926
                  ],
                  "mean_K": 0.501397481117907,
                  "product_empirical_SE_approximate": [
                    0.03270298033157442
                  ],
                  "reference": {
                    "K_CDF": [
                      0.520504044031507,
                      0.6826940807601828,
                      0.842704728886229,
                      0.9545017837949306,
                      0.9953226569252853
                    ],
                    "K_CDF_refinement": 0.0,
                    "canonical_start_covariance": [
                      [
                        0.5069544661678508,
                        -2.8228166574378356e-06
                      ],
                      [
                        -2.822816657417019e-06,
                        0.9999810366332614
                      ]
                    ],
                    "continuous_companion_error": 8.049116928532385e-16,
                    "continuous_crosscov": [
                      [
                        0.012941212155083127,
                        -0.08831782614238613
                      ],
                      [
                        0.08831782614238608,
                        0.11387672014867492
                      ]
                    ],
                    "crosscov_to_initial": [
                      [
                        0.013120477302187296,
                        -0.08825083435503056
                      ],
                      [
                        0.08814189973137355,
                        0.11395507816663868
                      ]
                    ],
                    "time": 4
                  },
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.11644364012057132,
                      "correlation": 0.11236325698710452,
                      "null_reason": null,
                      "raw_product": 0.11685868543964556,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0251282986506615e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.00265438347057
                    }
                  ],
                  "temperature_actual_f": 1.002794962235814,
                  "temperature_wrong_ambient3": 0.33426498741193805,
                  "time": 4.0,
                  "variance_K": 0.4816495041727686
                }
              ],
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 308714784582170006889237186653894472723,
                  "state": 164947980241057044836858528526211907346
                },
                "uinteger": 0
              },
              "h": 0.05,
              "id": "constraints-3-Langevin-0.05",
              "kind": "Langevin",
              "matrix_reference": {
                "Dh": [
                  [
                    0.99753125,
                    0.04876549560141663
                  ],
                  [
                    -0.09619296886824767,
                    0.9488810768589777
                  ]
                ],
                "Lyapunov_residual": 5.55111512312579e-17,
                "Qh": [
                  [
                    0.000121926438748215,
                    0.0023724498043166723
                  ],
                  [
                    0.0023724498043166723,
                    0.09493380417871478
                  ]
                ],
                "canonical_initial_covariance": [
                  [
                    0.5063291139240506,
                    0.0
                  ],
                  [
                    0.0,
                    1.0
                  ]
                ],
                "half_bath_B": [
                  [
                    0.0,
                    0.0
                  ],
                  [
                    0.0,
                    0.04877057549928599
                  ]
                ],
                "noise_identity": "Qh=(OhVh)B(OhVh)^T+B; initialSn=S0, stationarySh separately retained",
                "spectral_radius": 0.9753099120283327,
                "stationary_covariance": [
                  [
                    0.5069548863619023,
                    -1.566868952458469e-16
                  ],
                  [
                    1.834713821698108e-17,
                    0.9999999999999972
                  ]
                ]
              },
              "steps": 80
            },
            {
              "config": "COM-relative-redundant",
              "constraint_residual": 1.7763568394002505e-15,
              "data": "constraints-3-CSVR-0.1.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.5974666276182793,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 0.8849392166998692,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5974666276182793
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.022008808568542954,
                    0.017650429637086074
                  ],
                  "mean_K": 0.536164703315679,
                  "product_empirical_SE_approximate": [
                    0.048333584559361084
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 1.0711040251408743,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.072329406631358,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.1655519908104283e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.0711040251408743
                    }
                  ],
                  "temperature_actual_f": 1.072329406631358,
                  "temperature_wrong_ambient3": 0.357443135543786,
                  "time": 0.0,
                  "variance_K": 0.5980506614673685
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.15544110083491053,
                    "correlation": 0.2592712142509786,
                    "null_reason": null,
                    "raw_product": 0.438235555192372,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.6016022767483071
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.0341796875,
                    0.021556679637086074
                  ],
                  "mean_K": 0.5274395211184948,
                  "product_empirical_SE_approximate": [
                    0.03840026893618496
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.4918210821962453,
                      "correlation": 0.46389880068358835,
                      "null_reason": null,
                      "raw_product": 0.4944150193386281,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.130311260563828e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.0493880910916622
                    }
                  ],
                  "temperature_actual_f": 1.0548790422369896,
                  "temperature_wrong_ambient3": 0.35162634741232984,
                  "time": 0.5,
                  "variance_K": 0.6021903532651677
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.03746868906553455,
                    "correlation": 0.07237962148943511,
                    "null_reason": null,
                    "raw_product": 0.3007198835483442,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.448529208267067
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.01171875,
                    0.010814832050285217
                  ],
                  "mean_K": 0.49098941585458056,
                  "product_empirical_SE_approximate": [
                    0.03411518548444615
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.11157130692892062,
                      "correlation": -0.10881978973367254,
                      "null_reason": null,
                      "raw_product": -0.11074835574641312,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.9814261477866031
                    }
                  ],
                  "temperature_actual_f": 0.9819788317091611,
                  "temperature_wrong_ambient3": 0.327326277236387,
                  "time": 1.0,
                  "variance_K": 0.44896765324093507
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.10372092443065506,
                    "correlation": 0.2140815022291784,
                    "null_reason": null,
                    "raw_product": 0.35075535668966,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.3928808116920088
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.021936503931457046,
                    0.021557019550285217
                  ],
                  "mean_K": 0.4607435564693595,
                  "product_empirical_SE_approximate": [
                    0.0347248181145314
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.4104957767556347,
                      "correlation": -0.4134423389477928,
                      "null_reason": null,
                      "raw_product": -0.4116730921864385,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.92035597815794
                    }
                  ],
                  "temperature_actual_f": 0.921487112938719,
                  "temperature_wrong_ambient3": 0.307162370979573,
                  "time": 2.0,
                  "variance_K": 0.3932648594062727
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.025004607643936368,
                    "correlation": 0.047547843791347494,
                    "null_reason": null,
                    "raw_product": 0.279519846450395,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.4628761263941748
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.024866191431457074,
                    0.027271445362913926
                  ],
                  "mean_K": 0.47469599776434207,
                  "product_empirical_SE_approximate": [
                    0.032841352262464
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.11980383299453512,
                      "correlation": 0.11892162614205234,
                      "null_reason": null,
                      "raw_product": 0.1213186537615062,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.9475193689435204
                    }
                  ],
                  "temperature_actual_f": 0.9493919955286841,
                  "temperature_wrong_ambient3": 0.31646399850956136,
                  "time": 4.0,
                  "variance_K": 0.46332859572593843
                }
              ],
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 196460861396644143838449316267020878967,
                  "state": 259131895095690202105948390446777854340
                },
                "uinteger": 0
              },
              "h": 0.1,
              "id": "constraints-3-CSVR-0.1",
              "kind": "CSVR",
              "matrix_reference": null,
              "steps": 40
            },
            {
              "config": "COM-relative-redundant",
              "constraint_residual": 1.7763568394002505e-15,
              "data": "constraints-3-CSVR-0.05.npz",
              "diagnostics": [
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.5974666276182793,
                    "correlation": 1.0,
                    "null_reason": null,
                    "raw_product": 0.8849392166998692,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5974666276182793
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.022008808568542954,
                    0.017650429637086074
                  ],
                  "mean_K": 0.536164703315679,
                  "product_empirical_SE_approximate": [
                    0.048333584559361084
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 1.0711040251408743,
                      "correlation": 1.0,
                      "null_reason": null,
                      "raw_product": 1.072329406631358,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.1655519908104283e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.0711040251408743
                    }
                  ],
                  "temperature_actual_f": 1.072329406631358,
                  "temperature_wrong_ambient3": 0.357443135543786,
                  "time": 0.0,
                  "variance_K": 0.5980506614673685
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.12651333877578877,
                    "correlation": 0.21959466095734212,
                    "null_reason": null,
                    "raw_product": 0.3936795441132389,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.555540120454009
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.019006816431457074,
                    0.02051574718695348
                  ],
                  "mean_K": 0.4982912968445632,
                  "product_empirical_SE_approximate": [
                    0.036581489908435606
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.4518478649103811,
                      "correlation": 0.43787826864297524,
                      "null_reason": null,
                      "raw_product": 0.4535791532266412,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.994136531579247
                    }
                  ],
                  "temperature_actual_f": 0.9965825936891264,
                  "temperature_wrong_ambient3": 0.33219419789637544,
                  "time": 0.5,
                  "variance_K": 0.5560831704251273
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.03566886291217311,
                    "correlation": 0.06427513923902847,
                    "null_reason": null,
                    "raw_product": 0.3020627227926924,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5154408386700465
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.025842753931457074,
                    0.024341757862913926
                  ],
                  "mean_K": 0.4968507964681778,
                  "product_empirical_SE_approximate": [
                    0.034251195233327335
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.0923165508406176,
                      "correlation": -0.08965750563436355,
                      "null_reason": null,
                      "raw_product": -0.09013431996914453,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.0194839173657902e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 0.9898153488455202
                    }
                  ],
                  "temperature_actual_f": 0.9937015929363556,
                  "temperature_wrong_ambient3": 0.33123386431211854,
                  "time": 1.0,
                  "variance_K": 0.5159446909072607
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.04984919807243385,
                    "correlation": 0.09033423128032408,
                    "null_reason": null,
                    "raw_product": 0.32612743303990266,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5096804715217994
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.016149433568542954,
                    0.013744179637086074
                  ],
                  "mean_K": 0.515286129912964,
                  "product_empirical_SE_approximate": [
                    0.03325894441212041
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": -0.4158994642805779,
                      "correlation": -0.39585328694434924,
                      "null_reason": null,
                      "raw_product": -0.4158253586936457,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.08122410440178e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.0305677782517757
                    }
                  ],
                  "temperature_actual_f": 1.030572259825928,
                  "temperature_wrong_ambient3": 0.34352408660864264,
                  "time": 2.0,
                  "variance_K": 0.5101786929015861
                },
                {
                  "DKW_simultaneous_allowance": 0.06659442823030644,
                  "K_two_time": {
                    "centered_product": 0.006163813706688668,
                    "correlation": 0.0105681827674705,
                    "null_reason": null,
                    "raw_product": 0.2950462429782279,
                    "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                    "variance_resolution_floor_x": 2.0194839173657902e-28,
                    "variance_resolution_floor_y": 2.0194839173657902e-28,
                    "variance_x": 0.5974666276182793,
                    "variance_y": 0.5693570800497435
                  },
                  "actual_discrete_Gaussian_CDF_errors": null,
                  "canonical_CDF_errors": [
                    0.0068359375,
                    0.023364855449714783
                  ],
                  "mean_K": 0.5387941941815092,
                  "product_empirical_SE_approximate": [
                    0.03345206229741849
                  ],
                  "reference": null,
                  "scope": "Canonicaltargetisastudy; Langevinfinite-timenullisactualS0transient,notstationarySh; CSVRACFempirical",
                  "signed_two_time_moments": [
                    {
                      "centered_product": 0.18825464718904558,
                      "correlation": 0.17522848707362013,
                      "null_reason": null,
                      "raw_product": 0.18816633361918234,
                      "resolution_scope": "heuristicbinary64resolutiononly,notphysicalmixingproof",
                      "variance_resolution_floor_x": 2.1655519908104283e-28,
                      "variance_resolution_floor_y": 2.176172419839237e-28,
                      "variance_x": 1.0711040251408743,
                      "variance_y": 1.0775820235805549
                    }
                  ],
                  "temperature_actual_f": 1.0775883883630184,
                  "temperature_wrong_ambient3": 0.3591961294543395,
                  "time": 4.0,
                  "variance_K": 0.5699136363352271
                }
              ],
              "f": 1,
              "generator_final": {
                "bit_generator": "PCG64",
                "has_uint32": 0,
                "state": {
                  "inc": 243767121262350567824056469659568569933,
                  "state": 161523667593594046070799049367936347279
                },
                "uinteger": 0
              },
              "h": 0.05,
              "id": "constraints-3-CSVR-0.05",
              "kind": "CSVR",
              "matrix_reference": null,
              "steps": 80
            }
          ]
        },
        "method_ids": [
          "langevin-thermostat",
          "stochastic-velocity-rescaling"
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
        "problem_id": "projected-canonical-dof",
        "reading": {
          "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-thermostat-constraint-controls/#projected-canonical-dof",
          "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/#projected-canonical-dof"
        },
        "reference_files": [
          "PROTOCOL.md",
          "source-reading.json",
          "acceptance.json"
        ],
        "references": [
          {
            "id": "lammps-temp",
            "review": {
              "en": "Actual selected read scopes and unread limits are recorded in source-reading.json; no full original-paper equation/figure reproduction claim.",
              "ja": "source-reading.jsonに実際の読取範囲と未読部分を記録。原著の全式・全図の再現とは主張しません。"
            },
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "title": "LAMMPS,compute temp",
            "url": "https://docs.lammps.org/compute_temp.html",
            "year": 2026,
            "year_role": "documentation-version"
          },
          {
            "id": "bussi-preprint2008",
            "review": {
              "en": "Actual selected read scopes and unread limits are recorded in source-reading.json; no full original-paper equation/figure reproduction claim.",
              "ja": "source-reading.jsonに実際の読取範囲と未読部分を記録。原著の全式・全図の再現とは主張しません。"
            },
            "review_level": "selected-primary-or-bibliographic-see-provenance",
            "title": "Bussi,Donadio,Parrinello,Canonical sampling through velocity-rescaling",
            "url": "https://arxiv.org/pdf/0803.4060",
            "year": 2008,
            "year_role": "preprint-version"
          },
          {
            "id": "massart1990",
            "review": {
              "en": "Selected original abstract on the author-uploaded page:IID/two-sidedconstant2. Official body access was blocked by an iframe; proof unread.",
              "ja": "著者公開ページの原著抄録でIID・両側定数2を確認。公式本文はiframeで閲覧できず、証明の全読はしていません。"
            },
            "review_level": "selected-primary-abstract",
            "title": "Massart(1990),The Tight Constant in the Dvoretzky–Kiefer–Wolfowitz Inequality",
            "url": "https://doi.org/10.1214/aop/1176990746",
            "year": 1990,
            "year_role": "publication"
          },
          {
            "id": "reeve2024",
            "review": {
              "en": "Selected v1pp1–3:IIDsetup,Theorem1,Corollaries1/2. Detailed proofs unread.",
              "ja": "v1の1–3頁、IID設定・定理1・系1/2のみ確認。詳細な証明は未読です。"
            },
            "review_level": "selected-primary-theorem",
            "title": "Reeve(2024),A short proof of the Dvoretzky–Kiefer–Wolfowitz–Massart inequality",
            "url": "https://arxiv.org/pdf/2403.16651",
            "year": 2024,
            "year_role": "preprint-version"
          }
        ],
        "release": {
          "archive": {
            "archive_directory": "atlas-thermostat-constraint-controls-2026-11-25",
            "bytes": 7147682,
            "file": "atlas-thermostat-constraint-controls-2026-11-25.zip",
            "sha256": "836113a7e8859d41b2697177f74cb2c8c8185a6fa4f4630773b914095ed10de1"
          },
          "base": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/",
          "code_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/run.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/common.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/constrained.py",
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/deterministic.py"
          ],
          "download": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/atlas-thermostat-constraint-controls-2026-11-25.zip",
          "input": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/inputs.json",
          "manifest": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/source-manifest.json",
          "passed_tests": 10,
          "results": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json",
          "test_urls": [
            "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/test_models.py"
          ],
          "verification": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/verification.json"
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
        "study_outcomes": {
          "classification_basis": "stored observed comparison; separate uncertainty classifications retained",
          "counts": {
            "met": 120,
            "total": 120,
            "unmet": 0,
            "unresolved": 0
          },
          "goals": [
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.018695766970879935,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01869576697088876,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0283203125,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0283203125,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.017578125,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.017578125,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.021955081901200657,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.021894131288046875,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.01953125,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01953125,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.018695766970879935,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01869576697088876,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.029821308568542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.02989781212894929,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.027484829470879935,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.027305049183806218,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0146484375,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0146484375,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/Langevin/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.020253192449110724,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/0/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.020249483398038115,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.018695766970879935,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0205078125,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0263671875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.019006816431457074,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.027795878931457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.018695766970879935,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.020978519401200657,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0283203125,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.030018817449110724,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/0/CSVR/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0263671875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.019983378931457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.019983378931457046,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.026082566171442334,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0256479835502319,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.012170878931457074,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.011991662569849182,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.023522847212633424,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.023451596879722536,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0185546875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0185546875,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.019983378931457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.019983378931457046,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02782422057140488,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.027766763237865477,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.013387253671442334,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.013231484438227747,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0263671875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0263671875,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/Langevin/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.023030595736612702,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/1/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.023029285404728705,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.019983378931457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.019983378931457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0166015625,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.023722121328557666,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.034704121068542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.019983378931457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.019616597212633424,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.022913066431457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.017663472212633424,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/1/CSVR/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.025305277787366576,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02539855968695348,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.02539855968695348,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.021936503931457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.021781729955460932,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.013147441431457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01291215635571688,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.020435507862913926,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0203913062368255,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0263671875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0263671875,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02539855968695348,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.02539855968695348,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0185546875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0185546875,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.023510144550285217,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.023409241981393603,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.014070048603641583,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.014075036386548945,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/Langevin/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0146484375,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/2/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0146484375,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02539855968695348,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0234375,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.019603894550285217,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02440612781304652,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.010054819448179209,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02539855968695348,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0322265625,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02442199718695348,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.012623007862913926,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/2/CSVR/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02344543468695348,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.022008808568542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.022008808568542954,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.030797871068542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.030952645044539068,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.01758605968695348,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.017158704828836413,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.010814492137086074,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.010858693763174498,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.018627332050285217,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01861171862351685,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.022008808568542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.022008808568542954,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.011194316431457074,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.011155653097271623,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.020055683568542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.02011450793625133,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.01171875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.01171875,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/Langevin/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0224609375,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/discreteCDF/3/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "actual": 0.0224609375,
                "nominal_allowance": 0.06659442823030644,
                "observed": true
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.1/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.022008808568542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.1/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.0341796875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.1/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.01171875,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.1/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.021936503931457046,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.1/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.027271445362913926,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.05/0.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.022008808568542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.05/0.5",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.02051574718695348,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.05/1.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.025842753931457074,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.05/2.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.016149433568542954,
                "observed": true,
                "target": 0.08
              }
            },
            {
              "name": "constraints/canonicalCDF/3/CSVR/0.05/4.0",
              "observed": true,
              "outcome": "met",
              "stored": {
                "DKW_allowance": 0.06659442823030644,
                "actual": 0.023364855449714783,
                "observed": true,
                "target": 0.08
              }
            }
          ],
          "schema_version": 1,
          "source": {
            "acceptance_sha256": "e741651e9ac010e4f500ce2d761a7d12c538827441fbec29a271dc526958cef2",
            "acceptance_url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/acceptance.json",
            "collection": "study_goals",
            "json_pointer": "/study_goals",
            "prefix": "constraints/",
            "result_sha256": "45e4101f6676b2b971b144f5df45c1b28d3bff564d3896eeb309ee6c667d9351",
            "result_url": "https://hrkoyama.github.io/code/validated-examples/2026-11-25/thermostat-constraint-controls/results/result.json"
          }
        },
        "summary": {
          "en": "Separate effectiveDOF,momentum covariance,transient distributions and time correlations.",
          "ja": "有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。"
        },
        "title": {
          "en": "Constraints,centre-of-mass removal and canonical statistics",
          "ja": "拘束・重心除去と正準統計"
        },
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/projected-canonical-dof/",
        "validation": {
          "en": "Check independent Fraction rank/covariance,signedf1 baths,the valid projectedOU identity and a wrong-ambientDOF counterexample. Retain220CDF families,signed two-time products and correct/incorrect temperature denominators.",
          "ja": "Fractionによる独立なrank/共分散、符号付きf1浴、正しい投影OU恒等式と誤ったambient自由度の負例を照合。220分布族、符号付き2時刻積、正しい/誤った温度分母を保存します。"
        }
      }
    ],
    "related_cards": [
      "NMA-P-000124",
      "NMA-S-000078",
      "nma-method-langevin-thermostat",
      "nma-method-stochastic-velocity-rescaling"
    ],
    "resource_kind": "case",
    "rights_scope": "Original per-resource rights apply. No blanket license or AI-use permission is inferred.",
    "schema_version": "2.0.0",
    "sources": [
      {
        "path": "numerical-methods-atlas/validation/index.json",
        "pointer": "/cases/144",
        "record_sha256": "ad2a040e085c17fcc7b4c4e9a33b4d2f905987744944406b125824a1b47c2232",
        "sha256": "ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a",
        "url": "https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json"
      }
    ],
    "status": "documented",
    "urls": {
      "en": "https://hrkoyama.github.io/numerical-methods-atlas/en/read/validation-thermostat-constraint-controls/#projected-canonical-dof",
      "ja": "https://hrkoyama.github.io/numerical-methods-atlas/ja/read/validation-thermostat-constraint-controls/#projected-canonical-dof"
    },
    "verification_scope": "Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review."
  },
  "description": "Metadata record describing an atlas case resource. Separate effectiveDOF,momentum covariance,transient distributions and time correlations. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas.",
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
      "title": "Constraints,centre-of-mass removal and canonical statistics",
      "url": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000125"
    },
    "coverage": "Resource metadata for case projected-canonical-dof. Original Japanese/English records and scientific evidence scope are retained.",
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
        "filename": "genesis_datacard_nma_c_000125.md",
        "id": {
          "type": "local",
          "value": "NMA-C-000125-metadata"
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
        "dataset_summary": "Metadata record describing an atlas case resource. Separate effectiveDOF,momentum covariance,transient distributions and time correlations. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas.",
        "keywords": [
          "case",
          "projected-canonical-dof",
          "拘束・重心除去と正準統計",
          "Constraints,centre-of-mass removal and canonical statistics",
          "langevin-thermostat",
          "stochastic-velocity-rescaling",
          "NMA-C-000125"
        ]
      },
      "dataset_publisher": {
        "name": "Hiroshi Koyama"
      },
      "identification": {
        "name": "Constraints,centre-of-mass removal and canonical statistics",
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
  "id": "NMA-C-000125",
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
    "projected-canonical-dof",
    "拘束・重心除去と正準統計",
    "Constraints,centre-of-mass removal and canonical statistics",
    "langevin-thermostat",
    "stochastic-velocity-rescaling",
    "NMA-C-000125"
  ],
  "last_updated": "2026-12-21",
  "license": {
    "name": "Per-resource terms; no blanket license asserted",
    "spdx_id": "NOASSERTION",
    "url": "https://hrkoyama.github.io/rights/"
  },
  "name": "Constraints,centre-of-mass removal and canonical statistics",
  "persistent_id": "https://hrkoyama.github.io/numerical-methods-atlas/xcard/catalog/?lang=en#NMA-C-000125",
  "provider": {
    "organization": "NaN — Numerical Methods Atlas",
    "url": "https://hrkoyama.github.io/numerical-methods-atlas/"
  },
  "relationships": [
    {
      "target": "NMA-P-000124",
      "target_label": "Constraints,centre-of-mass removal and canonical statistics",
      "type": "references"
    },
    {
      "target": "NMA-S-000078",
      "target_label": "Deterministic thermostats and constrained degrees of freedom",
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

# Constraints,centre-of-mass removal and canonical statistics

Metadata record describing an atlas case resource. Separate effectiveDOF,momentum covariance,transient distributions and time correlations. These additional validation supplements are managed separately from the common 22-example registry. Receipts cover independent ZIP extraction, tests and every fixed input within each group. Changes of settings, methods or step sizes do not add independent physical problems. Use three1Dparticles of masses1/2/3 in one common harmonic potential. No constraints,COM,COM-relative and a redundant-row equivalent have f3/2/1/1,each with1,024replicas.

## Identity and scope

- Card ID: NMA-C-000125
- Record type: case
- Status: documented

Metadata conversion only. Saved results are inherited evidence; no new scientific execution or full-text review.

Original per-resource rights apply. No blanket license or AI-use permission is inferred.

## Sources and evidence

https://hrkoyama.github.io/numerical-methods-atlas/validation/index.json

- JSON pointer: /cases/144
- Source SHA256: ab1b011d8a30d3bc434a376dfab30744e844c8b3a9544c8c01e32cb033bcb20a

## 日本語

拘束・重心除去と正準統計

有効自由度、運動量共分散、過渡分布と時間相関を分けて検証します。

原資料・恒久ID・改訂・科学的な確認範囲は構造化データとリンク先に保持しています。

## Referenced cards

- NMA-P-000124 — Constraints,centre-of-mass removal and canonical statistics
- NMA-S-000078 — Deterministic thermostats and constrained degrees of freedom
- nma-method-langevin-thermostat — Langevin thermostat
- nma-method-stochastic-velocity-rescaling — Stochastic velocity rescaling (CSVR)
